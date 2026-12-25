import {featured,websites,gallery,moreProjects,projects} from './portfolio.mjs'
import {icon as I,burst} from './icons.mjs'
const out='target="_blank" rel="noopener noreferrer"'
const asset=file=>'/assets/projects/'+file
const code=repo=>'https://github.com/erfanbanaei/'+repo
const controls='aria-haspopup="dialog" type="button"'
const first=project=>project.shots?.[0]||project.cover
export function showcase(en){
 const T=(fa,eng)=>en?eng:fa, t=pair=>pair[en]
 const num=i=>String(i).replace(/\d/g,d=>en?d:'۰۱۲۳۴۵۶۷۸۹'[d])
 const number=i=>num(String(i).padStart(2,'0'))
 const title=T('نمونه‌کارها','My work')
 const open=p=>T('مشاهدهٔ ','View ')+t(p.name)
 const category=p=>t(p.type)+' · '+(websites.includes(p)?new URL(p.website).hostname:p.tech[0])
 const clip=(p,n=0)=>`<span class="capture ${p.image}"><img src="${asset(p.shots[n])}" alt="" loading="lazy" decoding="async" draggable="false"></span>`
 const siteImage=p=>`<picture>
      <source media="(max-width:760px) and (orientation:portrait)" srcset="${asset(p.shots[1])}">
      <img src="${asset(first(p))}" alt="" decoding="sync" draggable="false">
    </picture>`
 const browserBar=p=>`<span class="window-header"><i></i><span>${I('globe')}${new URL(p.website).hostname}</span></span>`
 const slideId=(p,i)=>i===0?'work':i===featured.length?'websites':'work-'+p.slug
 const devices=gallery.map((p,i)=>`<button class="work-device" ${controls} data-item="${i}" data-slide="${slideId(p,i)}" data-app="${p.image}" ${websites.includes(p)?'data-web':''} aria-label="${open(p)}${websites.includes(p)?' · '+new URL(p.website).hostname:''}" tabindex="-1">
    <span class="work-housing" aria-hidden="true">${Array.from({length:10},(_,k)=>`<span style="--slice:${k+1}"></span>`).join('')}<i></i><i></i></span>
    <span class="work-glass" aria-hidden="true"><span class="work-screen">${websites.includes(p)?browserBar(p)+siteImage(p):`<img src="${asset(first(p))}" decoding="async" alt="" draggable="false">`}</span></span>
   </button>`).join('')
 const grid=gallery.map((p,i)=>`<button class="project" data-item="${i}" ${controls}>
    ${websites.includes(p)?`<span class="web-poster"><img src="${asset(first(p))}" loading="lazy" alt=""></span>`:`<span class="pair-shot ${p.image}">${clip(p)}${clip(p,1)}</span>`}
    <span class="project-name"><strong>${t(p.name)}</strong></span><span>${t(p.summary)}</span></button>`).join('')
 function actions(p){
   const links=[]
   function add(href,text,icon=''){
     if (href) links.push(`<a class="btn ${links.length?'outlined':'accent'}" href="${href}" ${out}>${icon?I(icon):''}${text}</a>`)
   }
   add(p.demo,p.kind==='ui'?T('دموی آنلاین','Live demo'):T('اجرای نسخه وب','Open web app'),'globe')
   if (p.package) {
     add('https://cafebazaar.ir/app/'+p.package,T('کافه‌بازار','Cafe Bazaar'),'download')
     add('https://myket.ir/app/'+p.package,T('مایکت','Myket'),'download')
   }
   add(p.website,T('وب‌سایت','Website'),'globe')
   add(p.telegram,T('اجرای ربات','Open bot'),'telegram')
   if(p.repo) add(code(p.repo),'GitHub','github')
   add(p.org,T('سازمان گیت‌هاب','GitHub organization'),'github')
   add(p.source,T('کد منبع','Source code'),'code')
   add(p.apk,T('دانلود مستقیم APK','Direct APK'),'download')
   add(p.article,T('مقالهٔ معرفی','Read article'),'file')
   add(p.post,T('معرفی در تلگرام','Telegram post'),'telegram')
   if(p.related) links.push(`<a class="btn accent" href="#project-${p.related}">${T('اپلیکیشن سیجام','Sijaam app')}</a>`)
   return links.length?`<div class="project-links">${links.join('')}</div>`:''
 }
 function media(p){
    if (websites.includes(p))return `<div class="showcase-media web-media" data-kind="${p.image}" data-layout="desktop">
        <button type="button" class="view-shot" aria-label="${T('بزرگ‌نمایی تصویر','Enlarge screenshot')}" aria-pressed="false">
          <span class="capture"><img src="${asset(first(p))}" alt="${T('صفحهٔ اصلی ','Homepage of ')+t(p.name)}" draggable="false"></span>
        </button>
        <div class="web-views" role="group" aria-label="${T('نمای سایت','Website view')}">
          ${[T('دسکتاپ','Desktop'),T('موبایل','Mobile')].map((label,i)=>`<button type="button" data-layout="${i?'mobile':'desktop'}" data-src="${asset(p.shots[i])}" aria-pressed="${!i}">${label}</button>`).join('')}
        </div>
      </div>`
    if (p.shots){
      const n=p.shots.length,alt=T('تصویر','Screenshot')
      return `<div class="showcase-media" data-kind="${p.image}">
        <button type="button" class="view-shot" aria-label="${T('بزرگ‌نمایی تصویر','Enlarge screenshot')}" aria-pressed="false">${clip(p)}</button>
        ${n>1?`<div class="shot-controls">
          <button type="button" data-step="-1">${T('قبلی','Previous')}</button>
          <span dir="ltr" aria-live="polite"><b>${num(1)}</b> / ${num(n)}</span>
          <button type="button" data-step="1">${T('بعدی','Next')}</button>
        </div><div class="thumbs" role="group" aria-label="${T('تصاویر پروژه','Project screenshots')}">
          ${p.shots.map((_,j)=>`<button type="button" data-shot="${j}" aria-label="${alt} ${num(j+1)}" aria-pressed="${!j}">${clip(p,j)}</button>`).join('')}
        </div>`:''}</div>`
    }
    if(p.cover) return `<img class="case-cover" src="${asset(p.cover)}" alt="${t(p.name)}">`
    return ''
 }
 const detail=projects.map((p,i)=>{
    const preview=media(p)
    return `<template data-detail="${i}" data-slug="${p.slug}">
      <div class="case ${websites.includes(p)?'web-case ':''}${p.shots?'with-media':''}">
       <div class="case-info">
         <p class="work-category">${t(p.type)}</p><h2 id="work-name">${t(p.name)}</h2>
         <p class="work-description">${t(p.body||p.summary)}</p>
         ${actions(p)}
         ${p.note?`<p class="version-note">${t(p.note)}</p>`:''}
         ${p.details?`<h3>${T('نقش من','My role')}</h3><p>${t(p.details)}</p>`:''}
         ${p.tech.length?`<div class="tags" dir="ltr">${p.tech.map(x=>`<span>${x}</span>`).join('')}</div>`:''}
         ${p.credit?`<p class="credit">${T('طراحی اولیه','Original design')} <a href="https://www.figma.com/community/file/${p.figma}" ${out}>${p.credit}</a></p>`:''}
       </div>
       ${preview}
      </div>
    </template>`
 }).join('')
 const caption=(p,i)=>`<div ${i?'hidden':''}>
        <button ${controls} data-item="${i}"><strong>${t(p.name)}</strong><span>${category(p)}</span>${websites.includes(p)?'':`<em>${T('جزئیات و لینک‌ها','Details & links')}</em>`}</button>
        ${websites.includes(p)?`<div class="live-links">
          <a href="${p.website}" ${out}>${I('globe')}${T('مشاهدهٔ سایت','Visit site')}</a>
          <a href="${p.org||code(p.repo)}" ${out}>${I('github')}GitHub</a>
        </div>`:''}
      </div>`
 const archive=moreProjects.map(p=>`<article class="record">
   <button class="record-main" data-item="${projects.indexOf(p)}" ${controls}>
     <span class="record-icon">${I(p.icon)}</span>
     <span class="record-name"><strong>${t(p.name)}</strong><span>${t(p.summary)}</span></span>
   </button>
   <a class="bot-link" href="${p.telegram}" ${out} aria-label="${T('اجرای ربات در تلگرام','Open in Telegram')} · ${t(p.name)}">${I('telegram')}${T('اجرای ربات در تلگرام','Open in Telegram')}</a>
 </article>`).join('')
 return `<section class="work" id="work" aria-labelledby="work-heading" style="--steps:${gallery.length-1}">
    ${gallery.map((p,i)=>i?`<span id="${slideId(p,i)}" class="work-anchor" style="--slide:${i}" aria-hidden="true"></span>`:'').join('')}
    <h2 id="work-heading" class="work-heading">${title}<i aria-hidden="true"></i></h2>
    <div class="work-pin" hidden>
      <canvas class="work-cloud" aria-hidden="true"></canvas>
      <div class="work-space">${devices}</div>
      <div class="work-count" dir="ltr" aria-hidden="true"><span>${number(1)}</span> / ${number(gallery.length)}</div>
      <div class="work-label" aria-live="polite" aria-atomic="true">${gallery.map(caption).join('')}</div>
      <div class="work-dots" role="group" aria-label="${T('انتخاب پروژه','Choose project')}">${gallery.map((p,i)=>`<button type="button" data-number="${number(i+1)}" aria-label="${t(p.name)}"></button>`).join('')}</div>
      <div class="work-tip" hidden aria-hidden="true"></div>
    </div>
    <div class="work-static frame"><div class="projects">${grid}</div></div>
   </section>
   <div class="work-list frame" hidden>${gallery.map((p,i)=>`<button data-item="${i}" ${controls}><small>${number(i+1)}</small>${t(p.name)}</button>`).join('')}<a class="more" href="#catalog">${T('پروژه‌های بیشتر','More projects')}</a></div>
   <section id="catalog" class="frame scene catalog" data-nav="work">
     <div class="section-head"><h2>${burst}${T('پروژه‌های بیشتر','More projects')}</h2></div>
     <div class="records">${archive}</div>
   </section>
   <dialog class="work-dialog" aria-labelledby="work-name">
     <button type="button" class="work-dismiss" autofocus aria-label="${T('بستن','Close')}">${I('close')}</button>
     <div class="work-content"></div>
   </dialog>${detail}`
}
