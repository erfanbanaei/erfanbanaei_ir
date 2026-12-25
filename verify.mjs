import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { strict as assert } from 'node:assert'
import { projects, featured, websites, gallery, moreProjects, legacySlugs } from './portfolio.mjs'
import { stack } from './stack.mjs'

assert.deepEqual(featured.map(p=>p.slug),['sijaam','heshiyar-mali','random','qr-code'])
assert.deepEqual(websites.map(p=>p.slug),['netports','tendohub'])
assert.deepEqual(gallery,[...featured,...websites])
assert.deepEqual(projects,[...gallery,...moreProjects])
assert.equal(websites[1].org,'https://github.com/TendoHub')
assert.equal(websites[1].source,websites[1].org+'/TendoHub')
for(const p of websites){
 assert.equal(p.shots.length,2)
 for(const file of p.shots){
   const image=readFileSync('dist/assets/projects/'+file)
   assert(image.length>30000 && image.readUInt16BE()===0xffd8)
 }
}
assert.equal(new Set(projects.map(p=>p.slug)).size,projects.length)
assert.deepEqual(featured.map(p=>p.shots.length),[15,4,8,5])
const repos = projects.filter(p=>p.repo).map(p=>p.repo)
assert.deepEqual(moreProjects.map(p=>p.slug),['jobradar','baziroo'])
assert.equal(repos.length,5)
assert.equal(new Set(repos).size,repos.length)
assert.equal(stack.length,42)
const pages=readdirSync('dist',{recursive:true}).filter(p=>p.endsWith('.html'))
const anchors=['home','work','about','skills','resume','blog','contact']
const articleSections={projects:'work',now:'now',uses:'skills',resume:'resume',contact:'contact',blog:'blog',about:'about'}
for(const p of projects)articleSections['projects/'+p.slug]='project-'+p.slug
for(const slug of legacySlugs)articleSections['projects/'+slug]='catalog'
assert.equal(pages.length,2*(Object.keys(articleSections).length+1))
let references=0
let firstLinks
for(const lang of ['fa','en']){
 const home=lang==='en'?'/en/':'/'
 const html=readFileSync(join('dist',home,'index.html'),'utf8')
 assert(html.includes('<html lang="'+lang+'" dir="'+(lang==='fa'?'rtl':'ltr')+'">'))
 assert.equal(html.match(/<h1\b/g)?.length,1)
 assert(!html.includes('undefined'))
 const outsideTemplates=html.replace(/<template[\s\S]*?<\/template>/g,'')
 const ids=[...outsideTemplates.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
 assert.equal(ids.length,new Set(ids).size)
 for(const id of anchors){
   assert(ids.includes(id),id)
   assert(html.match(/<header>[\s\S]+?<\/header>/)[0].includes('href="#'+id+'"'),id)
 }
 for(const [,id] of html.matchAll(/(?:aria-controls="|href="#)([^"]+)"/g))assert(ids.includes(id)||projects.some(p=>id==='project-'+p.slug),id)
 const slides=[...html.matchAll(/data-slide="([^"]+)"/g)].map(m=>m[1])
 assert.deepEqual(slides,['work','work-heshiyar-mali','work-random','work-qr-code','websites','work-tendohub'])
 // Static cards and animated devices share the same ordered deep links.
 const slideAnchors=[...html.matchAll(/id="([^"]+)" class="work-anchor"/g)].map(m=>m[1])
 assert.deepEqual(slideAnchors,slides.slice(1))
 const cards=[...html.matchAll(/class="project" data-item="(\d+)"/g)].map(m=>Number(m[1]))
 assert.deepEqual(cards,gallery.map((_,i)=>i))
 const namedLinks=[...outsideTemplates.matchAll(/<a class="(?:bot-link|language)" [^>]*aria-label="([^"]+)"[^>]*>(.*?)<\/a>/gs)]
 assert.equal(namedLinks.length,moreProjects.length+1)
 for(const [,label,body] of namedLinks){
   const visible=body.replace(/<svg[\s\S]*?<\/svg>/g,'').trim()
   assert(visible && label.includes(visible),label)
 }
 for(const anchor of slides)assert(ids.includes(anchor),anchor)
 for(const [,path] of html.matchAll(/(?:href|src|srcset)="(\/[^"]*)"/g)){
   assert(statSync(join('dist',path,path.endsWith('/')?'index.html':'')).size>0,path)
   references++
 }
 const external=[...html.matchAll(/<a [^>]*href="(https?:[^"]+)"[^>]*>/g)]
 const urls=external.map(([,url])=>new URL(url).href).sort()
 for(const [anchor,url] of external){
   assert(url.startsWith('https://') && !url.includes('fY85ck-pI5c'),url)
   assert(anchor.includes('rel="noopener noreferrer"')&&anchor.includes('target="_blank"'),url)
 }
 if(firstLinks)assert.deepEqual(urls,firstLinks)
 else firstLinks=urls
 for(const [key,,,url] of stack){
   assert(ids.includes('skill-'+key))
   if(url)assert(urls.includes(new URL(url).href),key)
 }
 assert.equal(html.match(/class="tech-icon"/g).length,stack.length)
 assert.equal(html.match(/class="work-device"/g).length,gallery.length)
 assert.equal(html.match(/class="work-housing"/g).length,gallery.length)
 assert.equal(html.match(/<template data-detail=/g).length,projects.length)
 assert.equal(html.match(/class="record-main"/g).length,moreProjects.length)
 assert.equal(html.match(/class="window-header"/g).length,websites.length)
 assert.equal(html.match(/data-web aria-label=/g).length,websites.length)
 assert.equal(html.match(/class="live-links"/g).length,websites.length)
 assert.equal(html.match(/class="web-views"/g).length,websites.length)
 assert.equal(html.match(/data-number="/g).length,gallery.length)
 assert(outsideTemplates.includes('href="https://github.com/TendoHub"'))
 assert(!html.includes('web-art'))
 assert.deepEqual([...outsideTemplates.matchAll(/data-app="([^"]+)"/g)].map(m=>m[1]),gallery.map(p=>p.image))
 assert.equal(html.match(/class="keyboard"/g).length,3)
 for(const [i,p] of projects.entries()){
   const marker='data-detail="'+i+'" data-slug="'+p.slug+'"'
   assert(html.includes(marker),p.slug)
   assert(outsideTemplates.includes('data-item="'+i+'"'),p.slug)
   const card=html.split(marker)[1].split('</template>')[0]
   const links=[p.website,p.demo,p.apk,p.article,p.video,p.telegram,p.post,p.org,p.source].filter(Boolean)
   if(p.repo)links.push('https://github.com/erfanbanaei/'+p.repo)
   if(p.package)links.push('https://cafebazaar.ir/app/'+p.package,'https://myket.ir/app/'+p.package)
   for(const link of links)assert(card.includes('href="'+link+'"'),p.slug+' '+link)
   for(const source of p.shots||[])assert(card.includes('/assets/projects/'+source),source)
   if(websites.includes(p))assert.equal(card.match(/data-src="/g).length,2)
   else if(p.shots?.length>1)assert.equal(card.match(/data-shot="/g).length,p.shots.length)
 }
 assert(ids.includes('catalog') && ids.includes('websites'))
 const catalog=html.split('<section id="catalog"')[1].split('</section>')[0]
 assert(!catalog.includes('data-filter')&&!catalog.includes('reveal-all'))
 assert.deepEqual([...catalog.matchAll(/class="bot-link" href="([^"]+)"/g)].map(m=>m[1]),['https://t.me/JobRadarIRBot','https://t.me/BaziRooBot'])
 for(const slug of legacySlugs)assert(!html.includes('data-slug="'+slug+'"'))
 for(const [key,hash] of Object.entries(articleSections)){
   const old=readFileSync(join('dist',home,key,'index.html'),'utf8')
   assert(old.includes('content="0;url='+home+'#'+hash+'"'))
   assert(ids.includes(hash)||projects.some(p=>hash==='project-'+p.slug))
 }
}
for(const sheet of ['style','work']){
 const css=readFileSync('dist/'+sheet+'.css','utf8')
 assert.equal(css.split('{').length,css.split('}').length)
}
const script=readFileSync('dist/work.js','utf8')
assert(!/(?:device|phone)\.style\.opacity/.test(script))
assert(readFileSync('dist/work.css','utf8').includes('overflow:clip'))
assert(/\.mesh\{[^}]*pointer-events:none/.test(readFileSync('dist/style.css','utf8')))
assert(!readdirSync('dist').some(file=>file.startsWith('qa-')))
console.log('Verified',new Set(firstLinks).size,'unique external destinations and matching links across languages.')
assert(readFileSync('dist/files/resume-en.pdf').subarray(0,5).toString()==='%PDF-')
console.log('Verified both locales,',anchors.length,'sections,',stack.length,'skills,',projects.length,'projects,',pages.length-2,'redirects and',references,'local references.')
