"""Run with Python Playwright and Chromium from the repository root."""
from playwright.sync_api import sync_playwright, expect

mock = """
const profiles={}, shelves={}
window.supabase={createClient:()=>({
 auth:{onAuthStateChange(cb){
   window.login=id=>cb(id?'SIGNED_IN':'SIGNED_OUT',id?{user:{id,email:id+'@example.org',created_at:'2020-03-04T12:00:00Z'}}:null)
   login(null)
 },signOut(){login(null);return {}}},
 from(table){return {
   select(){return this},eq(k,id){this.id=id;return this},order(){return this},
   range(){return {data:shelves[this.id]||[]}},
   maybeSingle(){return this.id==='slow'?new Promise(resolve=>window.finish=()=>resolve({data:profiles.a})):{data:profiles[this.id]}},
   upsert(row){
    if(table==='bookshelves') shelves[row[0].user_id]=row
    else profiles[row.user_id]=row
    return {}
   }
 }}
})}
"""
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page = browser.new_page(viewport={'width':375,'height':812})
    page.set_default_timeout(3000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.route('https://cdn.jsdelivr.net/**', lambda route: route.fulfill(body=mock))
    page.route('http://localhost/profile.js', lambda route: route.fulfill(path='profile.js'))
    page.route('http://localhost/index.html', lambda route: route.fulfill(path='index.html'))
    page.goto('http://localhost/index.html')
    expect(page.locator('#profileOpen')).to_be_hidden()
    page.fill('#q','Jurassic Park')
    expect(page.locator('#list')).to_contain_text('Jurassic Park')
    page.evaluate("login('a')")
    page.wait_for_selector('#profileOpen')
    page.click('#mode')
    page.locator('.owned').first.check()
    page.click('#profileOpen')
    expect(page.locator('#statistics')).to_contain_text('1 of')
    expect(page.locator('#membership')).to_contain_text('2020')
    for field,value in [('username','ALICE'),('display_name','Alice'),('bio','Private'),('favorite_authors','A, B')]:
        page.fill('[name='+field+']',value)
    page.set_input_files('[name=picture]', dict(name='photo.png',mimeType='image/png',buffer=page.screenshot()))
    page.wait_for_selector('#portrait')
    page.click('#profileForm button[type=submit]')
    expect(page.locator('#profileMessage')).to_contain_text('saved')
    page.click('#dismissProfile')
    page.click('#logout')
    expect(page.locator('#profileOpen')).to_be_hidden()
    page.evaluate("login('slow')")
    page.click('#profileOpen')
    page.evaluate("login('b')")
    expect(page.locator('#collector')).to_be_hidden()
    page.click('#profileOpen')
    page.evaluate('finish()')
    expect(page.locator('[name=bio]')).to_have_value('')
    expect(page.locator('#portrait')).to_be_hidden()
    expect(page.locator('#statistics')).to_contain_text('0 of')
    page.evaluate("login('a')")
    expect(page.locator('#collector')).to_be_hidden()
    page.click('#profileOpen')
    expect(page.locator('[name=username]')).to_have_value('alice')
    expect(page.locator('#portrait')).to_be_visible()
    expect(page.locator('#statistics')).to_contain_text('1 of')
    assert not errors, errors
    browser.close()
