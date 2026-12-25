(() => {
  const section = document.querySelector('main .work')
  if (!section) return
  const pin = section.querySelector('.work-pin')
  const header = document.querySelector('header')
  const space = pin.querySelector('.work-space')
  const devices = [...space.children]
  const labels = [...pin.querySelector('.work-label').children]
  const dots = [...pin.querySelector('.work-dots').children]
  const counter = pin.querySelector('.work-count span')
  const index = document.querySelector('.work-list')
  const fallback = section.querySelector('.work-static')
  const cards = [...fallback.querySelectorAll('.project')]
  const anchors = [...section.querySelectorAll('.work-anchor')]
  const tip = pin.querySelector('.work-tip')
  const modal = document.querySelector('.work-dialog')
  const detail = modal.querySelector('.work-content')
  const close = modal.querySelector('.work-dismiss')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const tight = matchMedia('(max-width:760px), (pointer:coarse)')
  const portrait = matchMedia('(max-width:760px) and (orientation:portrait)')
  const firstSite = devices.findIndex(d => d.hasAttribute('data-web'))
  const dir = document.documentElement.dir === 'rtl' ? -1 : 1
  const last = devices.length - 1
  const clamp = (x, min=0, max=1) => Math.max(min, Math.min(max, x))
  let active = -1, pos = 0, dest = 0, step = 1, W = 0, H = 0
  let inset = 0, measured = false, inTrack = false
  let visible = false, frame = 0, lastTime = 0, lastPaint = 0
  let pointer = null, drag = null, suppress = false, changed = true

  // Scroll distance and index come from the same measurements, including after a rotation.
  function measure(event) {
    if (pin.hidden) return readPosition()
    const w=pin.clientWidth, h=pin.clientHeight, bar=header.offsetHeight
    const stride=Math.max(1,(section.offsetHeight-h)/last)
    const resized=W!==w || H!==h || stride!==step || bar!==inset
    // Mobile browser chrome can emit many resizes without changing the svh stage.
    // Do not restart the frame or jump to the scroll target on those events.
    if(event?.type==='resize' && !resized) return
    const keep = event?.type==='resize' && measured && inTrack && visible && !modal.open
    const previous=dest
    W=w
    H=h
    inset=bar
    step=stride
    measured=true
    if (resized) resizeCloud()
    if (keep) jump(previous,'instant')
    readPosition()
    pos = dest
    render()
  }
  // The static layout can show several cards per row. Keep a linked card
  // selected while that row is visible, including when switching languages.
  function readGrid(){
    const bar=header.offsetHeight, area=fallback.getBoundingClientRect()
    const line=bar+Math.min(160,(innerHeight-bar)*.45)
    inTrack=area.top<=line && area.bottom>line
    if(!inTrack) return
    const bounds=cards.map(card=>card.getBoundingClientRect())
    const linked=devices.findIndex(d=>'#'+d.dataset.slide===location.hash)
    const first=bounds.findIndex(b=>b.bottom>line)
    const row=first<0 ? last : first
    const i=[linked,Math.round(dest),row].find(i=>bounds[i]?.top===bounds[row].top)
    dest=i
    const slide=devices[i].dataset.slide
    if(section.dataset.slide===slide) return
    section.dataset.slide=slide
    window.dispatchEvent(new Event('gallerychange'))
  }
  function readPosition() {
    if (modal.open) return
    if (pin.hidden) return readGrid()
    const at = (inset - section.getBoundingClientRect().top) / step
    inTrack = at>=-.002 && at<=last+.002
    dest = clamp(at, 0, last)
    if (!visible) pos = dest
    changed = true
    if (pointer) tip.hidden = true
  }
  function select(i) {
    if (i === active) return
    if (active >= 0 && (devices[active]===document.activeElement || labels[active].contains(document.activeElement))) {
      dots[i].focus({preventScroll:true})
    }
    if (active >= 0) {
      dots[active].removeAttribute('aria-current')
      devices[active].tabIndex = -1
    }
    active = i
    pin.toggleAttribute('data-web-active',i>=firstSite)
    section.dataset.slide = devices[i].dataset.slide
    window.dispatchEvent(new Event('gallerychange'))
    counter.textContent = dots[i].dataset.number
    labels.forEach((label,k) => {label.hidden = k !== i})
    dots[i].setAttribute('aria-current', 'step')
    devices[i].tabIndex = 0
  }
  function render() {
    select(Math.round(pos))
    const compact = tight.matches
    const radius = compact ? Math.min(W * .57, H * .45) : Math.min(Math.max(W * .286,H * .39), W * .47, H * .54)
    // Each screen travels around the same vertical axis. The CSS camera projects depth.
    const progress = pos - Math.sin(2 * Math.PI * pos) * .056
    devices.forEach((device, i) => {
      const d = i - progress, distance = Math.abs(d)
      // Fade only at the edges of the camera in CSS. Opacity on a 3D phone
      // flattens the metal slices onto the screen as soon as it drops below 1.
      if (distance > 2.25) {
        device.classList.remove('in-view')
        return
      }
      // Wide web windows follow the same orbit. Ease them towards a
      // front view at the center so the homepage text stays readable.
      const wide = i >= firstSite && !portrait.matches
      const theta = d * (wide ? .95 : compact ? .68 : .9)
      const shift = wide ? dir * Math.max(0, Math.min(64, 230 - W * .17)) * Math.max(0,1-distance) : 0
      const x = dir * radius * Math.sin(theta) + shift
      const y = H * (wide ? .808 : compact ? .555 : .66) * d
      const z = H * (compact ? .86 : .89) * (Math.cos(theta) - 1)
      const yaw = -dir * (wide ? 10 + 13 * Math.sin(theta) : 29 + 16 * Math.sin(theta))
      const pitch = (wide ? -3.2 : -7.5) + d * 10
      const roll = dir * ((wide ? .55 : 1.2) - d * 3.5)
      device.style.transform = 'translate3d('+x+'px,'+y+'px,'+z+'px) rotateZ('+roll+'deg) rotateX('+pitch+'deg) rotateY('+yaw+'deg)'
      // Reorder only when the front screen changes, not on every scroll tick.
      device.style.zIndex = 10 - Math.abs(i-active)
      device.classList.add('in-view')
    })
    changed = false
  }
  function jump(i,behavior="smooth") {
    const top = window.scrollY + section.getBoundingClientRect().top - inset + clamp(i,0,last) * step
    window.scrollTo({top, behavior})
  }
  let requested = null
  function navigate(i){
    requested = i
    jump(i)
  }
  const cancelRequest = () => {requested=null}
  for (const type of ['wheel','touchstart','pointerdown','scrollend']) window.addEventListener(type,cancelRequest,{passive:true})
  dots.forEach((dot,i) => dot.addEventListener('click', () => navigate(i)))
  document.addEventListener('keydown', e => {
    if (!visible || pin.hidden || modal.open || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
    if (e.target.closest('input, textarea, select, [contenteditable],header')) return
    const rect = pin.getBoundingClientRect()
    if (Math.abs(rect.top - inset)>4 && !pin.contains(e.target)) return
    const next = {ArrowRight:dir, ArrowLeft:-dir, ArrowDown:1, ArrowUp:-1}[e.key]
    let i = (requested ?? active) + next
    if (pin.contains(e.target) && (e.key==='Home' || e.key==='End')) i = e.key==='End' ? last : 0
    if (!Number.isInteger(i) || i<0 || i>last) return
    e.preventDefault()
    if (pin.contains(e.target)) dots[i].focus({preventScroll:true})
    navigate(i)
  })

  const fa = document.documentElement.lang === 'fa'
  const localized = n => n.toLocaleString(fa ? 'fa-IR' : 'en-US')
  const archive = document.querySelector('.catalog')

  function initMedia(){
    const media=detail.querySelector('.showcase-media')
    if(!media)return
    const view=media.querySelector('.view-shot')
    const display=view.querySelector('img')
    const layouts=[...media.querySelectorAll('button[data-layout]')]
    const thumbnails=layouts.length ? layouts : [...media.querySelectorAll('[data-shot]')]
    let shot=0,touch=null,ignoreTapUntil=0,previousTop=0
    const zoom=enabled=>{
      if(enabled)previousTop=modal.scrollTop
      view.setAttribute('aria-pressed',String(enabled))
      view.setAttribute('aria-label',enabled?(fa?'کوچک‌نمایی':'Reduce screenshot'):(fa?'بزرگ‌نمایی تصویر':'Enlarge screenshot'))
      modal.classList.toggle('zoom',enabled)
      close.setAttribute('aria-label',enabled?(fa?'خروج از بزرگ‌نمایی':'Exit zoom'):(fa?'بستن':'Close'))
      modal.scrollTop=enabled?0:previousTop
    }
    function choose(i){
      if(!thumbnails.length)return
      shot=(i+thumbnails.length)%thumbnails.length
      const btn=thumbnails[shot]
      if(layouts.length){
        media.dataset.layout=btn.dataset.layout
        display.src=btn.dataset.src
      } else {
        display.src=btn.querySelector('img').src
        media.querySelector('.shot-controls b').textContent=localized(shot+1)
      }
      thumbnails.forEach((item,j)=>item.setAttribute('aria-pressed',String(j===shot)))
      if(layouts.length)return
      const rail=btn.parentNode
      const r=rail.getBoundingClientRect(),b=btn.getBoundingClientRect()
      rail.scrollBy({left:b.left-r.left+(b.width-r.width)/2,behavior:motion.matches?'instant':'smooth'})
    }
    if(layouts.length && portrait.matches)choose(1)
    view.addEventListener('click',e=>{
      if(e.detail && performance.now()<ignoreTapUntil)return
      zoom(!modal.classList.contains('zoom'))
    })
    media.querySelectorAll('[data-step]').forEach(btn=>btn.addEventListener('click',()=>choose(shot+Number(btn.dataset.step))))
    thumbnails.forEach((btn,i)=>btn.addEventListener('click',()=>choose(i)))
    view.addEventListener('touchstart',e=>{ignoreTapUntil=0;touch=e.touches.length===1?e.touches[0]:null},{passive:true})
    view.addEventListener('touchcancel',()=>{touch=null},{passive:true})
    view.addEventListener('touchend',e=>{
      if(!touch)return
      const up=e.changedTouches[0],x=touch.clientX-up.clientX,y=touch.clientY-up.clientY
      if(Math.abs(x)>34 && Math.abs(x)>Math.abs(y)*1.3){
        ignoreTapUntil=performance.now()+400
        choose(shot+dir*Math.sign(x))
      }
      touch=null
    },{passive:true})
    modal.onkeydown=e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault()
        choose(shot+(e.key==='ArrowRight'?dir:-dir))
      }
    }
  }

  const templates = [...document.querySelectorAll('template[data-detail]')]
  let returnPosition = null
  // A new interaction after dismissal takes precedence over history's
  // pending scroll restoration, even if the next frame hasn't run yet.
  function cancelRestore(){
    if(!modal.open) returnPosition=null
  }
  for(const type of ['pointerdown','wheel','touchstart','keydown','click']){
    window.addEventListener(type,cancelRestore,{capture:true,passive:true})
  }
  function show(i, fromHash=false) {
    if (!fromHash) {
      // Keep the actual scroll offset, even when a partially visible device was clicked.
      returnPosition={top:window.scrollY,slide:inTrack&&!pin.hidden?dest:null}
      history.pushState({openedProject:true,returnPosition},'', '#project-' + templates[i].dataset.slug)
    }else returnPosition=history.state?.returnPosition||null
    tip.hidden = true
    close.setAttribute('aria-label',fa?'بستن':'Close')
    modal.classList.remove('zoom')
    modal.onkeydown=null
    detail.replaceChildren(templates[i].content.cloneNode(true))
    if (!modal.open) modal.showModal()
    initMedia()
    modal.scrollTop = 0
    close.focus({preventScroll:true})
    stop()
  }
  function openItem(e) {
    const item = e.target.closest('[data-item]')
    if (!item || (suppress && e.detail)) return
    const i=Number(item.dataset.item)
    show(i)
  }
  for(const parent of [index,section,archive]) parent.addEventListener('click',openItem)
  function dismiss(){
    if(modal.classList.contains('zoom'))detail.querySelector('.view-shot').click()
    else modal.close()
  }
  close.addEventListener('click',dismiss)
  modal.addEventListener('cancel',e=>{
    if(modal.classList.contains('zoom')) {e.preventDefault();dismiss()}
  })
  modal.addEventListener('click', e => {
    if (e.target !== modal) return
    const b = modal.getBoundingClientRect()
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dismiss()
  })
  modal.addEventListener('close', () => {
    if (location.hash.startsWith('#project-')) {
      if (history.state?.openedProject) history.back()
      else {
        const anchor=modal.dataset.returnTo||'#work'
        history.replaceState(null,'',anchor)
        // A direct link has no previous history entry to restore after a rotation.
        const slide=devices.findIndex(d=>'#'+d.dataset.slide===anchor)
        if(slide>=0 && !pin.hidden){
          jump(slide,'instant')
          pos=dest=slide
          render()
        }else if(anchor==='#catalog')archive.scrollIntoView({behavior:'instant'})
      }
    }
    modal.classList.remove('zoom')
    modal.onkeydown=null
    detail.replaceChildren()
    readPosition()
    start()
  })

  function followLink(event) {
    // A previous hash can refer to the beginning of a section. Restore the
    // selected device after native history traversal instead of that anchor.
    if(event?.oldURL.includes('#project-') && !location.hash.startsWith('#project-')){
      if(modal.open)modal.close()
      const saved=returnPosition
      if(saved)requestAnimationFrame(()=>{
        if(modal.open || returnPosition!==saved) return
        returnPosition=null
        if(saved.slide!=null && !pin.hidden) jump(saved.slide,'instant')
        else window.scrollTo({top:saved.top,behavior:'instant'})
        if(pin.hidden) return
        readPosition()
        pos=dest
        render()
      })
      return
    }
    const target = devices.findIndex(d=>'#'+d.dataset.slide===location.hash)
    if(target>0){
      if(modal.open)modal.close()
      if(pin.hidden){
        cards[target].scrollIntoView({block:'start',behavior:'instant'})
        readGrid()
      }
      else jump(target,'instant')
      return
    }
    const i = templates.findIndex(t => location.hash === '#project-' + t.dataset.slug)
    if (i<0) {
      if (modal.open) modal.close()
      if(location.hash.startsWith('#project-')){
        history.replaceState(null,'','#catalog')
        archive.scrollIntoView({behavior:'instant'})
      }
      return
    }
    const card=document.querySelector('.catalog [data-item="'+i+'"]')
    modal.dataset.returnTo=card?'#catalog':'#'+devices[i].dataset.slide
    if (card){
      card.scrollIntoView({block:'center',behavior:'instant'})
    } else if (!pin.hidden) {
      jump(i,'instant')
      dest = pos = i
      render()
    } else {
      cards[i].scrollIntoView({block:'start',behavior:'instant'})
    }
    show(i,true)
  }
  window.addEventListener('hashchange',followLink)

  // Mouse drag scrolls the document. Touch and trackpad keep their native inertia.
  space.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    suppress = false
    drag = {y:e.clientY, top:window.scrollY, id:e.pointerId}
  })
  window.addEventListener('pointermove', e => {
    if (drag && drag.id === e.pointerId) {
      const dy = drag.y - e.clientY
      if (suppress || Math.abs(dy) > 12) {
        if (!suppress) space.setPointerCapture(e.pointerId)
        suppress = true
        tip.hidden = true
        pin.classList.add('is-dragging')
        window.scrollTo({top:drag.top + dy * 1.5, behavior:'instant'})
      }
    }
  })
  function endDrag() {
    if (!drag) return
    drag = null
    pin.classList.remove('is-dragging')
    setTimeout(() => {suppress = false},0)
  }
  window.addEventListener('pointerup',endDrag)
  window.addEventListener('pointercancel',endDrag)
  window.addEventListener('blur',endDrag)
  pin.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || drag || modal.open) return
    pointer = {x:e.clientX, y:e.clientY - pin.getBoundingClientRect().top}
    const target = e.target.closest('.work-device')
    tip.hidden = !target
    if (!target) return
    const label = target.getAttribute('aria-label')
    if (tip.textContent !== label) tip.textContent = label
    const x = clamp(pointer.x + (dir === 1 ? 18 : -18-tip.offsetWidth),12,W-tip.offsetWidth-12)
    tip.style.transform = 'translate('+x+'px,'+Math.min(H-54,pointer.y+18)+'px)'
  })
  pin.addEventListener('pointerleave', () => {pointer = null; tip.hidden = true})

  // Sample a slowly moving wave field. Cache glyphs once per size and palette.
  const canvas = pin.querySelector('canvas'), ctx = canvas.getContext('2d')
  const atlas = document.createElement('canvas'), brush = atlas.getContext('2d')
  const alphabet = '01+/=<>._:;(){}[]#*%01'
  let glyph, unit, rows, cols, tint, cells = []
  function resizeCloud() {
    if (!ctx || !brush) return
    const scale = Math.min(1.6,window.devicePixelRatio || 1)
    unit = W < 700 ? 14 : 16
    glyph = Math.round(unit * scale)
    canvas.width = Math.round(W * scale)
    canvas.height = Math.round(H * scale)
    ctx.scale(scale,scale)
    atlas.width = glyph * alphabet.length
    atlas.height = glyph
    brush.fillStyle = tint = getComputedStyle(canvas).color
    brush.font = Math.round(.76*glyph)+'px monospace'
    brush.textAlign = 'center'
    brush.textBaseline = 'middle'
    ;[...alphabet].forEach((ch,i) => brush.fillText(ch,(i+.5)*glyph,glyph/2))
    rows = Math.ceil(H/unit)
    cols = Math.ceil(W/unit)
    cells = Array.from({length:rows*cols},(_,i) => {
      const x = i%cols * unit, y = Math.floor(i/cols)*unit
      const n = Math.sin(i*31.329 + 8.29)*13754.36
      return {x,y,u:x/Math.max(W,700),v:y/H,r:n-Math.floor(n)}
    })
  }
  function paint(time) {
    if (!ctx || !brush) return
    if (tint !== getComputedStyle(canvas).color) resizeCloud()
    ctx.clearRect(0,0,W,H)
    const t = time * .00029 + pos * .48
    for (const {x,y,u,v,r} of cells) {
      const ripple = Math.sin(11*u+7*v+t) + .58*Math.cos(21*v-5*u+t) + .27*Math.sin(26*u-14*v-t)
      const wave = .48 + ripple*.133 + .15*Math.sin(4*u-t*.6)
      const density = clamp(1-Math.abs(v-wave)/.32)
      let ox = 0, oy = 0, glow = 0
      if (pointer) {
        const dx = x-pointer.x, dy = y-pointer.y
        const reach = clamp(1-Math.sqrt(dx*dx+dy*dy)/126)
        glow = reach * reach
        ox = dx*glow*.93
        oy = dy*glow*.93
      }
      const a = clamp((density*.94 - r + glow*.85) * 3)
      if (a < .04) continue
      ctx.globalAlpha = a * (.11 + .26*density + (r>.62 ? .16 : 0) + .42*glow)
      const index = Math.floor(r*614+t*1.6+ripple*.4+9) % alphabet.length
      ctx.drawImage(atlas,index*glyph,0,glyph,glyph,x+ox,y+oy,unit,unit)
    }
  }
  function animate(now) {
    const dt = Math.max(1,now-lastTime)
    lastTime = now
    if (changed || Math.abs(dest-pos) > .0001) {
      // After a long frame or a fast flick, don't play back a backlog of
      // unrelated projects. Keep normal scroll easing in both directions.
      const gap=(dest-pos)*Math.exp(-dt/(tight.matches?54:76))
      pos = dt>160 ? dest : dest-clamp(gap,-.48,.48)
      if (Math.abs(dest-pos)<.0002) pos = dest
      render()
    }
    if (now-lastPaint>=(tight.matches ? 60 : 40)) {
      paint(now)
      lastPaint = now
    }
    frame = requestAnimationFrame(animate)
  }
  function start() {
    if (visible && !frame && !document.hidden && !modal.open && !pin.hidden) frame=requestAnimationFrame(animate)
  }
  function stop() {
    cancelAnimationFrame(frame)
    frame=0
    pointer=null
    tip.hidden=true
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) {readPosition();pos=dest;render();start()}
    else stop()
  })
  function configure(event) {
    const keep=event?.type==='change' && inTrack && !modal.open ? Math.round(dest) : null
    stop()
    observer.disconnect()
    visible=false
    const useGallery = !motion.matches && typeof modal.showModal === 'function'
    pin.hidden = index.hidden = !useGallery
    fallback.hidden = useGallery
    section.classList.toggle('is-ready',useGallery)
    // Browsers resolve fragments again at load. Make each anchor physically
    // follow its static card, so a deep link cannot fall back to the first one.
    anchors.forEach((anchor,i)=>{
      if(useGallery) section.insertBefore(anchor,pin)
      else cards[i+1].prepend(anchor)
    })
    if (!useGallery) {
      delete section.dataset.slide
      active=-1
      dots.forEach(dot=>dot.removeAttribute('aria-current'))
      devices.forEach(device=>device.tabIndex=-1)
      if(keep!==null) cards[keep].scrollIntoView({block:'start',behavior:'instant'})
      readPosition()
      return
    }
    measure()
    if(keep!==null) {
      jump(keep,'instant')
      readPosition()
      render()
    }
    observer.observe(pin)
  }
  window.addEventListener('scroll',readPosition,{passive:true})
  window.addEventListener('resize',measure)
  window.addEventListener('pageshow',measure)
  document.addEventListener('visibilitychange',() => document.hidden ? stop() : start())
  motion.addEventListener('change',configure)
  configure()
  if (location.hash.startsWith('#project-') || location.hash==='#websites' || location.hash.startsWith('#work-')) followLink()
})()
