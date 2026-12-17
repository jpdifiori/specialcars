// MultiApps · métricas de la portada pública. Un consentimiento por origen.
(() => {
  'use strict'
  const site = {"slug":"specialcars","name":"Special Cars","selector":"main .hero-section .hero-title","hosts":["specialcarsnecochea.com","www.specialcarsnecochea.com"]}
  const id = 'G-CK0L22X827'
  const endpoint = 'https://efrhzmjlywknvdiavysc.supabase.co/functions/v1/ma-landing-count'
  const prefKey = 'ma.analytics.v1.' + site.slug
  const dayKey = prefKey + '.day'
  const allowed = () => location.protocol === 'https:' && site.hosts.includes(location.hostname) &&
    ['/', '/index.html'].includes(location.pathname) &&
    !/[?&#](?:code|token|access_token|refresh_token|session_id|error|recovery|auth|checkout|reset|password)=/i.test(location.href)
  if (!allowed() || self !== top || navigator.globalPrivacyControl || navigator.doNotTrack === '1' ||
      document.getElementById('ma-privacy')) return
  const read = key => { try { return localStorage.getItem(key) } catch { return null } }
  const save = (key, value) => { try { localStorage.setItem(key, value) } catch { /* private window */ } }
  function choice() {
    const [answer, until] = (read(prefKey) || '').split('|')
    return Number(until) > Date.now() && ['yes','no'].includes(answer) ? answer : ''
  }
  let answer = choice()
  let sent = false
  let opened = !answer
  const host = document.createElement('div')
  host.id = 'ma-privacy'
  host.hidden = true
  const root = host.attachShadow({mode:'open'})
  root.innerHTML = '<style>' +
    ':host{all:initial;position:fixed;z-index:10000;bottom:max(14px,env(safe-area-inset-bottom));left:14px;max-width:calc(100vw - 28px);font:14px/1.45 system-ui,sans-serif;color:#202131;direction:ltr;color-scheme:light}:host([hidden]),[hidden]{display:none!important}' +
    '*{box-sizing:border-box}aside{width:350px;max-width:100%;background:#fff;padding:16px 18px 17px;border-radius:18px;border:1px solid #dedee8;box-shadow:0 8px 36px #17173421;max-height:70vh;overflow:auto}' +
    'strong{font-size:15px;letter-spacing:-.2px}p{margin:5px 0 14px;color:#505064;font-size:13px}div{display:flex;gap:8px}button{font:600 13px/1.3 system-ui,sans-serif;color:#292935;background:white;border:1px solid #cacbd7;cursor:pointer;min-height:40px;padding:6px 10px;border-radius:11px;flex:1}button:hover{background:#f0f0fa}button:focus-visible{outline:3px solid #694de6;outline-offset:1px}#prefs{min-height:32px;border-radius:20px;font-size:11px;box-shadow:0 2px 10px #1412370c}'+
    '</style><button type="button" id="prefs" aria-label="Privacidad y cookies">Privacidad</button>' +
    '<aside role="region" aria-label="Cookies de medición"><strong>¿Nos ayudás a mejorar?</strong>' +
    '<p>Con tu permiso, usamos cookies de Google Analytics y un contador propio para medir visitas a esta portada, su origen y el tipo de dispositivo. Podés cambiar tu elección en Privacidad.</p>' +
    '<div><button type="button" id="no">Rechazar</button><button type="button" id="yes">Aceptar</button></div></aside>'
  const prefs = root.getElementById('prefs')
  const panel = root.querySelector('aside')
  function draw() { prefs.hidden = opened; panel.hidden = !opened }
  function visible() {
    if (!allowed() || document.visibilityState !== 'visible') return false
    const el = [...document.querySelectorAll(site.selector)].find(x=>x.getClientRects().length)
    return !!el && !el.closest('[hidden],[inert],[aria-hidden="true"]') && getComputedStyle(el).visibility !== 'hidden'
  }
  function track() {
    if (sent || answer !== 'yes' || !visible()) return
    sent = true
    const params = new URLSearchParams(location.search)
    const clean = new URL('/',location.origin)
    for (const k of ['utm_source','utm_medium','utm_campaign','utm_content']) {
      const value = params.get(k) || ''
      if (/^[a-z][a-z0-9_-]{0,47}$/i.test(value) && !/\d{7,}/.test(value)) clean.searchParams.set(k,value)
    }
    let ref = ''
    try {
      const prev = new URL(document.referrer)
      if (prev.protocol === 'https:' && !site.hosts.includes(prev.hostname)) ref = prev.origin + '/'
    } catch { /* direct */ }
    const from = (clean.searchParams.get('utm_source') || ref).toLowerCase()
    const source = !from ? 'directo' :
      /youtube|youtu\.be|^yt$/.test(from) ? 'youtube' :
      /instagram|^ig$/.test(from) ? 'instagram' :
      /facebook|^fb$|fb\.com/.test(from) ? 'facebook' :
      /tiktok|^tt$/.test(from) ? 'tiktok' :
      /linkedin/.test(from) ? 'linkedin' : /whatsapp|wa\.me/.test(from) ? 'whatsapp' :
      /newsletter|^email$/.test(from) ? 'newsletter' : /google/.test(from) ? 'google' :
      /bing/.test(from) ? 'bing' : /twitter|\/\/t\.co\/|\/\/x\.com\/|^x$/.test(from) ? 'x' : 'otro'
    const device = /iPad|Tablet|Android(?!.*Mobile)/i.test(navigator.userAgent) ? 'tablet' :
      /Mobile|iPhone|Android/i.test(navigator.userAgent) ? 'movil' : 'escritorio'
    // Cada ventana empieza a las 08 de Argentina (11 UTC). No se crea un ID de visitante.
    const day = new Date(Date.now()-11*3600000).toISOString().slice(0,10)
    const fresh = read(dayKey) !== day
    if (fresh) save(dayKey,day)
    fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,
      body:['landing-v1-'+site.slug, source, device, Number(fresh)].join('|')}).then(res=>{
        if (!res.ok) throw Error()
      }).catch(()=>{ if(fresh && read(dayKey)===day) save(dayKey,'') })
    const layer = window.maLandingLayer = window.maLandingLayer || []
    function tag(){ layer.push(arguments) }
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
    tag('js',new Date())
    const page = {page_location:clean.href,page_title:site.name+' · Portada',page_referrer:ref}
    tag('config',id,{...page,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,
       cookie_domain:'none',cookie_prefix:'ma',cookie_expires:15552000,cookie_update:false})
    tag('event','page_view',{...page,send_to:id})
    const script = document.createElement('script')
    script.async = true
    script.referrerPolicy = 'no-referrer'
    script.src = 'https://www.googletagmanager.com/gtag/js?id='+id+'&l=maLandingLayer'
    document.head.append(script)
  }
  function update() {
    const live = visible()
    if (host.hidden === live) host.hidden = !live
    window['ga-disable-'+id] = !live || answer !== 'yes'
    if (live) track()
  }
  function setChoice(value) {
    answer = value
    opened = false
    draw()
    if (answer !== 'yes') {
      window['ga-disable-'+id] = true
      for (const item of document.cookie.split(';')) {
        const name = item.split('=')[0].trim()
        if (/^ma_+ga(?:_|$)/.test(name)) document.cookie=name+'=; Max-Age=0; Path=/; Secure; SameSite=Lax'
      }
      try { localStorage.removeItem(dayKey) } catch { /* unavailable */ }
    }
    update()
  }
  prefs.onclick=()=>{opened=true;draw();root.getElementById('no').focus()}
  for (const value of ['no','yes']) root.getElementById(value).onclick=()=>{
    save(prefKey,value+'|'+(Date.now()+15552000000))
    setChoice(value)
    prefs.focus()
  }
  draw()
  document.body.append(host)
  let pending = false
  const schedule = () => {
    if (pending) return
    pending=true
    requestAnimationFrame(()=>{pending=false;update()})
  }
  new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','aria-hidden','inert','class']})
  window.addEventListener('storage',e=>{ if (e.key===prefKey) setChoice(choice() || 'no') })
  for (const event of ['pageshow','hashchange','popstate','resize']) window.addEventListener(event,schedule)
  document.addEventListener('visibilitychange',schedule)
  schedule()
})()
