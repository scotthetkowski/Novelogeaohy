## Collector profiles

From the repository root with Chromium at /usr/bin/chromium, Python Playwright and npm installed, run

```sh
python tests/browser.py
tmp=$(mktemp -d)
npm install --prefix "$tmp" @electric-sql/pglite
cp tests/privacy.mjs "$tmp/"
node "$tmp/privacy.mjs"
```

The browser uses a simulated Supabase client. The database test runs the actual migration against temporary PostgreSQL with simulated auth roles.

## Before deploying v0.5

Apply the SQL in supabase/migrations/202612180001_collector_profiles.sql once in the existing Supabase project's SQL editor before publishing the static files. No storage bucket or extra service is required. Pictures are cropped and encoded locally. Names are unique across accounts, so rejected saves can reveal name availability.

Keep public access disabled. With two test accounts in separate sessions, verify each can save and reload its own profile and bookshelf. Use each authenticated client to request and update the other account's rows by user_id. Expect zero visible or modified rows and verify the original values as the owner. Verify signed-out access is denied and switching accounts clears previous details. Confirm guest import, export, cloud additions and removals still work. The migration leaves existing bookshelves policies unchanged.
