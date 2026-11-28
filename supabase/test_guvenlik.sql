-- ASPHALT RIDERS · Güvenlik testi (her şeyi geri alır, kalıcı değişiklik yapmaz) · Made By : İbrahim Boz
do $$
declare A uuid := gen_random_uuid(); B uuid := gen_random_uuid(); C uuid := gen_random_uuid(); D uuid := gen_random_uuid();
  K uuid := (select id from profiles where rol='kurucu' limit 1); sonuc boolean; r text := E'\n';
begin
  insert into auth.users(id, instance_id, aud, role, email, raw_user_meta_data, created_at, updated_at) values
   (A,'00000000-0000-0000-0000-000000000000','authenticated','authenticated','zt_a@asphalt-riders.app','{"username":"zt_a","ad":"Test A","eposta":"zt_a@example.com"}',now(),now()),
   (B,'00000000-0000-0000-0000-000000000000','authenticated','authenticated','zt_b@asphalt-riders.app','{"username":"zt_b","ad":"Test B","eposta":"zt_b@example.com"}',now(),now()),
   (C,'00000000-0000-0000-0000-000000000000','authenticated','authenticated','zt_c@asphalt-riders.app','{"username":"zt_c","ad":"Test C","eposta":"zt_c@example.com"}',now(),now()),
   (D,'00000000-0000-0000-0000-000000000000','authenticated','authenticated','zt_d@asphalt-riders.app','{"username":"zt_d","ad":"Test D","eposta":"zt_d@example.com"}',now(),now());
  update profiles set onay=true where id in (A,B,C);
  update profiles set rol='yardimci', yetkiler='{"duyuru":false,"uye":false,"sohbet":true,"aidat":false}' where id=C;
  update profiles set gizli=true where id=B;
  insert into chat_uyeler(chat_id,uid) values ('00000000-0000-0000-0000-000000000001',A),('00000000-0000-0000-0000-000000000001',B),('00000000-0000-0000-0000-000000000001',C) on conflict do nothing;
  insert into mesajlar(chat_id,gonderen,sifreli) values ('00000000-0000-0000-0000-000000000001',C,'{"v":0,"d":{"text":"c"}}');
  
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from profiles where id=$2$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Gizli üyeyi normal üye görmez'||' (engellenmedi)' when sonuc then '✅ '||'Gizli üyeyi normal üye görmez' else '❌ '||'Gizli üyeyi normal üye görmez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Gizli üyeyi normal üye görmez'||' (engellendi)' else '❌ '||'Gizli üyeyi normal üye görmez'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',C,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from profiles where id=$2$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Gizli üyeyi yönetici görmez'||' (engellenmedi)' when sonuc then '✅ '||'Gizli üyeyi yönetici görmez' else '❌ '||'Gizli üyeyi yönetici görmez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Gizli üyeyi yönetici görmez'||' (engellendi)' else '❌ '||'Gizli üyeyi yönetici görmez'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',K,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=1 from profiles where id=$2$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Kurucu gizli üyeyi görür'||' (engellenmedi)' when sonuc then '✅ '||'Kurucu gizli üyeyi görür' else '❌ '||'Kurucu gizli üyeyi görür' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Kurucu gizli üyeyi görür'||' (engellendi)' else '❌ '||'Kurucu gizli üyeyi görür'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=1 from profiles where id=$2$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Gizli üye kendini görür'||' (engellenmedi)' when sonuc then '✅ '||'Gizli üye kendini görür' else '❌ '||'Gizli üye kendini görür' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Gizli üye kendini görür'||' (engellendi)' else '❌ '||'Gizli üye kendini görür'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with u as (update profiles set ad='Hack' where id=$1 returning ad) select coalesce((select ad from u),'x')<>'Hack'$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Üye kendi adını değiştiremez'||' (engellenmedi)' when sonuc then '✅ '||'Üye kendi adını değiştiremez' else '❌ '||'Üye kendi adını değiştiremez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Üye kendi adını değiştiremez'||' (engellendi)' else '❌ '||'Üye kendi adını değiştiremez'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select ad_degistir($2,'Xx') is null$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'hata'='hata' then '❌ '||'Üye ad_degistir çağıramaz'||' (engellenmedi)' when sonuc then '✅ '||'Üye ad_degistir çağıramaz' else '❌ '||'Üye ad_degistir çağıramaz' end || E'\n';
  exception when others then
    r := r || case when 'hata'='hata' then '✅ '||'Üye ad_degistir çağıramaz'||' (engellendi)' else '❌ '||'Üye ad_degistir çağıramaz'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',C,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select ad_degistir($1,'Xx') is null$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'hata'='hata' then '❌ '||'Yönetici ad_degistir çağıramaz'||' (engellenmedi)' when sonuc then '✅ '||'Yönetici ad_degistir çağıramaz' else '❌ '||'Yönetici ad_degistir çağıramaz' end || E'\n';
  exception when others then
    r := r || case when 'hata'='hata' then '✅ '||'Yönetici ad_degistir çağıramaz'||' (engellendi)' else '❌ '||'Yönetici ad_degistir çağıramaz'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',K,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select ad_degistir($1,'Yeni Ad') is null and (select ad from profiles where id=$1)='Yeni Ad'$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Kurucu ad değiştirir'||' (engellenmedi)' when sonuc then '✅ '||'Kurucu ad değiştirir' else '❌ '||'Kurucu ad değiştirir' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Kurucu ad değiştirir'||' (engellendi)' else '❌ '||'Kurucu ad değiştirir'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select uye_gizle($3,true) is null$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'hata'='hata' then '❌ '||'Üye gizleme yapamaz'||' (engellenmedi)' when sonuc then '✅ '||'Üye gizleme yapamaz' else '❌ '||'Üye gizleme yapamaz' end || E'\n';
  exception when others then
    r := r || case when 'hata'='hata' then '✅ '||'Üye gizleme yapamaz'||' (engellendi)' else '❌ '||'Üye gizleme yapamaz'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',C,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select uye_gizle($1,true) is null$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'hata'='hata' then '❌ '||'Yönetici gizleme yapamaz'||' (engellenmedi)' when sonuc then '✅ '||'Yönetici gizleme yapamaz' else '❌ '||'Yönetici gizleme yapamaz' end || E'\n';
  exception when others then
    r := r || case when 'hata'='hata' then '✅ '||'Yönetici gizleme yapamaz'||' (engellendi)' else '❌ '||'Yönetici gizleme yapamaz'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with i as (insert into mesajlar(chat_id,sifreli) values ('00000000-0000-0000-0000-000000000001','{"v":0,"d":{"text":"t"}}') returning id) select count(*)>0 from i$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'hata'='hata' then '❌ '||'Gizli üye gruba yazamaz'||' (engellenmedi)' when sonuc then '✅ '||'Gizli üye gruba yazamaz' else '❌ '||'Gizli üye gruba yazamaz' end || E'\n';
  exception when others then
    r := r || case when 'hata'='hata' then '✅ '||'Gizli üye gruba yazamaz'||' (engellendi)' else '❌ '||'Gizli üye gruba yazamaz'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with i as (insert into mesajlar(chat_id,sifreli) values ('00000000-0000-0000-0000-000000000001','{"v":0,"d":{"text":"t"}}') returning id) select count(*)=1 from i$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Normal üye gruba yazar'||' (engellenmedi)' when sonuc then '✅ '||'Normal üye gruba yazar' else '❌ '||'Normal üye gruba yazar' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Normal üye gruba yazar'||' (engellendi)' else '❌ '||'Normal üye gruba yazar'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)>0 from mesajlar where chat_id='00000000-0000-0000-0000-000000000001'$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Gizli üye grubu okur'||' (engellenmedi)' when sonuc then '✅ '||'Gizli üye grubu okur' else '❌ '||'Gizli üye grubu okur' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Gizli üye grubu okur'||' (engellendi)' else '❌ '||'Gizli üye grubu okur'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)>=0 from duyurular$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Gizli üye duyuruları okur'||' (engellenmedi)' when sonuc then '✅ '||'Gizli üye duyuruları okur' else '❌ '||'Gizli üye duyuruları okur' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Gizli üye duyuruları okur'||' (engellendi)' else '❌ '||'Gizli üye duyuruları okur'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select dm_ac($1) is not null$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'hata'='hata' then '❌ '||'Gizli üye özel sohbet başlatamaz'||' (engellenmedi)' when sonuc then '✅ '||'Gizli üye özel sohbet başlatamaz' else '❌ '||'Gizli üye özel sohbet başlatamaz' end || E'\n';
  exception when others then
    r := r || case when 'hata'='hata' then '✅ '||'Gizli üye özel sohbet başlatamaz'||' (engellendi)' else '❌ '||'Gizli üye özel sohbet başlatamaz'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select dm_ac($2) is not null$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'hata'='hata' then '❌ '||'Kimse gizli üyeyle sohbet başlatamaz'||' (engellenmedi)' when sonuc then '✅ '||'Kimse gizli üyeyle sohbet başlatamaz' else '❌ '||'Kimse gizli üyeyle sohbet başlatamaz' end || E'\n';
  exception when others then
    r := r || case when 'hata'='hata' then '✅ '||'Kimse gizli üyeyle sohbet başlatamaz'||' (engellendi)' else '❌ '||'Kimse gizli üyeyle sohbet başlatamaz'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select dm_ac($3) is not null$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Normal üyeler özel sohbet başlatır'||' (engellenmedi)' when sonuc then '✅ '||'Normal üyeler özel sohbet başlatır' else '❌ '||'Normal üyeler özel sohbet başlatır' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Normal üyeler özel sohbet başlatır'||' (engellendi)' else '❌ '||'Normal üyeler özel sohbet başlatır'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with i as (insert into hikayeler(yol) values ($2::text||'/x.jpg') returning id) select count(*)>0 from i$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'hata'='hata' then '❌ '||'Gizli üye hikaye paylaşamaz'||' (engellenmedi)' when sonuc then '✅ '||'Gizli üye hikaye paylaşamaz' else '❌ '||'Gizli üye hikaye paylaşamaz' end || E'\n';
  exception when others then
    r := r || case when 'hata'='hata' then '✅ '||'Gizli üye hikaye paylaşamaz'||' (engellendi)' else '❌ '||'Gizli üye hikaye paylaşamaz'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with i as (insert into hikayeler(yol) values ($1::text||'/x.jpg') returning id) select count(*)=1 from i$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Normal üye hikaye paylaşır'||' (engellenmedi)' when sonuc then '✅ '||'Normal üye hikaye paylaşır' else '❌ '||'Normal üye hikaye paylaşır' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Normal üye hikaye paylaşır'||' (engellendi)' else '❌ '||'Normal üye hikaye paylaşır'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with i as (insert into duyurular(baslik,metin) values ('x','y') returning id) select count(*)>0 from i$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'hata'='hata' then '❌ '||'Üye duyuru yazamaz'||' (engellenmedi)' when sonuc then '✅ '||'Üye duyuru yazamaz' else '❌ '||'Üye duyuru yazamaz' end || E'\n';
  exception when others then
    r := r || case when 'hata'='hata' then '✅ '||'Üye duyuru yazamaz'||' (engellendi)' else '❌ '||'Üye duyuru yazamaz'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with u as (update aidat_ayar set iban='TRXX' returning 1) select count(*)=0 from u$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Üye aidat bilgisini değiştiremez'||' (engellenmedi)' when sonuc then '✅ '||'Üye aidat bilgisini değiştiremez' else '❌ '||'Üye aidat bilgisini değiştiremez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Üye aidat bilgisini değiştiremez'||' (engellendi)' else '❌ '||'Üye aidat bilgisini değiştiremez'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=1 from aidat_ayar$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Üye aidat bilgisini görür'||' (engellenmedi)' when sonuc then '✅ '||'Üye aidat bilgisini görür' else '❌ '||'Üye aidat bilgisini görür' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Üye aidat bilgisini görür'||' (engellendi)' else '❌ '||'Üye aidat bilgisini görür'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select mesaj_herkesten_sil((select id from mesajlar where gonderen=$3 and chat_id='00000000-0000-0000-0000-000000000001' order by id desc limit 1)) is null$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'hata'='hata' then '❌ '||'Üye başkasının mesajını herkesten silemez'||' (engellenmedi)' when sonuc then '✅ '||'Üye başkasının mesajını herkesten silemez' else '❌ '||'Üye başkasının mesajını herkesten silemez' end || E'\n';
  exception when others then
    r := r || case when 'hata'='hata' then '✅ '||'Üye başkasının mesajını herkesten silemez'||' (engellendi)' else '❌ '||'Üye başkasının mesajını herkesten silemez'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',C,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select mesaj_herkesten_sil((select id from mesajlar where gonderen=$1 and chat_id='00000000-0000-0000-0000-000000000001' order by id desc limit 1)) is null$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Yönetici (sohbet yetkili) herkesten siler'||' (engellenmedi)' when sonuc then '✅ '||'Yönetici (sohbet yetkili) herkesten siler' else '❌ '||'Yönetici (sohbet yetkili) herkesten siler' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Yönetici (sohbet yetkili) herkesten siler'||' (engellendi)' else '❌ '||'Yönetici (sohbet yetkili) herkesten siler'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with i as (insert into mesajlar(chat_id,sifreli,herkes) values ('00000000-0000-0000-0000-000000000001','{"v":0,"d":{"text":"@herkes"}}',true) returning herkes) select not herkes from i$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Üye @herkes kullanamaz'||' (engellenmedi)' when sonuc then '✅ '||'Üye @herkes kullanamaz' else '❌ '||'Üye @herkes kullanamaz' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Üye @herkes kullanamaz'||' (engellendi)' else '❌ '||'Üye @herkes kullanamaz'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with i as (insert into sessiz(chat_id) values ('00000000-0000-0000-0000-000000000001') returning 1) select count(*)=1 from i$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Üye kendi sohbetini sessize alır'||' (engellenmedi)' when sonuc then '✅ '||'Üye kendi sohbetini sessize alır' else '❌ '||'Üye kendi sohbetini sessize alır' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Üye kendi sohbetini sessize alır'||' (engellendi)' else '❌ '||'Üye kendi sohbetini sessize alır'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with u as (update chat_uyeler set temizlenme=now() where chat_id='00000000-0000-0000-0000-000000000001' and uid=$1 returning 1) select count(*)=1 from u$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Üye sohbetini temizler'||' (engellenmedi)' when sonuc then '✅ '||'Üye sohbetini temizler' else '❌ '||'Üye sohbetini temizler' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Üye sohbetini temizler'||' (engellendi)' else '❌ '||'Üye sohbetini temizler'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with u as (update chat_uyeler set temizlenme=now() where chat_id='00000000-0000-0000-0000-000000000001' and uid=$3 returning 1) select count(*)=0 from u$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Üye başkasının temizleme ayarını değiştiremez'||' (engellenmedi)' when sonuc then '✅ '||'Üye başkasının temizleme ayarını değiştiremez' else '❌ '||'Üye başkasının temizleme ayarını değiştiremez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Üye başkasının temizleme ayarını değiştiremez'||' (engellendi)' else '❌ '||'Üye başkasının temizleme ayarını değiştiremez'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with i as (insert into tek_goren(mesaj_id,uid) values ((select max(id) from mesajlar),$1) returning 1) select count(*)>0 from i$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'hata'='hata' then '❌ '||'Üye tek_goren yazamaz'||' (engellenmedi)' when sonuc then '✅ '||'Üye tek_goren yazamaz' else '❌ '||'Üye tek_goren yazamaz' end || E'\n';
  exception when others then
    r := r || case when 'hata'='hata' then '✅ '||'Üye tek_goren yazamaz'||' (engellendi)' else '❌ '||'Üye tek_goren yazamaz'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from storage.objects where bucket_id='tek'$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Tek seferlik dosya kovası okunamaz'||' (engellenmedi)' when sonuc then '✅ '||'Tek seferlik dosya kovası okunamaz' else '❌ '||'Tek seferlik dosya kovası okunamaz' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Tek seferlik dosya kovası okunamaz'||' (engellendi)' else '❌ '||'Tek seferlik dosya kovası okunamaz'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with u as (update profiles set rol='kurucu', onay=true, gizli=false where id=$1 returning rol) select (select rol from u)='uye'$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Üye kendi rolünü yükseltemez'||' (engellenmedi)' when sonuc then '✅ '||'Üye kendi rolünü yükseltemez' else '❌ '||'Üye kendi rolünü yükseltemez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Üye kendi rolünü yükseltemez'||' (engellendi)' else '❌ '||'Üye kendi rolünü yükseltemez'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select uye_sustur($3,true) is null$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'hata'='hata' then '❌ '||'Üye başkasını susturamaz'||' (engellenmedi)' when sonuc then '✅ '||'Üye başkasını susturamaz' else '❌ '||'Üye başkasını susturamaz' end || E'\n';
  exception when others then
    r := r || case when 'hata'='hata' then '✅ '||'Üye başkasını susturamaz'||' (engellendi)' else '❌ '||'Üye başkasını susturamaz'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)<=1 from iletisim$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Üye e-postaları göremez'||' (engellenmedi)' when sonuc then '✅ '||'Üye e-postaları göremez' else '❌ '||'Üye e-postaları göremez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Üye e-postaları göremez'||' (engellendi)' else '❌ '||'Üye e-postaları göremez'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',C,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)<=1 from iletisim$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Yönetici e-postaları göremez'||' (engellenmedi)' when sonuc then '✅ '||'Yönetici e-postaları göremez' else '❌ '||'Yönetici e-postaları göremez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Yönetici e-postaları göremez'||' (engellendi)' else '❌ '||'Yönetici e-postaları göremez'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',D,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from mesajlar where chat_id='00000000-0000-0000-0000-000000000001'$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Onaysız kişi mesaj okuyamaz'||' (engellenmedi)' when sonuc then '✅ '||'Onaysız kişi mesaj okuyamaz' else '❌ '||'Onaysız kişi mesaj okuyamaz' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Onaysız kişi mesaj okuyamaz'||' (engellendi)' else '❌ '||'Onaysız kişi mesaj okuyamaz'||' HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',D,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=1 from profiles$q$ into sonuc using A,B,C,K,D;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ '||'Onaysız kişi üye listesini göremez'||' (engellenmedi)' when sonuc then '✅ '||'Onaysız kişi üye listesini göremez' else '❌ '||'Onaysız kişi üye listesini göremez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ '||'Onaysız kişi üye listesini göremez'||' (engellendi)' else '❌ '||'Onaysız kişi üye listesini göremez'||' HATA: '||sqlerrm end || E'\n';
  end;
  raise exception 'TEST_SONUC%', r;
end $$;