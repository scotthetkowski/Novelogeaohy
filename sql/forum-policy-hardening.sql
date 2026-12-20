-- Keep authorization checks stable per request, and explicitly deny direct quota reads/writes.
alter policy forum_topics_create on public.forum_topics with check (
  author_id=(select auth.uid()) and not hidden and not locked
  and not coalesce(((select auth.jwt())->>'is_anonymous')::boolean,false)
);
alter policy forum_replies_create on public.forum_replies with check (
  author_id=(select auth.uid()) and not hidden
  and not coalesce(((select auth.jwt())->>'is_anonymous')::boolean,false)
  and exists(select 1 from public.forum_topics t where t.id=topic_id and not t.locked)
);
alter policy forum_reports_create on public.forum_reports with check (
  reporter_id=(select auth.uid()) and status='pending'
  and not coalesce(((select auth.jwt())->>'is_anonymous')::boolean,false)
  and exists(select 1 from public.forum_topics t where t.id=topic_id)
  and (reply_id is null or exists(select 1 from public.forum_replies r where r.id=reply_id and r.topic_id=forum_reports.topic_id))
);
create policy forum_quota_no_direct_access on novelography_forum_internal.post_limits
as restrictive for all to anon,authenticated using(false) with check(false);
