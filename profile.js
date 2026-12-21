function collectorProfile(client, account) {
  const dialog = $('collector');
  const form = $('profileForm');
  const fields = form.elements;
  const message = $('profileMessage');
  const photo = $('portrait');
  const visibility = $('profileVisibility');
  let revision = 0;
  const shareFields = ['live_shelf_public','wants_public','showcase_public'];
  function applyPrivacy() {
    for(const name of shareFields){fields[name].disabled=!fields.profile_public.checked;if(!fields.profile_public.checked)fields[name].checked=false;}
  }
  fields.profile_public.onchange=applyPrivacy;
  function showVisibility() {
    visibility.textContent = fields.profile_public.checked
      ? (fields.live_shelf_public.checked ? 'Public Profile · Public Bookshelf' : 'Public Profile · Private Bookshelf')
      : 'Private · Only You';
  }

  function portrait(url) {
    photo.hidden = !url;
    if (url) photo.src = url;
    else photo.removeAttribute('src');
  }

  function clear() {
    revision++;
    dialog.close();
    form.reset();
    form.hidden = true;
    portrait(null);
    message.textContent = $('membership').textContent = $('statistics').textContent = '';
    visibility.textContent = '';
  }
  dialog.oncancel = () => clear();
  $('dismissProfile').onclick = clear;
  $('removePhoto').onclick = () => {
    fields.picture.value = '';
    portrait(null);
  };

  $('profileOpen').onclick = async () => {
    const user = account();
    if (!user) return;
    clear();
    const request = revision;
    const counts = Object.entries(data).map(([author, books]) =>
      books.filter(book => owned.has(shelfId(key(author, book)))).length);
    const total = Object.values(data).flat().length;
    $('statistics').textContent = counts.reduce((a,b) => a+b, 0) + ' of ' + total +
      ' catalog books owned · ' + counts.filter(Boolean).length + ' authors collected';
    $('membership').textContent = 'Member since ' + new Date(user.created_at)
      .toLocaleDateString(undefined, {dateStyle:'long'});
    dialog.showModal();
    message.textContent = 'Loading profile…';
    try {
      const {data: row, error} = await client.from('collector_profiles')
        .select('username,bio,favorite_authors,avatar,profile_public,live_shelf_public,wants_public,showcase_public').eq('user_id', user.id).maybeSingle();
      if (request !== revision) return;
      if (error) throw error;
      for (const field of ['username','bio','favorite_authors'])
        fields[field].value = row?.[field] || '';
      portrait(row?.avatar);
      for(const name of ['profile_public',...shareFields])fields[name].checked=Boolean(row?.[name]);
      applyPrivacy();
      showVisibility();
      fields.editor.disabled = false;
      form.hidden = false;
      message.textContent = '';
    } catch {
      if (request === revision) message.textContent = 'Profile unavailable. Close and reopen to retry.';
    }
  };

  fields.picture.onchange = async () => {
    const file = fields.picture.files[0];
    if (!file) return;
    const request = revision;
    fields.editor.disabled = true;
    try {
      if (file.size > 10000000 || !/^image\/(jpeg|png|webp)$/.test(file.type)) throw Error();
      const bitmap = await createImageBitmap(file);
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 192;
      const {width, height} = bitmap;
      const side = Math.min(width, height);
      canvas.getContext('2d').drawImage(bitmap,(width-side)/2,(height-side)/2,side,side,0,0,192,192);
      bitmap.close();
      if (request !== revision) return;
      portrait(canvas.toDataURL('image/jpeg',0.8));
      message.textContent = '';
    } catch {
      if (request === revision) message.textContent = 'Choose a JPEG, PNG, or WebP up to 10 MB.';
    } finally {
      if (request === revision) {
        fields.picture.value = '';
        fields.editor.disabled = false;
      }
    }
  };

  form.onsubmit = async event => {
    event.preventDefault();
    const user = account();
    if (!user) return;
    const request = revision;
    const row = {user_id:user.id, avatar:photo.getAttribute('src')};
    for (const field of ['username','bio','favorite_authors'])
      row[field] = fields[field].value.trim();
    row.username = row.username.toLowerCase();
    if (!/^[a-z0-9_]{3,24}$/.test(row.username)) {
      message.textContent = 'Choose a username with 3–24 letters, numbers, or underscores.';
      return;
    }
    // The legacy required column mirrors the username; it is never a separate identity.
    row.display_name = row.username;
    row.profile_public=fields.profile_public.checked;
    row.shelf_public=false; // retire legacy snapshot permission
    for(const name of shareFields)row[name]=row.profile_public&&fields[name].checked;
    fields.editor.disabled = true;
    message.textContent = 'Saving…';
    try {
      const {error} = await client.from('collector_profiles').upsert(row,{onConflict:'user_id'});
      if (request !== revision) return;
      if (error) throw error;
      fields.username.value = row.username;
      showVisibility();
      message.textContent = 'Profile saved.';
      if(window.communityRefresh)void window.communityRefresh();
      if(window.forumRefresh)void window.forumRefresh();
    } catch (error) {
      if (request === revision) message.textContent = error.code === '23505'
        ? 'That username is already taken.' : 'Could not save. Please try again.';
    } finally {
      if (request === revision) fields.editor.disabled = false;
    }
  };
  return clear;
}
