-- Public reply totals without granting access to private author IDs.
create view public.forum_reply_counts with (security_invoker=true) as
select topic_id,count(id)::integer as reply_count
from public.forum_replies group by topic_id;
revoke all on public.forum_reply_counts from public,anon,authenticated;
grant select on public.forum_reply_counts to anon,authenticated,service_role;
notify pgrst, 'reload schema';
