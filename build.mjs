import { mkdirSync, writeFileSync } from 'node:fs'
import { icon as I, monogram, burst, mark, portrait } from './icons.mjs'
import { articles, social, jobs } from './content.mjs'
import { projects, legacySlugs } from './portfolio.mjs'
import { showcase } from './showcase.mjs'
import { techIcon } from './tech-icons.mjs'
import { stack } from './stack.mjs'

const email='mr.erfanbanaei@gmail.com', blog='https://blog.erfanbanaei.ir', resume='/files/resume-en.pdf'
const external='target="_blank" rel="noopener noreferrer"'
const esc = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const wrap = (label,k='') => `<div class="section-head"><h2>${burst}${label}</h2>${k}</div>`
const file=(path,txt)=>writeFileSync('dist/'+path,txt.replace(/^[ 	]+$/gm,''))
file('favicon.svg',monogram.replace('0 0 60 36','-5 -14 64 64').replace('currentColor','#fff').replace('<path','<rect x="-5" y="-14" width="64" height="64" rx="14" fill="#171717"/><path'))
for (const en of [0,1]){
 const lang=en?'en':'fa', dir=en?'ltr':'rtl'
 const T=(fa,eng)=>en?eng:fa, t=a=>a[en], home=T('/','/en/'), alt=T('/en/','/')
 const name=T('عرفان بنائی','Erfan Banaei'), role=T('توسعه‌دهنده نرم‌افزار','Software developer')
 const labels={home:T('خانه','Home'),work:T('پروژه‌ها','Projects'),about:T('درباره من','About'),skills:T('مهارت‌ها','Skills'),resume:T('رزومه','Résumé'),blog:T('وبلاگ','Blog'),contact:T('تماس با من','Contact me')}
 const logo=`<a href="#home" class="logo" aria-label="${name}">${monogram}<span>${name}</span></a>`
 const pdf=`<a class="btn outlined" href="${resume}" download="Erfan-Banaei-Resume.pdf">${I('download')}${T('دانلود رزومه','Download CV')}</a>`
 const navlink=key=>`<a href="#${key}"${key==='home'?' aria-current="location"':''}>${labels[key]}</a>`
 const socials=(keys=['github','linkedin','telegram'])=>`<div class="socials">${keys.map(i=>`<a href="${social[i][1]}" aria-label="${social[i][0]}" title="${social[i][0]}" ${external}>${I(i)}</a>`).join('')}</div>`
 const contactLink=`<a class="btn solid" href="#contact">${I('message')}${labels.contact}</a>`
 const head=`<a class="skip" href="#content">${T('رفتن به محتوا','Skip to content')}</a><header><div class="frame bar">
    ${logo}
    <nav id="nav" aria-label="${T('منوی اصلی','Main menu')}">${Object.keys(labels).slice(0,-1).map(navlink).join('')}<span class="mobile-contact">${navlink('contact')}</span></nav>
    <div class="utilities">${contactLink}<div class="toggles"><button class="bare theme" aria-label="${T('حالت تیره','Dark mode')}" aria-pressed="false">${I('moon')}${I('sun')}</button><span class="vr"></span>
    <a class="language" href="${alt}" hreflang="${en?'fa':'en'}" lang="${en?'fa':'en'}" aria-label="${T('EN · English','فا · فارسی')}">${T('EN','فا')}</a></div>
    <button class="bare hamburger" aria-label="${T('منو','Menu')}" aria-expanded="false" aria-controls="nav">${I('menu')}${I('close')}</button></div>
    <div class="progress" aria-hidden="true"></div></div></header>`
 const footer=`<footer><div class="frame">
   <div class="foot-top">${logo}<div class="foot-links">${Object.keys(labels).slice(1).map(navlink).join('')}</div></div>
   <div class="foot-end"><small>${T('© ۱۴۰۵ عرفان بنائی','© 2026 Erfan Banaei')}</small>${socials(Object.keys(social))}</div>
  </div></footer>`
 const hero=`<section class="frame hero" id="home">
  <div class="intro">
    <div class="hello"><span aria-hidden="true"></span>${T('سلام، من','Hello, I’m')}</div>
    <h1>${T('عرفان بنائی','Erfan Banaei')}<i aria-hidden="true"></i></h1>
    <div class="role">${T('توسعه‌دهنده <span>نرم‌افزار','Software <span>developer')}${mark}</span></div>
    <p>${T('با فلاتر برای موبایل و وب اپلیکیشن می‌سازم، با پایتون کارهای تکراری رو خودکار می‌کنم و از تجربه‌هام می‌نویسم.','I build mobile and web apps with Flutter, automate repetitive tasks with Python, and write about what I learn.')}</p>
    <div class="actions"><a class="btn accent" href="#work">${I('grid')}${T('مشاهده پروژه‌ها','View projects')}</a>${pdf}</div>
    <div class="hero-social">${socials()}<span class="rule"></span><span class="place">${I('pin')}${T('تهران، ایران','Tehran, Iran')}</span></div>
  </div>
  ${portrait(lang)}
 </section>`
 const tags=(arr)=>`<div class="tags" dir="ltr">${arr.map(x=>`<span>${x}</span>`).join('')}</div>`
 const articleList=(n)=>`<div class="articles" data-count="${n}">${articles.slice(0,n).map(([slug,date,fa,eng])=>`<a class="post" href="${blog}/${slug}/" ${external} data-slug="${slug}"><img width="220" height="124" src="/assets/posts/${slug}.webp" loading="lazy" alt=""><h3>${T(fa,eng)}</h3><time datetime="${date}">${new Date(date+'T12:00Z').toLocaleDateString(T('fa-IR','en-US'),{day:'numeric',month:'long',year:'numeric'})}</time></a>`).join('')}</div>`
 const about=`<section class="frame scene bio" id="about"><span id="now" class="chapter-anchor" aria-hidden="true"></span>
   <div class="story-copy">
     ${wrap(labels.about)}
     <div class="story-tabs" role="group" aria-label="${labels.about}">
       <button aria-pressed="true" aria-controls="story">${T('داستان من','My story')}</button>
       <button aria-pressed="false" aria-controls="current-work">${T('این روزها','These days')}</button>
     </div>
     <div class="stories">
       <div id="story">
         <p>${T('کدنویسی رو از <strong>۱۴ سالگی</strong> شروع کردم. هنوز یادمه چطور با تغییر یک خط کد، ظاهر اولین صفحه‌ای که با HTML و CSS ساخته بودم عوض می‌شد. همون‌جا به طراحی رابط کاربری علاقه‌مند شدم.','I started coding at <strong>14</strong>. I still remember changing one line of HTML or CSS and seeing my first web page change in the browser. That’s what got me into interface design.')}</p>
         <p>${T('با پایتون برای ویندوز نرم‌افزار ساختم و ربات تلگرام نوشتم. این‌ها اولین برنامه‌هام بودن که به دست کاربرها رسیدن. حالا با فلاتر برای موبایل و وب اپ می‌سازم.','The first things I shipped were Windows apps and Telegram bots I wrote in Python. Now I build mobile and web apps with Flutter.')}</p>
       </div>
       <div id="current-work" hidden>
         <p>${T('در <strong>هلدینگ پارسه</strong> روی اپ‌های موبایل و وب کار می‌کنم. یکی از اون‌ها سیجامه که کاربرها توش درخواست‌های خدمات ثبتی رو ثبت و پیگیری می‌کنن.','I build mobile and web apps at <strong>Parse Holding</strong>. One of them is Sijaam, where people can request and track corporate registration services.')}</p>
         <p>${T('روی هشیار مالی هم کار می‌کنم. مثلاً برای مقایسهٔ دو وام، چطور می‌تونم تفاوت قسط و کل بازپرداخت رو در یک نگاه نشون بدم؟ کنار این پروژه‌ها، لینوکس می‌خونم و برای آزمون LPIC-1 آماده می‌شم.','I’m also working on Hoshyar Mali. How can I make it easy to compare two loans at a glance, from monthly payments to total cost? Between projects, I’m studying Linux for the LPIC-1 exam.')}</p>
       </div>
     </div>
     <a class="more" href="#resume">${T('سوابق کاری من','My work experience')}</a>
   </div>
   <div class="snapshot">
     <div class="mesh"></div>
     <figure class="print">
       <img loading="lazy" src="/assets/erfan.webp" width="640" height="640" alt="${name}">
       <figcaption>${I('pin')}${T('تهران، ایران','Tehran, Iran')}${monogram}</figcaption>
     </figure>
     <svg class="loop" viewBox="0 0 170 100" aria-hidden="true"><path d="M7 25C10 76 103 100 116 49C126 12 77 17 75 54C72 112 157 93 164 83" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>
     <svg class="shine" viewBox="0 0 84 80" aria-hidden="true"><path d="M44 4Q45 32 72 35Q45 38 44 66Q41 38 16 35Q41 32 44 4ZM14 48Q15 60 26 61Q15 63 14 75Q12 63 2 61Q12 60 14 48" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round" fill="none"/></svg>
   </div>
 </section>`
 const skills=`<section class="tools-section" id="skills">
   <div class="scene frame toolkit">
     <div class="tool-copy">
       ${wrap(T('مهارت‌ها و ابزارها','Skills & tools'))}
       <div class="skill-groups story-tabs" role="group" aria-label="${T('گروه مهارت‌ها','Skill sets')}">
         ${[T('اپ و طراحی','Apps & design'),T('وب و داده','Web & data'),T('ابزار و زیرساخت','Tools & infra')].map((group,i)=>`<button type="button" aria-controls="keys-${i}" aria-pressed="${!i}">${group}</button>`).join('')}
       </div>
       <div class="skill-details" aria-live="polite" aria-atomic="true">
         ${stack.map(([key,short,desc,url,title=short],i)=>`<div id="skill-${key}" ${i?'hidden':''}>
           <h3 dir="ltr">${title}</h3>
           <p>${t(desc)}</p>
           ${url?`<a class="more" href="${url}" ${external}>${I('globe')}${T('وب‌سایت','Visit')} <bdi>${title}</bdi></a>`:''}
         </div>`).join('')}
       </div>
     </div>
     <div class="key-field">
       <div class="mesh"></div>
       ${[0,1,2].map(n=>`<div id="keys-${n}" class="keyboard" dir="ltr" role="group" aria-label="${T('انتخاب مهارت','Select a skill')}" ${n?'hidden':''}>
         ${stack.slice(n*14,n*14+14).map(([key,title,,,full=title],i)=>`<button type="button" class="key" style="--i:${i}" aria-pressed="${i===0}" aria-controls="skill-${key}" aria-label="${full}" title="${full}"><span>${techIcon(key)}<b>${title}</b></span></button>`).join('')}
       </div>`).join('')}
     </div>
   </div>
 </section>`
 const experience=`<section id="resume" class="frame scene career">
   <div class="credentials">
     ${wrap(T('مسیر کاری من','Experience'))}
     <h3>${T('تحصیلات','Education')}</h3>
     <p>${T('مهندسی نرم‌افزار · دانشگاه آزاد','Software engineering · Azad University')}</p>
     <h3>${T('گواهی‌نامه‌ها','Certificates')}</h3>
     ${tags(['Kotlin','Jetpack Compose','Network+','WordPress'])}
     <div class="actions">${pdf}<a class="more" href="${resume}" ${external}>${T('نمایش رزومه','View CV')}</a></div>
   </div>
   <ol class="timeline">${jobs.map(([job,where,when,what])=>`<li><span>${t(when)}</span><h3>${t(job)} · ${t(where)}</h3><p>${t(what)}</p></li>`).join('')}</ol>
 </section>`
 const writing=`<section class="frame scene writing" id="blog">
   ${wrap(T('تازه‌های وبلاگ','Latest writing'),`<label class="search">${I('search')}<input type="search" aria-label="${T('جستجو در نوشته‌ها','Search articles')}" placeholder="${T('جستجو در نوشته‌ها…','Search articles…')}"></label>`)}
   ${en?'<p class="notice">All articles are written in Persian.</p>':''}
   ${articleList(30)}
   <p hidden class="empty" role="status">${T('نوشته‌ای با این عبارت پیدا نشد.','No posts match your search.')}</p>
   <div class="actions"><button type="button" class="btn outlined more-posts" aria-expanded="false">${T('همه نوشته‌ها','All articles')}</button><a class="more" href="${blog}/" ${external}>${T('وبلاگ اصلی','Visit the blog')}</a><a href="${blog}/feed/" ${external} class="rss">${I('rss')} RSS</a></div>
 </section>`
 const contact=`<section id="contact" class="frame scene contact-layout"><div class="contact-col">${wrap(labels.contact)}
 <p>${T('برای همکاری یا پشتیبانی اپلیکیشن‌ها، برام بنویسید. اگر دربارهٔ یکی از اپ‌ها پیام می‌فرستید، اسم اپ و مدل دستگاه رو هم بگید.','Get in touch about a project or app support. For support requests, please include the app name and your device model.')}</p>
 <div class="email"><a dir="ltr" href="mailto:${email}">${email}</a><button type="button" class="bare copy" aria-label="${T('کپی ایمیل','Copy email')}">${I('copy')}${I('check')}</button></div><div class="feedback" aria-live="polite"></div>
 ${socials(Object.keys(social))}<a class="aparat" href="https://www.aparat.com/erfanbanaei" ${external}>${T('کانال آپارات','Aparat channel')}</a></div>
 <form id="message-form"><div class="pair"><label>${T('نام شما','Your name')}<input name="sender" maxlength="80" autocomplete="name" required dir="auto"></label>
 <label>${T('ایمیل','Email')}<input name="email" type="email" maxlength="150" autocomplete="email" required dir="ltr"></label></div>
 <label>${T('موضوع','Subject')}<input name="subject" required maxlength="120" dir="auto"></label>
 <label>${T('پیام','Message')}<textarea name="body" maxlength="1200" rows="5" required dir="auto"></textarea></label>
 <div><button class="btn accent" type="submit">${I('mail')}${T('باز کردن در ایمیل','Open in mail app')}</button><p class="form-hint">${T('پیام در برنامهٔ ایمیل شما باز می‌شود تا آن را ارسال کنید.','Your message will open in your email app for you to send.')}</p></div></form></section>`
 const title=name+' | '+role, desc=T('پروژه‌های موبایل و وب، تجربه‌های کاری و نوشته‌های عرفان بنائی دربارهٔ فلاتر، پایتون و ابزارهای توسعه.','Explore Erfan Banaei’s mobile and web projects, work history and notes on Flutter, Python and development tools.')
 mkdirSync('dist'+home,{recursive:true})
 file(home.slice(1)+'index.html',`<!doctype html>
<html lang="${lang}" dir="${dir}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="/assets/erfan.webp">
<link rel="alternate" hreflang="fa" href="/"><link rel="alternate" hreflang="en" href="/en/"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/${en?'inter':'vazirmatn'}.woff2" as="font" type="font/woff2" crossorigin>
<script>try{if(localStorage.getItem('eb-theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}</script>
<link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/work.css">
<script defer src="/site.js"></script><script defer src="/work.js"></script>
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person',name,jobTitle:role,url:'https://erfanbanaei.ir/',sameAs:Object.values(social).map(s=>s[1])})}</script>
</head><body>${head}<main id="content">${hero+showcase(en)+about+skills+experience+writing+contact}</main>${footer}</body></html>`)
 // Keep bookmarks and shared links valid, without retaining separate content pages.
 const redirects={about:'about',now:'now',uses:'skills',resume:'resume',contact:'contact',blog:'blog',projects:'work'}
 for (const {slug} of projects) redirects['projects/'+slug]='project-'+slug
 for (const slug of legacySlugs) redirects['projects/'+slug]='catalog'
 for (const [path,hash] of Object.entries(redirects)){
   const target=home+'#'+hash
   mkdirSync('dist'+home+path,{recursive:true})
   file(home.slice(1)+path+'/index.html',`<!doctype html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8"><title>${esc(title)}</title><link rel="canonical" href="${home}"><meta http-equiv="refresh" content="0;url=${target}"></head><body><a href="${target}">${name}</a></body></html>\n`)
 }
}
