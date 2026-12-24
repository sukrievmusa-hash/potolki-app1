-- Кнопки под заявкой: открыть карточку человека в приложении, написать в WhatsApp, весь список.
create or replace function ceil.notify_signup() returns trigger language plpgsql security definer set search_path='' as $$
declare t ceil.telegram; app text := 'https://sukrievmusa-hash.github.io/potolki-app1/'; begin
  select * into t from ceil.telegram;
  if t.bot is not null then
    perform net.http_post(url := 'https://api.telegram.org/bot'||t.bot||'/sendMessage',
      body := jsonb_build_object('chat_id', t.chat,
        'text', 'Новая заявка в приложении потолков'||chr(10)||new.name||chr(10)||'+'||new.phone,
        'reply_markup', jsonb_build_object('inline_keyboard', jsonb_build_array(
          jsonb_build_array(jsonb_build_object('text','✅ Открыть доступ','url',app||'#u='||new.id)),
          jsonb_build_array(jsonb_build_object('text','💬 WhatsApp','url','https://wa.me/'||new.phone),
                            jsonb_build_object('text','👥 Все люди','url',app||'#people'))))));
  end if;
  return new;
exception when others then return new;  -- регистрация не должна ломаться из-за Telegram
end $$;
