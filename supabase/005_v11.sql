-- ASPHALT RIDERS · v11: Tek seferlik fotoğraf · Made By : İbrahim Boz
insert into storage.buckets (id, name, public) values ('tek', 'tek', false) on conflict do nothing;
-- Yükleme ve silme: herkes kendi klasörüne. OKUMA YOK: sadece sunucu fonksiyonu 60 sn'lik tek kullanımlık link verir.
drop policy if exists "medya yukle" on storage.objects;
drop policy if exists "medya sil" on storage.objects;
create policy "medya yukle" on storage.objects for insert to authenticated with check (bucket_id in ('medya','hikaye','avatar','tek') and public.onayli() and (storage.foldername(name))[1] = auth.uid()::text);
create policy "medya sil" on storage.objects for delete to authenticated using (bucket_id in ('medya','hikaye','avatar','tek') and (storage.foldername(name))[1] = auth.uid()::text);

alter table mesajlar add column if not exists medya_silindi boolean not null default false;

create table if not exists public.tek_goren (
  mesaj_id bigint references mesajlar on delete cascade,
  uid uuid references profiles on delete cascade,
  created_at timestamptz default now(),
  primary key (mesaj_id, uid)
);
alter table tek_goren enable row level security;
drop policy if exists "oku" on tek_goren;
create policy "oku" on tek_goren for select to authenticated
  using (exists (select 1 from mesajlar m where m.id = mesaj_id and public.chat_uyesi(m.chat_id)));
-- yazma sadece sunucu fonksiyonundan (kullanıcıya yazma izni yok)
alter publication supabase_realtime add table tek_goren;

-- Kullanıcı medya_silindi bilgisini değiştiremez
create or replace function public.mesaj_koru() returns trigger language plpgsql as $$
begin
  if current_user = 'authenticated' then
    if old.silindi then raise exception 'Silinmiş mesaj değiştirilemez'; end if;
    new.chat_id := old.chat_id; new.gonderen := old.gonderen; new.created_at := old.created_at;
    new.yanit := old.yanit; new.bahsedilen := old.bahsedilen; new.silindi := false; new.medya_silindi := old.medya_silindi;
  end if;
  return new;
end $$;
