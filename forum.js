/* A classic public message board. The database enforces identity, ownership and moderation. */
function collectorForum(client, account) {
  const root=$('forumContent'), message=$('forumMessage');
  const categories=['General Discussion','Authors & Books','Vintage Paperbacks','First Editions & Identification','Rare Finds & Collections','Catalog Suggestions'];
  const topicColumns='id,author_username,category,title,body,created_at,edited_at,locked';
  const replyColumns='id,topic_id,author_username,body,created_at,edited_at';
  const size=25, route='?view=forum';
  let revision=0;
  const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const node=(tag,text='',cls='')=>el(tag,text,cls);
  const btn=(label,fn)=>{const b=node('button',label);b.type='button';b.onclick=fn;return b};
  const note=(parent,text)=>parent.append(node('p',text,'muted'));
  const date=value=>new Date(value).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'});
  const topicHref=id=>route+'&topic='+encodeURIComponent(id);
  const listHref=(category,offset)=>route+(category?'&category='+encodeURIComponent(category):'')+(offset?'&start='+offset:'');
  const threadHref=(id,offset)=>topicHref(id)+(offset?'&start='+offset:'');
  const guard=(rev,uid)=>revision===rev&&page==='forum'&&(account()?.id||null)===uid;
  async function get(query){const {data,error}=await query;if(error)throw error;return data}
  function errorText(error){
    if(/posting limit/i.test(error?.message||''))return 'Posting limit reached. Wait a few seconds before trying again.';
    if(error?.code==='23505')return 'You have already reported this post.';
    if(error?.code==='23503')return 'Your username or this topic has changed. Refresh and try again.';
    if(error?.code==='42501'||error?.code==='PGRST116')return 'This action is no longer available. Refresh and try again.';
    return 'Could not complete that action. Please try again.';
  }
  function field(form,label,control){const l=node('label',label);control.setAttribute('aria-label',label);l.append(control);form.append(l);return control}
  function textInput(max,value=''){const x=node('input');x.type='text';x.required=true;x.maxLength=max;x.value=value;return x}
  function area(max,value=''){const x=node('textarea');x.required=true;x.maxLength=max;x.rows=5;x.value=value;return x}
  function choices(initial,all=false){const s=node('select');if(all){const o=node('option','All Categories');o.value='';s.append(o)}for(const c of categories){const o=node('option',c);o.value=c;s.append(o)}s.value=initial||(all?'':categories[0]);return s}
  function disclosure(parent,label){const d=node('details','','forum-disclosure');d.append(node('summary',label));parent.append(d);return d}
  function form(parent,submitLabel,rev,uid,handler){
    const f=node('form','','forum-form'),button=node('button',submitLabel),status=node('p','','forum-form-status');
    button.type='submit';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
    f.onsubmit=async e=>{
      e.preventDefault();if(!guard(rev,uid)||button.disabled)return;
      button.disabled=true;status.textContent='Saving…';
      try{await handler();if(guard(rev,uid))status.textContent='Saved.'}
      catch(error){if(guard(rev,uid))status.textContent=errorText(error)}
      finally{button.disabled=false}
    };
    parent.append(f);return {f,finish:()=>f.append(button,status),status};
  }
  function contributionGate(parent,profile,user){
    if(profile){note(parent,'Posting as @'+profile.username+'. Forum posts and usernames are public; your profile and bookshelf privacy settings stay unchanged.');return true}
    if(user){note(parent,'Choose a username in your collector profile before posting. You do not have to make your profile public.');parent.append(btn('Create a Collector Profile',()=>$('profileOpen').click()))}
    else if(window.collectionSession?.()){note(parent,'Your account is still loading. If necessary, use Retry Sync in My Account.');parent.append(routeLink('My Account','?view=collectors'))}
    else {note(parent,'Everyone can read the forum. Sign in or register to join the discussion.');parent.append(btn('Sign In to Post',()=>$('accountOpen').click()))}
    return false;
  }
  function pager(parent,offset,hasNext,href){const row=node('div','','forum-actions');if(offset>0)row.append(routeLink('Previous Page',href(Math.max(0,offset-size))));if(hasNext)row.append(routeLink('Next Page',href(offset+size)));if(row.childNodes.length)parent.append(row)}
  function forumRules(parent){const d=disclosure(parent,'Forum Guidelines');note(d,'Keep discussions friendly and book-related. No harassment, spam, piracy, or personal contact details. Report problematic posts for review.')}
  async function topics(parent,user,profile,rev,category,offset){
    const uid=user?.id||null;
    parent.append(node('p','Talk about books, identify editions, share discoveries, and help fellow collectors.'));
    forumRules(parent);
    const controls=node('div','','forum-actions');
    const filter=node('form','','forum-filter');const select=choices(category,true);select.setAttribute('aria-label','Forum Category');
    const search=node('button','Show Topics');search.type='submit';filter.append(select,search);
    filter.onsubmit=e=>{e.preventDefault();navigate(listHref(select.value,0))};controls.append(filter);parent.append(controls);
    const compose=disclosure(parent,'Start a New Topic');
    if(contributionGate(compose,profile,user)){
      const {f,finish}=form(compose,'Post Topic',rev,uid,async()=>{
        const row=await get(client.from('forum_topics').insert({author_username:profile.username,category:kind.value,title:title.value.trim(),body:body.value.trim()}).select('id').single());
        if(guard(rev,uid))navigate(topicHref(row.id));
      });
      const kind=field(f,'Category',choices(category));
      const title=field(f,'Topic Title',textInput(160));title.minLength=3;
      const body=field(f,'Message',area(8000));finish();
    }
    const list=node('div','','forum-list');parent.append(list);note(list,'Loading topics…');
    let query=client.from('forum_topics').select('id,category,title,author_username,created_at,locked');
    if(category)query=query.eq('category',category);
    const rows=await get(query.order('created_at',{ascending:false}).order('id').range(offset,offset+size));
    if(!guard(rev,uid))return;
    const totals=rows.length?await get(client.from('forum_reply_counts').select('topic_id,reply_count').in('topic_id',rows.map(row=>row.id))):[];
    if(!guard(rev,uid))return;
    const counts=new Map(totals.map(row=>[row.topic_id,row.reply_count]));
    list.replaceChildren();
    const head=node('div','','forum-list-header');head.append(node('strong',category||'All Topics'),node('span','Replies'));list.append(head);
    if(!rows.length)note(list,offset?'No more topics on this page.':'No topics yet. Be the first to start a discussion!');
    for(const row of rows.slice(0,size)){
      const item=node('article','','forum-topic-row'),main=node('div','','forum-topic-main');
      main.append(routeLink(row.title,topicHref(row.id)));
      main.append(node('div',(row.locked?'Locked · ':'')+row.category+' · @'+row.author_username,'muted'));
      main.append(node('div',date(row.created_at),'muted'));
      const count=node('div',String(counts.get(row.id)??0),'forum-count');count.setAttribute('aria-label',count.textContent+' replies');
      item.append(main,count);list.append(item);
    }
    pager(parent,offset,rows.length>size,n=>listHref(category,n));
  }
  function report(parent,id,reply,profile,user,rev){
    if(!user||!profile)return;
    const uid=user.id,d=disclosure(parent,'Report');
    const {f,finish,status}=form(d,'Submit Report',rev,uid,async()=>{
      await get(client.from('forum_reports').insert({topic_id:id,reply_id:reply||null,reason:reason.value.trim()}));
      if(guard(rev,uid)){status.textContent='Report submitted for review.';d.replaceChildren(node('p','Report submitted for review.','muted'))}
    });
    const reason=field(f,'Reason for Report',area(1000));finish();
  }
  function post(parent,row,topic,profile,user,rev,isTopic){
    const uid=user?.id||null,article=node('article','','forum-post');
    const meta=node('div','','forum-post-meta');meta.append(node('strong','@'+row.author_username),node('span',date(row.created_at)+(row.edited_at?' · Edited':''),'muted'));
    article.append(meta,node('div',row.body,'forum-post-body'));
    const actions=node('div','','forum-post-actions');article.append(actions);
    if(profile?.username===row.author_username&&!topic.locked){
      const d=disclosure(actions,isTopic?'Edit Topic':'Edit Reply');
      const {f,finish}=form(d,'Save Edit',rev,uid,async()=>{
        const patch={body:body.value.trim()};if(isTopic)patch.title=title.value.trim();
        await get(client.from(isTopic?'forum_topics':'forum_replies').update(patch).eq('id',row.id).select('id').single());
        if(guard(rev,uid))void refresh();
      });
      const title=isTopic?field(f,'Topic Title',textInput(160,row.title)):null;if(title)title.minLength=3;
      const body=field(f,'Message',area(8000,row.body));finish();
    }
    if(profile?.username===row.author_username&&!isTopic){
      const del=btn('Delete Reply',async()=>{if(!guard(rev,uid)||!confirm('Delete your reply?'))return;del.disabled=true;try{await get(client.from('forum_replies').delete().eq('id',row.id).select('id').single());if(guard(rev,uid))void refresh()}catch(e){if(guard(rev,uid))message.textContent=errorText(e)}finally{del.disabled=false}});actions.append(del);
    }
    if(profile?.username===row.author_username&&isTopic&&!topic.locked){
      const withdraw=btn('Withdraw Topic',async()=>{if(!guard(rev,uid)||!confirm('Replace your topic title and message with a withdrawal notice? Other collectors’ replies will remain.'))return;withdraw.disabled=true;try{await get(client.from('forum_topics').update({title:'[Withdrawn Topic]',body:'[Removed by the author.]'}).eq('id',row.id).select('id').single());if(guard(rev,uid))void refresh()}catch(e){if(guard(rev,uid))message.textContent=errorText(e)}finally{withdraw.disabled=false}});actions.append(withdraw);
    }
    if(profile?.username!==row.author_username)report(actions,topic.id,isTopic?null:row.id,profile,user,rev);
    if(!actions.childNodes.length)actions.remove();
    parent.append(article);
  }
  async function thread(parent,user,profile,rev,id,offset){
    const uid=user?.id||null;
    parent.append(routeLink('All Forum Topics',route));
    if(!UUID.test(id)){note(parent,'This topic does not exist.');return}
    const topic=await get(client.from('forum_topics').select(topicColumns).eq('id',id).maybeSingle());
    if(!guard(rev,uid))return;
    if(!topic){note(parent,'This topic is unavailable or has been removed.');return}
    parent.append(node('p',topic.category,'muted'),node('h3',topic.title,'forum-thread-title'));
    post(parent,topic,topic,profile,user,rev,true);
    const replies=node('section','','forum-replies');replies.append(node('h3','Replies'));parent.append(replies);
    const rows=await get(client.from('forum_replies').select(replyColumns).eq('topic_id',id).order('created_at').order('id').range(offset,offset+size));
    if(!guard(rev,uid))return;
    if(!rows.length)note(replies,offset?'No more replies on this page.':'No replies yet.');
    for(const row of rows.slice(0,size))post(replies,row,topic,profile,user,rev,false);
    pager(parent,offset,rows.length>size,n=>threadHref(id,n));
    if(topic.locked){note(parent,'This topic is locked. New replies are closed.');return}
    const reply=node('section','','forum-reply-form');reply.append(node('h3','Leave a Reply'));parent.append(reply);
    if(contributionGate(reply,profile,user)){
      const {f,finish}=form(reply,'Post Reply',rev,uid,async()=>{
        await get(client.from('forum_replies').insert({topic_id:id,author_username:profile.username,body:body.value.trim()}));
        if(guard(rev,uid)){const {count,error}=await client.from('forum_replies').select('id',{count:'exact',head:true}).eq('topic_id',id);if(!guard(rev,uid))return;if(!error&&count>0){const last=Math.floor((count-1)/size)*size;if(last!==offset){navigate(threadHref(id,last));return}}void refresh()}
      });
      const body=field(f,'Reply',area(8000));finish();
    }
  }
  async function refresh(){
    const rev=++revision;root.replaceChildren();message.textContent='';
    if(page!=='forum')return;
    const user=account(),uid=user?.id||null;
    const params=new URLSearchParams(location.search),id=params.get('topic');
    const category=categories.includes(params.get('category'))?params.get('category'):'';
    const offset=Math.floor(Math.min(25000,Math.max(0,Number(params.get('start'))||0))/size)*size;
    note(root,'Loading forum…');
    try{
      let profile=null;
      if(user)profile=await get(client.from('collector_profiles').select('username').eq('user_id',uid).maybeSingle());
      if(!guard(rev,uid))return;
      root.replaceChildren();
      if(id)await thread(root,user,profile,rev,id,offset);else await topics(root,user,profile,rev,category,offset);
    }catch(e){if(guard(rev,uid)){root.replaceChildren(routeLink('All Forum Topics',route));note(root,'The forum is temporarily unavailable. Please try again.');root.append(btn('Retry',()=>void refresh()))}}
  }
  return refresh;
}
