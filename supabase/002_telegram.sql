-- Новые заявки приходят администратору в Telegram. Токен бота лежит в закрытой схеме и наружу не отдаётся.
create extension if not exists pg_net with schema extensions;
create table if not exists ceil.telegram(
  id boolean primary key default true check (id),
  bot text not null,
  chat text not null);
alter table ceil.telegram enable row level security;
revoke all on ceil.telegram from public, anon, authenticated;

create or replace function ceil.notify_signup() returns trigger language plpgsql security definer set search_path='' as $$
declare t ceil.telegram; begin
  select * into t from ceil.telegram;
  if t.bot is not null then
    perform net.http_post(url := 'https://api.telegram.org/bot'||t.bot||'/sendMessage',
      body := jsonb_build_object('chat_id', t.chat, 'text',
        'Новая заявка в приложении потолков'||chr(10)||new.name||chr(10)||'+'||new.phone||chr(10)||
        'Открыть доступ: Аккаунт → Люди и доступ'||chr(10)||'https://sukrievmusa-hash.github.io/potolki-app1/'));
  end if;
  return new;
exception when others then return new;  -- регистрация не должна ломаться из-за Telegram
end $$;
drop trigger if exists signup_notify on ceil.users;
create trigger signup_notify after insert on ceil.users for each row when (new.status = 'pending') execute function ceil.notify_signup();

create or replace function public.ceil_admin_telegram(p_token text, p_bot text default null, p_chat text default null) returns jsonb language plpgsql volatile security definer set search_path='' as $$
declare t ceil.telegram; begin
  perform ceil.boss(p_token);
  if p_bot = '' then delete from ceil.telegram where id;
  elsif p_bot is not null then
    if p_bot !~ '^\d{5,20}:[A-Za-z0-9_-]{30,80}$' or coalesce(p_chat,'') !~ '^-?\d{3,20}$' then return '{"error":"bad_bot"}'; end if;
    insert into ceil.telegram(bot,chat) values(p_bot,p_chat) on conflict(id) do update set bot=excluded.bot, chat=excluded.chat;
  end if;
  select * into t from ceil.telegram;
  return jsonb_build_object('on', t.bot is not null, 'chat', t.chat);
end $$;
revoke all on function ceil.notify_signup() from public, anon, authenticated;
revoke all on function public.ceil_admin_telegram(text,text,text) from public, authenticated;
grant execute on function public.ceil_admin_telegram(text,text,text) to anon;
notify pgrst, 'reload schema';
