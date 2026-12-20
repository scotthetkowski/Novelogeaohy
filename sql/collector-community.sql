-- Novelography collector community. Existing accounts, private books and shared snapshots stay intact.
alter table public.collector_profiles
  add column wants_public boolean not null default false,
  add column showcase_public boolean not null default false,
  add constraint collector_community_requires_public_profile
    check (profile_public or (not wants_public and not showcase_public));

alter table public.shared_shelves
  add column format_counts jsonb not null default '{}'::jsonb,
  add column published_at timestamptz,
  add constraint shared_shelf_format_counts_object
    check (jsonb_typeof(format_counts) = 'object' and length(format_counts::text) <= 2048);

-- Only rows previously opted into publication can be read by guests.
grant select on public.collector_profiles, public.shared_shelves to anon;

create table public.collector_wants (
  user_id uuid not null references auth.users(id) on delete cascade,
  book_id text not null check (length(book_id) between 1 and 400),
  edition text not null default '' check (length(edition) <= 160),
  created_at timestamptz not null default now(),
  primary key (user_id, book_id)
);
alter table public.collector_wants enable row level security;
revoke all on public.collector_wants from public, anon, authenticated;
grant select on public.collector_wants to anon;
grant select, insert, update, delete on public.collector_wants to authenticated;
create policy collector_wants_owner on public.collector_wants for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy collector_wants_public on public.collector_wants for select to anon, authenticated
  using (exists(select 1 from public.collector_profiles p where p.user_id = collector_wants.user_id and p.profile_public and p.wants_public));

create table public.collector_showcases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (length(trim(title)) between 1 and 100),
  caption text not null default '' check (length(caption) <= 500),
  photo text not null check (length(photo) <= 350000 and photo ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+=*$'),
  created_at timestamptz not null default now()
);
create index collector_showcases_owner_idx on public.collector_showcases(user_id, created_at desc);
alter table public.collector_showcases enable row level security;
revoke all on public.collector_showcases from public, anon, authenticated;
grant select on public.collector_showcases to anon;
grant select, insert, delete on public.collector_showcases to authenticated;
create policy collector_showcases_owner_select on public.collector_showcases for select to authenticated
  using ((select auth.uid()) = user_id);
create policy collector_showcases_owner_insert on public.collector_showcases for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy collector_showcases_owner_delete on public.collector_showcases for delete to authenticated
  using ((select auth.uid()) = user_id);
create policy collector_showcases_public on public.collector_showcases for select to anon, authenticated
  using (exists(select 1 from public.collector_profiles p where p.user_id = collector_showcases.user_id and p.profile_public and p.showcase_public));

create table public.collector_follows (
  follower_id uuid not null references auth.users(id) on delete cascade,
  followed_id uuid not null references public.collector_profiles(user_id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, followed_id),
  check (follower_id <> followed_id)
);
create index collector_follows_target_idx on public.collector_follows(followed_id);
alter table public.collector_follows enable row level security;
revoke all on public.collector_follows from public, anon, authenticated;
grant select, insert, delete on public.collector_follows to authenticated;
create policy collector_follows_owner_select on public.collector_follows for select to authenticated
  using ((select auth.uid()) = follower_id);
create policy collector_follows_owner_insert on public.collector_follows for insert to authenticated
  with check ((select auth.uid()) = follower_id and exists (select 1 from public.collector_profiles p where p.user_id = collector_follows.followed_id and p.profile_public));
create policy collector_follows_owner_delete on public.collector_follows for delete to authenticated
  using ((select auth.uid()) = follower_id);

create table public.collector_contributions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('Cover artwork','Publication information','Correction','Missing book or edition')),
  title text not null check (length(trim(title)) between 1 and 240),
  details text not null check (length(trim(details)) between 1 and 2500),
  evidence_url text not null default '' check (length(evidence_url) <= 1000 and (evidence_url = '' or evidence_url ~ '^https?://')),
  photo text check (photo is null or (length(photo) <= 350000 and photo ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+=*$')),
  status text not null default 'pending' check (status in ('pending','accepted','declined')),
  created_at timestamptz not null default now()
);
create index collector_contributions_inbox_idx on public.collector_contributions(status, created_at);
create index collector_contributions_owner_idx on public.collector_contributions(user_id, created_at desc);
alter table public.collector_contributions enable row level security;
revoke all on public.collector_contributions from public, anon, authenticated;
grant select, delete on public.collector_contributions to authenticated;
grant insert (user_id,kind,title,details,evidence_url,photo) on public.collector_contributions to authenticated;
create policy collector_contributions_owner_select on public.collector_contributions for select to authenticated
  using ((select auth.uid()) = user_id);
create policy collector_contributions_owner_insert on public.collector_contributions for insert to authenticated
  with check ((select auth.uid()) = user_id and status = 'pending');
create policy collector_contributions_owner_delete on public.collector_contributions for delete to authenticated
  using ((select auth.uid()) = user_id and status = 'pending');

-- Explicit user action takes a new snapshot of owned work IDs (no notes, emails, or private metadata).
-- The prior shared snapshot is never expanded by this migration.
create function public.publish_collector_shelf()
returns integer
language plpgsql
security invoker
set search_path = ''
as $$
declare
  owner_id uuid := auth.uid();
  handle text;
  ids text[];
  counts jsonb;
begin
  if owner_id is null then raise exception 'Sign in first'; end if;
  select username into handle from public.collector_profiles
    where user_id = owner_id and profile_public and shelf_public;
  if not found then raise exception 'Enable public bookshelf sharing in your profile first'; end if;
  -- A single statement computes both the work snapshot and its tagged-format summary.
  select coalesce(array_agg(book_id order by book_id), '{}'::text[]),
         coalesce((select jsonb_object_agg(f, n) from (
           select case when format in ('Hardcover','Mass market paperback','Trade paperback','Other paperback','Other') then format else 'Unspecified' end as f, count(*) as n
           from public.bookshelves where user_id=owner_id and owned group by 1
         ) grouped), '{}'::jsonb)
    into ids, counts
    from public.bookshelves where user_id=owner_id and owned;
  if cardinality(ids)>10000 then raise exception 'Public shelf snapshots support up to 10,000 titles'; end if;
  insert into public.shared_shelves(user_id, username, book_ids, format_counts, published_at)
    values(owner_id,handle,ids,counts,now())
    on conflict(user_id) do update set username=excluded.username,book_ids=excluded.book_ids,format_counts=excluded.format_counts,published_at=excluded.published_at;
  return cardinality(ids);
end;
$$;
revoke execute on function public.publish_collector_shelf() from public, anon;
grant execute on function public.publish_collector_shelf() to authenticated;
