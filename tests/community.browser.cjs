/* Run against the repository files with Playwright and Chromium installed. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const {chromium} = require('playwright');
const root = process.argv[2] || path.join(__dirname,'..');
const mock = `
window.supabase={createClient(){
 const first=allRows.find(x=>x.a==='Michael Crichton')||allRows[0];
 const second=allRows.find(x=>x.a==='Alfred Bester')||allRows[1];
 const book1=shelfId(key(first.a,first.b)),book2=shelfId(key(second.a,second.b));
 const pic='data:image/jpeg;base64,AA==';
 let me={id:'mine',email:'private@example.test',created_at:'2026-01-01'};
 const tables={
  collector_profiles:[{user_id:'mine',username:'my_handle',bio:'Private biography',favorite_authors:'',avatar:null,profile_public:false,shelf_public:false,wants_public:false,showcase_public:false},{user_id:'other',username:'other_collector',bio:'Vintage paperback fan',favorite_authors:'Alfred Bester',avatar:null,profile_public:true,shelf_public:true,wants_public:true,showcase_public:true},{user_id:'private_shelf',username:'private_shelf_collector',bio:'Public profile, private shelf',favorite_authors:'',avatar:null,profile_public:true,shelf_public:false,wants_public:false,showcase_public:false}],
  bookshelves:[{user_id:'mine',book_id:book1,owned:true,format:null}],
  shared_shelves:[{user_id:'other',username:'other_collector',book_ids:[book2],format_counts:{Hardcover:1},published_at:'2026-12-01'}],
  collector_wants:[{user_id:'other',book_id:book1,edition:'First hardcover'}],
  collector_showcases:[{user_id:'other',id:'photo-other',title:'Public shelf photo',caption:'A collector photo',photo:pic}],
  collector_contributions:[],collector_follows:[]
 };
 window.__mockTables=tables;
 class Query {
  constructor(table){this.table=table;this.filters=[];this.mode='select';}
  select(){return this} eq(k,v){this.filters.push(r=>r[k]===v);return this}
  ilike(k,v){this.filters.push(r=>String(r[k]).toLowerCase().includes(v.replaceAll('%','').toLowerCase()));return this}
  in(k,v){this.filters.push(r=>v.includes(r[k]));return this}
  order(k,{ascending=true}={}){this.sort=(a,b)=>(ascending?1:-1)*String(a[k]||'').localeCompare(String(b[k]||''));return this}
  range(a,b){this.slice=[a,b+1];return this} limit(n){this.slice=[0,n];return this}
  maybeSingle(){this.one=true;return this} single(){this.one=true;return this}
  insert(row){this.mode='insert';this.row=row;return this}
  upsert(row,opts={}){this.mode='upsert';this.row=row;this.keys=(opts.onConflict||'id').split(',');return this}
  update(row){this.mode='update';this.row=row;return this}
  delete(){this.mode='delete';return this}
  then(resolve,reject){try{
   const table=tables[this.table], match=r=>this.filters.every(f=>f(r));let rows=table.filter(match);
   if(this.mode==='insert'||this.mode==='upsert'){rows=[];for(const payload of Array.isArray(this.row)?this.row:[this.row]){let found=this.mode==='upsert'&&table.find(r=>this.keys.every(k=>r[k]===payload[k]));if(found)Object.assign(found,payload);else {found={id:'fixture-'+Math.random(),created_at:new Date().toISOString(),status:'pending',...payload};table.push(found)}rows.push(found)}}
   if(this.mode==='update')rows.forEach(r=>Object.assign(r,this.row));
   if(this.mode==='delete')for(const row of rows)table.splice(table.indexOf(row),1);
   if(this.sort)rows.sort(this.sort);if(this.slice)rows=rows.slice(...this.slice);
   resolve({data:this.one?rows[0]||null:rows,error:null});
  }catch(e){reject(e)}}
 }
 let authListener;const auth={onAuthStateChange(fn){authListener=fn;setTimeout(()=>fn('INITIAL_SESSION',window.__guest?null:{user:me}),0)},signOut:async()=>{authListener('SIGNED_OUT',null);return {error:null}}};
 return {auth,from(t){return new Query(t)},rpc:async()=>{const owned=tables.bookshelves.filter(x=>x.user_id==='mine'&&x.owned);let row=tables.shared_shelves.find(x=>x.user_id==='mine');if(!row){row={user_id:'mine'};tables.shared_shelves.push(row)}Object.assign(row,{book_ids:owned.map(x=>x.book_id),format_counts:{Hardcover:owned.filter(x=>x.format==='Hardcover').length},published_at:new Date().toISOString()});return {data:owned.length,error:null}}}
}};
`;
const type={'.html':'text/html','.js':'application/javascript','.css':'text/css'};
const server=http.createServer((req,res)=>{let p=path.join(root,new URL(req.url,'http://localhost').pathname);if(p.endsWith('/'))p=path.join(p,'index.html');try{const body=fs.readFileSync(p);res.writeHead(200,{'Content-Type':type[path.extname(p)]||'application/octet-stream'});res.end(body)}catch{res.writeHead(404);res.end()}});
async function wait(page,selector){await page.locator(selector).first().waitFor({state:'visible',timeout:12000});}
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const url='http://127.0.0.1:'+server.address().port+'/?view=collectors';
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox']});
 const errors=[];async function open(guest,viewport){const p=await browser.newPage({viewport});p.on('pageerror',error=>{errors.push(error.message);console.error('Page error:',error.message)});await p.addInitScript(v=>{window.__guest=v;try{if(!localStorage.getItem('novelography-owned-v1'))localStorage.setItem('novelography-owned-v1',JSON.stringify(['Alfred Bester::The Demolished Man']))}catch{}},guest);await p.route('**/*',route=>{const u=route.request().url();if(u.includes('cdn.jsdelivr.net/npm/@supabase/supabase-js'))return route.fulfill({body:mock,contentType:'application/javascript'});if(u.startsWith('http://127.0.0.1:'))return route.continue();return route.abort()});await p.goto(url);return p}
 try{
 const guest=await open(true,{width:390,height:844});await guest.getByRole('link',{name:'@other_collector'}).waitFor();await guest.locator('.community-collector').filter({has:guest.getByRole('link',{name:'@other_collector',exact:true})}).getByText(/Public Bookshelf/).waitFor();await guest.locator('.community-collector').filter({has:guest.getByText('@private_shelf_collector',{exact:true})}).getByText('Private Bookshelf',{exact:true}).waitFor();assert.equal(await guest.getByRole('link',{name:'@private_shelf_collector',exact:true}).count(),0);const directoryUrl=guest.url();await guest.getByText('@private_shelf_collector',{exact:true}).click();assert.equal(guest.url(),directoryUrl);assert.equal(await guest.locator('#siteNav a[data-view=bookshelf]').count(),0);assert.equal(await guest.locator('#siteNav a[data-view=home]').count(),0);assert.equal(await guest.locator('#navLinks a').first().textContent(),'My Account');await guest.getByRole('heading',{name:'My Account',exact:true}).waitFor();assert.equal(await guest.locator('#communityContent').getByRole('link',{name:'My Bookshelf',exact:true}).count(),0);await guest.goto(url.replace('collectors','bookshelf'));await guest.getByRole('heading',{name:'My Bookshelf',exact:true}).waitFor();await guest.getByText('Members Only',{exact:true}).waitFor();assert.equal(await guest.locator('#list .book').count(),0);assert.equal(await guest.locator('#list .owned').count(),0);assert.equal(await guest.locator('#export').isVisible(),false);assert.equal(await guest.locator('#import').isVisible(),false);await guest.locator('#collectionSignIn').click();await guest.locator('#authDialog').waitFor({state:'visible'});await guest.locator('#closeAuth').click();await guest.goto(url.replace('?view=collectors','?author=Alfred%20Bester'));await guest.locator('#list .book').first().waitFor();assert.equal(await guest.locator('#list .owned').count(),0);assert.equal(await guest.locator('#missingLabel').isVisible(),false);assert.equal(await guest.evaluate(()=>localStorage.getItem('novelography-owned-v1')),JSON.stringify(['Alfred Bester::The Demolished Man']));await guest.goto(url);await guest.getByRole('link',{name:'@other_collector'}).waitFor();assert.equal(await guest.getByRole('link',{name:'@my_handle'}).count(),0);await guest.getByRole('link',{name:'@other_collector'}).click();await guest.getByRole('heading',{name:'Shared Bookshelf'}).waitFor();await guest.getByRole('heading',{name:'Want List',exact:true}).waitFor();await guest.getByText('Public shelf photo',{exact:true}).waitFor();assert.ok(await guest.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2));await guest.screenshot({path:'/tmp/novelography-collector-mobile.png',fullPage:true});await guest.goto(url.replace('?view=collectors',''));await guest.locator('#homePage').waitFor({state:'visible'});assert.equal(await guest.locator('#navCurrent').textContent(),'Menu');await guest.locator('#navToggle').click();await guest.locator('#navLinks a[data-view=collectors]').click();await guest.getByRole('heading',{name:'My Account',exact:true}).waitFor();
 const p=await open(false,{width:1280,height:900});p.on('dialog',d=>d.accept());await p.getByText('My Collector Tools',{exact:true}).waitFor();await p.getByRole('button',{name:'Edit Profile & Privacy'}).waitFor();await p.locator('#communityContent').getByRole('link',{name:'My Bookshelf',exact:true}).click();await p.getByRole('heading',{name:'My Bookshelf',exact:true}).waitFor();await p.locator('#list .owned:checked').waitFor();assert.equal(await p.locator('#export').isVisible(),true);await p.locator('#backAccount').click();await p.getByRole('button',{name:'Edit Profile & Privacy'}).waitFor();
 await p.getByRole('button',{name:'My Profile',exact:true}).click();await p.locator('#profileForm').waitFor();await p.locator('[name=profile_public]').check();await p.locator('[name=shelf_public]').check();await p.locator('[name=wants_public]').check();await p.locator('[name=showcase_public]').check();await p.getByRole('button',{name:'Save Profile'}).click();await p.getByText('Profile saved.',{exact:true}).waitFor();await p.locator('#dismissProfile').click();await p.getByRole('link',{name:'@my_handle'}).waitFor();
 await p.getByText('Collection Statistics',{exact:true}).click();await p.getByLabel('Owned Title').selectOption({index:1});await p.getByLabel('Collected Format').selectOption('Hardcover');await p.getByRole('button',{name:'Save Format'}).click();await p.getByText('Hardcover: 1',{exact:true}).waitFor();
 await p.getByText('Public Bookshelf',{exact:true}).click();await p.getByRole('button',{name:'Publish Current Bookshelf Snapshot'}).click();await p.getByText(/Last shared snapshot: 1 work/).waitFor();
 await p.getByText('Want List',{exact:true}).click();await p.getByLabel('Wanted Title').selectOption({index:1});await p.getByLabel('Desired Edition or Printing (Optional)').fill('First trade paperback');await p.getByRole('button',{name:'Add to Want List'}).click();await p.getByText('First trade paperback',{exact:true}).waitFor();
 await p.getByText('Collection Showcase',{exact:true}).click();await p.getByLabel('Title',{exact:true}).fill('My vintage collection');await p.getByLabel('Caption (Optional)').fill('First editions');
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAAALElEQVR4nO3NMQEAMAjAsDFJ3EhENCbgSwU00ZXvsn96BwAAAAAAAAAAAIsNZokBOiGNg9YAAAAASUVORK5CYII=','base64');await p.getByLabel('Your Own Photo').setInputFiles({name:'book.png',mimeType:'image/png',buffer:png});await p.getByRole('button',{name:'Add Photograph'}).click();await p.getByText('My vintage collection',{exact:true}).waitFor({timeout:10000}).catch(async error=>{console.error('Photo action message:',await p.locator('#communityMessage').textContent());throw error});
 await p.getByText('Contribute to the Catalog',{exact:true}).click();await p.getByLabel('Book Title and Author').fill('Test novel by Test Author');await p.getByLabel('Edition Details or Correction').fill('First paperback from 1962.');await p.getByRole('button',{name:'Submit for Review'}).click();await p.getByText(/Test novel by Test Author · Pending/).waitFor();
 await p.getByRole('link',{name:'@other_collector'}).click();await p.getByRole('button',{name:'Follow Collector'}).click();await p.getByRole('button',{name:'Unfollow'}).waitFor();await p.getByRole('link',{name:'All Collectors'}).click();await p.getByRole('button',{name:'Show Following'}).click();await p.getByRole('link',{name:'@other_collector'}).waitFor();assert.equal(await p.getByRole('link',{name:'@my_handle'}).count(),0);
 await p.screenshot({path:'/tmp/novelography-collector-desktop.png',fullPage:true});await p.getByRole('button',{name:'Import Previous Guest Collection'}).click();await p.waitForFunction(()=>window.__mockTables.bookshelves.filter(x=>x.user_id==='mine'&&x.owned).length===2);assert.equal(await p.evaluate(()=>localStorage.getItem('novelography-owned-v1')),JSON.stringify(['Alfred Bester::The Demolished Man']));await p.locator('#communityContent').getByRole('link',{name:'My Bookshelf',exact:true}).click();await p.locator('#list .owned:checked').first().waitFor();assert.equal(await p.locator('#list .owned:checked').count(),2);await p.getByRole('button',{name:'Sign Out',exact:true}).click();await p.getByText('Members Only',{exact:true}).waitFor();assert.equal(await p.locator('#list .book').count(),0);assert.equal(await p.locator('#export').isVisible(),false);assert.equal(await p.evaluate(()=>localStorage.getItem('novelography-owned-v1')),JSON.stringify(['Alfred Bester::The Demolished Man']));assert.equal(errors.length,0,errors.join('\n'));console.log('PASS: members-only bookshelves, public browsing, legacy guest import and preservation, post-sign-out gating, Title Case, and all collector workflows.');
 }finally{await browser.close();server.close()}
})().catch(error=>{console.error(error);server.close();process.exitCode=1});
