# Collector Forum

The Forum navigation opens the public message board. Six categories cover general discussion, vintage paperbacks, first editions and identification, rare finds and collections, authors and books, and catalog suggestions. Members need a collector username to post; the rest of the collector profile and bookshelf may stay private. Forum posts and the author's current username are public. All content is rendered as plain text, with no arbitrary HTML, links or image uploads. Topics and replies are paginated.

Members may edit their own posts and delete their own replies. Withdrawing a topic replaces its title and body with a notice, preserving replies written by other collectors. Members can report other posts. The server enforces account ownership, username integrity, length limits, and a five-second/60-actions-per-hour posting and reporting limit. Reply counts respect moderation visibility.

## Moderation

In the Supabase Table Editor, open `public.forum_reports` and filter `status = pending`. The `topic_id` and optional `reply_id` identify the reported post. Review the reason and corresponding text; set status to reviewed after deciding what to do. For a topic, set `hidden = true` to remove it and its replies from public API results, or `locked = true` to close replies and ordinary edits. For individual replies, set `hidden = true`. Only the database administrator/service role has access to these moderation fields or reports. Members cannot see who reported posts, and public endpoints never expose forum author UUIDs. Account removal cascades the departing member's posts (and replies to their removed topics), matching the collector account's existing retention model.

## Deployment and testing

For a freshly compatible database, apply the migrations in this order: `sql/collector-forum.sql`, `sql/forum-reply-counts.sql`, then `sql/forum-policy-hardening.sql`. These have been applied to the existing Novelography project; do not reapply. No existing profiles or shelves are altered.

Run `tests/forum.security.test.sql` as a database administrator. It creates temporary synthetic users and rolls back all changes. Run `node tests/community.browser.cjs .` with Playwright/Chromium available to test guest/member forum and existing collector workflows against mock data.
