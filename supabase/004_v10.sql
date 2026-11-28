-- ASPHALT RIDERS · v9 + v10 · Made By : İbrahim Boz
-- v9: Ad soyadı sadece kurucu değiştirir. v10: Kurucu üyeleri listeden gizleyebilir.

alter table profiles add column if not exists gizli boolean not null default false;

-- Üye kendi ad/rol/onay/yetki/gizli bilgisini değiştiremez
create or replace function public.profil_koru() returns trigger language plpgsql as $$
begin
  if current_user = 'authenticated' then
    new.rol := old.rol; new.onay := old.onay; new.yetkiler := old.yetkiler; new.gizli := old.gizli;
    new.susturuldu := old.susturuldu; new.username := old.username; new.id := old.id; new.ad := old.ad;
  end if;
  return new;
end $$;

create or replace function public.ad_degistir(uid uuid, yeni text) returns void language plpgsql security definer set search_path=public as $$
begin
  if public.benim_rol() <> 'kurucu' then raise exception 'Sadece kurucu'; end if;
  yeni := regexp_replace(trim(coalesce(yeni, '')), '\s+', ' ', 'g');
  if length(yeni) < 2 or length(yeni) > 40 then raise exception 'Ad 2-40 karakter olmalı'; end if;
  update profiles set ad = yeni where id = uid;
end $$;
revoke all on function public.ad_degistir(uuid, text) from public, anon;
grant execute on function public.ad_degistir(uuid, text) to authenticated;

-- Gizle / göster (sadece kurucu, kurucu gizlenemez)
create or replace function public.uye_gizle(uid uuid, durum boolean) returns void language plpgsql security definer set search_path=public as $$
begin
  if public.benim_rol() <> 'kurucu' then raise exception 'Sadece kurucu'; end if;
  update profiles set gizli = durum where id = uid and rol <> 'kurucu';
end $$;
revoke all on function public.uye_gizle(uuid, boolean) from public, anon;
grant execute on function public.uye_gizle(uuid, boolean) to authenticated;

create or replace function public.ben_gizli() returns boolean language sql stable security definer set search_path=public as
$$ select coalesce((select gizli from profiles where id = auth.uid()), false) $$;

-- Gizli üyeyi sadece kendisi ve kurucu görür (yöneticiler dahil kimse görmez)
drop policy if exists "profil okuma" on profiles;
create policy "profil okuma" on profiles for select to authenticated
  using (id = auth.uid() or (public.onayli() and (not gizli or public.benim_rol() = 'kurucu')));

-- Gizli üye gruba yazamaz
create or replace function public.gonderebilir(c uuid) returns boolean language sql stable security definer set search_path=public as $$
  select case when ch.tip = 'dm' then true
              else public.yetkili('sohbet') or (not ch.kapali and not public.ben_gizli()
                   and not coalesce((select susturuldu from profiles where id = auth.uid()), true)) end
  from chats ch where ch.id = c $$;

-- Gizli üye özel mesaj başlatamaz; başkaları da gizli üyeyle başlatamaz (kurucu hariç)
create or replace function public.dm_ac(diger uuid) returns uuid language plpgsql security definer set search_path=public as $$
declare k text; c uuid;
begin
  if not public.onayli() or not exists(select 1 from profiles where id = diger and onay) then raise exception 'Yetki yok'; end if;
  if public.benim_rol() <> 'kurucu' and (public.ben_gizli() or exists(select 1 from profiles where id = diger and gizli)) then
    raise exception 'Özel mesaj başlatılamaz'; end if;
  k := least(auth.uid()::text, diger::text) || ':' || greatest(auth.uid()::text, diger::text);
  insert into chats(tip, dm_key) values ('dm', k) on conflict (dm_key) do nothing returning id into c;
  if c is null then select id into c from chats where dm_key = k; end if;
  insert into chat_uyeler(chat_id, uid) values (c, auth.uid()), (c, diger) on conflict do nothing;
  return c;
end $$;

-- Gizli üye hikaye paylaşamaz (görünür olmasın)
drop policy if exists "paylas" on hikayeler;
create policy "paylas" on hikayeler for insert to authenticated with check (uid = auth.uid() and public.onayli() and not public.ben_gizli());
