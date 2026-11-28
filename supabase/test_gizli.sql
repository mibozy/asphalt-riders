-- ASPHALT RIDERS · Gizli üye görünmezlik testi (her şeyi geri alır) · Made By : İbrahim Boz
do $$
declare A uuid := gen_random_uuid(); B uuid := gen_random_uuid(); C uuid := gen_random_uuid(); D uuid := gen_random_uuid();
  K uuid := (select id from profiles where rol='kurucu' limit 1); DAB uuid; DKB uuid; mA bigint; hA bigint; an bigint; et bigint; sonuc boolean; r text := E'\n';
begin
  insert into auth.users(id, instance_id, aud, role, email, raw_user_meta_data, created_at, updated_at) values
   (A,'00000000-0000-0000-0000-000000000000','authenticated','authenticated','zt_a@asphalt-riders.app','{"username":"zt_a","ad":"Test A"}',now(),now()),
   (B,'00000000-0000-0000-0000-000000000000','authenticated','authenticated','zt_b@asphalt-riders.app','{"username":"zt_b","ad":"Test B"}',now(),now()),
   (C,'00000000-0000-0000-0000-000000000000','authenticated','authenticated','zt_c@asphalt-riders.app','{"username":"zt_c","ad":"Test C"}',now(),now()),
   (D,'00000000-0000-0000-0000-000000000000','authenticated','authenticated','zt_d@asphalt-riders.app','{"username":"zt_d","ad":"Test D"}',now(),now());
  update profiles set onay=true where id in (A,B,C,D);
  update profiles set rol='yardimci', yetkiler='{"duyuru":true,"uye":true,"sohbet":true,"aidat":true}' where id=C;
  insert into chat_uyeler(chat_id,uid) values ('00000000-0000-0000-0000-000000000001',A),('00000000-0000-0000-0000-000000000001',B),('00000000-0000-0000-0000-000000000001',C),('00000000-0000-0000-0000-000000000001',D) on conflict do nothing;
  -- gizlenmeden önce yapılmış her şey
  insert into mesajlar(chat_id,gonderen,sifreli) values ('00000000-0000-0000-0000-000000000001',B,'{"v":0,"d":{"text":"gizli eski"}}');
  insert into mesajlar(chat_id,gonderen,sifreli) values ('00000000-0000-0000-0000-000000000001',A,'{"v":0,"d":{"text":"a"}}') returning id into mA;
  insert into tepkiler(mesaj_id,uid,emoji,chat_id) values (mA,B,'👍','00000000-0000-0000-0000-000000000001');
  insert into tek_goren(mesaj_id,uid) values (mA,B);
  insert into hikayeler(uid,yol) values (A, A::text||'/x.jpg') returning id into hA;
  insert into hikaye_goren(hikaye_id,uid) values (hA,B);
  insert into anketler(soru,secenekler,bitis,yazan) values ('s','["a","b"]',now()+interval '1 day',K) returning id into an;
  insert into oylar(anket_id,uid,secenek) values (an,B,0);
  insert into etkinlikler(baslik,tarih,saat,yer,yazan) values ('e',current_date+3,'10:00','y',K) returning id into et;
  insert into katilim(etkinlik_id,uid,durum) values (et,B,'evet');
  insert into aidat_odeme(uid,ay) values (B,'2026-11');
  insert into chats(tip,dm_key) values ('dm','zt:ab') returning id into DAB; insert into chat_uyeler(chat_id,uid) values (DAB,A),(DAB,B);
  insert into mesajlar(chat_id,gonderen,sifreli) values (DAB,A,'{"v":0,"d":{"text":"dm"}}');
  insert into chats(tip,dm_key) values ('dm','zt:kb') returning id into DKB; insert into chat_uyeler(chat_id,uid) values (DKB,K),(DKB,B);
  update profiles set gizli=true where id=B;
  
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from chat_uyeler where uid=$2$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ A grup üye listesinde gizliyi görmez (engellenmedi)' when sonuc then '✅ A grup üye listesinde gizliyi görmez' else '❌ A grup üye listesinde gizliyi görmez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ A grup üye listesinde gizliyi görmez (engellendi)' else '❌ A grup üye listesinde gizliyi görmez HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',C,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from chat_uyeler where uid=$2$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ Yönetici grup üye listesinde gizliyi görmez (engellenmedi)' when sonuc then '✅ Yönetici grup üye listesinde gizliyi görmez' else '❌ Yönetici grup üye listesinde gizliyi görmez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ Yönetici grup üye listesinde gizliyi görmez (engellendi)' else '❌ Yönetici grup üye listesinde gizliyi görmez HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',K,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)>=1 from chat_uyeler where uid=$2$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ Kurucu gizliyi üye listesinde görür (engellenmedi)' when sonuc then '✅ Kurucu gizliyi üye listesinde görür' else '❌ Kurucu gizliyi üye listesinde görür' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ Kurucu gizliyi üye listesinde görür (engellendi)' else '❌ Kurucu gizliyi üye listesinde görür HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from mesajlar where gonderen=$2$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ A gizlinin mesajını görmez (engellenmedi)' when sonuc then '✅ A gizlinin mesajını görmez' else '❌ A gizlinin mesajını görmez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ A gizlinin mesajını görmez (engellendi)' else '❌ A gizlinin mesajını görmez HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',C,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from mesajlar where gonderen=$2$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ Yönetici gizlinin mesajını görmez (engellenmedi)' when sonuc then '✅ Yönetici gizlinin mesajını görmez' else '❌ Yönetici gizlinin mesajını görmez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ Yönetici gizlinin mesajını görmez (engellendi)' else '❌ Yönetici gizlinin mesajını görmez HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',K,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)>=1 from mesajlar where gonderen=$2$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ Kurucu gizlinin mesajını görür (engellenmedi)' when sonuc then '✅ Kurucu gizlinin mesajını görür' else '❌ Kurucu gizlinin mesajını görür' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ Kurucu gizlinin mesajını görür (engellendi)' else '❌ Kurucu gizlinin mesajını görür HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from tepkiler where uid=$2$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ A gizlinin tepkisini görmez (engellenmedi)' when sonuc then '✅ A gizlinin tepkisini görmez' else '❌ A gizlinin tepkisini görmez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ A gizlinin tepkisini görmez (engellendi)' else '❌ A gizlinin tepkisini görmez HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from hikaye_goren where uid=$2$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ A hikaye görüntüleyenlerde gizliyi görmez (engellenmedi)' when sonuc then '✅ A hikaye görüntüleyenlerde gizliyi görmez' else '❌ A hikaye görüntüleyenlerde gizliyi görmez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ A hikaye görüntüleyenlerde gizliyi görmez (engellendi)' else '❌ A hikaye görüntüleyenlerde gizliyi görmez HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from oylar where uid=$2$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ A anket oyunda gizliyi görmez (engellenmedi)' when sonuc then '✅ A anket oyunda gizliyi görmez' else '❌ A anket oyunda gizliyi görmez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ A anket oyunda gizliyi görmez (engellendi)' else '❌ A anket oyunda gizliyi görmez HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from katilim where uid=$2$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ A etkinlik katılımında gizliyi görmez (engellenmedi)' when sonuc then '✅ A etkinlik katılımında gizliyi görmez' else '❌ A etkinlik katılımında gizliyi görmez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ A etkinlik katılımında gizliyi görmez (engellendi)' else '❌ A etkinlik katılımında gizliyi görmez HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from tek_goren where uid=$2$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ A tek seferlik açanlarda gizliyi görmez (engellenmedi)' when sonuc then '✅ A tek seferlik açanlarda gizliyi görmez' else '❌ A tek seferlik açanlarda gizliyi görmez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ A tek seferlik açanlarda gizliyi görmez (engellendi)' else '❌ A tek seferlik açanlarda gizliyi görmez HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',C,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from aidat_odeme where uid=$2$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ Aidat yetkilisi gizlinin ödemesini görmez (engellenmedi)' when sonuc then '✅ Aidat yetkilisi gizlinin ödemesini görmez' else '❌ Aidat yetkilisi gizlinin ödemesini görmez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ Aidat yetkilisi gizlinin ödemesini görmez (engellendi)' else '❌ Aidat yetkilisi gizlinin ödemesini görmez HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from chats where id=$6$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ A gizliyle eski özel sohbetini görmez (engellenmedi)' when sonuc then '✅ A gizliyle eski özel sohbetini görmez' else '❌ A gizliyle eski özel sohbetini görmez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ A gizliyle eski özel sohbetini görmez (engellendi)' else '❌ A gizliyle eski özel sohbetini görmez HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from chat_uyeler where chat_id=$6 and uid=$2$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ A eski özel sohbetteki gizli üyeyi görmez (engellenmedi)' when sonuc then '✅ A eski özel sohbetteki gizli üyeyi görmez' else '❌ A eski özel sohbetteki gizli üyeyi görmez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ A eski özel sohbetteki gizli üyeyi görmez (engellendi)' else '❌ A eski özel sohbetteki gizli üyeyi görmez HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',K,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=1 from chats where id=$7$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ Kurucu gizliyle özel sohbetini görür (engellenmedi)' when sonuc then '✅ Kurucu gizliyle özel sohbetini görür' else '❌ Kurucu gizliyle özel sohbetini görür' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ Kurucu gizliyle özel sohbetini görür (engellendi)' else '❌ Kurucu gizliyle özel sohbetini görür HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)>=1 from mesajlar where gonderen=$2$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ Gizli üye kendi mesajını görür (engellenmedi)' when sonuc then '✅ Gizli üye kendi mesajını görür' else '❌ Gizli üye kendi mesajını görür' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ Gizli üye kendi mesajını görür (engellendi)' else '❌ Gizli üye kendi mesajını görür HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)>=1 from mesajlar where chat_id='00000000-0000-0000-0000-000000000001' and gonderen=$1$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ Gizli üye grubu okur (engellenmedi)' when sonuc then '✅ Gizli üye grubu okur' else '❌ Gizli üye grubu okur' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ Gizli üye grubu okur (engellendi)' else '❌ Gizli üye grubu okur HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with i as (insert into mesajlar(chat_id,sifreli) values ($6,'{"v":0,"d":{"text":"x"}}') returning id) select count(*)>0 from i$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'hata'='hata' then '❌ Gizli üye A''ya özel mesaj yazamaz (engellenmedi)' when sonuc then '✅ Gizli üye A''ya özel mesaj yazamaz' else '❌ Gizli üye A''ya özel mesaj yazamaz' end || E'\n';
  exception when others then
    r := r || case when 'hata'='hata' then '✅ Gizli üye A''ya özel mesaj yazamaz (engellendi)' else '❌ Gizli üye A''ya özel mesaj yazamaz HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with i as (insert into mesajlar(chat_id,sifreli) values ($7,'{"v":0,"d":{"text":"x"}}') returning id) select count(*)=1 from i$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ Gizli üye kurucuya özel mesaj yazabilir (engellenmedi)' when sonuc then '✅ Gizli üye kurucuya özel mesaj yazabilir' else '❌ Gizli üye kurucuya özel mesaj yazabilir' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ Gizli üye kurucuya özel mesaj yazabilir (engellendi)' else '❌ Gizli üye kurucuya özel mesaj yazabilir HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$with i as (insert into tepkiler(mesaj_id,emoji,chat_id) values ((select max(id) from mesajlar where gonderen=$1),'👍','00000000-0000-0000-0000-000000000001') returning 1) select count(*)>0 from i$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'hata'='hata' then '❌ Gizli üye tepki bırakamaz (engellenmedi)' when sonuc then '✅ Gizli üye tepki bırakamaz' else '❌ Gizli üye tepki bırakamaz' end || E'\n';
  exception when others then
    r := r || case when 'hata'='hata' then '✅ Gizli üye tepki bırakamaz (engellendi)' else '❌ Gizli üye tepki bırakamaz HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=0 from profiles where id=$2$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ A gizlinin profilini görmez (engellenmedi)' when sonuc then '✅ A gizlinin profilini görmez' else '❌ A gizlinin profilini görmez' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ A gizlinin profilini görmez (engellendi)' else '❌ A gizlinin profilini görmez HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',A,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    execute $q$select count(*)=3 from chat_uyeler where chat_id='00000000-0000-0000-0000-000000000001' and uid in ($1,$2,$3,$4)$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when 'bool'='hata' then '❌ A grupta üye sayısında gizliyi saymaz (engellenmedi)' when sonuc then '✅ A grupta üye sayısında gizliyi saymaz' else '❌ A grupta üye sayısında gizliyi saymaz' end || E'\n';
  exception when others then
    r := r || case when 'bool'='hata' then '✅ A grupta üye sayısında gizliyi saymaz (engellendi)' else '❌ A grupta üye sayısında gizliyi saymaz HATA: '||sqlerrm end || E'\n';
  end;
  begin
    perform set_config('request.jwt.claims', json_build_object('sub',B,'role','authenticated')::text, true);
    perform set_config('role','authenticated', true);
    delete from chats where id=DKB;
    execute $q$select dm_ac($4) is not null$q$ into sonuc using A,B,C,K,D,DAB,DKB;
    perform set_config('role','postgres', true);
    r := r || case when sonuc then '✅ Gizli üye kurucuyla yeni özel sohbet başlatır' else '❌ Gizli üye kurucuyla yeni özel sohbet başlatır' end || E'\n';
  exception when others then r := r || '❌ Gizli üye kurucuyla yeni özel sohbet başlatır HATA: '||sqlerrm || E'\n';
  end;
  raise exception 'TEST_SONUC%', r;
end $$;