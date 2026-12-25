const $ = s=>document.querySelector(s)
window.addEventListener('pageshow',()=>requestAnimationFrame(()=>document.documentElement.classList.add('loaded')))
const fa=document.documentElement.lang==='fa'
const theme=$('.theme')
const setTheme=dark=>{
  document.documentElement.dataset.theme=dark?'dark':'light'
  theme.setAttribute('aria-pressed',String(dark))
  theme.title=dark?(fa?'حالت روشن':'Light mode'):(fa?'حالت تیره':'Dark mode')
}
setTheme(document.documentElement.dataset.theme==='dark')
const menu=$('.hamburger'),nav=$('#nav')
function openMenu(open){
  menu.setAttribute('aria-expanded',String(open))
  nav.classList.toggle('open',open)
}
menu.onclick=e=>{
  const opening=!nav.classList.contains('open')
  openMenu(opening)
  if(opening && e.detail===0)nav.querySelector('a').focus({preventScroll:true})
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){openMenu(false);menu.focus()}})
document.addEventListener('click',e=>{if(!menu.contains(e.target))openMenu(false)})
document.addEventListener('focusin',e=>{if(!e.target.closest('header')) openMenu(false)})
matchMedia('(max-width:835px)').addEventListener('change',()=>openMenu(false))
const form=$('#message-form')
if(form){
  const copy=$('button.copy'),address=$('.email a'),status=$('.feedback')
  copy.onclick=async()=>{
    try{
      await navigator.clipboard.writeText(address.textContent)
      copy.classList.add('done')
      status.textContent=fa?'ایمیل کپی شد.':'Email copied.'
      setTimeout(()=>{copy.classList.remove('done');status.textContent=''},2600)
    }catch{
      const range=document.createRange()
      range.selectNodeContents(address)
      const sel=getSelection()
      sel.removeAllRanges()
      sel.addRange(range)
      status.textContent=fa?'آدرس را انتخاب کردم. آن را کپی کنید.':'Address selected. Use Copy to save it.'
    }
  }
  const textFields=[...form.querySelectorAll('input,textarea')]
  for(const field of textFields)field.addEventListener('input',()=>field.setCustomValidity(''))
  form.onsubmit=e=>{
    e.preventDefault()
    const empty=textFields.find(field=>field.required && !field.value.trim())
    if(empty){
      empty.setCustomValidity(fa?'این قسمت رو پر کنید.':'Please fill in this field.')
      empty.reportValidity()
      return
    }
    const {sender,email,subject,body}=Object.fromEntries(new FormData(form))
    const text=body.trim()+'\n\n'+sender.trim()+'\n'+email.trim()
    location.href=address.href+'?subject='+encodeURIComponent(subject.trim())+'&body='+encodeURIComponent(text)
  }
}
const articles=$('.articles')
if(articles){
 const input=$('.search input'), toggle=$('.more-posts')
 let expanded=false
 toggle.addEventListener('click',()=>{
   expanded=!expanded
   toggle.setAttribute('aria-expanded',String(expanded))
   toggle.textContent=expanded?(fa?'نمایش کمتر':'Show less'):(fa?'همه نوشته‌ها':'All articles')
   filter()
   if(!expanded) $('.writing').scrollIntoView()
 })
 const normalize=s=>s.toLowerCase().replaceAll('ي','ی').replaceAll('ك','ک').replace(/[\s\u200c]/g,'')
 function filter(){
   if(!input) return
   let count=0
   const q=normalize(input.value)
   for(const link of articles.children){
     const match=!q||normalize(link.textContent+' '+link.dataset.slug+' '+(link.dataset.title||'')).includes(q)
     link.hidden=!match||(!expanded&&!q&&count>=3)
     if(match) count++
   }
   toggle.hidden=!!q||count<=3
   $('.empty').hidden=count>0
 }
 input?.addEventListener('input',filter)
 async function refresh(){
   const origin='https://blog.erfanbanaei.ir'
   const r=await fetch(origin+'/wp-json/wp/v2/posts?per_page=30&_embed=wp:featuredmedia&_fields=date,slug,link,title,_embedded,_links',{credentials:'omit',signal:AbortSignal.timeout(7000)})
   if(!r.ok)return
   const feed=await r.json()
   const known=new Map([...articles.children].map(node=>[node.dataset.slug,node]))
   const batch=[]
   for(const post of feed.slice(0,Number(articles.dataset.count))){
     if(new URL(post.link).origin!==origin||!post.title?.rendered)continue
     const item=known.get(post.slug)||articles.firstElementChild.cloneNode(true)
     item.dataset.title=post.title.rendered
     if(!known.has(post.slug)){
       item.href=post.link
       item.dataset.slug=post.slug
       const title=item.querySelector('h3')
       title.textContent=post.title.rendered.replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replaceAll('&amp;','&')
       title.dir='rtl';title.lang='fa'
       const d=post.date.slice(0,10),time=item.querySelector('time')
       time.dateTime=d;time.textContent=new Date(d+'T12:00Z').toLocaleDateString(fa?'fa-IR':'en-US',{day:'numeric',month:'long',year:'numeric'})
       const src=post._embedded?.['wp:featuredmedia']?.[0]?.media_details?.sizes?.medium_large?.source_url
       const img=item.querySelector('img')
       img.onerror=()=>{img.onerror=null;img.src='/favicon.svg'}
       img.src=src&&new URL(src).origin===origin?src:'/favicon.svg'
     }
     batch.push(item)
   }
   if(batch.length>=known.size && batch.some((n,i)=>n!==articles.children[i]))articles.replaceChildren(...batch)
   filter()
 }
 filter()
 refresh().catch(()=>{})
}

// The dark layer has the real site's palette. The canvas only renders the liquid edge.
function makeInkPainter(canvas, surface, origin, touch) {
  const {sin, cos, hypot, min, max, PI} = Math
  const w = document.documentElement.clientWidth, h = document.documentElement.clientHeight
  const ox = origin.x + origin.width / 2, oy = origin.y + origin.height / 2
  const extent = hypot(max(ox, w - ox), max(oy, h - oy)) + 6
  const size = min(extent / 1080, touch ? min(w, h) / 535 : 1.55)
  const density = min(devicePixelRatio || 1, 1.4, Math.sqrt((touch ? 580000 : 1450000)/(w*h)))
  canvas.width = Math.ceil(w*density)
  canvas.height = Math.ceil(h*density)
  const ctx = canvas.getContext('2d',{alpha:true})
  if (!ctx || !w || !h) return null
  ctx.scale(canvas.width/w,canvas.height/h)
  const ramp = v => {
    const x = min(1,max(0,v))
    return x*x*(3-2*x)
  }
  const tau = PI * 2
  const circle = n => Array.from({length:n}, (_,i) => i*tau/n)
  const contour = circle(touch ? 184 : 360).map(a => [a,cos(a),sin(a)])
  const fibers = circle(touch ? 36 : 54).map((a,i)=>{
    const phase = i*2.39996
    const bearing = a + .032*sin(phase*3)
    return {
      bearing, phase, x:cos(bearing), y:sin(bearing),
      reach:156 + 82*sin(i*4.12) + 43*cos(i*1.17),
      width:19 + 7*cos(i*1.27) + 4*sin(i*4.93),
      side:i%2 ? -1 : 1
    }
  })
  // Each cross section has a shaded side, a reflection and a thin specular line.
  // Build all the paint of one material together, including the branching tips.
  const pigments=['#0009182b','#040609','#11181e','#293640','#66808c','#d2eef4','#192229','#758995']
  function trace(paths, points, loop=false) {
    const last=points.length-1
    // Ease sharp turns before computing the two sides of each tapered branch.
    if(!loop){
      let prevX=points[0].x, prevY=points[0].y
      for(let i=1;i<last;i++){
        const point=points[i], next=points[i+1]
        const x=point.x, y=point.y
        point.x=.3*prevX+.4*x+.3*next.x
        point.y=.3*prevY+.4*y+.3*next.y
        prevX=x
        prevY=y
      }
    }
    for (let i=0;i<points.length;i++){
      const a=points[i===0 ? (loop ? last : 0) : i-1]
      const b=points[i===last ? (loop ? 0 : last) : i+1]
      const p=points[i], dx=b.x-a.x, dy=b.y-a.y
      const length=hypot(dx,dy)||1
      p.nx=-dy/length
      p.ny=dx/length
      p.light=ramp(.54 + .32*p.nx + .42*p.ny + .36*cos(p.gloss))
      p.shine=ramp((p.light-.63)*2.65 + .16*sin(p.gloss*1.7))
    }
    function coat(index,offset,weight,shade,drop=0) {
      const path=paths[index]
      const end=loop ? last+1 : last
      for(let j=0;j<=end*2+1;j++){
        const i=j>end ? 2*end+1-j : j
        const p=points[i>last ? 0 : i]
        const d=p.r*(offset+(j>end ? -1 : 1)*weight*(shade ? shade(p) : 1))
        const x=p.x+p.nx*d,y=p.y+p.ny*d+drop
        if(!j)path.moveTo(x,y)
        else path.lineTo(x,y)
      }
      path.closePath()
    }
    coat(0,0,1.10,null,1.8*size)
    coat(1,0,1)
    coat(2,-.26,.41,p=>p.light)
    coat(3,-.4,.2,p=>p.light)
    coat(4,-.46,.085,p=>p.shine)
    coat(5,-.48,.027,p=>p.shine*p.shine)
    coat(6,.65,.14,p=>1-.7*p.light)
    coat(7,.71,.03,p=>ramp(.72-p.light+.24*sin(p.gloss)))
  }

  return function paint(progress) {
    ctx.clearRect(0,0,w,h)
    const distance=extent*(.62*progress+.38*ramp(progress))
    const amplitude=size*ramp(progress/.255)*ramp((1-progress)/.23)
    const time=progress*8
    const radius=a=>distance+amplitude*(
      41*sin(5*a+.48*time)+30*cos(8*a-.34*time)+19*sin(15*a+.7*time)
      +10*cos(27*a-time)+5*sin(41*a+time*.87))
    const edge=contour.map(([a,x,y])=>{
      const r=radius(a), gloss=24*a+time
      return {x:ox+x*r,y:oy+y*r,gloss,r:amplitude*(11+4*cos(gloss)+3*sin(7*a-time))}
    })
    surface.style.clipPath='polygon('+edge.map(p=>Math.round(p.x)+'px '+Math.round(p.y)+'px').join(',')+')'
    if(amplitude<.025)return
    const paths=pigments.map(()=>new Path2D())
    trace(paths,edge,true)
    // Each tendril follows a stationary, winding track. Its base slides along the
    // track while its tip stretches and releases on an independent cycle.
    for(const f of fibers){
      const base=radius(f.bearing)
      const ax=ox+base*f.x,ay=oy+base*f.y
      const pad=amplitude*92
      if(ax < -pad || ay < -pad || ax > w+pad || ay > h+pad) continue
      const beat=f.phase+time*(2+.55*sin(2*f.phase))
      const pull=.5+.5*cos(beat)
      const length=amplitude*f.reach*(.73+.43*pull)
      const rootWidth=amplitude*f.width*(1-.28*pull)
      const bend=d=>22*sin(.026*d+f.phase)+17*sin(.016*d-1.6*f.phase)+8*cos(.052*d+f.phase*2)
      const pivot=bend(base/size)
      function spine(u,split=0){
        const d=base+u*length
        const side=amplitude*(bend(d/size)-pivot*(1-ramp(u*1.65))
          +u*(16*sin(beat-6*u)+12*f.side*cos(.42*beat+8*u)))+split
        return {x:ox+f.x*d-f.y*side,y:oy+f.y*d+f.x*side,gloss:.056*d/size+f.phase-time}
      }
      const trunk=[],samples=touch?28:46
      for(let i=8;i>0;i--){
        const q=i/8
        const p=spine(-q*min(.32,46*amplitude/length))
        p.r=rootWidth*(1-ramp(q))
        trunk.push(p)
      }
      for(let i=0;i<=samples;i++){
        const u=i/samples,p=spine(u)
        const ripple=1+ramp(6*u)*(.16*sin(p.gloss)+.08*cos(1.8*p.gloss))
        p.r=rootWidth*ripple*((1-u)**1.62+.07+.1*pull*ramp((u-.8)*7))*Math.sqrt(min(1,(1-u)*16))
        trunk.push(p)
      }
      trace(paths,trunk)
      const forks=f.reach>(touch?195:145)?2:1
      for(let j=0;j<forks;j++){
        const phase=f.phase+time*1.29+j*2
        const direction=(j?-1:1)*f.side
        const fork=[],steps=touch?13:21
        for(let i=0;i<=steps;i++){
          const v=i/steps,u=(j ? .55:.23)+v*(.52+.19*cos(phase))
          const gap=direction*amplitude*v*(48+20*cos(phase+v*5)+13*sin(v*9-f.phase))
          const p=spine(u,gap)
          p.r=rootWidth*(j ? .16:.26)*(1-v)**1.28
          fork.push(p)
        }
        trace(paths,fork)
      }
    }
    for(let i=0;i<paths.length;i++){
      ctx.fillStyle=pigments[i]
      ctx.fill(paths[i])
    }
  }
}

function installThemeMotion() {
  const root=document.documentElement
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let current=null
  function commit(dark){
    root.classList.add('theme-snap')
    setTheme(dark)
    // Resolve the new palette before restoring the ordinary hover transitions.
    void root.offsetHeight
    root.classList.remove('theme-snap')
  }
  function begin(dark) {
    if(motion.matches || document.hidden || !window.Path2D || !window.CSS?.supports('clip-path','polygon(0 0,100% 0,100% 100%)')){
      commit(dark)
      return
    }
    const mobile=matchMedia('(max-width:767px), (pointer:coarse)').matches
    const ms=mobile ? (dark?1280:1140) : (dark?1780:1620)
    const bounds=theme.getBoundingClientRect()
    const surface=document.createElement('div')
    const canvas=document.createElement('canvas')
    const controller=new AbortController()
    let animation,timer
    const state={dark,end,reverse}
    current=state
    function armTimer(){
      clearTimeout(timer)
      timer=setTimeout(end,ms+850)
    }
    function reverse(){
      state.dark=!state.dark
      armTimer()
    }
    function end(){
      if(current!==state)return
      current=null
      clearTimeout(timer)
      cancelAnimationFrame(animation)
      controller.abort()
      surface.remove()
      canvas.remove()
      canvas.width=0
      commit(state.dark)
    }
    try{
      const draw=makeInkPainter(canvas,surface,bounds,mobile)
      if(!draw)return end()
      surface.className='ink-view'
      canvas.className='ink-edge'
      surface.inert=true
      surface.setAttribute('aria-hidden','true')
      canvas.setAttribute('aria-hidden','true')
      // Clip an inert copy of the visible content instead of inverting the page:
      // this keeps photos, phone screenshots and turquoise pixels exactly aligned.
      const sheet=document.createElement('div')
      sheet.style.transform='translateY('+(-window.scrollY)+'px)'
      for(const block of document.querySelectorAll('body > header,body > main,body > footer')){
        const box=block.getBoundingClientRect()
        if(box.top>=innerHeight)break
        sheet.append(block.cloneNode(true))
      }
      // A translated sheet has no scroll container. Match the live sticky
      // elements to their actual viewport coordinates during the ink wipe.
      const copyHeader=sheet.querySelector('header')
      copyHeader.style.position='relative'
      copyHeader.style.top=window.scrollY+'px'
      const livePin=$('.work-pin'), copyPin=sheet.querySelector('.work-pin')
      if (copyPin && !livePin.hidden){
        copyPin.style.position='relative'
        copyPin.style.top=livePin.getBoundingClientRect().top-$('.work').getBoundingClientRect().top+'px'
        copyPin.querySelector('canvas').getContext('2d')?.drawImage(livePin.querySelector('canvas'),0,0)
      }
      // The visual layer must not trigger autofocus or create a second dialog.
      sheet.querySelectorAll('dialog, template').forEach(el=>el.remove())
      for(const el of sheet.querySelectorAll('[id]')){
        if(el.tagName.toLowerCase()==='filter')el.remove()
        else el.removeAttribute('id')
      }
      // Use the source page's filter and controls. The copy is strictly visual.
      for(const node of sheet.querySelectorAll('input,textarea'))node.removeAttribute('name')
      surface.append(sheet)
      surface.style.clipPath=dark?'inset(100%)':'inset(0)'
      document.body.append(surface,canvas)
      if(!dark)commit(false)
      const opts={passive:true,signal:controller.signal}
      for(const event of ['scroll','resize','pagehide'])window.addEventListener(event,end,opts)
      document.addEventListener('visibilitychange',end,opts)
      document.addEventListener('input',end,opts)
      window.visualViewport?.addEventListener('resize',end,opts)
      motion.addEventListener('change',end,opts)
      canvas.addEventListener('contextlost',end,opts)
      let last=performance.now(),p=dark?0:1
      function advance(now){
        if(current!==state)return
        const dt=now-last
        if(dt>265)return end()
        if(dt>=14){
          p+=(state.dark?dt:-dt)/ms
          last=now
          if(p>=1||p<=0)return end()
          try{draw(p)}catch{return end()}
        }
        animation=requestAnimationFrame(advance)
      }
      armTimer()
      animation=requestAnimationFrame(advance)
    }catch{end()}
  }
  theme.onclick=()=>{
    openMenu(false)
    const dark=current ? !current.dark : root.dataset.theme!=='dark'
    try{localStorage.setItem('eb-theme',dark?'dark':'light')}catch{}
    if(current)current.reverse()
    else begin(dark)
  }
  function sync(dark){
    if(current){
      current.dark=dark
      current.end()
    }else if(dark!==(root.dataset.theme==='dark'))commit(dark)
  }
  window.addEventListener('storage',e=>{
    if(e.key==='eb-theme'||e.key===null)sync(e.newValue==='dark')
  })
  window.addEventListener('pageshow',e=>{
    if(e.persisted)try{sync(localStorage.getItem('eb-theme')==='dark')}catch{}
  })
}
installThemeMotion()

// Both the keycaps and the two story chapters keep a single selection.
function connectPanels(selector,onChange){
  const buttons=[...document.querySelectorAll(selector)]
  const panels=buttons.map(b=>document.getElementById(b.getAttribute('aria-controls')))
  function select(index,announce=true){
    buttons.forEach((b,i)=>{
      b.setAttribute('aria-pressed',String(i===index))
      panels[i].hidden=i!==index
    })
    if(announce)onChange?.(index)
  }
  buttons.forEach((b,i)=>{
    b.addEventListener('click',()=>select(i))
    b.addEventListener('keydown',e=>{
      const dir=getComputedStyle(b).direction==='rtl'?-1:1
      const step={ArrowLeft:-dir,ArrowRight:dir}[e.key]
      if (!step) return
      e.preventDefault()
      const first=selector==='.key'?Math.floor(i/14)*14:0
      const size=selector==='.key'?14:buttons.length
      const next=first+(i-first+step+size)%size
      buttons[next].focus()
      select(next)
    })
  })
  return select
}
const story=connectPanels('.story-copy .story-tabs button',index=>{
  const hash=index?'#now':'#about'
  history.replaceState(null,'',hash)
  locale.href=languageHome+hash
})
const selection=[0,14,28]
const selectKey=connectPanels('.key',i=>{selection[Math.floor(i/14)]=i})
connectPanels('.skill-groups button',i=>selectKey(selection[i]))
function showChapter(){
  if(location.hash==='#now'||location.hash==='#about') story(Number(location.hash==='#now'),false)
}
showChapter()
window.addEventListener('hashchange',showChapter)

// Follow the visible section without adding scroll events to browser history.
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const sections=[...document.querySelectorAll('main>section[id]')]
const sectionLinks=[...document.querySelectorAll('header a[href^="#"]:not(.logo)')]
const progress=$('.progress'), header=$('header'), locale=$('.language')
const languageHome=locale.getAttribute('href')
const timeline=$('.timeline'), bio=$('.snapshot'), keyboard=$('.key-field'), art=$('.art')
let currentSection, scheduled=false
function readScroll(){
  scheduled=false
  const height=window.innerHeight
  const bar=header.offsetHeight
  const maxY=document.documentElement.scrollHeight-height
  const ratio=Math.max(0, Math.min(1,window.scrollY/Math.max(1,maxY)))
  // Keep the marker inside short sections even on tall tablets.
  const marker=bar+Math.min(240,height*.31)
  const current=ratio>.999?sections.at(-1):sections.findLast(s=>s.getBoundingClientRect().top<=marker)||sections[0]
  if(current!==currentSection){
    currentSection=current
    for(const a of sectionLinks){
      if(a.hash==='#'+(current.dataset.nav||current.id)) a.setAttribute('aria-current','location')
      else a.removeAttribute('aria-current')
    }
  }
  const linkId=current.id==='about'&&!$('#current-work').hidden?'now':current.id
  const destination=linkId==='work' ? current.dataset.slide || 'work' : linkId
  const hash=destination==='home'?'':'#'+destination
  if(locale.hash!==hash)locale.href=languageHome+hash
  progress.style.transform='scaleX('+ratio+')'
  if (motion.matches) return
  const line=timeline.getBoundingClientRect()
  if (line.top<height && line.bottom>0){
    timeline.style.setProperty('--draw',Math.max(0,Math.min(1,(height*.72-line.top)/line.height)))
    for(const li of timeline.children) li.classList.toggle('passed',li.getBoundingClientRect().top<height*.72)
  }
  for(const item of [bio,keyboard,art]){
    const rect=item.getBoundingClientRect()
    if(rect.top>height || rect.bottom<0) continue
    const through=(rect.top+rect.height*.5-(height+bar)*.5)/height
    item.style.setProperty('--travel',through.toFixed(3))
  }
}
function queueScroll(){
  if(!scheduled){scheduled=true;requestAnimationFrame(readScroll)}
}
window.addEventListener('scroll',queueScroll,{passive:true})
window.addEventListener('hashchange',queueScroll)
window.addEventListener('gallerychange',queueScroll)
window.addEventListener('resize',queueScroll)
window.addEventListener('pageshow',queueScroll)
motion.addEventListener('change',queueScroll)
new ResizeObserver(queueScroll).observe(document.body)
queueScroll()

// Only the artwork tilts. Links and text keep a stable hit area.
for(const surface of [art,bio,keyboard]){
  surface.addEventListener('pointermove',e=>{
    if (motion.matches || e.pointerType!=='mouse') return
    const b=surface.getBoundingClientRect()
    surface.style.setProperty('--mx',((e.clientX-b.left)/b.width-.5).toFixed(3))
    surface.style.setProperty('--my',((e.clientY-b.top)/b.height-.5).toFixed(3))
  })
  surface.addEventListener('pointerleave',()=>{
    surface.style.removeProperty('--mx')
    surface.style.removeProperty('--my')
  })
}
const seen=new IntersectionObserver(entries=>{
  for(const e of entries) if(e.isIntersecting){
    e.target.classList.add('arrived')
    seen.unobserve(e.target)
  }
},{threshold:.08})
document.querySelectorAll('.scene').forEach(section=>seen.observe(section))
