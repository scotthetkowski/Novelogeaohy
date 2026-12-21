/* Novelography's opt-in collector directory and private collection tools. */
function collectorCommunity(client, account) {
  const root = $('communityContent');
  const message = $('communityMessage');
  const books = new Map(allRows.map(({a,b}) => [shelfId(key(a,b)), {a,b}]));
  const catalog = [...books].sort((x,y) => x[1].b[1].localeCompare(y[1].b[1]) || x[1].a.localeCompare(y[1].a));
  // IDs removed from the catalog (e.g. the nonfiction trim) may still persist
  // in cloud rows and legacy snapshots; hide them everywhere. shelfId()
  // aliases for renamed titles still cataloged resolve to a known book.
  const known = id => typeof id === 'string' && books.has(shelfId(id));
  const knownIds = ids => [...new Set((ids || []).filter(known).map(shelfId))];
  const knownRows = rows => {const seen = new Map(); for (const row of rows || []) {if (!known(row.book_id)) continue; const id = shelfId(row.book_id); if (!seen.has(id) || seen.get(id).book_id !== id) seen.set(id, row);} return [...seen.values()];};
  const formats = ['Hardcover','Mass market paperback','Trade paperback','Other paperback','Other'];
  const displayLabel = value => ({'Mass market paperback':'Mass Market Paperback','Trade paperback':'Trade Paperback','Other paperback':'Other Paperback','Cover artwork':'Cover Artwork','Publication information':'Publication Information','Missing book or edition':'Missing Book or Edition',pending:'Pending',accepted:'Accepted',declined:'Declined'})[value] || value;
  const columns = 'user_id,username,bio,favorite_authors,avatar,profile_public,live_shelf_public,wants_public,showcase_public';
  let revision = 0, filter = '', directoryFilter = 'all', offset = 0, lastUser = null;
  const expanded = new Set();
  const profileHref = name => '?view=directory&collector='+encodeURIComponent(name);
  const isPhoto = src => typeof src === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(src);
  const node = (tag, text='', cls='') => el(tag,text,cls);
  const btn = (text, action) => {const b=node('button',text); b.type='button'; b.onclick=action; return b;};
  const section = (title, parent) => {const s=node('section','','community-section'); s.append(node('h3',title)); parent.append(s);return s;};
  const note = (parent,text) => parent.append(node('p',text,'muted'));
  function label(parent, text, control) {const l=node('label',text);l.append(control);parent.append(l);return control;}
  function input(type, max, placeholder='') {const i=node('input');i.type=type;i.maxLength=max;i.placeholder=placeholder;return i;}
  function select(values, empty) {const s=node('select');if(empty!==undefined){const o=node('option',empty);o.value='';s.append(o)}for(const v of values){const o=node('option',displayLabel(v));o.value=v;s.append(o)}return s;}
  function area(max) {const t=node('textarea');t.maxLength=max;t.rows=3;return t;}
  function img(src, alt, cls) {if(!isPhoto(src))return null;const i=node('img','',''+cls);i.src=src;i.alt=alt;i.loading='lazy';return i;}
  function bookInfo(id) {const x=known(id)?books.get(shelfId(id)):null;return x?{title:x.b[1],author:x.a,year:x.b[0],genres:Object.keys(typeof normalizeGenres==='function'?normalizeGenres(genresOf(x.a,x.b)):genresOf(x.a,x.b))}:null;}
  function bookLabel(id) {const b=bookInfo(id);return b.title+(b.author?' — '+b.author:'');}
  // Use paperback-era artwork already cataloged for this work, not a generic book image.
  function bookThumbnail(id) {
    const frame=routeLink('',bookURL(id));frame.classList.add('community-book-thumb');frame.setAttribute('aria-label','View '+bookInfo(id).title);
    const work=books.get(shelfId(id));
    const rank=photo=>photo.format==='paperback'?(/mass[\s-]*market/i.test(photo.label||'')?0:/trade/i.test(photo.label||'')?1:2):3;
    const covers=work&&typeof firstEditionCovers==='function'?firstEditionCovers(key(work.a,work.b)).slice().sort((a,b)=>rank(a)-rank(b)||a.year-b.year):[];
    let next=0;
    function loadCover(){
      if(next>=covers.length){frame.textContent='Cover Pending';frame.classList.add('community-book-thumb-pending');return}
      const photo=covers[next++],image=node('img');
      image.alt='';image.loading='lazy';image.decoding='async';
      image.title=(photo.label||photo.format)+' First Edition ('+photo.year+')';
      image.onerror=()=>{image.remove();loadCover()};
      frame.replaceChildren(image);image.src='./first-editions/'+photo.file;
    }
    loadCover();return frame;
  }
  function bookLine(id) {
    const b=bookInfo(id),line=node('div','','community-line community-book-line'),entry=node('div','','community-book-entry'),text=node('div','','community-book-text');
    const titleLink=routeLink(b.title,bookURL(id));titleLink.classList.add('community-book-title');text.append(titleLink,node('strong',b.title,'community-book-title-list'));
    if(b.author)text.append(routeLink(b.author,authorURL(b.author)));
    if(b.year)text.append(node('span','('+b.year+')','muted community-book-year'));
    entry.append(bookThumbnail(id),text);line.append(entry);return line;
  }
  function countBy(ids, field) {const counts=new Map();for(const id of knownIds(ids)){const b=bookInfo(id);for(const value of field(b)){if(value)counts.set(value,(counts.get(value)||0)+1)}}return [...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));}
  function collectionStatsData(ids, formatCounts) {
    const unique=knownIds(ids),authors=countBy(unique,b=>[b.author]);
    const decades=countBy(unique,b=>[Number.isFinite(Number(b.year))&&Number(b.year)>0?Math.floor(Number(b.year)/10)*10+'s':'Unknown']).sort(([a],[b])=>a==='Unknown'?(b==='Unknown'?0:1):b==='Unknown'?-1:parseInt(a,10)-parseInt(b,10));
    const genres=countBy(unique,b=>b.genres);
    let counts=Object.entries(formatCounts||{}).filter(([name,n])=>(formats.includes(name)||name==='Unspecified')&&Number.isInteger(n)&&n>0);
    if(counts.reduce((sum,[,n])=>sum+n,0)>unique.length)counts=[];
    return {unique,authors,decades,genres,counts:counts.length?counts:[['Unspecified',unique.length]].filter(x=>x[1])};
  }
  function ownedFormatCounts(rows) {
    const counts={};for(const row of rows){const format=formats.includes(row.format)?row.format:'Unspecified';counts[format]=(counts[format]||0)+1}return counts;
  }
  function showStatsSummary(parent,stats) {
    const grid=node('div','','community-summary-grid');
    const metrics=[['Works',stats.unique.length],['Authors',stats.authors.length],['Decades',stats.decades.filter(([name])=>name!=='Unknown').length],['Genres',stats.genres.filter(([name])=>!/^(unknown|unclassified|unspecified)$/i.test(name)).length],['Formats',stats.counts.filter(([name])=>formats.includes(name)).length]];
    for(const [label,value] of metrics){const item=node('div','','community-summary-stat');item.append(node('strong',String(value)),node('span',label));grid.append(item)}
    parent.append(grid);
  }
  function showStats(parent, ids, formatCounts, full=false) {
    const stats=collectionStatsData(ids,formatCounts),{unique,authors,decades,genres,counts}=stats;
    const block=node('div','','community-stats');
    if(!full){block.append(node('p',unique.length+(unique.length===1?' work · ':' works · ')+authors.length+(authors.length===1?' author':' authors'),'community-total'));parent.append(block);return;}
    showStatsSummary(block,stats);
    const grid=node('div','','community-stat-grid');
    function group(title, values) {
      const box=node('div');box.append(node('h4',title));if(!values.length)note(box,'None recorded.');else{const list=node('ul');for(const [name,n] of values){list.append(node('li',displayLabel(name)+': '+n))}box.append(list)}grid.append(box);
    }
    group('Authors',full?authors:authors.slice(0,8));
    group('Original Publication Decade',decades);
    group('Genres',full?genres:genres.slice(0,10));
    group('Collected Formats',counts);
    block.append(grid);note(block,'Genres can overlap. Format counts reflect recorded format tags; untagged works are unspecified.');parent.append(block);
  }
  let sharedShelfOrder='az', privateWantOrder='asc', sharedWantOrder='az';
  function bookSortControl(parent, label, value, simple=false) {
    const toolbar=simple?node('div','','bar'):node('label','Sort Books','community-shelf-sort');
    const order=node('select');order.setAttribute('aria-label',label);
    for(const [value,label] of [['asc','Oldest First'],['desc','Newest First'],['az','Title A–Z'],['za','Title Z–A']]){
      const option=node('option',label);option.value=value;order.append(option);
    }
    order.value=value;if(simple)order.className='want-list-sort';toolbar.append(order);parent.append(toolbar);return order;
  }
  function compareBooks(a,b,order) {
    const year=b=>Number.isFinite(Number(b.year))&&Number(b.year)>0?Number(b.year):null;
    const ay=year(a),by=year(b),missing=(ay===null?1:0)-(by===null?1:0);
    const dates=missing||(ay!==null&&by!==null?ay-by:0);
    const t=a.title.localeCompare(b.title,undefined,{sensitivity:'base',ignorePunctuation:true}),author=a.author.localeCompare(b.author),id=a.id.localeCompare(b.id);
    if(order==='az'||order==='za')return (order==='az'?1:-1)*t||dates||author||id;
    return missing||(order==='desc'?-1:1)*dates||t||author||id;
  }
  // A single display preference applies to all catalog and collection views.
  function updateCollectionViews(){
    const grid=catalogView==='grid';
    for(const list of root.querySelectorAll('.community-list'))list.classList.toggle('community-grid',grid);
    for(const button of root.querySelectorAll('.community-view-controls button'))button.setAttribute('aria-pressed',String(button.dataset.view===(grid?'grid':'list')));
  }
  window.addEventListener('novelography-view-change',updateCollectionViews);
  function collectionViewControls(parent,list){
    const controls=node('div','','community-view-controls');
    controls.setAttribute('role','group');controls.setAttribute('aria-label','Book display');
    for(const mode of ['list','grid']){
      const button=btn(mode==='list'?'List View':'Grid View',()=>setCatalogView(mode));
      button.dataset.view=mode;controls.append(button);
    }
    parent.append(controls,list);updateCollectionViews();
  }
  function showBooks(parent, ids) {
    const entries=knownIds(ids).map(id=>({id,...bookInfo(id)}));
    if(!entries.length){note(parent,'No works shared yet.');return}
    const order=bookSortControl(parent,'Sort Shared Bookshelf',sharedShelfOrder);
    const list=node('div','','community-list');collectionViewControls(parent,list);
    let shown=0,sorted=[];const more=btn('Show More',draw);parent.append(more);
    function draw(){for(const entry of sorted.slice(shown,shown+30))list.append(bookLine(entry.id));shown+=30;more.hidden=shown>=sorted.length;}
    function reset(){sharedShelfOrder=order.value;sorted=entries.slice().sort((a,b)=>compareBooks(a,b,order.value));shown=0;list.replaceChildren();draw()}
    order.onchange=reset;reset();
  }
  function wantsList(parent, rows, remove) {
    const entries=knownRows(rows).map(row=>({id:row.book_id,...bookInfo(row.book_id),row}));
    if(!entries.length){note(parent,'No wants listed.');return}
    const order=bookSortControl(parent,remove?'Sort My Want List':'Sort Shared Want List',remove?privateWantOrder:sharedWantOrder);
    const list=node('div','','community-list community-wants');collectionViewControls(parent,list);
    function draw(){
      if(remove)privateWantOrder=order.value;else sharedWantOrder=order.value;
      list.replaceChildren();
      for(const {row} of entries.slice().sort((a,b)=>compareBooks(a,b,order.value))){
        const line=bookLine(row.book_id);
        if(row.edition)line.querySelector('.community-book-text').append(node('div',row.edition,'muted'));
        if(remove)line.append(btn('Remove',()=>remove(row.book_id)));
        list.append(line);
      }
    }
    order.onchange=draw;draw();
  }
  function gallery(parent, rows, remove, edit) {
    if(!rows.length){note(parent,'No collection photos yet.');return}
    const grid=node('div','','community-gallery');
    for(const row of rows){
      const figure=node('figure'),photo=img(row.photo,row.title,'community-photo');
      if(photo){const open=btn('',()=>{const d=node('dialog','','community-photo-dialog'),large=img(row.photo,row.title,'community-photo-large'),close=btn('Close',()=>d.close());d.append(node('h3',row.title),large,close);document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});d.showModal()});open.className='community-photo-open';open.setAttribute('aria-label','Enlarge '+row.title);open.append(photo);figure.append(open)}
      const cap=node('figcaption');cap.append(node('strong',row.title));if(row.caption)cap.append(node('p',row.caption));
      if(remove){const actions=node('div','','community-photo-actions');if(edit){const b=btn('✎',()=>edit(row));b.title='Edit photograph';b.setAttribute('aria-label','Edit '+row.title);actions.append(b)}const b=btn('×',()=>remove(row.id));b.title='Remove photograph';b.setAttribute('aria-label','Remove '+row.title);actions.append(b);cap.append(actions)}
      figure.append(cap);grid.append(figure)
    }parent.append(grid);
  }
  async function get(query){const {data,error}=await query;if(error)throw error;return data;}
  async function pages(makeQuery, size=200){const result=[];for(let start=0;;start+=size){const rows=await get(makeQuery().range(start,start+size-1));result.push(...rows);if(rows.length<size)return result;}}
  async function photoData(file) {
    if(!file)return null;
    if(file.size>10000000 || !/^image\/(jpeg|png|webp)$/.test(file.type))throw Error('Choose a JPEG, PNG, or WebP up to 10 MB.');
    const bitmap=await createImageBitmap(file);
    try {
      const canvas=document.createElement('canvas');let size=900,quality=.78;
      for(let attempt=0;attempt<8;attempt++){
        const scale=Math.min(1,size/Math.max(bitmap.width,bitmap.height));canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
        const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
        const encoded=canvas.toDataURL('image/jpeg',quality);if(isPhoto(encoded)&&encoded.length<=350000)return encoded;size=Math.floor(size*.8);quality=Math.max(.5,quality-.04);
      }
      throw Error('That photo could not be compressed. Choose a smaller image.');
    } finally {bitmap.close();}
  }
  function picker(parent, choices, prompt) {
    const search=label(parent,'Find a Title or Author',input('search',150,'Search Catalog'));
    const choice=label(parent,prompt,node('select'));choice.required=true;
    function fill(){const q=search.value.trim().toLowerCase();choice.replaceChildren();const first=node('option','Choose a Book');first.value='';choice.append(first);for(const [id,label] of choices.filter(x=>!q||x[1].toLowerCase().includes(q)).slice(0,100)){const option=node('option',label);option.value=id;choice.append(option)}}
    search.oninput=fill;fill();return choice;
  }
  function details(parent,title) {const s=node('details','','community-details'),summary=node('summary',title);s.append(summary);s.open=expanded.has(title);s.ontoggle=()=>{if(s.open)expanded.add(title);else expanded.delete(title)};parent.append(s);return s;}
  function collectorTools(parent) {const holder=node('div','','collector-tools');parent.append(holder);return holder;}
  function guardedForm(parent, submitLabel, handler, rev, uid) {
    const f=node('form','','community-form'), submit=node('button',submitLabel);submit.type='submit';
    f.onsubmit=async e=>{e.preventDefault();submit.disabled=true;message.textContent='Saving…';try{if(revision!==rev||account()?.id!==uid)return;await handler();if(revision===rev&&account()?.id===uid){message.textContent='Saved.';void refresh(true)}}catch(error){if(revision===rev)message.textContent=error.message||'Could not save. Please try again.'}finally{submit.disabled=false}};
    parent.append(f);return {f,submit};
  }
  async function mutate(rev, uid, action, success='Saved.') {
    if(revision!==rev||account()?.id!==uid)return;
    message.textContent='Saving…';
    try{await action();if(revision===rev&&account()?.id===uid){message.textContent=success;void refresh(true)}}catch(error){if(revision===rev)message.textContent=error.message||'Could not save. Please try again.'}
  }
  async function privateTools(parent,user,rev) {
    const uid=user.id;
    const holder=collectorTools(parent);
    const profile=details(holder,'My Profile');
    const profileControls=node('div','','community-actions');profile.append(profileControls);
    const share=details(holder,'Bookshelf');
    const shelfControls=node('div','','community-actions');shelfControls.append(routeLink('My Bookshelf','?view=bookshelf'));share.append(shelfControls);
    const loading=node('p','Loading your collection tools…','muted');holder.append(loading);
    try {
      const [p,rawOwnedRows,rawWants,submissions]=await Promise.all([
        get(client.from('collector_profiles').select(columns).eq('user_id',uid).maybeSingle()),
        pages(()=>client.from('bookshelves').select('book_id,format').eq('user_id',uid).eq('owned',true).order('book_id')),
        pages(()=>client.from('collector_wants').select('book_id,edition').eq('user_id',uid).order('book_id')),
        get(client.from('collector_contributions').select('id,kind,title,status,created_at').eq('user_id',uid).order('created_at',{ascending:false}).limit(100))
      ]);
      if(revision!==rev||account()?.id!==uid)return;
      const ownedRows=knownRows(rawOwnedRows), wants=knownRows(rawWants);
      const staleWants=[...new Set(rawWants.filter(r=>!known(r.book_id)).map(r=>r.book_id))];
      for(let i=0;i<staleWants.length;i+=100)await get(client.from('collector_wants').delete().eq('user_id',uid).in('book_id',staleWants.slice(i,i+100)));
      if(revision!==rev||account()?.id!==uid)return;
      loading.remove();
      profileControls.append(btn(p?'Edit Profile & Privacy':'Create a Collector Profile',()=>$('profileOpen').click()));
      if(p?.profile_public)profileControls.append(routeLink('View My Public Profile',profileHref(p.username)));
      const want=details(holder,'Want List');
      const wantControls=node('div','','community-actions');wantControls.append(routeLink('My Want List','?view=wantlist'));want.append(wantControls);
      note(want,p?.profile_public&&p.wants_public?'Your want list and edition notes appear on your public profile.':'Your want list is private unless you enable sharing.');
      const {f:wf,submit:ws}=guardedForm(want,'Add to Want List',async()=>{const id=wbook.value;await get(client.from('collector_wants').upsert({user_id:uid,book_id:id,edition:edition.value.trim()},{onConflict:'user_id,book_id'}));window.collectionUpdateWanted?.(uid,id,true)},rev,uid);
      const wbook=picker(wf,catalog.map(([id])=>[id,bookLabel(id)]),'Wanted Title');const edition=label(wf,'Desired Edition or Printing (Optional)',input('text',160,'e.g. First mass market paperback'));wf.append(ws);
      wbook.onchange=()=>{edition.value=wants.find(row=>shelfId(row.book_id)===shelfId(wbook.value))?.edition||''};
      const stat=details(holder,'Statistics');
      showStatsSummary(stat,collectionStatsData(ownedRows.map(r=>r.book_id),ownedFormatCounts(ownedRows)));
      const statActions=node('div','','community-actions');statActions.append(routeLink('View My Statistics','?view=statistics'));stat.append(statActions);
      note(stat,'Record one collected format per title for format statistics. This is optional; your private bookshelf stays unchanged.');
      if(ownedRows.length){
        const {f,submit}=guardedForm(stat,'Save Format',async()=>{await get(client.from('bookshelves').update({format:format.value||null}).eq('user_id',uid).eq('book_id',chosen.value).eq('owned',true).select('book_id').single())},rev,uid);
        const chosen=picker(f,ownedRows.map(r=>[r.book_id,bookLabel(r.book_id)]),'Owned Title');
        const format=label(f,'Collected Format',select(formats,'Unspecified'));chosen.onchange=()=>{const r=ownedRows.find(x=>x.book_id===chosen.value);format.value=formats.includes(r?.format)?r.format:''};f.append(submit);
      }else note(stat,'Add books to your bookshelf to record collected formats.');
      note(share,p?.profile_public&&p.live_shelf_public?'Your bookshelf is public and updates automatically as you add or remove books.':'Your bookshelf is private. Enable Make My Bookshelf Public in your profile settings to share it.');
      const show=details(holder,'Showcase');
      const showActions=node('div','','community-actions');showActions.append(routeLink('My Showcase','?view=showcase'));show.append(showActions);
      note(show,p?.profile_public&&p.showcase_public?'Your showcase photos are publicly visible. Share only images you are comfortable making public.':'Photos remain private unless you enable showcase sharing in your profile.');
      const {f:sf,submit:ss}=guardedForm(show,'Add Photograph',async()=>{const photo=await photoData(file.files[0]);if(!photo)throw Error('Choose a photograph.');if(revision!==rev||account()?.id!==uid)return;await get(client.from('collector_showcases').insert({user_id:uid,title:stitle.value.trim(),caption:caption.value.trim(),photo}))},rev,uid);
      const stitle=label(sf,'Title',input('text',100,'e.g. Vintage paperback collection'));stitle.required=true;const caption=label(sf,'Caption (Optional)',area(500));const file=label(sf,'Your Own Photo',input('file',0));file.accept='image/jpeg,image/png,image/webp';file.required=true;sf.append(ss);
      const extra=details(holder,'Utilities'),extraActions=node('div','','community-actions community-utilities');
      extraActions.append(
        btn('Print Checklist',()=>{if(!window.collectionOwner?.())return;navigate('?view=bookshelf');window.print();}),
        btn('Export Collection',()=>{if(window.collectionOwner?.())$('export').click();}),
        btn('Import Backup',()=>{if(window.collectionOwner?.()&&!$('import').disabled)$('import').click();})
      );extra.append(extraActions);
      const contrib=details(holder,'Contribute');
      note(contrib,'Submit missing cover artwork, publication details, or corrections for editorial review. Nothing is automatically published.');
      const {f:cf,submit:cs}=guardedForm(contrib,'Submit for Review',async()=>{
        const url=evidence.value.trim();if(url&&!/^https?:\/\//i.test(url))throw Error('Provide an HTTP or HTTPS source link.');
        const photo=await photoData(cfile.files[0]);if(revision!==rev||account()?.id!==uid)return;
        await get(client.from('collector_contributions').insert({user_id:uid,kind:ckind.value,title:ctitle.value.trim(),details:description.value.trim(),evidence_url:url,photo}));
      },rev,uid);
      const ckind=label(cf,'Contribution Type',select(['Cover artwork','Publication information','Correction','Missing book or edition']));const ctitle=label(cf,'Book Title and Author',input('text',240));ctitle.required=true;const description=label(cf,'Edition Details or Correction',area(2500));description.required=true;const evidence=label(cf,'Source URL (Optional)',input('url',1000,'https://'));const cfile=label(cf,'Own Photo or Scan (Optional)',input('file',0));cfile.accept='image/jpeg,image/png,image/webp';cf.append(cs);
      if(submissions.length){contrib.append(node('h4','My Submissions'));for(const row of submissions){const line=node('div','','community-line');line.append(node('span',displayLabel(row.kind)+' — '+row.title+' · '+displayLabel(row.status)));if(row.status==='pending')line.append(btn('Withdraw',()=>{if(confirm('Withdraw this pending submission?'))void mutate(rev,uid,()=>get(client.from('collector_contributions').delete().eq('user_id',uid).eq('id',row.id)),'Submission withdrawn.')}));contrib.append(line)}}else note(contrib,'No submissions yet.');
    }catch(error){if(revision===rev)loading.textContent='Collector tools could not be loaded. Refresh to retry.';}
  }
  async function directory(parent,user,rev) {
    const panel=node('section');parent.append(panel);note(panel,'Find public collector profiles, share collections, and discover books. Private profiles do not appear here.');
    const tools=node('div','','community-actions');const search=input('search',24,'Search Usernames');search.value=filter;search.setAttribute('aria-label','Search Collector Usernames');
    const form=node('form','','community-search');form.append(search);const find=node('button','Search');find.type='submit';form.append(find);form.onsubmit=e=>{e.preventDefault();filter=search.value.trim().toLowerCase();offset=0;void refresh()};tools.append(form);
    panel.append(tools);
    if(user){const tabs=node('div','','community-directory-filters');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Filter Collectors');for(const [value,label] of [['all','All Collectors'],['following','Following'],['followers','Followers']]){const tab=btn(label,()=>{if(directoryFilter===value)return;directoryFilter=value;offset=0;void refresh()});tab.setAttribute('aria-pressed',String(directoryFilter===value));tabs.append(tab)}panel.append(tabs)}
    const list=node('div','','community-directory');panel.append(list);note(list,'Loading collectors…');
    let related=[];
    try{
      if(user&&directoryFilter!=='all'){const incoming=directoryFilter==='followers',own=incoming?'followed_id':'follower_id',other=incoming?'follower_id':'followed_id';related=(await pages(()=>client.from('collector_follows').select(other).eq(own,user.id).order(other))).map(r=>r[other]);}
      if(revision!==rev)return;
      if(user&&directoryFilter!=='all'&&!related.length){list.replaceChildren();note(list,directoryFilter==='followers'?'No public collectors are following you yet.':'You are not following any collectors yet.');return}
      let query=client.from('collector_profiles').select('user_id,username,bio,avatar,live_shelf_public,wants_public,showcase_public').eq('profile_public',true);
      if(filter)query=query.ilike('username','%'+filter.replace(/[^a-z0-9_]/g,'')+'%');
      if(user&&directoryFilter!=='all')query=query.in('user_id',related);
      const rows=await get(query.order('username').range(offset,offset+35));if(revision!==rev)return;
      list.replaceChildren();if(!rows.length)note(list,'No matching public collectors.');
      for(const p of rows){const card=node('div','','community-collector');const avatar=img(p.avatar,'','community-avatar');if(avatar)card.append(avatar);const info=node('div');info.append(routeLink('@'+p.username,profileHref(p.username)));if(p.bio)info.append(node('p',p.bio));const visibility=[p.live_shelf_public?'Public Bookshelf':'Private Bookshelf',p.wants_public?'Want List':null,p.showcase_public?'Showcase':null].filter(Boolean);if(visibility.length)info.append(node('span',visibility.join(' · '),'muted'));card.append(info);list.append(card)}
      const paging=node('div','','community-actions');if(offset>0)paging.append(btn('Previous',()=>{offset=Math.max(0,offset-36);void refresh()}));if(rows.length===36)paging.append(btn('Next',()=>{offset+=36;void refresh()}));panel.append(paging);
    }catch(error){if(revision===rev){list.replaceChildren();note(list,'Collector directory unavailable. Refresh to retry.')}}
  }
  async function publicProfile(parent,handle,user,rev) {
    const shell=node('section','','community-section');parent.append(shell);
    note(shell,'Loading profile…');
    try{
      if(!/^[a-z0-9_]{3,24}$/.test(handle))throw Error('Invalid username');
      const p=await get(client.from('collector_profiles').select(columns).eq('username',handle).eq('profile_public',true).maybeSingle());
      if(revision!==rev)return;shell.replaceChildren();
      if(!p){note(shell,'This profile is private or does not exist.');return}
      const intro=node('div','','community-collector');const avatar=img(p.avatar,'Profile photo','community-avatar');if(avatar)intro.append(avatar);const heading=node('div');heading.append(node('h2','@'+p.username));if(p.bio)heading.append(node('p',p.bio));if(p.favorite_authors)heading.append(node('p','Favorite Authors: '+p.favorite_authors,'muted'));intro.append(heading);shell.append(intro);
      if(user&&user.id!==p.user_id){const follow=await get(client.from('collector_follows').select('followed_id').eq('follower_id',user.id).eq('followed_id',p.user_id).maybeSingle());if(revision!==rev)return;
        const action=btn(follow?'Unfollow':'Follow Collector',()=>{action.disabled=true;void mutate(rev,user.id,()=>follow?get(client.from('collector_follows').delete().eq('follower_id',user.id).eq('followed_id',p.user_id)):get(client.from('collector_follows').insert({follower_id:user.id,followed_id:p.user_id})),follow?'Collector unfollowed.':'Collector followed.').finally(()=>{action.disabled=false})});shell.append(action)}
      if(p.live_shelf_public){const shelf=section('Shared Bookshelf',shell);const rows=knownRows(await pages(()=>client.rpc('get_live_collector_shelf',{target_id:p.user_id}).order('book_id')));if(revision!==rev)return;
        showStats(shelf,rows.map(r=>r.book_id),ownedFormatCounts(rows));showBooks(shelf,rows.map(r=>r.book_id));}
      if(p.wants_public){const wants=section('Want List',shell);const rows=await pages(()=>client.from('collector_wants').select('book_id,edition').eq('user_id',p.user_id).order('book_id'));if(revision!==rev)return;wantsList(wants,rows)}
      if(p.showcase_public){const show=section('Collection Showcase',shell);const photos=await get(client.from('collector_showcases').select('title,caption,photo').eq('user_id',p.user_id).order('created_at',{ascending:false}).limit(30));if(revision!==rev)return;gallery(show,photos)}
    }catch(error){if(revision===rev){shell.replaceChildren();note(shell,'This profile could not be loaded. Return to the directory or refresh.')}}
  }
  async function privateWantPage(parent,user,rev) {
    if(!user){
      if(window.collectionSession?.())note(parent,window.collectionLoading?.()?'Loading your want list…':'Use Retry Sync to restore your account.');
      else {note(parent,'Sign in to view your want list.');parent.append(btn('Sign In / Register',()=>$('accountOpen').click()));}
      return;
    }
    const uid=user.id,loading=node('p','Loading your want list…','muted');parent.append(loading);
    try {
      const rows=await pages(()=>client.from('collector_wants').select('book_id,edition').eq('user_id',uid).order('book_id'));
      if(revision!==rev||account()?.id!==uid)return;
      const wants=knownRows(rows);
      loading.remove();
      parent.append(node('div',wants.length+(wants.length===1?' wanted work':' wanted works'),'muted'));
      wantsList(parent,wants,id=>void mutate(rev,uid,async()=>{await get(client.from('collector_wants').delete().eq('user_id',uid).eq('book_id',id));window.collectionUpdateWanted?.(uid,id,false)},'Want removed.'));
    }catch(error){if(revision===rev){loading.textContent='Your want list could not be loaded.';parent.append(btn('Retry',()=>void refresh(true)))}}
  }
  async function privateStatisticsPage(parent,user,rev) {
    if(!user){
      if(window.collectionSession?.())note(parent,window.collectionLoading?.()?'Loading your collection statistics…':'Use Retry Sync to restore your account.');
      else {note(parent,'Sign in to view your collection statistics.');parent.append(btn('Sign In / Register',()=>$('accountOpen').click()));}
      return;
    }
    const uid=user.id,loading=node('p','Loading collection statistics…','muted');parent.append(loading);
    try {
      const rows=await pages(()=>client.from('bookshelves').select('book_id,format').eq('user_id',uid).eq('owned',true).order('book_id'));
      if(revision!==rev||account()?.id!==uid)return;
      const ownedRows=knownRows(rows);loading.remove();
      showStats(parent,ownedRows.map(r=>r.book_id),ownedFormatCounts(ownedRows),true);
    }catch(error){if(revision===rev){loading.textContent='Collection statistics could not be loaded.';parent.append(btn('Retry',()=>void refresh(true)))}}
  }
  async function privateShowcasePage(parent,user,rev) {
    if(!user){
      if(window.collectionSession?.())note(parent,window.collectionLoading?.()?'Loading your showcase…':'Use Retry Sync to restore your account.');
      else {note(parent,'Sign in to view your collection showcase.');parent.append(btn('Sign In / Register',()=>$('accountOpen').click()));}
      return;
    }
    const uid=user.id,loading=node('p','Loading your showcase…','muted');parent.append(loading);
    try{
      const photos=await get(client.from('collector_showcases').select('id,title,caption,photo').eq('user_id',uid).order('created_at',{ascending:false}).limit(30));
      if(revision!==rev||account()?.id!==uid)return;
      loading.remove();
      gallery(parent,photos,id=>{if(confirm('Remove this photograph?'))void mutate(rev,uid,()=>get(client.from('collector_showcases').delete().eq('user_id',uid).eq('id',id)),'Photograph removed.')},row=>{const title=prompt('Photograph title',row.title);if(title===null||!title.trim())return;const caption=prompt('Photograph caption',row.caption||'');if(caption===null)return;void mutate(rev,uid,()=>get(client.from('collector_showcases').update({title:title.trim().slice(0,120),caption:caption.trim().slice(0,500)}).eq('user_id',uid).eq('id',row.id)),'Photograph updated.')});
      if(photos.length===30)note(parent,'Showing your most recent 30 photos.');
    }catch(error){if(revision===rev){loading.textContent='Your showcase could not be loaded.';parent.append(btn('Retry',()=>void refresh(true)))}}
  }
  async function refresh(keepMessage=false) {
    const rev=++revision;if(page!=='collectors'&&page!=='wantlist'&&page!=='statistics'&&page!=='showcase'&&page!=='directory'){root.replaceChildren();message.textContent='';return}
    const user=account(),uid=user?.id||null;
    if(uid!==lastUser){directoryFilter='all';offset=0;expanded.clear();lastUser=uid}
    root.replaceChildren();if(!keepMessage)message.textContent='';
    if(page==='wantlist'){await privateWantPage(root,user,rev);return}
    if(page==='statistics'){await privateStatisticsPage(root,user,rev);return}
    if(page==='showcase'){await privateShowcasePage(root,user,rev);return}
    const handle=new URLSearchParams(location.search).get('collector');
    if(page==='directory'){if(handle)await publicProfile(root,handle,user,rev);else await directory(root,user,rev);return}
    if(user)void privateTools(root,user,rev);else {const guestTools=collectorTools(root);if(window.collectionSession?.()){note(guestTools,window.collectionLoading?.()?'Loading your saved collection…':'Your account is signed in. Use Retry Sync to restore your collection.');}else {const controls=node('div','','community-actions');controls.append(btn('Sign In to Use Collector Tools',()=>$('accountOpen').click()));guestTools.append(controls);note(guestTools,'Join Novelography to save your bookshelf across devices, manage your want list, share photographs, and follow collectors. Browsing the catalog and public profiles is open to everyone.');}}
  }
  return refresh;
}
