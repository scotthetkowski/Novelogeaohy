-- Execute against the migrated test/project database. Fixtures are rolled back.
begin;
insert into auth.users(id,email) values
 ('f0300000-0000-4000-8000-000000000001','forum-fixture-one@example.invalid'),
 ('f0300000-0000-4000-8000-000000000002','forum-fixture-two@example.invalid');
insert into public.collector_profiles(user_id,username,display_name,profile_public,shelf_public) values
 ('f0300000-0000-4000-8000-000000000001','forum_fixture_one','forum_fixture_one',false,false),
 ('f0300000-0000-4000-8000-000000000002','forum_fixture_two','forum_fixture_two',false,false);
set local role authenticated;
select set_config('request.jwt.claim.sub','f0300000-0000-4000-8000-000000000001',true);
select set_config('request.jwt.claims','{"sub":"f0300000-0000-4000-8000-000000000001","role":"authenticated"}',true);
do $$
declare t uuid; n int;
begin
  begin
    insert into public.forum_topics(author_username,category,title,body) values ('forum_fixture_two','General Discussion','Forged name','Not allowed');
    raise exception 'FAIL: impersonation';
  exception when foreign_key_violation then null; end;
  insert into public.forum_topics(author_username,category,title,body)
    values('forum_fixture_one','General Discussion','Fixture topic','Private profile can post') returning id into t;
  perform set_config('forum.test_topic',t::text,true);
  begin
    insert into public.forum_topics(author_username,category,title,body) values('forum_fixture_one','General Discussion','Spam topic','Too soon');
    raise exception 'FAIL: rate limit';
  exception when raise_exception then
    if sqlerrm not like 'Posting limit reached%' then raise; end if;
  end;
  update public.forum_topics set body='Edited topic' where id=t;
  get diagnostics n=row_count;if n<>1 then raise exception 'FAIL: own topic edit';end if;
  if not exists(select 1 from public.forum_topics where id=t and edited_at is not null) then raise exception 'FAIL: edit timestamp';end if;
  begin
    update public.forum_topics set locked=true where id=t;
    raise exception 'FAIL: non-admin locking';
  exception when insufficient_privilege then null;end;
end $$;
reset role;
set local role anon;
select set_config('request.jwt.claim.sub','',true);
select set_config('request.jwt.claims','{"role":"anon"}',true);
do $$
begin
  if not exists(select 1 from public.forum_topics where id=current_setting('forum.test_topic')::uuid and author_username='forum_fixture_one') then raise exception 'FAIL: guests cannot read';end if;
  if exists(select 1 from public.collector_profiles where username='forum_fixture_one') then raise exception 'FAIL: private profile exposed';end if;
  begin
    perform author_id from public.forum_topics;
    raise exception 'FAIL: private author ID exposed';
  exception when insufficient_privilege then null;end;
  begin
    insert into public.forum_topics(author_username,category,title,body) values('forum_fixture_one','General Discussion','Guest attack','Not allowed');
    raise exception 'FAIL: guest write';
  exception when insufficient_privilege then null;end;
end $$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','f0300000-0000-4000-8000-000000000002',true);
select set_config('request.jwt.claims','{"sub":"f0300000-0000-4000-8000-000000000002","role":"authenticated"}',true);
do $$
declare t uuid:=current_setting('forum.test_topic')::uuid; r uuid; n int;
begin
  update public.forum_topics set title='Stolen' where id=t;
  get diagnostics n=row_count;if n<>0 then raise exception 'FAIL: non-owner edit';end if;
  insert into public.forum_replies(topic_id,author_username,body) values(t,'forum_fixture_two','Fixture reply') returning id into r;
  perform set_config('forum.test_reply',r::text,true);
  update public.forum_replies set body='Edited reply' where id=r;
  get diagnostics n=row_count;if n<>1 then raise exception 'FAIL: own reply edit';end if;
end $$;
reset role;
update novelography_forum_internal.post_limits set last_action=now()-interval '10 seconds' where user_id='f0300000-0000-4000-8000-000000000001';
set local role authenticated;
select set_config('request.jwt.claim.sub','f0300000-0000-4000-8000-000000000001',true);
select set_config('request.jwt.claims','{"sub":"f0300000-0000-4000-8000-000000000001","role":"authenticated"}',true);
do $$
declare t uuid:=current_setting('forum.test_topic')::uuid; r uuid:=current_setting('forum.test_reply')::uuid; n int;
begin
  delete from public.forum_replies where id=r;
  get diagnostics n=row_count;if n<>0 then raise exception 'FAIL: non-owner delete reply';end if;
  insert into public.forum_reports(topic_id,reply_id,reason) values(t,r,'Fixture report');
  begin
    perform reason from public.forum_reports;
    raise exception 'FAIL: reports readable to members';
  exception when insufficient_privilege then null;end;
end $$;
reset role;
update public.forum_topics set locked=true where id=current_setting('forum.test_topic')::uuid;
update novelography_forum_internal.post_limits set last_action=now()-interval '10 seconds' where user_id='f0300000-0000-4000-8000-000000000002';
set local role authenticated;
select set_config('request.jwt.claim.sub','f0300000-0000-4000-8000-000000000002',true);
select set_config('request.jwt.claims','{"sub":"f0300000-0000-4000-8000-000000000002","role":"authenticated"}',true);
do $$
begin
  begin
    insert into public.forum_replies(topic_id,author_username,body) values(current_setting('forum.test_topic')::uuid,'forum_fixture_two','Locked topic');
    raise exception 'FAIL: posting to locked topic';
  exception when insufficient_privilege then null;end;
end $$;
reset role;
update public.collector_profiles set username='forum_fixture_renamed' where user_id='f0300000-0000-4000-8000-000000000001';
do $$
begin
  if not exists(select 1 from public.forum_topics where id=current_setting('forum.test_topic')::uuid and author_username='forum_fixture_renamed') then raise exception 'FAIL: username rename cascade';end if;
  if not exists(select 1 from public.forum_reports where topic_id=current_setting('forum.test_topic')::uuid and status='pending') then raise exception 'FAIL: moderator cannot read report';end if;
end $$;
set local role anon;
select set_config('request.jwt.claim.sub','',true);
select set_config('request.jwt.claims','{"role":"anon"}',true);
do $$
begin
  if not exists(select 1 from public.forum_reply_counts where topic_id=current_setting('forum.test_topic')::uuid and reply_count=1) then raise exception 'FAIL: public reply count';end if;
end $$;
reset role;
update public.forum_topics set hidden=true where id=current_setting('forum.test_topic')::uuid;
set local role anon;
select set_config('request.jwt.claim.sub','',true);
select set_config('request.jwt.claims','{"role":"anon"}',true);
do $$
begin
  if exists(select 1 from public.forum_topics where id=current_setting('forum.test_topic')::uuid) or exists(select 1 from public.forum_replies where topic_id=current_setting('forum.test_topic')::uuid) or exists(select 1 from public.forum_reply_counts where topic_id=current_setting('forum.test_topic')::uuid) then raise exception 'FAIL: hidden topic or its replies readable';end if;
end $$;
reset role;
rollback;
select 'PASS: forum ownership, privacy, guest read/no write, identity, rate limit, reports, locks, rename and moderation' as result;
