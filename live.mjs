import {chromium} from 'playwright-core'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
fs.mkdirSync('.tmp',{recursive:true})
const folder=fs.mkdtempSync(resolve('.tmp/public-'))
const url='https://helloshen007.github.io/project-hub-learning/'
console.log(folder)
for(const f of ['index.html',...fs.readdirSync('build/assets').map(x=>'assets/'+x)]){
const r=await fetch(url+(f==='index.html'?'':f),{redirect:'error'})
console.log(f,r.status);assert.equal(r.status,200);assert.ok(Buffer.from(await r.arrayBuffer()).equals(fs.readFileSync('build/'+f)))}
const b=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking','--no-first-run','--inprivate']})
try{
for(const width of [1340,390]){
const ctx=await b.newContext({viewport:{width,height:844},isMobile:width<450,hasTouch:width<450,permissions:['clipboard-read','clipboard-write']})
assert.equal((await ctx.cookies()).length,0)
const page=await ctx.newPage(),errors=[],scripts=[]
page.on('pageerror',e=>errors.push(e.message))
page.on('response',r=>{if(r.url().includes('/assets/index-'))scripts.push([r.status(),new URL(r.url()).pathname])})
page.setDefaultTimeout(7000)
const response=await page.goto(url,{timeout:25000})
console.log('GET',width,response.status(),page.url()===url,await page.title(),scripts)
assert.equal(response.status(),200)
assert.equal(page.url(),url)
await page.locator('.shelf').waitFor()
assert.ok(scripts.some(s=>s[0]===200&&s[1].endsWith('.js')))
await page.screenshot({path:folder+'/home'+width+'.png'})
const routes=[]
for(const p of ['ai','board','edge']){
 await page.goto(url+'#/'+p)
 await page.locator('.catalog.p'+routes.length).waitFor()
 if(p==='edge')await page.screenshot({path:folder+'/index'+width+'.png'})
 routes.push(await page.locator('.row').evaluateAll(a=>a.map(l=>l.href)))
}
assert.deepEqual(routes.map(r=>r.length),[18,8,14])
let external=0,local=0
for(const h of routes.flat()){
 const id=h.split('/').at(-1)
 await page.goto(h);if(width===1340)await page.reload({timeout:20000})
 await page.locator('#s0 small').filter({hasText:id+'　'}).waitFor()
 assert.equal(await page.locator('details[open]').count(),0)
 assert.equal(await page.locator('section').count(),6)
 assert.ok(await page.locator('#s4 details').count()>=2)
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id)
 assert.ok((await page.locator('#copy pre').textContent()).includes(id))
 if(await page.locator('#s3 a[href^="https:"]').count())external++
 else if(await page.locator('#s3 button').count())local++
 await page.locator('#s4 summary').first().click()
 assert.ok(await page.locator('#s4 details[open] p').first().isVisible())
 await page.locator('aside button').last().click()
 assert.equal(await page.locator('aside button').last().getAttribute('aria-current'),'true')
 await page.locator('#s5 summary').first().click()
 assert.ok(await page.locator('#s5 details[open] li').count()>0)
 if(['L08','U2','E2-2'].includes(id)){
 await page.locator('aside button').first().click()
 await page.screenshot({path:folder+'/'+id+width+'.png'})
 await page.locator('aside button').nth(2).click()
 await page.screenshot({path:folder+'/'+id+'example'+width+'.png'})
 await page.locator('aside button').last().click()
 await page.waitForTimeout(150);await page.screenshot({path:folder+'/'+id+'lab'+width+'.png'})
 }
 if(id==='L08'){
 await page.locator('#s5 summary').first().click()
 await page.locator('aside button').nth(3).click()
 await page.waitForTimeout(250)
 const y=await page.evaluate(()=>scrollY)
 assert.ok(y>400)
 await page.reload({timeout:25000})
 await page.locator('#s3').waitFor()
 await page.waitForTimeout(400)
 assert.ok(Math.abs(await page.evaluate(()=>scrollY)-y)<25,'restore')
 await page.locator('section button.button').click()
 assert.ok((await page.evaluate(()=>navigator.clipboard.readText())).includes('L08'))
 await page.locator('.read input').check()
 await page.goto(url+'#/');await page.locator('.shelf').waitFor()
 assert.equal(await page.locator('a.button').first().getAttribute('href'),'#/ai/L08')
 }
}
assert.deepEqual(errors,[])
assert.equal(external+local,40)
console.log('incognito',width,routes.map(r=>r.length),external,local,'ok')
await ctx.close()
}
}finally{await b.close()}