// Tell us what you think: three short steps, then the answers open in WhatsApp or in an email, ready to send.
// Nothing is sent or kept by the site itself. The learner reads the message and presses send.
{
const TO = { wa: '201064622815', mail: 'mh.busineess@gmail.com' }
const KEY = 'eca-voice', $ = (s) => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)').matches
let me = { days: [], asked: 0, sent: 0 }; try { Object.assign(me, JSON.parse(localStorage.getItem(KEY))) } catch {}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(me)) } catch {} }
const today = new Date().toLocaleDateString('en-CA'); if (!me.days.includes(today)) { me.days.push(today); keep() }

const ASK = [
  { id: 'liked', q: 'How is it <mark>so far</mark>?', sub: 'Tap a star. Question 1 of 3.', names: ['Not for me', 'It’s okay', 'I like it', 'I really like it', 'I love it'], more: 'What did you like?', opts: ['The characters', 'The lesson', 'The questions', 'The journey', 'The conversations', 'The look'] },
  { id: 'fix', q: 'What should get <mark>better</mark>?', sub: 'Be honest. This part helps the most.', opts: ['Too easy', 'Too hard', 'I got lost', 'Too slow', 'Unclear questions', 'Hard to read'], free: 'Anything else? In your own words' },
  { id: 'join', q: 'Would you <mark>join</mark> when it opens?', sub: 'It will be a monthly subscription. Your answer doesn’t commit you to anything.', opts: ['Yes', 'Maybe', 'Not really'], single: 1, free: 'Your name and country, if you like' }]
const box = document.createElement('dialog'); box.id = 'voice'; box.setAttribute('aria-label', 'Tell us what you think')
box.innerHTML = '<div class="vtop"><div class="seam" aria-hidden="true"></div><button class="round" aria-label="Close"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="vq"></div><div class="vend"></div>'
document.body.append(box)
let step = 0, a = {}
const said = () => { const done = TRIP.n.reduce((x, y) => x + y, 0), L = ['My opinion about the Egyptian Arabic platform', '', `Rating: ${a.stars} of 5 (${ASK[0].names[a.stars - 1]})`]
  if (a.liked?.length) L.push(`I liked: ${a.liked.join(', ')}`); if (a.fix?.length) L.push(`Make better: ${a.fix.join(', ')}`); if (a.fixText) L.push(`In my words: ${a.fixText}`); if (a.join?.length) L.push(`Would I join: ${a.join[0]}`); if (a.joinText) L.push(`From: ${a.joinText}`)
  L.push('', `Lessons finished: ${done}`, `Days on the site: ${me.days.length}`, innerWidth < 760 ? 'On a phone' : 'On a computer'); return L.join('\n') }
const show = (back) => { const q = ASK[step], el = box.querySelector('.vq'), end = box.querySelector('.vend'), last = step === ASK.length - 1
  box.querySelector('.seam').innerHTML = ASK.map((_, i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')
  const chips = `<div class="chips">${q.opts.map((o) => `<button aria-pressed="${!!a[q.id]?.includes(o)}">${o}</button>`).join('')}</div>`
  el.innerHTML = `<h2>${q.q}</h2><p>${q.sub}</p>` + (q.names ? `<div class="rate" role="radiogroup" aria-label="Your rating">${q.names.map((n, i) => `<button role="radio" aria-checked="${a.stars === i + 1}" aria-label="${i + 1} of 5, ${n}" class="${i < (a.stars || 0) ? 'on' : ''}"><svg viewBox="-30 -30 60 60" aria-hidden="true">${p(star(26), 'var(--vs)', 0, 'var(--vt)')}</svg></button>`).join('')}</div><p class="rated" aria-live="polite">${a.stars ? q.names[a.stars - 1] : '&nbsp;'}</p><div class="also${a.stars ? ' open' : ''}"><div class="slide"><div><h3>${q.more}</h3>${chips}</div></div></div>` : chips)
    + (q.free ? `<label class="own"><span>${q.free}</span>${q.id === 'fix' ? '<textarea rows="2" maxlength="600"></textarea>' : '<input maxlength="80" autocomplete="name">'}</label>` : '')
  end.innerHTML = last ? '<p class="how">Your answers open as a ready message. You read it, then press send.</p><button class="btn goto undo">Back</button><a class="btn" target="_blank" rel="noopener">Send on WhatsApp <svg class="out" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.500 11.500l7-7M5.500 4.500h6v6"/></svg></a><a class="linky">Send by email instead</a>' : `${step ? '<button class="btn goto undo">Back</button>' : ''}<button class="btn on">Next</button>`
  if (last) { const link = () => { const t = encodeURIComponent(said()), [w, m] = end.querySelectorAll('a'); w.href = `https://wa.me/${TO.wa}?text=${t}`; m.href = `mailto:${TO.mail}?subject=${encodeURIComponent('My opinion about the platform')}&body=${t}` }
    link(); end.querySelectorAll('a').forEach((x) => { x.onclick = () => { link(); me.sent = 1; keep(); setTimeout(thanks, 900) } }) }
  const go = end.querySelector('.on'), free = el.querySelector('textarea,input'); if (go) go.disabled = !step && !a.stars
  if (free) { free.value = a[q.id + 'Text'] || ''; free.oninput = () => { a[q.id + 'Text'] = free.value.trim() } }
  el.querySelectorAll('.rate button').forEach((b, i, all) => { b.onclick = () => { a.stars = i + 1; go.disabled = false; all.forEach((x, k) => { x.classList.toggle('on', k <= i); x.ariaChecked = k === i }); el.querySelector('.also').classList.add('open'); el.querySelector('.rated').textContent = q.names[i]; if (!calm) b.firstChild.animate([{ scale: 1 }, { scale: 1.25, rotate: '22deg' }, { scale: 1, rotate: '0deg' }], { duration: 480, easing: 'cubic-bezier(.22,1,.36,1)' }) } })
  el.querySelectorAll('.chips button').forEach((b) => { b.onclick = () => { const s = new Set(a[q.id]), o = b.textContent, was = s.has(o); if (q.single) { s.clear(); el.querySelectorAll('.chips button').forEach((x) => { x.ariaPressed = false }) } was ? s.delete(o) : s.add(o); b.ariaPressed = !was; a[q.id] = [...s] } })
  if (go) go.onclick = () => { step++; show() }; const bk = end.querySelector('.undo'); if (bk) bk.onclick = () => { step--; show(1) }
  slide(back) }
const slide = (back) => { box.scrollTop = 0; if (!calm) box.querySelector('.vq').animate([{ opacity: 0, translate: `${back ? -24 : 24}px 0` }, { opacity: 1, translate: '0 0' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' }) }
const thanks = () => { box.querySelectorAll('.seam i').forEach((x) => x.classList.add('on')); box.querySelector('.vq').innerHTML = '<div class="ta"><img src="img/p-tom.webp" alt=""><p><b lang="ar" dir="rtl">تسلم إيدك!</b><i lang="ar-Latn">Teslam edak!</i><span>Bless your hands</span></p></div><h2>Thank <mark>you</mark></h2><p>If the message is still waiting in the other app, press send there.</p>'; box.querySelector('.vend').innerHTML = '<button class="btn">Back to learning</button>'; box.querySelector('.vend .btn').onclick = shut; slide() }
const open = () => { if (box.open) return; step = 0; a = {}; box.classList.remove('off'); show(); box.showModal(); document.documentElement.style.overflow = 'hidden' }
const shut = () => { box.classList.add('off'); setTimeout(() => { box.close(); box.classList.remove('off') }, calm ? 0 : 260) }
box.addEventListener('close', () => { document.documentElement.style.overflow = '' }); box.addEventListener('cancel', (e) => { e.preventDefault(); shut() })
box.querySelector('.round').onclick = shut; box.addEventListener('click', (e) => { if (e.target === box) shut() })
document.addEventListener('click', (e) => { if (e.target.closest('[data-voice]')) open() })
// "Notify me": a ready message, on WhatsApp or by email. The learner sends it, the site keeps nothing
TRIP.tell = (box, title, text) => { const t = encodeURIComponent(`Hi Mohamed! ${text}\n\nMy name:`), [w, m] = ['wa', 'mail'].map((k) => box.querySelector(`[data-tell=${k}]`))
  w.href = `https://wa.me/${TO.wa}?text=${t}`; w.target = '_blank'; w.rel = 'noopener'; m.href = `mailto:${TO.mail}?subject=${encodeURIComponent(title)}&body=${t}`
  w.onclick = () => { m.parentNode.firstChild.data = 'Your message is ready in WhatsApp. Press send there. ' } }

// It asks by itself only on the journey page, never inside a lesson: after two finished lessons, or on a second day.
// "Not now" waits for three more lessons, and after two times it stops asking. The button stays for whoever wants it.
const card = $('#askyou'), start = TRIP.n[0]
const due = () => { const done = TRIP.n.reduce((x, y) => x + y, 0); return !me.sent && me.asked < 2 && done >= (me.asked ? me.next : TRIAL ? 1 : 2) || !me.sent && !me.asked && done > 0 && me.days.length > 1 }
TRIP.asks = due
// It never pushes what the learner is looking at: at the top of the page it slides open, further down it opens out of sight
// and the page keeps still, and in between it waits for one of the two
const look = () => { if (location.hash === '#map') { TRIP.back = 0; setTimeout(() => settle(), 1800) } }
const settle = (e) => { if (e) TRIP.back = 0; const on = due(), sl = card.querySelector('.slide'); if (location.hash !== '#map' || on === card.classList.contains('open')) return removeEventListener('scrollend', settle)
  if (scrollY < 8 && !TRIP.back) card.classList.toggle('open', on)
  else if (card.getBoundingClientRect().top > 60) return addEventListener('scrollend', settle)
  else { const mark = document.querySelector('#map .phase'), was = mark.getBoundingClientRect().top; sl.style.transition = 'none'; card.classList.toggle('open', on); scrollBy({ top: mark.getBoundingClientRect().top - was, behavior: 'instant' }); requestAnimationFrame(() => sl.style.removeProperty('transition')) }
  removeEventListener('scrollend', settle) }
card.querySelector('.no').onclick = () => { me.asked++; me.next = TRIP.n.reduce((x, y) => x + y, 0) + 3; keep(); card.classList.remove('open') }
card.querySelector('[data-voice]').addEventListener('click', () => { me.asked = 2; keep(); card.classList.remove('open') })
addEventListener('hashchange', look); look()
}
