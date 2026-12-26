// The trial with the first students: only lesson 1 opens, and everything else is grey, locked and says Coming soon.
// When the other lessons are ready this becomes false, and every lock opens step by step as before.
const TRIAL = true
// The learner's journey: which phase and which lesson is open. Kept on this device only.
const LOCK = '<svg class="padl" viewBox="0 0 100 116" aria-hidden="true"><path class="hoop" d="M26 52V34a24 24 0 0 1 48 0v18"/><rect class="body" x="8" y="48" width="84" height="64" rx="18"/><path class="hole" d="M50 72a8 8 0 0 1 4.500 14.600L56.500 98h-13l2-11.400A8 8 0 0 1 50 72Z"/></svg>'
const DAY = (back) => { const d = new Date(); d.setDate(d.getDate() - back); return d.toLocaleDateString('en-CA') }
const NEXT = (day, n) => { const d = new Date(day + 'T12:00'); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA') }
const FREEZES = 2
const TRIP = { her: 0, open: 1, n: [0, 0, 0], days: 0, log: null, sits: [], test: 0, fresh: null,
  save() { try { localStorage.setItem('eca-road3', JSON.stringify({ open: this.open, n: this.n, days: this.days, log: this.log, sits: this.sits })) } catch {} },
  // A sample learner, half way through phase 1, only to show how the journey looks after a few days
  sample() { if (!TRIAL && this.open === 1 && !this.n[0]) { this.n[0] = 4; this.log = [2, 1, 0].map(DAY); this.days = this.streak().run; this.save() } },
  // A day counts once, when a lesson or a conversation is opened
  practise() { if (this.log.includes(DAY(0))) return; this.log.push(DAY(0)); this.days = this.streak().run; this.save() },
  // Days in a row. Every month brings two freezes: a missed day uses one and still counts. A missed day without a freeze starts the
  // streak again from zero. A day ends at midnight where the learner is. Lessons and points are never lost
  streak(today = DAY(0)) { const iced = new Set(), done = this.log.filter((d) => d <= today).sort(); let run = 0, ice = FREEZES, froze = 0, fell = false
    for (let day = done[0], month = ''; day && day <= today; day = NEXT(day, 1)) { if (day.slice(0, 7) !== month) { month = day.slice(0, 7); ice = FREEZES }
      if (done.includes(day)) { run++; froze = 0; fell = false } else if (day === today || !run) continue
      else if (ice) { ice--; run++; froze++; iced.add(day) } else { run = froze = 0; fell = true } }
    return { run, ice, iced, fell, froze } },
  points() { return this.n.reduce((a, b) => a + b, 0) * 20 + (this.open - 1) * 60 } }
// Until 25 December the letters were lesson 0, so an older journey counts one lesson less
try { const old = JSON.parse(localStorage.getItem('eca-road2')); if (old?.n) old.n[0] = Math.max(0, old.n[0] - 1); Object.assign(TRIP, JSON.parse(localStorage.getItem('eca-road3')) || old || {}) } catch {}
if (TRIAL) Object.assign(TRIP, { open: 1, n: [Math.min(TRIP.n?.[0] || 0, 1), 0, 0], sits: [] })
if (!Array.isArray(TRIP.sits)) TRIP.sits = []
if (!Array.isArray(TRIP.log)) TRIP.log = TRIP.n.some(Boolean) || TRIP.open > 1 ? Array.from({ length: TRIP.days || 1 }, (_, i) => DAY(i)).reverse() : []
TRIP.days = TRIP.streak().run

{
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const v = (x) => Array.isArray(x) ? x[TRIP.her] : x
const MARK = { giza: () => at(0, 0, .92, giza()), tower: () => at(20, 0, .92, tower()), souq: () => at(-126, -205, .96, souq()), felucca: () => at(0, -14, 1.2, felucca()) + waves(-84, 180, 0), temple: () => at(0, 0, 1.05, temple()), citadel: () => at(0, 0, .96, citadel()), palm: () => at(-56, 0, 1.2, palm()) + at(56, 0, 1.5, palm()) }
const starred = (n) => `<span class="num"><svg viewBox="-30 -30 60 60" aria-hidden="true"><g class="full">${p(star(27), C.cot, 0, C.kark)}</g><g class="dim">${p(star(27), 'var(--bg)', 0, 'var(--lock)')}</g></svg><b>${n}</b></span>`
const say = ([ar, fr, en]) => `<b lang="ar" dir="rtl">${v(ar)}</b><i lang="ar-Latn">${v(fr)}</i><span>${en}</span>`
const arrow = '<svg class="i go" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>'
// Phase 3 is three separate moments, so its situations open together. Everywhere else a lesson opens the next one.
const no = (i, j) => j + 1
TRIP.no = no
const state = (i, j) => TRIAL && (i || j) ? 'locked' : i + 1 < TRIP.open ? 'done' : i + 1 > TRIP.open ? 'locked' : PHASES[i].places ? 'free' : j < TRIP.n[i] ? 'done' : j === TRIP.n[i] ? 'now' : 'locked'

const lesson = (P, i) => (L, j) => { const s = state(i, j), did = P.places ? TRIP.sits.includes(j) : j < TRIP.n[i], fresh = TRIP.fresh?.p === i && TRIP.fresh.l === j, before = P.places ? '' : P.lessons[j - 1]?.name
  return `<li class="les ${s}${fresh ? ' locked wait-open' : ''}" data-at="${L.at}"><a href="#now" data-lesson="${i}-${j}"${s === 'locked' ? ` aria-disabled="true" aria-label="Lesson ${no(i, j)}, ${L.name}. ${TRIAL ? 'Coming soon' : 'Locked'}${before && !TRIAL ? `, opens after ${before}` : ''}"` : ''}>
    <span class="chip2">${P.places ? 'Situation' : `Lesson ${no(i, j)}`}${TRIAL && s === 'locked' ? ', coming soon' : ''}${did ? '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>' : ''}</span><h3>${L.name}</h3>
    <span class="swap"><span class="what">${L.sub}</span>${before ? `<span class="line" role="status">${TRIAL ? 'Not open yet. Lesson 1 is ready for you.' : `Opens after <b>${before}</b>`}</span>` : ''}</span>
    <span class="cta">${s === 'free' ? did ? 'Practise again' : 'Start' : TRIP.n[i] ? 'Continue' : 'Start here'} ${arrow}</span>
    <span class="pic2" aria-hidden="true"><svg viewBox="${PLACES[L.art][0]}" class="thread lit" preserveAspectRatio="xMidYMax slice">${PLACES[L.art][1]()}</svg><img src="img/p-${L.host}.webp" alt=""></span>${LOCK}</a></li>` }

const exam = (P, i) => { const T = P.test, passed = i + 1 < TRIP.open
  if (TRIAL) return `<div class="exam soon2 wait"><div><h3>Phase ${i + 1} conversation</h3><p>Coming soon. ${T ? `A real conversation with ${T.who} ${T.where}, with everything from this phase.` : 'A real conversation, with everything from this phase.'}</p></div>${LOCK}</div>`
  if (!T && TRIP.sits.length === P.lessons.length) return `<div class="exam"><img src="img/p-nour.webp" alt=""><div><h3>You’ve done it all</h3><p>From your first hello to a taxi, a café and a pharmacy. The best next step is a real talk.</p><a class="btn" href="${$('#live').href}" target="_blank" rel="noopener">Practise live</a></div></div>`
  if (!T) return `<div class="exam soon2"><div><h3>Phase ${i + 1} conversation</h3><p>It comes together with phase ${i + 2}. Until then, these situations stay open for you.</p></div></div>`
  return `<div class="exam${passed ? ' passed' : ''}"><img src="img/p-${T.host}.webp" alt=""><div><h3>Phase ${i + 1} conversation</h3><p>${passed ? 'You passed this one. You can always talk again.' : `Talk with ${T.who} ${T.where}. Choose ${T.need} good replies out of ${T.turns.length}, and phase ${i + 2} opens.`}</p><a class="btn${passed ? ' line' : ''}" href="#test" data-test="${i}">${passed ? 'Talk again' : 'Start the conversation'}</a></div></div>` }

const phase = (P, i) => { const open = i < TRIP.open, now = i === TRIP.open - 1, fresh = TRIP.fresh?.p === i && TRIP.fresh.l === undefined
  return `<section class="phase ${open ? now ? 'now open' : 'past' : 'locked'}${fresh ? ' locked wait-open' : ''}" data-hue="${P.hue}" data-p="${i}">
    <div class="ph-head"><svg class="thread lit mark3" viewBox="-150 -200 300 206" aria-hidden="true">${MARK[P.mark]()}</svg>${starred(i + 1)}
      <div class="txt"><h2>${P.name}</h2><div class="swap"><div class="what"><p>${P.what}</p><p class="far">${!open ? TRIAL ? 'Coming soon' : i === TRIP.open ? PHASES[i - 1].places ? 'Coming soon' : `Opens with phase ${i}’s conversation` : `Opens after phase ${i}` : P.places ? TRIP.sits.length ? `${TRIP.sits.length} of ${P.lessons.length} situations done` : 'Pick any of them.' : now ? `${Math.min(TRIP.n[i], P.lessons.length)} of ${P.lessons.length} lessons done` : 'Passed. All its lessons stay open.'}</p></div>${open ? '' : `<p class="line">${say(P.line)}</p>`}</div></div>
      ${open ? `<button class="folder" aria-expanded="${now}" aria-label="Phase ${i + 1}, ${P.name}: show or hide its lessons"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>` : `<button class="holder" aria-pressed="false" aria-label="Phase ${i + 1}, ${P.name}, is locked. Show a phrase from it"></button>`}${LOCK}<i class="weft"></i></div>
    ${P.lessons ? `<div class="slide body2"><div><ol class="lessons">${P.lessons.map(lesson(P, i)).join('')}</ol>${exam(P, i)}</div></div>` : ''}</section>` }

// Days and points: two capsules on the bar. What is new counts up in front of the learner, and a press opens the week
const LAMPS = ['#b9174f', '#17878d', '#21398a']
const count = (el, to) => { const from = el.dataset.v === undefined ? to : +el.dataset.v; el.dataset.v = to; if (from === to || calm) { el.textContent = to; return }
  const t0 = performance.now() + 500, chip = el.closest('.stat'); el.textContent = from; chip.classList.remove('up'); void chip.offsetWidth; chip.classList.add('up'); setTimeout(() => chip.classList.remove('up'), 1700)
  const step = (t) => { const k = Math.min(1, Math.max(0, (t - t0) / 800)); el.textContent = Math.round(from + (to - from) * (1 - (1 - k) ** 3)); if (k < 1 && el.dataset.v === to + '') requestAnimationFrame(step) }; requestAnimationFrame(step) }
// A lantern under snow: the day was missed, and it is safe
const iced = () => lantern(0, 0, 1, '#58aee3') + '<path d="M-13 33l2.500 9 2.500-9ZM-3 33l3 11 3-11ZM8 33l2.500 8 2.500-8Z" fill="#a8dcf8"/><path d="M-19 -10Q-21 -18 -13.500 -18Q-10 -32 0 -32Q10 -32 13.500 -18Q21 -18 19 -10Q15 -5 11 -10Q7 -3 2 -10Q-3 -4 -8 -10Q-14 -5 -19 -10Z" fill="#fff" stroke="#8ccbee" stroke-width="1.500"/>'
const FLAKE = '<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0 -10V10M-8.700 -5L8.700 5M-8.700 5L8.700 -5M-3 -9L0 -6L3 -9M-3 9L0 6L3 9M-9.300 -1.900L-5.200 -3L-6.300 -7.100M9.300 1.900L5.200 3L6.300 7.100M-9.300 1.900L-5.200 3L-6.300 7.100M9.300 -1.900L5.200 -3L6.300 -7.100"/></svg>'
const many = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`
const tally = (i, P, k) => { const pts = TRIP.points(), total = P.lessons.length, left = total - k, S = TRIP.streak(), lit = TRIP.log.includes(DAY(0)), now = new Date(), soon = new Date(now.getFullYear(), now.getMonth() + 1, 1).toLocaleDateString('en', { month: 'long' }); TRIP.days = S.run
  count($('#days'), S.run); count($('#points'), pts); $('#dayword').textContent = S.run === 1 ? 'day' : 'days'
  const chip = $('.stat.st1'); chip.classList.toggle('unlit', !lit); chip.classList.toggle('ice', !!S.froze && !lit); $('#lamp').innerHTML = (S.froze && !lit ? iced() : lantern(0, 0, 1, LAMPS[0])).replace('M0 -46V', 'M0 -39V')
  $('.tally').ariaLabel = `${many(S.run, 'day')} in a row, ${many(pts, 'point')}. Show my progress`
  $('#tdays').innerHTML = `<b>${S.run}</b> ${S.run === 1 ? 'day' : 'days'} in a row`
  $('#week').innerHTML = [6, 5, 4, 3, 2, 1, 0].map((b, x) => { const on = TRIP.log.includes(DAY(b)), ice = !on && S.iced.has(DAY(b)), d = new Date(DAY(b) + 'T12:00'); return `<li class="${on ? 'lit' : ice ? 'ice' : ''}${b ? '' : ' today'}"><svg viewBox="-20 -48 40 94" aria-hidden="true">${ice ? iced() : lantern(0, 0, 1, LAMPS[x % 3])}</svg><span>${b ? d.toLocaleDateString('en', { weekday: 'short' }) : 'Today'}</span><em class="sr2">${on ? 'practised' : ice ? 'frozen, still counted' : 'not yet'}</em></li>` }).join('')
  $('#flakes').innerHTML = [0, 1].map((n) => `<i class="${n < S.ice ? 'on' : ''}">${FLAKE}</i>`).join('')
  $('#tice').textContent = S.froze && !lit ? (S.froze > 1 ? `${S.froze} days froze.` : 'Yesterday froze.') + (S.ice ? ' Practise today, and your streak goes on.' : ' Practise today to keep your streak.') : S.ice === 2 ? 'Missed a day? Your streak stays safe, twice a month.' : S.ice ? 'You can miss one more day this month and keep your streak.' : S.run ? `No freezes left until 1 ${soon}. If you miss another day, your streak starts again from zero.` : `Practise today to start a new streak. You get two new freezes on 1 ${soon}.`
  $('#waymap').textContent = S.froze && !lit ? `${S.froze > 1 ? `${S.froze} days froze` : 'Yesterday froze'}, so your streak is safe. Practise today to keep it.` : S.fell ? 'A new streak starts today. Your lessons and points are all here.' : P.places && !left ? 'Phase 4 is coming soon. Until then, every lesson here stays open for you.' : TRIAL ? k ? 'Lesson 1 is done. The rest is coming soon.' : 'Everyday Egyptian, the full path. Tourist Express, for trips, is coming soon.' : 'Seven phases, one after the other. Finish a lesson, and the next one opens.'
  $('#tpoints').innerHTML = `<b>${pts}</b> ${pts === 1 ? 'point' : 'points'}`
  $('#steps8').innerHTML = Array.from({ length: total + (P.places ? 0 : 1) }, (_, x) => `<i class="${x < k ? 'on' : ''}${x === total ? ' fin' : ''}"></i>`).join('')
  $('#tnextup').textContent = TRIAL ? k ? 'Lesson 1 is done. The next lessons are coming soon.' : 'Finish lesson 1 to earn your first 20 points.' : P.places ? left ? `${many(left, 'situation')} left in phase 3. Pick any one.` : 'Every open lesson is done. Phase 4 is coming soon.' : left ? `${many(left, 'lesson')} and a conversation until phase ${i + 2}.` : `Only the conversation is left until phase ${i + 2}.` }
const box = $('#tallybox'), pour = GENIE(box), fold = (on, from) => { $('.tally').ariaExpanded = on; box.inert = !on; box.classList.toggle('open', on); pour(on, from) }, shown = () => box.classList.contains('open')
$('.tally').onclick = (e) => fold(!shown(), e.target.closest('.stat') || $('.tally .stat'))
document.addEventListener('click', (e) => { if (shown() && !e.target.closest('.tally,.tallybox')) fold(false) }); addEventListener('hashchange', () => fold(false))
addEventListener('keydown', (e) => { if (e.key === 'Escape' && shown()) { fold(false); $('.tally').focus() } })
// Left open over midnight, the page starts the new day when the learner looks at it again
let seen = DAY(0); document.addEventListener('visibilitychange', () => { if (!document.hidden && seen !== DAY(0)) { seen = DAY(0); draw() } })

const draw = () => { const i = TRIP.open - 1, P = PHASES[i], k = Math.min(TRIP.n[i] || 0, P.lessons.length), only = TRIAL ? 0 : k, ready = !P.places && k === P.lessons.length, todo = P.places ? Math.max(0, P.lessons.findIndex((_, x) => !TRIP.sits.includes(x))) : 0, all = P.places && k === P.lessons.length, L = P.lessons[Math.min(only, P.lessons.length - 1)], go = $('#map .resume')
  $('#road').innerHTML = PHASES.map(phase).join('')
  tally(i, P, k)
  $('#nextup').textContent = P.places ? P.lessons[todo].name : ready ? 'The conversation' : L.name; go.ariaLabel = `${TRIP.n[0] || TRIP.open > 1 ? 'Continue' : 'Start'}: phase ${i + 1}, ${$('#nextup').textContent}`
  go.setAttribute('href', ready ? '#test' : '#now'); go.dataset.lesson = `${i}-${P.places ? todo : Math.min(only, P.lessons.length - 1)}`; go.dataset.test = i; $('#nextgo').textContent = TRIAL ? k ? 'Again' : TRIP.log.length ? 'Continue' : 'Start' : all ? 'Again' : TRIP.n[0] || TRIP.open > 1 ? 'Continue' : 'Start'
  const T = P.test; $('.skipping').hidden = !T; $('.skipping').classList.toggle('waits2', TRIAL)
  if (T) $('#skipbox .why').innerHTML = `Talk with ${T.who} ${T.where}, and choose ${T.need} good replies out of ${T.turns.length}. Then phase ${i + 2} opens right away.${i ? '' : ' Going further? Phase 3 opens the same way, after phase 2’s conversation.'} Phase ${i + 1} stays open, so you can come back to it any time.`
  $('#skipbox .btn').dataset.test = i }
TRIP.draw = draw

// Locked things answer without changing colour: the lock shakes a little, and one line shows
// (played from here, not from a class, so the same lock can move again and again, pressed or under the mouse)
const knock = (el) => { if (!calm) el.querySelector('.padl,.lk')?.animate([{ rotate: '0deg' }, { rotate: '-9deg', offset: .25 }, { rotate: '7deg', offset: .6 }, { rotate: '0deg' }], { duration: 500, easing: 'ease-in-out' }) }
$('#road').addEventListener('click', (e) => { const b = e.target.closest('button,a'); if (!b) return
  if (b.matches('[aria-disabled]')) { e.preventDefault(); e.stopPropagation(); const li = b.parentNode; knock(li); li.classList.add('told'); clearTimeout(li.t); li.t = setTimeout(() => li.classList.remove('told'), 3200) }
  if (b.matches('.holder')) { const s = b.closest('.phase'); knock(s); b.ariaPressed = s.classList.toggle('told') }
  if (b.matches('.folder')) b.ariaExpanded = b.closest('.phase').classList.toggle('open') })
// During the trial the top stays calm: what cannot be used yet and is no step of the journey waits out of sight. TRIAL = false brings both back
$('#map').classList.toggle('trial', TRIAL)
const tip = $('#skiptip')
if (TRIAL) { $('.skipping').setAttribute('aria-describedby', 'skiptip'); $('.skipping').removeAttribute('aria-expanded'); document.addEventListener('click', (e) => { if (!e.target.closest('.skipping')) tip.classList.remove('on') }) }
$('.pocket.waits3')?.addEventListener('click', (e) => { e.preventDefault(); if (!calm) e.currentTarget.querySelector('.i').animate([{ rotate: '0deg' }, { rotate: '-12deg' }, { rotate: '9deg' }, { rotate: '0deg' }], { duration: 420, easing: 'ease-in-out' }) })
$('.skipping').onclick = (e) => { if (TRIAL) { knock(e.currentTarget); tip.classList.toggle('on'); return } e.currentTarget.ariaExpanded = $('#skipwrap').classList.toggle('open') }

// Finishing a lesson, or passing a conversation: back on the journey, the next piece gets its colour and its lock opens
const glide = (el, block = 'center') => el.scrollIntoView({ block, behavior: calm ? 'auto' : 'smooth' })
TRIP.done = (i, j) => { if (TRIAL && (i || j)) return; try { localStorage.removeItem('eca-here') } catch {} if (i + 1 === TRIP.open && j === TRIP.n[i] && !PHASES[i].places) { TRIP.n[i]++; TRIP.fresh = TRIP.n[i] < PHASES[i].lessons.length ? { p: i, l: TRIP.n[i] } : { p: i, l: -1 }; TRIP.save(); if (TRIAL) TRIP.fresh = null } if (PHASES[i].places && i + 1 === TRIP.open && !TRIP.sits.includes(j)) { TRIP.sits.push(j); TRIP.n[i] = TRIP.sits.length; TRIP.save() } }
TRIP.finish = (i, j) => { TRIP.done(i, j); location.hash = 'map' }
// Coming back from a lesson: the journey stands where it was left, with the card of that lesson in sight
let left = 0 // from leaving the journey until it is back in its place, nothing is written down
addEventListener('hashchange', () => { if (location.hash !== '#map') left = 1 })
addEventListener('scroll', () => { if (location.hash === '#map' && !left && !$('#map').hidden) try { sessionStorage.setItem('eca-left', scrollY) } catch {} }, { passive: true })
const comeBack = () => { let y = 0; try { y = +sessionStorage.getItem('eca-left') || 0 } catch {} ; const li = $(`.lessons [data-lesson="${TRIP.at || '0-0'}"]`)?.closest('.les'), el = TRIP.at === 'letters' ? $('#map .pocket') : li?.offsetHeight ? li : li?.closest('.phase').querySelector('.ph-head')
  scrollTo({ top: y, behavior: 'instant' }); if (!el) return; let top = -scrollY; for (let e = el; e; e = e.offsetParent) top += e.offsetTop; TRIP.back = 1; if (top < 96 || top + el.offsetHeight > innerHeight - 16) scrollTo({ top: scrollY + top - (innerHeight - el.offsetHeight) / 2, behavior: 'instant' }) }
// Straight from a finished lesson, while the question "How is it so far?" is still waiting: the top of the journey, where it opens in sight
const arrive = (from) => { draw(); if (TRIP.aside) { TRIP.aside = 0; return comeBack() } if (from === 'practise' && TRIP.ended && TRIP.asks?.()) { TRIP.ended = 0; return scrollTo({ top: 0, behavior: 'instant' }) } const f = TRIP.fresh, el = $('.wait-open'); TRIP.fresh = null
  if (f?.l === -1) return setTimeout(() => glide($('.phase.now .exam')), 350)
  if (!el) { if (from === 'test') $('.phase.now .exam')?.scrollIntoView({ block: 'center' }); else if (['now', 'practise'].includes(from)) comeBack(); return }
  const head = el.querySelector('.ph-head') || el; (el.previousElementSibling || el).scrollIntoView({ block: 'center' })
  setTimeout(() => glide(head, el.matches('.phase') ? 'start' : 'center'), 350)
  setTimeout(() => { el.classList.add('opening'); el.classList.remove('locked'); setTimeout(() => el.classList.remove('opening', 'wait-open'), 1500) }, calm ? 0 : 1000) }

// The conversation: they talk, or something happens, and you pick the reply that fits best
let T = null, turn = 0, good = 0, missed = []
const put = (el, html) => { el.innerHTML = html; if (!calm) el.animate([{ opacity: 0, translate: '0 14px', scale: .96 }, { opacity: 1, translate: '0 0', scale: 1 }], { duration: 480, easing: 'cubic-bezier(.22,1,.36,1)' }) }
// a long line pushes the host down a little, so that a bubble never covers the face
const duck = () => { const i = $('#tscene img'), t = $('#them'); if (!i) return; const s = $('#test .stage2').getBoundingClientRect(), top = s.bottom - parseFloat(getComputedStyle(i).bottom) - i.offsetHeight - 2, low = t.hidden ? 0 : t.offsetTop + t.offsetHeight + $('#test .chat').offsetTop + s.top + 8; i.style.translate = `-50% ${Math.round(Math.max(0, low - top))}px` }
addEventListener('resize', () => { if (T) duck() })
const PLACE = [1, 0, 2, 1, 2, 0, 0, 2, 1, 0, 2, 1]
const next = () => { const q = T.turns[turn], opts = [...q.no.map((x) => [x, 0])]; opts.splice(PLACE[turn % 12], 0, [q.ok, 1])
  $('#tstep').textContent = `${turn + 1} of ${T.turns.length}`; $$('#tseam i').forEach((x, i) => x.classList.toggle('on', i < turn))
  $('#them').hidden = !q.say; if (q.say) put($('#them'), `<b lang="ar" dir="rtl">${v(q.say[0])}</b><i lang="ar-Latn">${v(q.say[1])}</i>`)
  $('#you').hidden = true; $('#tdo').textContent = q.do || 'What do you say back?'; $('#tnote').classList.remove('open')
  put($('#topts'), opts.map(([o, ok]) => `<button class="row" data-ok="${ok}"><i lang="ar-Latn">${v(o[1])}</i><strong lang="ar" dir="rtl">${v(o[0])}</strong></button>`).join('')); duck() }
const start = (n) => { if (TRIAL) { location.hash = 'map'; return } TRIP.practise(); TRIP.test = n; T = PHASES[n].test; turn = good = 0; missed = []; const s = $('#test'); s.dataset.at = 'blue'; s.classList.remove('over')
  $('#tseam').innerHTML = '<i></i>'.repeat(T.turns.length); $('#ttitle').textContent = `Phase ${n + 1} conversation`; $('#tscene').innerHTML = `<i><svg viewBox="${PLACES.cafe[0]}" class="thread lit" aria-hidden="true">${PLACES.cafe[1]()}</svg></i><img src="img/p-${T.host}.webp" alt="${T.who}">`
  $$('#test [data-her]').forEach((b) => { b.ariaPressed = +b.dataset.her === TRIP.her }); $('#test .whoami').hidden = false; next() }
$('#topts').onclick = (e) => { const b = e.target.closest('.row'); if (!b || b.disabled) return
  const q = T.turns[turn], ok = b.dataset.ok === '1'; $('#test .whoami').hidden = true; if (ok) good++; else missed.push(q)
  $$('#topts .row').forEach((x) => { x.disabled = true; x.classList.toggle('right', x.dataset.ok === '1'); x.classList.toggle('wrong', x === b && !ok) })
  if (q.say) $('#them').insertAdjacentHTML('beforeend', `<span class="en">${q.say[2]}</span>`)
  $('#you').hidden = false; put($('#you'), say(q.ok)); $$('#tseam i')[turn].classList.add('on')
  $('#tsaid').innerHTML = ok ? '<b>Good reply.</b>' : `<b>This one fits better:</b> ${v(q.ok[1])}`
  $('#tnext').textContent = turn + 1 < T.turns.length ? 'Next' : 'See how it went'; $('#tnote').classList.add('open'); duck(); setTimeout(() => { $('#tnext').focus({ preventScroll: true }); $('#tnext').scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }) }, 320) }
$('#tnext').onclick = () => { if (++turn < T.turns.length) { next(); $('#topts .row').focus({ preventScroll: true }); $('#test .stage2').scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }) } else over() }
const over = () => { const n = TRIP.test, pass = good >= T.need, s = $('#test'); s.classList.add('over')
  if (pass && TRIP.open < n + 2) { TRIP.open = n + 2; TRIP.fresh = { p: n + 1 }; TRIP.save() }
  $('#them').hidden = false; put($('#them'), pass ? '<b lang="ar" dir="rtl">ما شاء الله!</b><i lang="ar-Latn">Masha’allah!</i>' : '<b lang="ar" dir="rtl">ولا يهمك!</b><i lang="ar-Latn">Wala yhemmak!</i><span class="en">Don’t worry about it!</span>'); $('#you').hidden = true; duck()
  const list = missed.length ? `<h2>Worth another look</h2><ul class="again">${missed.map((q) => `<li><p>${say(q.ok)}</p><small>Lesson ${no(n, q.from)}, ${PHASES[n].lessons[q.from].name}</small></li>`).join('')}</ul>` : ''
  put($('#tend'), `<h1>${pass ? `Phase ${n + 2} is <mark>open</mark>` : 'Not yet, and that’s <mark>fine</mark>'}</h1><p class="lead">${good} good replies out of ${T.turns.length}. ${pass ? 'Your Arabic holds a real conversation.' : `You need ${T.need} to open phase ${n + 2}. The lessons of phase ${n + 1} cover every line.`}</p><div class="ends"><a class="btn" href="#map">${pass ? `Go to phase ${n + 2}` : `Back to phase ${n + 1}`}</a>${pass ? `<a class="btn line" href="${$('#live').href}" target="_blank" rel="noopener">Practise it live with Mohamed</a>` : '<button class="btn line" id="retry">Talk again</button>'}</div>${list}`)
  $('#retry')?.addEventListener('click', () => start(n)); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }) }
$$('#test [data-her]').forEach((b) => { b.onclick = () => { TRIP.her = +b.dataset.her; start(TRIP.test) } })
document.addEventListener('click', (e) => { const a = e.target.closest('a[href="#test"]'); if (a) start(+a.dataset.test) })
// Runs after the page itself has changed
addEventListener('hashchange', (e) => { if (location.hash === '#map') setTimeout(() => { arrive(e.oldURL.split('#')[1]); requestAnimationFrame(() => requestAnimationFrame(() => { left = 0 })) }); if (location.hash === '#test' && (TRIAL || !T)) start(TRIP.open - 1 < 2 ? TRIP.open - 1 : 0) })
draw(); if (location.hash === '#test') start(TRIP.open - 1 < 2 ? TRIP.open - 1 : 0)
}
