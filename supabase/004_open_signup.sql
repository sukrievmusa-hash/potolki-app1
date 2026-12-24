-- Открытая регистрация (для показа): новый человек входит сразу. Выключается в «Люди и доступ».
create table if not exists ceil.settings(id boolean primary key default true check (id), open_signup boolean not null default false);
alter table ceil.settings enable row level security;
revoke all on ceil.settings from public, anon, authenticated;
insert into ceil.settings(id,open_signup) values(true,true) on conflict(id) do update set open_signup=true;

create or replace function public.ceil_register(p_phone text, p_name text, p_pass text) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare u ceil.users; ph text := ceil.norm_phone(p_phone); begin
  if ph !~ '^\d{10,15}$' then return '{"error":"bad_phone"}'; end if;
  if length(trim(coalesce(p_name,''))) not between 1 and 80 then return '{"error":"bad_name"}'; end if;
  if length(coalesce(p_pass,'')) < 8 or octet_length(p_pass) > 72 then return '{"error":"weak_pass"}'; end if;
  if ceil.limited('reg:'||ceil.ip(),10,'1 hour') or (select count(*) from ceil.users where status='pending') >= 500 then return '{"error":"too_many"}'; end if;
  insert into ceil.users(phone,name,pass) values(ph,trim(p_name),ceil.mkpass(p_pass)) on conflict(phone) do nothing returning * into u;
  if u.id is null then return '{"error":"exists"}'; end if;
  if (select open_signup from ceil.settings) and (select count(*) from ceil.users) <= 200 then update ceil.users set status='active' where id=u.id returning * into u; end if;
  return ceil.open_session(u); end $$;

create or replace function public.ceil_sync(p_token text, p_changes jsonb default '[]', p_since timestamptz default null, p_me jsonb default null, p_me_updated bigint default 0) returns jsonb language plpgsql volatile security definer set search_path='' as $$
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
  -- вход открыт всем по ссылке, а база общая с другими проектами: ограничиваем место
  if u.role<>'admin' and jsonb_array_length(p_changes)>0 and ((select coalesce(sum(pg_column_size(data)),0) from ceil.projects where user_id=u.id) > 3000000
     or (select coalesce(sum(pg_column_size(data)),0) from ceil.projects) > 100000000) then raise exception 'too_big'; end if;
  if p_me is not null and p_me_updated > u.me_updated and octet_length(p_me::text) < 5000 then update ceil.users set me=p_me,me_updated=least(p_me_updated,lim) where id=u.id returning * into u; end if;
  update ceil.users set last_seen=now() where id=u.id;
  select coalesce(jsonb_agg(jsonb_build_object('id',id,'updated',updated,'deleted',deleted,'data',data)),'[]') into r from ceil.projects q
    where user_id=u.id and (p_since is null or synced_at > p_since or exists(select 1 from jsonb_array_elements(p_changes) x where x->>'id'=q.id))
      and not exists(select 1 from jsonb_array_elements(p_changes) x where x->>'id'=q.id and (x->>'updated')::bigint=q.updated);
  return jsonb_build_object('now',t,'rows',r,'me',u.me,'me_updated',u.me_updated,'user',ceil.info(u),
    'pending',case when u.role='admin' then (select count(*) from ceil.users where status='pending') end); end $$;

create or replace function public.ceil_admin_open(p_token text, p_on boolean default null) returns jsonb language plpgsql volatile security definer set search_path='' as $$
begin perform ceil.boss(p_token); if p_on is not null then update ceil.settings set open_signup=p_on where id; end if;
  return jsonb_build_object('on',(select open_signup from ceil.settings)); end $$;
revoke all on function public.ceil_admin_open(text,boolean) from public, authenticated;
grant execute on function public.ceil_admin_open(text,boolean) to anon;

create or replace function ceil.notify_signup() returns trigger language plpgsql security definer set search_path='' as $$
declare t ceil.telegram; free boolean := (select open_signup from ceil.settings); app text := 'https://sukrievmusa-hash.github.io/potolki-app1/'; begin
  select * into t from ceil.telegram;
  if t.bot is not null then
    perform net.http_post(url := 'https://api.telegram.org/bot'||t.bot||'/sendMessage',
      body := jsonb_build_object('chat_id', t.chat,
        'text', case when free then 'Новый человек в приложении потолков' else 'Новая заявка в приложении потолков' end||chr(10)||new.name||chr(10)||'+'||new.phone,
        'reply_markup', jsonb_build_object('inline_keyboard', jsonb_build_array(
          jsonb_build_array(jsonb_build_object('text',case when free then '👤 Открыть карточку' else '✅ Открыть доступ' end,'url',app||'#u='||new.id)),
          jsonb_build_array(jsonb_build_object('text','💬 WhatsApp','url','https://wa.me/'||new.phone),
                            jsonb_build_object('text','👥 Все люди','url',app||'#people'))))));
  end if;
  return new;
exception when others then return new;  -- регистрация не должна ломаться из-за Telegram
end $$;

notify pgrst, 'reload schema';
