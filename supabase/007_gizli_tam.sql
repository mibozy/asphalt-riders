-- ASPHALT RIDERS · Gizli üye hiçbir yerde görünmesin (sadece kendisi ve kurucu görür) · Made By : İbrahim Boz
-- Mesajları, okundu bilgisi, hikaye görüntülemesi, tepkileri, oyları, katılımı, tek seferlik açması, aidatı ve özel sohbetleri gizlenir.

create or replace function public.gorunur(u uuid) returns boolean language sql stable security definer set search_path=public as $$
  select u is null or u = auth.uid() or public.benim_rol() = 'kurucu'
         or not coalesce((select gizli from profiles where id = u), false) $$;

-- Özel sohbette karşı taraf gizliyse sohbet hiç görünmez (kurucu hariç)
create or replace function public.dm_gizli(c uuid) returns boolean language sql stable security definer set search_path=public as $$
  select exists(select 1 from chat_uyeler cu join profiles p on p.id = cu.uid join chats ch on ch.id = cu.chat_id
                where cu.chat_id = c and ch.tip = 'dm' and p.gizli and p.id <> auth.uid()) $$;

-- Kısıtlayıcı (restrictive) okuma kuralları: mevcut kurallara ek olarak uygulanır
drop policy if exists "gizli_uye" on chat_uyeler;  create policy "gizli_uye" on chat_uyeler  as restrictive for select to authenticated using (public.gorunur(uid));
drop policy if exists "gizli_uye" on mesajlar;     create policy "gizli_uye" on mesajlar     as restrictive for select to authenticated using (public.gorunur(gonderen));
drop policy if exists "gizli_uye" on tepkiler;     create policy "gizli_uye" on tepkiler     as restrictive for select to authenticated using (public.gorunur(uid));
drop policy if exists "gizli_uye" on hikayeler;    create policy "gizli_uye" on hikayeler    as restrictive for select to authenticated using (public.gorunur(uid));
drop policy if exists "gizli_uye" on hikaye_goren; create policy "gizli_uye" on hikaye_goren as restrictive for select to authenticated using (public.gorunur(uid));
drop policy if exists "gizli_uye" on oylar;        create policy "gizli_uye" on oylar        as restrictive for select to authenticated using (public.gorunur(uid));
drop policy if exists "gizli_uye" on katilim;      create policy "gizli_uye" on katilim      as restrictive for select to authenticated using (public.gorunur(uid));
drop policy if exists "gizli_uye" on tek_goren;    create policy "gizli_uye" on tek_goren    as restrictive for select to authenticated using (public.gorunur(uid));
drop policy if exists "gizli_uye" on aidat_odeme;  create policy "gizli_uye" on aidat_odeme  as restrictive for select to authenticated using (public.gorunur(uid));
drop policy if exists "gizli_uye" on chats;        create policy "gizli_uye" on chats        as restrictive for select to authenticated
  using (public.benim_rol() = 'kurucu' or not public.dm_gizli(id));

-- Gizli üye tepki bırakamaz
drop policy if exists "gizli_tepki" on tepkiler;
create policy "gizli_tepki" on tepkiler as restrictive for insert to authenticated with check (not public.ben_gizli());

-- Gizli üye özel mesajı sadece kurucuyla yazışabilir; grupta zaten yazamaz
create or replace function public.gonderebilir(c uuid) returns boolean language sql stable security definer set search_path=public as $$
  select case when ch.tip = 'dm' then (not public.ben_gizli()
                   or exists(select 1 from chat_uyeler cu join profiles p on p.id = cu.uid where cu.chat_id = c and p.rol = 'kurucu'))
              else public.yetkili('sohbet') or (not ch.kapali and not public.ben_gizli()
                   and not coalesce((select susturuldu from profiles where id = auth.uid()), true)) end
  from chats ch where ch.id = c $$;
