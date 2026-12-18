// Run in a disposable directory with @electric-sql/pglite installed, from repository root.
import {PGlite} from '@electric-sql/pglite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const db = new PGlite()
const a='00000000-0000-0000-0000-000000000001', b='00000000-0000-0000-0000-000000000002'
await db.exec(`create role anon; create role authenticated; create schema auth;
create table auth.users(id uuid primary key);
insert into auth.users values ('${a}'), ('${b}');
create function auth.uid() returns uuid language sql stable as
$$select current_setting('app.uid')::uuid$$;
grant usage on schema auth to authenticated;`)
await db.exec(readFileSync('supabase/migrations/202612180001_collector_profiles.sql','utf8'))
const table='public.collector_profiles'
await db.exec('set role anon')
await assert.rejects(db.query('select * from '+table),{code:'42501'})
await db.exec(`reset role; set role authenticated; set app.uid='${a}'`)
const insert=(id,name,label)=>db.query(`insert into ${table}(user_id,username,display_name)
values ($1,$2,$3) on conflict(user_id) do update set username=excluded.username`,[id,name,label])
await insert(a,'alice','Alice')
await insert(a,'alice2','Alice')
await db.exec(`set app.uid='${b}'`)
assert.equal((await db.query('select * from '+table)).rows.length,0)
assert.equal((await db.query("update "+table+" set bio='test'")).affectedRows,0)
await assert.rejects(insert(a,'fake','Fake'),{code:'42501'})
await assert.rejects(insert(b,'alice2','Bob'),{code:'23505'})
await assert.rejects(insert(b,'bob','ALICE'),{code:'23505'})
await insert(b,'bob','Bob')
await assert.rejects(db.query(`update ${table} set user_id='${a}'`),{code:'42501'})
await assert.rejects(db.query('delete from '+table),{code:'42501'})
await db.close()
