-- Аккаунты, доступ по сроку и облачное хранение объектов.
-- Таблицы лежат в закрытой схеме ceil: снаружи доступны только функции public.ceil_*.
create extension if not exists pgcrypto with schema extensions;
create schema if not exists ceil;
revoke all on schema ceil from public, anon, authenticated;

create table ceil.users(
  id uuid primary key default gen_random_uuid(),
  phone text not null unique check (phone ~ '^\d{10,15}$'),
  name text not null check (length(name) between 1 and 80),
  pass text not null,
  role text not null default 'user' check (role in ('user','admin')),
  status text not null default 'pending' check (status in ('pending','active','blocked')),
  access_until date,
  me jsonb, me_updated bigint not null default 0,
  created_at timestamptz not null default now(),
  last_seen timestamptz);
create table ceil.sessions(
  token_hash bytea primary key,
  user_id uuid not null references ceil.users on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '180 days');
create index on ceil.sessions(user_id);
create table ceil.projects(
  user_id uuid not null references ceil.users on delete cascade,
  id text not null check (length(id) between 1 and 40),
  updated bigint not null,
  deleted boolean not null default false,
  data jsonb,
  synced_at timestamptz not null default clock_timestamp(),
  primary key(user_id, id));
create index on ceil.projects(user_id, synced_at);
create table ceil.tries(key text not null, at timestamptz not null default now());
create index on ceil.tries(key, at);
alter table ceil.users enable row level security;
alter table ceil.sessions enable row level security;
alter table ceil.projects enable row level security;
alter table ceil.tries enable row level security;

-- ---------- внутренние функции
create function ceil.norm_phone(p text) returns text language sql immutable set search_path='' as $$
  select case when d ~ '^8\d{10}$' then '7'||substr(d,2) when d ~ '^\d{10}$' then '7'||d else d end
  from (select regexp_replace(coalesce(p,''),'\D','','g') d) t $$;
create function ceil.today() returns date language sql stable set search_path='' as $$ select (now() at time zone 'Asia/Almaty')::date $$;
create function ceil.hash(p text) returns bytea language sql immutable set search_path='' as $$ select extensions.digest(coalesce(p,''),'sha256') $$;
create function ceil.ip() returns text language plpgsql stable set search_path='' as $$
declare h json; begin h := nullif(current_setting('request.headers',true),'')::json;
  return coalesce(h->>'cf-connecting-ip', split_part(h->>'x-forwarded-for',',',1), '?'); exception when others then return '?'; end $$;
create function ceil.limited(p_key text, p_max int, p_window interval) returns boolean language plpgsql volatile set search_path='' as $$
declare n int; begin
  delete from ceil.tries where at < now() - interval '1 day';
  select count(*) into n from ceil.tries where key=p_key and at > now()-p_window;
  if n >= p_max then return true; end if;
  insert into ceil.tries(key) values(p_key); return false; end $$;
create function ceil.info(u ceil.users) returns jsonb language sql stable set search_path='' as $$
  select jsonb_build_object('id',u.id,'phone',u.phone,'name',u.name,'role',u.role,'until',u.access_until,
    'status',case when u.role='admin' and u.status='active' then 'active' when u.status='active' and u.access_until < ceil.today() then 'expired' else u.status end) $$;
create function ceil.who(p_token text) returns ceil.users language plpgsql volatile set search_path='' as $$
declare u ceil.users; begin
  select x.* into u from ceil.sessions s join ceil.users x on x.id=s.user_id where s.token_hash=ceil.hash(p_token) and s.expires_at>now();
  if u.id is null then raise exception 'auth'; end if; return u; end $$;
create function ceil.gate(p_token text) returns ceil.users language plpgsql volatile set search_path='' as $$
declare u ceil.users; st text; begin u := ceil.who(p_token); st := ceil.info(u)->>'status';
  if st <> 'active' then raise exception '%', st; end if; return u; end $$;
create function ceil.boss(p_token text) returns ceil.users language plpgsql volatile set search_path='' as $$
declare u ceil.users; begin u := ceil.gate(p_token); if u.role <> 'admin' then raise exception 'forbidden'; end if; return u; end $$;
create function ceil.open_session(u ceil.users) returns jsonb language plpgsql volatile set search_path='' as $$
declare t text := encode(extensions.gen_random_bytes(32),'hex'); begin
  delete from ceil.sessions where expires_at < now();
  insert into ceil.sessions(token_hash,user_id) values(ceil.hash(t),u.id);
  return jsonb_build_object('token',t,'user',ceil.info(u)); end $$;
create function ceil.mkpass(p text) returns text language plpgsql volatile set search_path='' as $$
begin if length(coalesce(p,'')) < 8 or octet_length(p) > 72 then raise exception 'weak_pass'; end if;
  return extensions.crypt(p, extensions.gen_salt('bf',10)); end $$;

-- ---------- то, что вызывает приложение
create function public.ceil_register(p_phone text, p_name text, p_pass text) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare u ceil.users; ph text := ceil.norm_phone(p_phone); begin
  if ph !~ '^\d{10,15}$' then return '{"error":"bad_phone"}'; end if;
  if length(trim(coalesce(p_name,''))) not between 1 and 80 then return '{"error":"bad_name"}'; end if;
  if length(coalesce(p_pass,'')) < 8 or octet_length(p_pass) > 72 then return '{"error":"weak_pass"}'; end if;
  if ceil.limited('reg:'||ceil.ip(),10,'1 hour') or (select count(*) from ceil.users where status='pending') >= 500 then return '{"error":"too_many"}'; end if;
  insert into ceil.users(phone,name,pass) values(ph,trim(p_name),ceil.mkpass(p_pass)) on conflict(phone) do nothing returning * into u;
  if u.id is null then return '{"error":"exists"}'; end if;
  return ceil.open_session(u); end $$;
create function public.ceil_login(p_phone text, p_pass text) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare u ceil.users; ph text := ceil.norm_phone(p_phone); begin
  if ceil.limited('ip:'||ceil.ip(),60,'15 minutes') or ceil.limited('login:'||left(ph,20),10,'15 minutes') then return '{"error":"too_many"}'; end if;
  select * into u from ceil.users where phone=ph;
  if extensions.crypt(left(coalesce(p_pass,''),72), coalesce(u.pass,'$2a$10$abcdefghijklmnopqrstuuJ8Vn0r1u0b1dJ5p0x7m1c1l9m3b1K3e')) is distinct from u.pass or u.id is null then return '{"error":"bad_login"}'; end if;
  delete from ceil.tries where key='login:'||ph;
  return ceil.open_session(u); end $$;
create function public.ceil_me(p_token text) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare u ceil.users; begin u := ceil.who(p_token); update ceil.users set last_seen=now() where id=u.id; return ceil.info(u); end $$;
create function public.ceil_logout(p_token text) returns void language sql volatile security definer set search_path='' as $$
  delete from ceil.sessions where token_hash=ceil.hash(p_token) $$;
create function public.ceil_password(p_token text, p_old text, p_new text) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare u ceil.users; begin u := ceil.who(p_token);
  if ceil.limited('pw:'||u.id,10,'15 minutes') then return '{"error":"too_many"}'; end if;
  if extensions.crypt(coalesce(p_old,''),u.pass) <> u.pass then return '{"error":"bad_login"}'; end if;
  if length(coalesce(p_new,'')) < 8 or octet_length(p_new) > 72 then return '{"error":"weak_pass"}'; end if;
  update ceil.users set pass=ceil.mkpass(p_new) where id=u.id;
  delete from ceil.sessions where user_id=u.id and token_hash<>ceil.hash(p_token); return '{"ok":true}'; end $$;
-- Обмен: принять изменения (побеждает более новое) и вернуть всё, что изменилось после p_since
create function public.ceil_sync(p_token text, p_changes jsonb default '[]', p_since timestamptz default null, p_me jsonb default null, p_me_updated bigint default 0) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare u ceil.users; c jsonb; lim bigint := (extract(epoch from clock_timestamp())*1000)::bigint + 300000; t timestamptz; r jsonb; begin
  u := ceil.gate(p_token); perform pg_advisory_xact_lock(hashtextextended(u.id::text,7)); t := clock_timestamp();
  if jsonb_typeof(p_changes) <> 'array' or jsonb_array_length(p_changes) > 200 then raise exception 'bad_request'; end if;
  for c in select * from jsonb_array_elements(p_changes) loop
    if octet_length((c->'data')::text) > 500000 then raise exception 'too_big'; end if;
    insert into ceil.projects as p(user_id,id,updated,deleted,data,synced_at)
      values(u.id, c->>'id', least((c->>'updated')::bigint,lim), coalesce((c->>'deleted')::boolean,false), case when (c->>'deleted')::boolean then null else c->'data' end, t)
      on conflict(user_id,id) do update set updated=excluded.updated,deleted=excluded.deleted,data=excluded.data,synced_at=t where excluded.updated >= p.updated;
  end loop;
  if (select count(*) from ceil.projects where user_id=u.id and not deleted) > 5000 then raise exception 'too_many_projects'; end if;
  if p_me is not null and p_me_updated > u.me_updated and octet_length(p_me::text) < 5000 then update ceil.users set me=p_me,me_updated=least(p_me_updated,lim) where id=u.id returning * into u; end if;
  update ceil.users set last_seen=now() where id=u.id;
  select coalesce(jsonb_agg(jsonb_build_object('id',id,'updated',updated,'deleted',deleted,'data',data)),'[]') into r from ceil.projects q
    where user_id=u.id and (p_since is null or synced_at > p_since or exists(select 1 from jsonb_array_elements(p_changes) x where x->>'id'=q.id))
      and not exists(select 1 from jsonb_array_elements(p_changes) x where x->>'id'=q.id and (x->>'updated')::bigint=q.updated);
  return jsonb_build_object('now',t,'rows',r,'me',u.me,'me_updated',u.me_updated,'user',ceil.info(u),
    'pending',case when u.role='admin' then (select count(*) from ceil.users where status='pending') end); end $$;

-- ---------- управление доступом (только admin; чужие объекты админу не видны)
create function public.ceil_admin_list(p_token text) returns jsonb language plpgsql volatile security definer set search_path='' as $$
begin perform ceil.boss(p_token); return (select coalesce(jsonb_agg(ceil.info(u) || jsonb_build_object('created',u.created_at,'seen',u.last_seen,
  'projects',(select count(*) from ceil.projects p where p.user_id=u.id and not p.deleted)) order by (u.status='pending') desc, u.created_at desc),'[]') from ceil.users u); end $$;
create function public.ceil_admin_set(p_token text, p_user uuid, p_status text, p_until date) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare a ceil.users; u ceil.users; begin a := ceil.boss(p_token);
  if a.id=p_user then return '{"error":"self"}'; end if;
  if p_status not in ('active','blocked') then return '{"error":"bad_request"}'; end if;
  update ceil.users set status=p_status, access_until=p_until where id=p_user returning * into u;
  if u.id is null then return '{"error":"not_found"}'; end if; return ceil.info(u); end $$;
create function public.ceil_admin_reset(p_token text, p_user uuid, p_pass text) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare a ceil.users; begin a := ceil.boss(p_token); if a.id=p_user then return '{"error":"self"}'; end if;
  update ceil.users set pass=ceil.mkpass(p_pass) where id=p_user; if not found then return '{"error":"not_found"}'; end if;
  delete from ceil.sessions where user_id=p_user; return '{"ok":true}'; end $$;
create function public.ceil_admin_add(p_token text, p_phone text, p_name text, p_pass text, p_until date) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare u ceil.users; ph text := ceil.norm_phone(p_phone); begin perform ceil.boss(p_token);
  if ph !~ '^\d{10,15}$' then return '{"error":"bad_phone"}'; end if;
  if length(trim(coalesce(p_name,''))) not between 1 and 80 then return '{"error":"bad_name"}'; end if;
  insert into ceil.users(phone,name,pass,status,access_until) values(ph,trim(p_name),ceil.mkpass(p_pass),'active',p_until) on conflict(phone) do nothing returning * into u;
  if u.id is null then return '{"error":"exists"}'; end if; return ceil.info(u); end $$;

-- ---------- права
revoke all on all tables in schema ceil from public, anon, authenticated;
revoke all on all functions in schema ceil from public, anon, authenticated;
do $$ declare f regprocedure; begin
  for f in select p.oid::regprocedure from pg_proc p where p.pronamespace='public'::regnamespace and p.proname like 'ceil\_%' loop
    execute format('revoke all on function %s from public, authenticated',f); execute format('grant execute on function %s to anon',f);
  end loop; end $$;
notify pgrst, 'reload schema';
