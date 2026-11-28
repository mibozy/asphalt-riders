-- ASPHALT RIDERS · v12: etkinlik hatırlatma, aylık yedek, depo bekçisi · Made By : İbrahim Boz
create table if not exists public.sistem_log (anahtar text primary key, created_at timestamptz default now());
alter table sistem_log enable row level security;   -- sadece sunucu

-- Depo boyutu ve en eski silinebilir dosyalar (profil fotoğrafları hariç). Sadece sunucu çağırabilir.
create or replace function public.depo_boyut() returns bigint language sql stable security definer set search_path=public, storage as
$$ select coalesce(sum((metadata->>'size')::bigint), 0) from storage.objects $$;
create or replace function public.eski_medya(adet int) returns table(kova text, yol text, boyut bigint) language sql stable security definer set search_path=public, storage as
$$ select bucket_id, name, coalesce((metadata->>'size')::bigint, 0) from storage.objects
   where bucket_id in ('medya','hikaye','tek') order by created_at limit adet $$;
create or replace function public.medya_silindi_isaretle(yollar text[]) returns void language sql security definer set search_path=public as
$$ update mesajlar set medya_silindi = true where sifreli->'d'->'medya'->>'yol' = any(yollar) $$;
revoke all on function public.depo_boyut() from public, anon, authenticated;
revoke all on function public.eski_medya(int) from public, anon, authenticated;
revoke all on function public.medya_silindi_isaretle(text[]) from public, anon, authenticated;
grant execute on function public.depo_boyut() to service_role;
grant execute on function public.eski_medya(int) to service_role;
grant execute on function public.medya_silindi_isaretle(text[]) to service_role;

-- Zamanlanmış görevler
select cron.schedule('etkinlik-hatirlat', '*/15 * * * *', $$ select net.http_post(url := 'https://tqzbdxhrocflizwzpmeg.supabase.co/functions/v1/asphalt',
  body := '{"islem":"hatirlat"}'::jsonb, headers := '{"Content-Type":"application/json"}'::jsonb) $$);
select cron.schedule('aylik-yedek', '0 6 1 * *', $$ select net.http_post(url := 'https://tqzbdxhrocflizwzpmeg.supabase.co/functions/v1/asphalt',
  body := '{"islem":"yedek"}'::jsonb, headers := '{"Content-Type":"application/json"}'::jsonb, timeout_milliseconds := 60000) $$);
