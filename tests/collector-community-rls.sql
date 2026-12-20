do $test$
declare
  a uuid := gen_random_uuid();
  b uuid := gen_random_uuid();
  n integer;
begin
  begin
    insert into auth.users(id,aud,role) values(a,'authenticated','authenticated'),(b,'authenticated','authenticated');
    insert into public.collector_profiles(user_id,username,display_name,profile_public,shelf_public,wants_public,showcase_public)
      values(a,'test_'||left(replace(a::text,'-',''),18),'x',false,false,false,false),
            (b,'test_'||left(replace(b::text,'-',''),18),'x',true,true,true,true);
    perform set_config('request.jwt.claim.sub',a::text,true);
    perform set_config('request.jwt.claims',json_build_object('sub',a::text,'role','authenticated')::text,true);
    execute 'set local role authenticated';
    insert into public.collector_wants(user_id,book_id,edition) values(a,'Testing::Private title','Private edition');
    insert into public.collector_showcases(user_id,title,photo) values(a,'Private photo','data:image/jpeg;base64,AA==');
    insert into public.collector_contributions(user_id,kind,title,details) values(a,'Correction','Private submission','Test');
    insert into public.collector_follows(follower_id,followed_id) values(a,b);
    select count(*) into n from public.collector_wants where user_id=a;
    if n<>1 then raise exception 'Owner want visibility failed'; end if;
    begin
      update public.collector_contributions set status='accepted' where user_id=a;
      raise exception 'Owner unexpectedly changed moderation status';
    exception when insufficient_privilege then null; end;
    execute 'reset role';
    perform set_config('request.jwt.claim.sub',b::text,true);
    perform set_config('request.jwt.claims',json_build_object('sub',b::text,'role','authenticated')::text,true);
    execute 'set local role authenticated';
    insert into public.collector_wants(user_id,book_id) values(b,'Testing::Public wanted title');
    insert into public.collector_showcases(user_id,title,photo) values(b,'Public photo','data:image/jpeg;base64,AA==');
    insert into public.bookshelves(user_id,book_id,owned,format,notes) values(b,'Testing::Public owned title',true,'Hardcover','Never shared');
    select public.publish_collector_shelf() into n;
    if n<>1 then raise exception 'Snapshot publication failed'; end if;
    select count(*) into n from public.shared_shelves where user_id=b and format_counts->>'Hardcover'='1';
    if n<>1 then raise exception 'Format statistics failed'; end if;
    select count(*) into n from public.collector_wants where user_id=a;
    if n<>0 then raise exception 'Other user read private wants'; end if;
    select count(*) into n from public.collector_follows where follower_id=a;
    if n<>0 then raise exception 'Other user read private following'; end if;
    select count(*) into n from public.collector_contributions where user_id=a;
    if n<>0 then raise exception 'Other user read submissions'; end if;
    begin
      insert into public.collector_wants(user_id,book_id) values(a,'Testing::Unauthorized');
      raise exception 'Cross account write succeeded';
    exception when insufficient_privilege then null; end;
    execute 'reset role';
    perform set_config('request.jwt.claim.sub','',true);
    perform set_config('request.jwt.claims','{"role":"anon"}',true);
    execute 'set local role anon';
    select count(*) into n from public.collector_profiles where user_id in(a,b);
    if n<>1 then raise exception 'Guest saw private profile or missed public profile'; end if;
    select count(*) into n from public.collector_wants where user_id in(a,b);
    if n<>1 then raise exception 'Guest want privacy failed'; end if;
    select count(*) into n from public.collector_showcases where user_id in(a,b);
    if n<>1 then raise exception 'Guest photo privacy failed'; end if;
    select count(*) into n from public.shared_shelves where user_id=b and book_ids=array['Testing::Public owned title'];
    if n<>1 then raise exception 'Guest shelf snapshot read failed'; end if;
    begin
      perform 1 from public.bookshelves limit 1;
      raise exception 'Guest could read private bookshelf';
    exception when insufficient_privilege then null; end;
    begin
      perform 1 from public.collector_contributions limit 1;
      raise exception 'Guest could read contributions';
    exception when insufficient_privilege then null; end;
    execute 'reset role';
    raise sqlstate 'P9999' using message='Rollback all verification fixtures';
  exception when sqlstate 'P9999' then null; end;
end;
$test$;
select 'PASS: owner writes, public-only reads, moderation permissions, private following and explicit snapshot publication' as result;
