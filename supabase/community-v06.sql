begin;
alter table public.collector_profiles add column profile_public boolean not null default false;
alter table public.collector_profiles add column shelf_public boolean not null default false;
drop index if exists public.collector_display_name;
-- Public access is restricted to explicitly shared profile fields.
grant select (username, display_name, bio, favorite_authors, avatar, profile_public, shelf_public) on public.collector_profiles to anon;
create policy collector_public_read on public.collector_profiles for select to anon, authenticated using (profile_public);
-- Keep original bookshelves owner-only, including private notes and editions.
-- Expose a separate explicitly published snapshot instead.
create table public.shared_shelves (
 user_id uuid primary key references public.collector_profiles(user_id) on delete cascade,
 book_ids text[] not null default '{}',
 check (cardinality(book_ids) <= 10000)
);
alter table public.shared_shelves enable row level security;
revoke all on public.shared_shelves from public, anon, authenticated;
grant select, insert, update, delete on public.shared_shelves to authenticated;
create policy shared_shelf_owner on public.shared_shelves for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
-- Only the explicitly published snapshot is readable by visitors.
-- Username is the public lookup key; owner UUID stays in the private snapshot.
alter table public.shared_shelves add column username text not null references public.collector_profiles(username) on update cascade;
grant select (username, book_ids) on public.shared_shelves to anon;
create policy shared_shelf_public_read on public.shared_shelves for select to anon, authenticated using (
 exists (select 1 from public.collector_profiles p where p.username = shared_shelves.username and p.profile_public and p.shelf_public)
);
-- Prevent owners from attaching their snapshot to another collector's username.
alter table public.collector_profiles add constraint collector_owner_username unique (user_id, username);
alter table public.shared_shelves add constraint shared_shelf_identity foreign key (user_id, username) references public.collector_profiles(user_id, username) on update cascade on delete cascade;
alter table public.collector_profiles add constraint shelf_requires_public_profile check (not shelf_public or profile_public);
commit;
