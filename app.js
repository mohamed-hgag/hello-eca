{
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], root = document.documentElement
// The journey itself is in road.js, its lessons and conversations in lessons.js
// Tourist Express waits for its lessons. When they are ready, change this to true: its card and its list on the front page open. Its own journey still has to be built.
const VISIT_OPEN = false
let track = 'speak', chosen = false
try { const was = localStorage.getItem('eca-chosen'); if (was === 'speak' || VISIT_OPEN && was === 'visit') { track = was; chosen = true } } catch {}
$$('.mark').forEach((m) => { m.innerHTML = p(star(20), C.kark) + d(petals(8, 3, 15, .4), C.cot) + d(circ(0, 0, 3.5), C.saff) })
$$('.stops .num svg').forEach((s, i) => { s.innerHTML = `<g class="p off" style="--s:#fff"><path class="f" d="${star(26)}"/><path class="s" d="${star(26)}"/></g><g class="full">${s.closest('li').matches(':last-child') ? p(star(27), C.saff) : p(star(27), C.cot, 0, C.kark)}</g>` })
// Egypt in thread, small: one drawing for each reason and each path
$$('[data-art]').forEach((x) => { const [v, f] = PLACES[x.dataset.art]; x.innerHTML = `<svg viewBox="${v}" class="thread lit" aria-hidden="true">${f()}</svg>` })
$('.skyline').innerHTML = `<svg viewBox="0 -20 660 230" class="thread lit">${at(96, 210, .8, giza())}${at(330, 210, .74, tower())}${at(560, 210, .92, citadel())}</svg>`
// Lanterns hang over the front page in the evening
$('.lamps').innerHTML = [[6, 50, C.kark, .88], [14.5, 27, C.turq, .66], [85.5, 54, C.kark, .66], [94, 36, C.turq, .76]].map(([x, low, c, z], y) => (y = 600, `<svg viewBox="-22 0 44 ${y + 34}" style="left:${x}%;bottom:${100 - low}%;margin-left:-42px;scale:${z}"><path d="M0 0V${y - 44}" stroke="#ffc966" stroke-width="1" stroke-dasharray="4 3"/>${lantern(0, y, 1, c)}</svg>`)).join('')
$('#pts').innerHTML = d(star(13), C.saff) + d(star(6), C.cot)
$$('.talk').forEach((b) => { b.innerHTML = '<i></i>'.repeat(5) })
const big = matchMedia('(min-width:700px)'), still = matchMedia('(prefers-reduced-motion: reduce)').matches
const road = () => { $('.trip').innerHTML = trip(big.matches) }
road(); big.addEventListener('change', road)
const hero = $('.hero'), sky = $('.sky')
const horizons = () => { const h = hero.getBoundingClientRect(), p = $('.iph').getBoundingClientRect(), w = $('.words').getBoundingClientRect(), r = document.createRange(); if (!h.width) return; r.selectNodeContents($('.words h1'))
  sky.style.setProperty('--wx', `${w.left - h.left + w.width * .4}px`); sky.style.setProperty('--wy', `${w.top - h.top + w.height * .56}px`)
  sky.innerHTML = `<svg viewBox="0 0 ${h.width} ${h.height}" class="thread">${horizon(h.width, h.height, w.left - h.left, r.getBoundingClientRect().right - h.left, p.left - h.left, p.right - h.left, $('.show').offsetHeight)}</svg>` }
new ResizeObserver(horizons).observe(hero)
// The woven edge of the cloth, one repeat
const tile = (x, a, b) => at(x, 22, 1, `<path fill="${a}" d="M0 -17L19 0L0 17L-19 0Z"/><path fill="none" stroke="#fff" stroke-opacity=".7" stroke-dasharray="4 3" d="M0 -12.500L14 0L0 12.500L-14 0Z"/><path fill="${b}" d="${star(6.5)}"/>`)
const weave = (ground, edge, a, b, dot) => { const x = `<circle cx="X" cy="11" r="3.5" fill="${dot}"/><circle cx="X" cy="33" r="3.5" fill="${dot}"/>`; return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="88" height="44"><rect width="88" height="44" fill="${ground}"/><rect width="88" height="3" fill="${edge}"/><rect y="41" width="88" height="3" fill="${edge}"/>${tile(22, a, ground)}${tile(66, b, dot)}${[0, 44, 88].map((n) => x.replaceAll('X', n)).join('')}</svg>`)}")` }
root.style.setProperty('--day-band', weave(C.cot, C.kark, C.kark, C.turq, C.saff))
root.style.setProperty('--night-band', weave('#121a46', '#e9b352', '#9c2350', '#1d6f7c', '#ffc966'))
// Night sky: khayamiya stars in three sizes, two layers that take turns to shine
const heaven = (list) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="620" height="420">${list.map(([x, y, r, o]) => at(x, y, 1, `<path fill="#ffe2a0" fill-opacity="${o}" d="${star(r, 8, r > 4 ? .62 : .8)}"/>`)).join('')}</svg>`)}")`
root.style.setProperty('--stars', heaven([[40, 60, 2, .7], [150, 335, 5.5, .8], [255, 40, 1.6, .7], [340, 300, 2, .6], [470, 92, 4.5, .8], [560, 385, 1.8, .7], [90, 350, 1.6, .6]]))
root.style.setProperty('--stars2', heaven([[95, 130, 1.6, .7], [210, 310, 4.2, .75], [300, 150, 2, .7], [410, 30, 5, .85], [520, 370, 2, .6], [595, 60, 1.6, .7], [20, 250, 4, .6]]))

// The greeting follows the real time in Cairo, with a phrase from lesson 1.
const clock = () => { const t = new Date(), o = { timeZone: 'Africa/Cairo' }; $$('.time').forEach((x) => { x.textContent = t.toLocaleTimeString('en-US', { ...o, hour: 'numeric', minute: '2-digit' }) }); $('#year').textContent = t.getFullYear(); const h = +t.toLocaleTimeString('en-GB', { ...o, hour: '2-digit' }).slice(0, 2); $('#hi').textContent = 'السلام عليكم' }
clock(); setInterval(clock, 20000)
// The other theme opens like a circle from the button itself
$$('.mode').forEach((b) => b.onclick = () => { const f = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark' }
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return f()
  const q = b.getBoundingClientRect(), x = q.left + q.width / 2, y = q.top + q.height / 2, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  document.startViewTransition(f).ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 750, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {}) })

$('#card .seam').innerHTML = Array.from({ length: 8 }, (_, i) => `<i class="${i < 2 ? 'on' : ''}"></i>`).join('')
const H = [18, 34, 62, 88, 70, 44, 26, 40, 74, 100, 82, 58, 36, 20, 30, 56, 78, 52, 30, 16]
$$('.wave').forEach((w) => { w.innerHTML = (w.matches('.you') ? H.map((h, i) => Math.max(12, h - 18 + i % 3 * 12)) : H).map((h) => `<i style="height:${h}%"></i>`).join('') })
let timer
const stop = () => { clearInterval(timer); $('#pic').className = 'pic'; document.querySelectorAll('.hot,.wave .on').forEach((e) => e.classList.remove('hot', 'on')) }
// No recordings yet: the animation shows how the voice will behave.
const speak = (who) => { stop(); $('#pic').classList.add(who + '-on'); $('#note').textContent = 'Preview: the recording is not in yet.'
  const bars = [...document.querySelectorAll('#wave i')], words = document.querySelectorAll('.say h1 span'), slow = $('#slow').getAttribute('aria-pressed') === 'true'; let n = 0
  timer = setInterval(() => { if (n >= bars.length) { stop(); if (who === 'him') $('#go').classList.remove('line'); return } if (who === 'him') { bars[n].classList.add('on'); words[0].classList.toggle('hot', n < 9); words[1].classList.toggle('hot', n >= 9) } n++ }, slow ? 130 : 70) }
$('#play-him').onclick = () => speak('him'); $('#play-her').onclick = () => speak('her')
$('#slow').onclick = (e) => { const b = e.currentTarget; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true') }
addEventListener('keydown', (e) => { if ($('#card').hidden) return; if (e.code === 'ArrowRight') location.hash = 'map'; if (e.code === 'Space' && !e.target.closest('button,a')) { e.preventDefault(); speak('him') } })

// Intro page: the sample voice and a real question to try
$$('[data-demo]').forEach((b) => b.onclick = () => { const box = b.closest('.bit'), bars = [...box.querySelectorAll('.wave i')], words = box.querySelectorAll('strong span'), at = (f, n) => setTimeout(f, n * 80)
  if (VOICE.on) return VOICE.play(['01-salam'], bars)
  const note = b.closest('.note'), later = note.querySelector('.voicesay'); note.classList.add('silent'); later.textContent = 'Voice coming soon'; soft(later); clearTimeout(note.t); note.t = setTimeout(() => { note.classList.remove('silent'); later.textContent = ''; soft(note.querySelector('.wave')) }, 3200); return
  bars.forEach((x, i) => { at(() => { x.classList.add('on'); words[0].classList.toggle('hot', i < 9); words[1].classList.toggle('hot', i >= 9) }, i); at(() => x.classList.remove('on'), 27) }); at(() => words[1].classList.remove('hot'), 27) })
$$('.opt').forEach((b) => b.onclick = () => { const ok = 'ok' in b.dataset, q = b.closest('.quiz'); q.querySelectorAll('.opt').forEach((x) => x.classList.remove('right', 'wrong')); b.classList.add(ok ? 'right' : 'wrong'); CHIME.play(ok ? 'right' : 'wrong'); q.querySelector('[role=status]').textContent = ok ? 'Right. You know your first phrase.' : 'Not this one. Try the other.'; soft(q.querySelector('[role=status]')) })
const soft = (el) => { if (!still) el.animate([{ opacity: 0, translate: '0 10px', scale: .97 }, { opacity: 1, translate: '0 0', scale: 1 }], { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)' }) }
if (!still) {
  // Only the thread under a title moves: it is sewn once, when the title comes on screen
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.remove('soon'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
  $$('#start section h2').forEach((x) => { x.classList.add('soon'); io.observe(x) }) }
// Navigation: the thread around it is sewn as far as the page has been read, and the capsule follows the part on screen
const bar = $('.main'), menu = $('#menu'), nav = $('.main nav'), links = [...nav.children]
const open = (on) => { bar.classList.toggle('open', on); $('.more').ariaExpanded = on; $('.more').ariaLabel = on ? 'Close menu' : 'Menu' }
$('.more').onclick = () => open(!bar.classList.contains('open'))
addEventListener('keydown', (e) => { if (e.key === 'Escape' && bar.classList.contains('open')) { open(false); $('.more').focus() } })
addEventListener('click', (e) => { if (!bar.contains(e.target) || e.target.closest('.main a')) open(false) })
const goTo = (id) => { const t = $('#' + id); scrollTo({ top: t.getBoundingClientRect().top + scrollY + Math.max(0, parseFloat(getComputedStyle(t).paddingTop) - 108), behavior: still ? 'auto' : 'smooth' }) }
$$('[data-to]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); goTo(a.dataset.to) }))
const LEAD = { speak: 'Seven phases, from hello to long conversations. Tap a lock to see a phrase from it.', visit: 'Four modules, in the order of your trip. Coming soon. Tap a lock to see a phrase from it.' }
// The choice is asked once: after it, the button leads straight to the map. It says Continue only to a learner who opened a first lesson.
const invite = () => { if (!chosen) return; const on = TRIP.log.length > 0; $$('[data-start]').forEach((b) => { b.hash = 'map'; if (on) b.matches('.ride') ? b.firstElementChild.textContent = 'Continue' : b.textContent = b.matches('.small') ? 'Continue' : 'Continue the journey' }) }
addEventListener('hashchange', invite)
const pick = (t, keep) => { track = t
  if (keep) { chosen = true; try { localStorage.setItem('eca-chosen', t) } catch {} }
  $$('[data-pick]').forEach((b) => { b.ariaPressed = b.dataset.pick === t }); const swap = $(`[data-list=${t}]`).hidden; $$('[data-list]').forEach((l) => { l.hidden = l.dataset.list !== t }); if (swap && !still) [...$(`[data-list=${t}]`).children].forEach((li, i) => li.animate([{ opacity: 0, translate: '0 16px' }, { opacity: 1, translate: '0 0' }], { duration: 480, delay: i * 60, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' })); $('#waylead').textContent = LEAD[t]
  const shut = t === 'visit' && !VISIT_OPEN; $('#path').classList.toggle('shut', shut); $('.waygo span').textContent = shut ? 'Notify me' : chosen ? 'Open my journey' : 'Start this path'; $('.waygo').dataset.shut = shut ? '1' : ''
  invite(); find(); read() }
$$('[data-pick]').forEach((b) => b.addEventListener('click', () => pick(b.dataset.pick, !!b.closest('#map'))))
$$('.login').forEach((a) => a.addEventListener('click', () => { TRIP.sample(); TRIP.draw(); find() }))
$$('[data-track]').forEach((a) => a.addEventListener('click', () => pick(a.dataset.track, true)))
$$('[data-see]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); pick(a.dataset.see); goTo('path') }))
$('.waygo').addEventListener('click', (e) => { if (e.currentTarget.dataset.shut) { e.preventDefault(); toLock() } else pick(track, true) })
// The locked path stays grey. Each tap on the lock gives one phrase for the trip.
const soon = $('#soon'), PACK = [['مافيش خصم؟', 'Mafeesh khasm?', 'No discount?'], ['التكييف مش شغال', 'El-takyeef mesh shaghal', 'The AC isn’t working'], ['فاضل كام محطة؟', 'Fadel kam mahatta?', 'How many stops are left?'], ['شكراً، مش عايز', 'Shukran, mesh aayez', 'No thanks, I don’t want any']]
let packed = -1
$$('.dot8').forEach((s) => { s.innerHTML = p(star(12), C.saff) })
$('.padlock').onclick = () => { packed = (packed + 1) % PACK.length; const [ar, fr, en] = PACK[packed], b = $('#soon .says2'); if (!still) { $('.padlock svg').animate([{ rotate: '0deg' }, { rotate: '-8deg', offset: .25 }, { rotate: '6deg', offset: .6 }, { rotate: '0deg' }], { duration: 500, easing: 'ease-in-out' }); soft(b) }
  b.innerHTML = `<b lang="ar" dir="rtl">${ar}</b><i lang="ar-Latn">${fr}</i><span>${en}</span>` }
$('.tellme').onclick = () => { $('.waited').innerHTML = '<b>Your message is ready in WhatsApp.</b> Send it, and Mohamed will tell you when Tourist Express opens.'; soft($('.waited')) }
let toWait = false
const toLock = () => { toWait = true; location.hash = 'choose' }
// The last push: the visitor says one phrase, and the friends answer
$('.hello').onclick = () => { const dawn = $('#dawn'), dark = root.dataset.theme === 'dark'; dawn.classList.remove('said'); void dawn.offsetWidth; dawn.classList.add('said'); $('.ask').hidden = true; $('.told2').hidden = false; $('.hello em').textContent = 'Say it again'
  $('#heard').textContent = '“And peace upon you. How are you? Welcome!” Everyone answers in their own way.' }
let over = null
const pill = () => { const a = over || links.find((x) => x.ariaCurrent); nav.classList.toggle('fresh', !+nav.style.getPropertyValue('--o')); if (a) { nav.style.setProperty('--x', a.offsetLeft + 'px'); nav.style.setProperty('--w', a.offsetWidth + 'px') } nav.style.setProperty('--o', a ? 1 : 0) }
links.forEach((a) => { a.onpointerenter = () => { over = a; pill() } }); nav.onpointerleave = () => { over = null; pill() }
// Everything is measured once, when the page opens or changes its size. While the page scrolls, numbers are only compared, and nothing is written unless it has changed
let G = null
const ring = $('.main .ring'), ride = $('.ride'), dock = $('.main>.btn'), demoed = $('.show'), lastBtn = $('#dawn .cta .btn')
const size = () => { const at = scrollY, box = (el) => { const r = el.getBoundingClientRect(); return { top: r.top + at, bottom: r.bottom + at } }
  const stops = $('.stops:not([hidden])'), rows = [...stops.children].filter((r) => r.offsetParent), mids = rows.map((r) => r.offsetTop + r.firstChild.offsetTop + 31), len = mids.at(-1) - mids[0], road = stops.dataset.list === 'speak', r = box(ride)
  G = { max: root.scrollHeight - innerHeight, secs: links.map((a) => box($('#' + a.dataset.to))), stops, rows, mids, len, road, from: box(stops).top, ride: r, last: box(lastBtn), line: bar.getBoundingClientRect().bottom,
    // Where the words stand beside the phone, a flying button would cross it: there it scrolls away as usual, and the bar shows its own once it has passed
    calm: still || box(demoed).top < r.bottom }
  stops.style.setProperty('--head', mids[0] + 'px'); stops.style.setProperty('--tail', stops.offsetHeight - mids.at(-1) + 'px'); bar.classList.toggle('calm', G.calm) }
const glide = () => { const y = scrollY, mid = y + innerHeight * .45, on = y > 24, part = Math.round(Math.min(1, Math.max(0, y / G.max)) * 400) / 400
  if (on !== G.on) bar.classList.toggle('on', G.on = on)
  if (part !== G.part) ring.style.setProperty('--read', G.part = part)
  const i = G.secs.findLastIndex((s) => s.top < mid), now = i < 0 || G.secs[i].bottom < mid ? null : links[i]
  if (now !== G.now) { G.now = now; links.forEach((a) => { a.ariaCurrent = a === now ? 'true' : null }); pill() }
  const sew = G.road ? (TRIP.open - 1) / Math.max(1, G.rows.length - 1) : !VISIT_OPEN ? 0 : still ? 1 : Math.min(1, Math.max(0, (y + innerHeight * .66 - G.from - G.mids[0]) / G.len))
  if (sew !== G.sew) { G.sew = sew; G.stops.style.setProperty('--sew', sew.toFixed(4)); G.rows.forEach((r, n) => r.classList.toggle('lit', G.mids[n] - G.mids[0] <= sew * G.len + 2 && (G.road || sew > 0))) } }
const read = () => { if ($('#start').hidden) return; size(); glide() }
let tick = 0
// One main button only. The page carries it up, and when it meets the top bar it leaps into its place there, once, with a soft spring. The leap has its own clock and only moves and scales flat pieces, so it stays smooth however fast the page scrolls. While the same button at the end of the page is on screen, the one in the bar steps aside
let up = null, both = null, wing = null
const SPRING = 'cubic-bezier(.32,1.28,.46,1)', LEAP = 480
const leap = (host, from, word) => { const a = host.getBoundingClientRect(), h = a.height, other = host === dock ? ride : dock, el = document.createElement('span'); el.className = 'wing'; el.ariaHidden = 'true'
  el.innerHTML = '<i></i><i></i><i></i><b></b><b></b>'; const [L, M, R, one, two] = el.children, [w1, w2] = ride.children; one.textContent = w1.textContent; two.textContent = w2.textContent
  L.style.width = R.style.width = L.style.height = M.style.height = R.style.height = h + 'px'; host.append(el); host.classList.add('air')
  const mid = (r) => [r.left - a.left + r.width / 2, r.top - a.top + r.height / 2], put = (x, y, w, tall, s, t = s) => `translate(${(x - w / 2).toFixed(3)}px,${(y - tall / 2).toFixed(3)}px) scale(${s.toFixed(4)},${t.toFixed(4)})`
  const body = (r) => { const [x, y] = mid(r), s = r.height / h, half = (r.width - r.height) / 2; return [put(x - half, y, h, h, s), put(x, y, 100, h, half * 2 / 100, s), put(x + half, y, h, h, s)] }
  const big = parseFloat(getComputedStyle(ride).fontSize), small = parseFloat(getComputedStyle(dock).fontSize), mine = host === dock ? small : big, gap = mid(w2.getBoundingClientRect())[0] - mid(w1.getBoundingClientRect())[0]
  const W1 = one.getBoundingClientRect(), W2 = two.getBoundingClientRect()
  const text = ([x, y], s) => [put(x, y, W1.width, W1.height, s), put(x + gap * s * mine / big, y, W2.width, W2.height, s)]
  const place = (b) => b === ride ? text(mid(w1.getBoundingClientRect()), big / mine) : text(mid(dock.getBoundingClientRect()), small / mine)
  const A = [...body(from), ...(word ? text(mid(word), word.height / W1.height) : place(other))], Z = [...body(a), ...place(host)], how = { duration: LEAP, easing: SPRING, fill: 'both' }
  const run = [...el.children].map((x, n) => x.animate([{ transform: A[n] }, { transform: Z[n] }], how)); two.animate(host === dock ? [{ opacity: 1 }, { opacity: 0, offset: .16 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 0, offset: .3 }, { opacity: 1 }], { duration: LEAP, fill: 'both' })
  wing = { el, host, L, R, one }; const mine2 = wing;
  // The real button is shown first, under the flying one, which then melts away on top of it: nothing blinks and no letter jumps
  run[0].onfinish = () => { if (wing !== mine2) return; host.classList.add('still'); host.classList.remove('air'); el.animate({ opacity: [1, 1, 0] }, { duration: 200, fill: 'both' }).onfinish = () => { if (wing === mine2) rest() } } }
const rest = () => { if (!wing) return; wing.host.classList.remove('air', 'still'); wing.el.remove(); wing = null }
const land = () => { if ($('#start').hidden) { rest(); up = null; return }
  const y = scrollY, top = G.ride.top - y, was = up; up = G.calm ? G.ride.bottom - y < 16 : was ? top < G.line + 10 : top < G.line - 4
  if (up !== was) { const seen = was !== null && !G.calm && G.ride.bottom - y > -160 && top < innerHeight; let from, word
    if (seen) { if (wing) { const l = wing.L.getBoundingClientRect(), r = wing.R.getBoundingClientRect(); from = new DOMRect(l.left, l.top, r.right - l.left, l.height); word = wing.one.getBoundingClientRect() } else from = (up ? ride : dock).getBoundingClientRect() }
    rest(); bar.classList.toggle('landed', up); ride.classList.toggle('gone', up && !G.calm); if (seen) leap(up ? dock : ride, from, word) }
  const two = up && G.last.top - y < innerHeight - 12 && G.last.bottom - y > G.line - 60; if (two !== both) { both = two; bar.classList.toggle('yields', two); dock.inert = two } }
let stale = true
const later = (e) => { if (e?.type !== 'scroll') stale = true; tick ||= requestAnimationFrame(() => { tick = 0; if (stale) { stale = false; read() } else if (G && !$('#start').hidden) glide(); G && land() }) }
addEventListener('scroll', later, { passive: true }); addEventListener('resize', later); new ResizeObserver(later).observe($('#start')); document.fonts?.ready.then(later)
const EASE = 'cubic-bezier(.22,1,.36,1)'
// The first lines of a long list stay in sight, and its button opens the rest at one calm pace
const longer = (btn, list, few) => { btn.onclick = () => { const on = btn.ariaExpanded !== 'true', from = list.offsetHeight; btn.ariaExpanded = on; btn.querySelector('span').textContent = on ? 'Show fewer' : few; list.getAnimations().forEach((x) => x.cancel()); list.classList.toggle('brief', !on); const to = list.offsetHeight; read()
  if (still) return; if (!on) list.classList.remove('brief')
  list.animate([{ height: from + 'px', overflow: 'clip' }, { height: to + 'px', overflow: 'clip' }], { duration: 620, easing: 'cubic-bezier(.45,.05,.2,1)' }).onfinish = () => { list.classList.toggle('brief', !on); read(); const r = btn.getBoundingClientRect(); if (!on && r.top < 90) btn.scrollIntoView({ block: 'center', behavior: 'smooth' }) } } }
longer($('#more5'), $('#allq'), '5 more questions')
$('.rest-btn').onclick = async (e) => { const b = e.currentTarget, box = $('#rest'), cards = [...box.querySelectorAll('li')], on = b.ariaExpanded !== 'true', top = b.getBoundingClientRect().top; b.ariaExpanded = on
  const word = b.querySelector('b'), face = (t) => { word.textContent = t; if (!still) word.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 300, easing: EASE }) }
  box.getAnimations().forEach((x) => x.cancel())
  if (on) { face('Show fewer'); box.classList.add('open'); if (still) return
    const room = Math.min(box.offsetHeight, Math.max(innerHeight - box.getBoundingClientRect().top + 90, 320)), y0 = box.getBoundingClientRect().top
    box.animate([{ height: '0px' }, { height: room + 'px' }], { duration: 950, easing: 'cubic-bezier(.45,.05,.2,1)' }) }
  else { face('14 more reviews'); if (still) { box.classList.remove('open'); return b.scrollIntoView({ block: 'center' }) }
    // only the part you can see folds up, so the page never jumps
    const room = Math.min(box.offsetHeight, Math.max(top, 200)), to = scrollY - (box.offsetHeight - room); box.style.height = room + 'px'; scrollTo({ top: to, behavior: 'instant' })
    cards.forEach((c) => c.animate([{ opacity: 1 }, { opacity: 0, translate: '0 24px', scale: .97 }], { duration: 380, easing: 'ease-in', fill: 'forwards' }))
    await box.animate([{ height: room + 'px' }, { height: '0px' }], { duration: 700, delay: 120, easing: 'cubic-bezier(.45,.05,.2,1)', fill: 'forwards' }).finished.catch(() => {})
    if (b.ariaExpanded === 'true') return
    box.classList.remove('open'); box.style.height = ''; [box, ...cards].forEach((x) => x.getAnimations().forEach((y) => y.cancel()))
    const r = b.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight - 40) b.scrollIntoView({ block: 'center', behavior: 'smooth' }) } }
// Questions open and close at one pace in every browser, and only one stays open
$$('.faq details').forEach((d, _, all) => { d.removeAttribute('name'); const s = d.querySelector('summary')
  const move = (on) => { const from = d.offsetHeight; d.getAnimations().forEach((x) => x.cancel()); if (on) d.open = true; d.classList.toggle('shut2', !on); const to = on ? d.scrollHeight : s.offsetHeight; if (still) { d.open = on; return }
    const m = d.animate([{ height: from + 'px', overflow: 'clip' }, { height: to + 'px', overflow: 'clip' }], { duration: 460, easing: EASE }); d.querySelector('p').animate(on ? [{ opacity: 0, translate: '0 -8px' }, { opacity: 1, translate: '0 0' }] : [{ opacity: 1 }, { opacity: 0 }], { duration: on ? 460 : 200, easing: 'ease-out', fill: on ? 'none' : 'forwards' }); m.onfinish = () => { if (!on) d.open = false; d.querySelector('p').getAnimations().forEach((x) => x.cancel()) } }
  s.onclick = (e) => { e.preventDefault(); const on = !d.open || d.classList.contains('shut2'); all.forEach((x) => { if (x !== d && x.open && !x.classList.contains('shut2')) x.shutNow() }); move(on) }; d.shutNow = () => move(false) })

// Taken from Duolingo's path: a small button back to your lesson when it is off the screen
const here = $('#here'), mine = () => $('.les.now') || $('.phase.now .ph-head')
const find = () => { if ($('#map').hidden) return; const r = mine().getBoundingClientRect(), up = r.top < 0; here.hidden = $('.resume').getBoundingClientRect().bottom > 80 || r.bottom > 80 && r.top < innerHeight - 80; here.classList.toggle('up', up) }
new MutationObserver(find).observe($('#road'), { childList: true })
addEventListener('scroll', find, { passive: true })
here.onclick = () => mine().scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' })

// Cairo's clock in the footer: every second sews one stitch, every minute starts a new thread
const half = (d, k) => { const s = document.createElement('span'); s.className = k; s.textContent = d; return s }
// Each digit is a card in two halves: the old top falls, and the new bottom lands under it
const turnTo = (b, d, wait = 0) => { const old = b.dataset.d; b.dataset.d = d; b.replaceChildren(half(d, 'up'), half(d, 'dn')); if (still || old === undefined || document.hidden) return
  const [up, dn] = b.children; dn.textContent = old; if (wait) up.textContent = old
  const a = half(old, 'up flap'), z = half(d, 'dn flap'); b.append(a, z); const go = (el, from, to, delay, easing) => el.animate([{ transform: `rotateX(${from}deg)`, backgroundColor: from ? '#cdb99f' : '#fff6ec' }, { transform: `rotateX(${to}deg)`, backgroundColor: to ? '#cdb99f' : '#f0dfca' }], { duration: 300, delay: wait + delay, easing, fill: 'both' })
  setTimeout(() => { up.textContent = d }, wait); go(a, 0, -90, 0, 'ease-in'); go(z, 90, 0, 300, 'cubic-bezier(.3,1.5,.6,1)').onfinish = () => { dn.textContent = d; a.remove(); z.remove() } }
const tiles = $$('.tiles b'), cairo = () => { const [hh, mm, ss] = new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Cairo', hour12: false }).split(':'), h = +hh % 24, t = String(h % 12 || 12).padStart(2, '0') + mm, am = h < 12
  tiles.forEach((b, i) => { if (b.dataset.d !== t[i]) turnTo(b, t[i]) }); $('.ampm').dataset.now = am ? 'am' : 'pm'; $('.tiles').ariaLabel = `${+hh % 12 || 12}:${mm} ${am ? 'AM' : 'PM'}`; $('.secs').style.setProperty('--s', +ss + 1)
  const morning = h >= 4 && h < 12; $('.clock-s b').textContent = morning ? 'صباح الخير' : 'مساء الخير'; $('.clock-s span').textContent = morning ? 'So say Sabaah el-kheir' : 'So say Masaa el-kheir' }
cairo(); setInterval(cairo, 1000)
// and the whole clock turns once when the reader reaches it
if (!still) { const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); tiles.forEach((b, i) => turnTo(b, b.dataset.d, 250 + i * 130)) }, { threshold: 1 }); io.observe($('.tiles')) }

// On a phone the seven phases fold: every name stays in sight, and a tap opens what is inside
const narrow = matchMedia('(max-width:759px)')
const holds = [...$$('[data-list=speak] li')].slice(TRIP.open).concat(VISIT_OPEN ? [] : [...$$('[data-list=visit] li')])
holds.forEach((li) => { li.classList.add('held'); const n = li.querySelector('.num b').textContent, b = document.createElement('button'); b.className = 'hold'; b.ariaPressed = 'false'; b.ariaLabel = `${li.closest('[data-list=visit]') ? 'Module' : 'Phase'} ${n} is locked. Show a phrase from it`; b.innerHTML = LOCK; li.append(b)
  b.onclick = (e) => { if (narrow.matches) return; e.stopPropagation(); b.ariaPressed = li.classList.toggle('told') } })
const folds = () => $$('.stops li').forEach((li) => { const h = li.querySelector('h3'), name = h.textContent.trim(), first = !li.previousElementSibling
  li.classList.toggle('open', first); if (narrow.matches) h.innerHTML = `<button class="fold" aria-expanded="${first}">${name}${li.matches('.held') ? LOCK : '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'}</button>`; else h.textContent = name })
folds(); narrow.addEventListener('change', folds)
$$('.stops').forEach((l) => l.addEventListener('click', (e) => { const li = e.target.closest('li'); if (!li || !narrow.matches) return
  const was = li.offsetHeight, on = li.classList.toggle('open'); li.querySelector('.fold').ariaExpanded = on
  if (!still) li.animate({ height: [was + 'px', li.offsetHeight + 'px'], overflow: ['clip', 'clip'] }, { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' }) }))
// Pictures never wait for the scroll: they are decoded early, but one after the other and in the order of the page, so that a phone stays quick while the site opens
const ready = async () => { const first = [...document.images].filter((m) => m.offsetWidth), rest = [...document.images].filter((m) => !m.offsetWidth && m.getAttribute('src')), more = TRIAL ? [] : ['grill', 'metro', 'home', 'p-pharmacist'].map((n) => { const m = new Image(); m.src = `img/${n}.webp`; return m })
  window.kept = more; for (const m of [...first, ...rest, ...more]) { await m.decode?.().catch(() => {}); await new Promise((r) => setTimeout(r, 40)) } }
document.readyState === 'complete' ? ready() : addEventListener('load', ready)

pick(track)
// Back and Forward return to the same spot of the page, a new link opens it from the top
history.scrollRestoration = 'manual'
let spots = {}, spot; try { spots = JSON.parse(sessionStorage.getItem('eca-spots')) || {} } catch {}
addEventListener('scroll', () => { spots[spot] = scrollY }, { passive: true }); addEventListener('pagehide', () => { try { sessionStorage.setItem('eca-spots', JSON.stringify(spots)) } catch {} })
const show = (e) => { const seen = history.state?.spot; spot = seen || Date.now() + ''; if (!seen) history.replaceState({ spot }, ''); const y = spots[spot] || 0; const v = ['#choose', '#map', '#card', '#now', '#test', '#practise'].includes(location.hash) ? location.hash : '#start'; $$('main').forEach((m) => { m.hidden = '#' + m.id !== v; m.classList.toggle('enter', !!e && !m.hidden) }); stop(); $('#note').textContent = ''; $('#go').classList.add('line'); scrollTo({ top: y, behavior: 'instant' }); read()
  if (toWait && v === '#choose') { toWait = false; $('#soon .tb').scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' }); $('.tellme').focus({ preventScroll: true }) } }
addEventListener('hashchange', show); show()
// A long review shows its strongest lines on the card, and the whole text in a window. The card itself opens into the window:
// its paper unrolls, its short lines melt into the long ones, and the face and the name glide to the top. Closing goes back the same way, to the same card
const whole = $('#whole')
{ const EASE = 'cubic-bezier(.32,.72,0,1)', words = whole.querySelector('blockquote'), by = whole.querySelector('.by'), x = whole.querySelector('form'), still = matchMedia('(prefers-reduced-motion: reduce)')
  let card = null, closing = false
  // where the window has to start so that it lies exactly on the card, or null when the card is out of sight
  const onCard = () => { const c = card.getBoundingClientRect(); if (c.bottom < 60 || c.top > innerHeight - 60 || c.right < 60 || c.left > innerWidth - 60) return null
    const w = whole.offsetWidth, h = whole.offsetHeight, l = whole.offsetLeft, t = whole.offsetTop, dx = c.left + c.width / 2 - l - w / 2, dy = c.top + c.height / 2 - t - h / 2
    const face = card.querySelector('.by img').getBoundingClientRect(), to = by.querySelector('img')
    return { box: { translate: `${dx}px ${dy}px`, clipPath: `inset(${Math.max(0, (h - c.height) / 2)}px ${Math.max(0, (w - c.width) / 2)}px round 28px)` }, by: { translate: `${face.left - l - dx - by.offsetLeft - to.offsetLeft}px ${face.top - t - dy - by.offsetTop - to.offsetTop}px` } } }
  // the card's own lines, laid where they stood, only for the length of the motion
  const lines = () => { const c = card.getBoundingClientRect(), ul = document.createElement('ul'), li = card.cloneNode(true); ul.className = 'quotes ghost'; ul.inert = true; li.style.cssText = `width:${c.width}px;height:${c.height}px;margin:0;opacity:1`
    ul.style.cssText = `left:${(whole.offsetWidth - c.width) / 2}px;top:${(whole.offsetHeight - c.height) / 2}px`; ul.append(li); whole.append(ul); return ul }
  const away = { box: { translate: '0 28px', opacity: 0 }, by: {} }
  const show = (li) => { card = li; words.innerHTML = li.querySelector('template').innerHTML; by.innerHTML = li.querySelector('.by img').outerHTML + li.querySelector('.by p').outerHTML; whole.showModal(); words.scrollTop = 0; if (still.matches) return
    const from = onCard() || away, o = { duration: 560, easing: EASE }
    whole.animate([from.box, {}], o); by.animate([from.by, {}], o)
    whole.animate([{ opacity: 0 }, {}], { duration: 420, easing: 'ease-out', pseudoElement: '::backdrop' })
    words.animate([{ opacity: 0, translate: '0 18px' }, {}], { duration: 440, delay: 140, easing: EASE, fill: 'backwards' }); x.animate([{ opacity: 0, scale: .6 }, {}], { duration: 380, delay: 230, easing: EASE, fill: 'backwards' })
    if (from !== away) { const g = lines(); g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 190, easing: 'ease-out', fill: 'forwards' }).onfinish = () => g.remove(); card.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: 'forwards', id: 'lift' }) } }
  const shut = async () => { if (closing || !whole.open) return; const lift = card.getAnimations().filter((a) => a.id === 'lift'), done = () => { lift.forEach((a) => a.cancel()); whole.close(); whole.getAnimations({ subtree: true }).forEach((a) => a.cancel()); whole.querySelectorAll('.ghost').forEach((g) => g.remove()); closing = false }
    if (still.matches) return done()
    closing = true; const to = onCard() || away, o = { duration: 420, easing: EASE, fill: 'forwards' }
    words.animate([{}, { opacity: 0 }], { duration: 140, fill: 'forwards' }); x.animate([{}, { opacity: 0 }], { duration: 120, fill: 'forwards' }); whole.animate([{}, { opacity: 0 }], { duration: 420, easing: 'ease', pseudoElement: '::backdrop', fill: 'forwards' })
    by.animate([{}, to.by], o); const last = whole.animate([{}, to.box], o)
    if (to !== away) lines().animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: 130, easing: 'ease-in', fill: 'both' })
    await Promise.race([last.finished.catch(() => {}), new Promise((r) => setTimeout(r, 600))]); done() }
  $$('.whole').forEach((b) => { b.onclick = () => show(b.closest('li')) })
  whole.onclick = (e) => { if (e.target === whole) shut() }
  x.onsubmit = whole.oncancel = (e) => { e.preventDefault(); shut() } }
}
