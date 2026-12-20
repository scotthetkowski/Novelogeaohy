# Collector community

My Account opens the collector tools and public collector directory. My Bookshelf is the first link in signed-in Collector Tools. Guests can browse the catalog and public collector profiles, but cannot mark books as owned, save a collection, or import/export a bookshelf. A pre-existing device-only guest collection is preserved under its legacy storage key and can be imported explicitly after sign-in using **Import Previous Guest Collection**. Signed-in users can manage their private wants, collection-format tags, submissions, and photographs, and follow public profiles. Profile visibility, shared bookshelf snapshots, wants, and showcase visibility are explicit settings. Following is private.

The existing `shared_shelves` table stores the last published snapshot. No migration or ordinary private shelf sync republishes it. Use **Publish current bookshelf snapshot** to explicitly share current owned work IDs and recorded format totals. It excludes notes, edition descriptions, email, and other private fields. Public collection stats use the shared IDs and optional format totals; all other stats use private owned works.

## Editorial review

In Supabase Table Editor, open `public.collector_contributions` and filter `status = pending`. The administrator can review source links, details and optional JPEG evidence. After verifying the bibliographic information, edit the catalog files through the normal workflow and set the contribution status to `accepted` (or `declined`). Submissions never automatically edit the public catalog. Authenticated collectors can read and withdraw only their own pending submissions and cannot set review status.

## Deployment

`sql/collector-community.sql` contains the migration applied to the existing Novelography Supabase project. Apply only once to a compatible pre-community schema. No existing collection rows or public shelf snapshots are replaced by that migration.

The client uses a publishable key and row-level security. Photos are compressed to JPEG before upload, removing original image metadata. Sharing controls default to false for new features.
