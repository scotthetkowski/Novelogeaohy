-- Keep the required legacy field as a compatibility alias, never a second identity.
-- Existing user IDs, usernames, visibility settings and bookshelf rows are unchanged.
create or replace function public.sync_collector_username_alias()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.display_name := new.username;
  return new;
end;
$$;

revoke execute on function public.sync_collector_username_alias() from public, anon, authenticated;

drop trigger if exists sync_collector_username_alias on public.collector_profiles;
create trigger sync_collector_username_alias
before insert or update of username, display_name on public.collector_profiles
for each row execute function public.sync_collector_username_alias();

update public.collector_profiles
set display_name = username
where display_name is distinct from username;
