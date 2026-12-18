begin;
create table public.collector_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9_]{3,24}$'),
  display_name text not null check (display_name = trim(display_name) and char_length(display_name) between 1 and 60),
  bio text not null default '' check (char_length(bio) <= 500),
  favorite_authors text not null default '' check (char_length(favorite_authors) <= 300),
  avatar text check (length(avatar) <= 65536 and avatar ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+=*$')
);
create unique index collector_display_name on public.collector_profiles (lower(display_name));
alter table public.collector_profiles enable row level security;
revoke all on public.collector_profiles from public, anon, authenticated;
grant select, insert, update on public.collector_profiles to authenticated;
create policy collector_owner on public.collector_profiles for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
commit;
