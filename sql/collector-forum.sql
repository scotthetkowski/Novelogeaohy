-- Novelography Collector Forum: additive, no modifications to existing account/shelf rows.
-- The composite foreign keys tie the public handle to the authenticated collector;
-- renaming a username updates existing posts, without exposing account UUIDs.
create table public.forum_topics (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null default auth.uid(),
  author_username text not null,
  category text not null check (category in ('General Discussion','Vintage Paperbacks','First Editions & Identification','Rare Finds & Collections','Authors & Books','Catalog Suggestions')),
  title text not null check (char_length(btrim(title)) between 3 and 160),
  body text not null check (char_length(btrim(body)) between 1 and 8000),
  created_at timestamptz not null default now(),
  edited_at timestamptz,
  hidden boolean not null default false,
  locked boolean not null default false,
  foreign key (author_id,author_username) references public.collector_profiles(user_id,username) on update cascade on delete cascade
);
create index forum_topics_author on public.forum_topics(author_id,author_username);
create index forum_topics_recent on public.forum_topics(created_at desc,id) where not hidden;
create index forum_topics_category_recent on public.forum_topics(category,created_at desc,id) where not hidden;
create table public.forum_replies (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references public.forum_topics(id) on delete cascade,
  author_id uuid not null default auth.uid(),
  author_username text not null,
  body text not null check (char_length(btrim(body)) between 1 and 8000),
  created_at timestamptz not null default now(),
  edited_at timestamptz,
  hidden boolean not null default false,
  foreign key (author_id,author_username) references public.collector_profiles(user_id,username) on update cascade on delete cascade,
  unique (topic_id,id)
);
create index forum_replies_author on public.forum_replies(author_id,author_username);
create index forum_replies_topic_recent on public.forum_replies(topic_id,created_at,id) where not hidden;
create table public.forum_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  topic_id uuid not null references public.forum_topics(id) on delete cascade,
  reply_id uuid,
  reason text not null check (char_length(btrim(reason)) between 1 and 1000),
  status text not null default 'pending' check(status in ('pending','reviewed')),
  created_at timestamptz not null default now(),
  foreign key(topic_id,reply_id) references public.forum_replies(topic_id,id) on delete cascade
);
create unique index forum_reports_once_topic on public.forum_reports(reporter_id,topic_id) where reply_id is null;
create unique index forum_reports_once_reply on public.forum_reports(reporter_id,reply_id) where reply_id is not null;
create index forum_reports_topic_reply on public.forum_reports(topic_id,reply_id);
create index forum_reports_reporter on public.forum_reports(reporter_id);
create index forum_reports_pending on public.forum_reports(created_at) where status='pending';

alter table public.forum_topics enable row level security;
alter table public.forum_replies enable row level security;
alter table public.forum_reports enable row level security;

-- Revoke automatic table-level grants; only expose public post fields.
revoke all on public.forum_topics, public.forum_replies, public.forum_reports from public, anon, authenticated;
grant select(id,author_username,category,title,body,created_at,edited_at,locked) on public.forum_topics to anon, authenticated;
grant select(id,topic_id,author_username,body,created_at,edited_at) on public.forum_replies to anon, authenticated;
grant insert(author_username,category,title,body), update(title,body) on public.forum_topics to authenticated;
grant insert(topic_id,author_username,body), update(body), delete on public.forum_replies to authenticated;
grant insert(topic_id,reply_id,reason) on public.forum_reports to authenticated;
grant all on public.forum_topics, public.forum_replies, public.forum_reports to service_role;

create policy forum_topics_read on public.forum_topics for select to anon,authenticated using (not hidden);
create policy forum_topics_create on public.forum_topics for insert to authenticated with check (
  author_id=(select auth.uid()) and not hidden and not locked
  and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false)
);
create policy forum_topics_edit on public.forum_topics for update to authenticated
  using (author_id=(select auth.uid()) and not hidden and not locked)
  with check (author_id=(select auth.uid()) and not hidden and not locked);
create policy forum_replies_read on public.forum_replies for select to anon,authenticated using (
  not hidden and exists(select 1 from public.forum_topics t where t.id=topic_id)
);
create policy forum_replies_create on public.forum_replies for insert to authenticated with check (
  author_id=(select auth.uid()) and not hidden
  and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false)
  and exists(select 1 from public.forum_topics t where t.id=topic_id and not t.locked)
);
create policy forum_replies_edit on public.forum_replies for update to authenticated using (
  author_id=(select auth.uid()) and not hidden
  and exists(select 1 from public.forum_topics t where t.id=topic_id and not t.locked)
) with check (
  author_id=(select auth.uid()) and not hidden
  and exists(select 1 from public.forum_topics t where t.id=topic_id and not t.locked)
);
create policy forum_replies_remove on public.forum_replies for delete to authenticated using (
  author_id=(select auth.uid()) and not hidden
  and exists(select 1 from public.forum_topics t where t.id=topic_id)
);
create policy forum_reports_create on public.forum_reports for insert to authenticated with check (
  reporter_id=(select auth.uid()) and status='pending'
  and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false)
  and exists(select 1 from public.forum_topics t where t.id=topic_id)
  and (reply_id is null or exists(select 1 from public.forum_replies r where r.id=reply_id and r.topic_id=forum_reports.topic_id))
);

-- Persistent per-account limit on new topics, replies and reports. A separate, non-exposed
-- schema prevents changing quota records through the API. The trigger cannot be called as RPC.
create schema if not exists novelography_forum_internal;
revoke all on schema novelography_forum_internal from public,anon,authenticated;
create table novelography_forum_internal.post_limits (
  user_id uuid primary key references auth.users(id) on delete cascade,
  last_action timestamptz not null,
  window_start timestamptz not null,
  action_count integer not null
);
alter table novelography_forum_internal.post_limits enable row level security;
revoke all on novelography_forum_internal.post_limits from public,anon,authenticated;
create function novelography_forum_internal.rate_limit() returns trigger
language plpgsql security definer set search_path='' as $$
declare
  member uuid := auth.uid();
  stamp timestamptz := clock_timestamp();
  accepted uuid;
begin
  if member is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then
    raise exception 'Sign in with a member account.';
  end if;
  insert into novelography_forum_internal.post_limits as q(user_id,last_action,window_start,action_count)
  values(member,stamp,stamp,1)
  on conflict(user_id) do update set
    last_action=stamp,
    window_start=case when q.window_start<stamp-interval '1 hour' then stamp else q.window_start end,
    action_count=case when q.window_start<stamp-interval '1 hour' then 1 else q.action_count+1 end
  where q.last_action<=stamp-interval '5 seconds'
    and (q.window_start<stamp-interval '1 hour' or q.action_count<60)
  returning user_id into accepted;
  if accepted is null then raise exception 'Posting limit reached. Please wait before trying again.'; end if;
  return new;
end;
$$;
revoke all on function novelography_forum_internal.rate_limit() from public,anon,authenticated;
create trigger forum_topic_rate before insert on public.forum_topics for each row execute function novelography_forum_internal.rate_limit();
create trigger forum_reply_rate before insert on public.forum_replies for each row execute function novelography_forum_internal.rate_limit();
create trigger forum_report_rate before insert on public.forum_reports for each row execute function novelography_forum_internal.rate_limit();

create function novelography_forum_internal.stamp_edit() returns trigger language plpgsql set search_path='' as $$
begin
  if new.body is distinct from old.body then new.edited_at=now(); end if;
  -- Topics also have a title; avoid referencing a nonexistent reply column.
  if tg_table_name='forum_topics' then
    if new.title is distinct from old.title then new.edited_at=now(); end if;
  end if;
  return new;
end;
$$;
revoke all on function novelography_forum_internal.stamp_edit() from public,anon,authenticated;
create trigger forum_topic_edit before update on public.forum_topics for each row execute function novelography_forum_internal.stamp_edit();
create trigger forum_reply_edit before update on public.forum_replies for each row execute function novelography_forum_internal.stamp_edit();
notify pgrst, 'reload schema';
