{
// The lesson that plays itself in the phone at the top of the front page. Same questions, colours and order as the real lesson 1.
const box = document.querySelector('.show'), dm = box.querySelector('.dm'), hand = box.querySelector('.hand'), pp = box.querySelector('.pp'), stage = box.querySelector('.dstage')
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches
const STAR = `<svg viewBox="-20 -20 40 40"><path d="${star(19)}"/><circle r="5.500"/></svg>`, TICK = '<svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>', PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5.500v13a1 1 0 0 0 1.500.900l10-6.500a1 1 0 0 0 0-1.800l-10-6.500A1 1 0 0 0 8 5.500Z"/></svg>'
const ar = (t) => `<b lang="ar" dir="rtl">${t}</b>`
box.querySelector('.dbar').insertAdjacentHTML('beforeend', STAR)
let paused = calm, seen = false
// Time passes only while the phone is on screen and playing
const wait = (ms) => new Promise((done) => { let left = ms, last = performance.now(); const go = (t) => { const d = Math.min(t - last, 60); last = t; if (!paused && seen) left -= d; left > 0 ? requestAnimationFrame(go) : done() }; requestAnimationFrame(go) })
// The finger lands inside the button: in its middle, or in the free space beside the words
const spot = (el) => { const [fx, fy] = el.matches('.dop') ? [.56, .5] : el.matches('.dpc') ? [.5, .84] : el.matches('.dgo') ? [.8, .5] : [.5, .5], a = dm.getBoundingClientRect(), b = el.getBoundingClientRect(), k = a.width / 390; return [(b.left - a.left + b.width * fx) / k, (b.top - a.top + b.height * fy) / k] }
const point = (x, y) => { hand.style.setProperty('--x', x + 'px'); hand.style.setProperty('--y', y + 'px') }
const tap = async (el, rest = 260) => { const [x, y] = spot(el); point(x, y); hand.classList.add('in'); await wait(720); hand.classList.add('tap'); el.classList.add('press')
  const r = document.createElement('i'); r.className = 'tapped'; r.style.cssText = `left:${x}px;top:${y}px`; dm.append(r); r.animate([{ scale: .4, opacity: 1 }, { scale: 1.5, opacity: 0 }], { duration: 520, easing: 'ease-out' }).onfinish = () => r.remove()
  await wait(150); hand.classList.remove('tap'); el.classList.remove('press'); await wait(rest) }
const away = () => { point(330, 680); hand.classList.remove('in') }
const at = (n) => box.querySelector('.dbar').style.setProperty('--at', n + '%')
const put = (html, first) => { const old = stage.firstElementChild, s = document.createElement('div'); s.className = 'sc'; s.innerHTML = html; stage.append(s)
  if (old) { if (first) old.remove(); else { s.animate([{ translate: '60px 0', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' }); old.animate([{ opacity: 1 }, { translate: '-40px 0', opacity: 0 }], { duration: 200, fill: 'forwards' }).onfinish = () => old.remove() } } return s }
const bub = (a, f, e) => `<div class="bb">${ar(a)}<i>${f}</i>${e ? `<span>${e}</span>` : ''}</div>`, person = (n) => `<img src="img/p-${n}.webp" alt="" decoding="sync">`
const opts = (list) => `<div class="dops">${list.map(([a, f]) => `<div class="dop"><span>${f}</span>${ar(a)}</div>`).join('')}</div>`
const sheet = (t, a, f, e) => `<div class="dsh"><h4><span class="tk">${TICK}</span>${t}</h4>${ar(a)}<i>${f}</i><span>${e}</span><div class="dgo">Continue</div></div>`
const answer = async (s, n, to) => { const all = [...s.querySelectorAll('.dop')], me = all[n]; await tap(me, 0); all.forEach((x) => x.classList.add(x === me ? 'yes' : 'no')); me.insertAdjacentHTML('afterbegin', `<span class="tk">${TICK}</span>`); at(to); await wait(450); away(); s.querySelector('.dsh').classList.add('up'); await wait(1800); await tap(s.querySelector('.dgo'), 60) }

const hello = (first) => put(`<h3>Your neighbour greets you on the street.</h3>${person('hoda')}${bub('السلام عليكم!', 'Assalamu alaykum!')}${opts([['وعليكم السلام', 'Walaykum assalam'], ['صباح النور', 'Sabaah el-noor'], ['مساء النور', 'Masaa el-noor']])}${sheet('That’s right!', 'وعليكم السلام', 'Walaykum assalam', 'And peace upon you')}`, first)
const PAIRS = [[['السلام عليكم', 'Assalamu alaykum'], ['وعليكم السلام', 'Walaykum assalam']], [['صباح الخير', 'Sabaah el-kheir'], ['صباح النور', 'Sabaah el-noor']], [['مساء الخير', 'Masaa el-kheir'], ['مساء النور', 'Masaa el-noor']]], RIGHT = [1, 0, 2]
const match = async () => { const s = put(`<h3>Find the reply</h3><p class="un">Tap a phrase, then its answer.</p>${PAIRS.map(([l, r], i) => `<div class="dpc l" style="--x:0;--y:${i}">${ar(l[0])}<i>${l[1]}</i></div><div class="dpc r" style="--x:1;--y:${RIGHT[i]}">${ar(r[0])}<i>${r[1]}</i></div>`).join('')}${[0, 1, 2].map((i) => `<i class="dth" style="--y:${i}"></i>` + STAR.replace('<svg', `<svg class="dst" style="--y:${i}"`)).join('')}`)
  const L = [...s.querySelectorAll('.l')], R = [...s.querySelectorAll('.r')], K = [...s.querySelectorAll('.dst')]; await wait(1000)
  for (let i = 0; i < 3; i++) { await tap(L[i], 0); L[i].classList.add('on'); await tap(R[i], 0); R[i].classList.add('on'); await wait(200)
    const y = R[i].style.getPropertyValue('--y'), other = R.find((x) => x !== R[i] && x.style.getPropertyValue('--y') === i + ''); if (other) { other.style.setProperty('--y', y); R[i].style.setProperty('--y', i); await wait(380) }
    L[i].classList.add('tied'); R[i].classList.add('tied'); K[i].classList.add('on'); at(34 + i * 7); await wait(420) }
  away(); await wait(1100) }
const WAVE = [10, 20, 34, 26, 14, 30, 42, 36, 18, 12, 28, 38, 24, 12], YOU = [8, 18, 30, 28, 16, 24, 38, 34, 22, 10, 24, 36, 20, 10]
const say = async () => { let s = put(`<h3>Say it out loud</h3>${person('sayed')}${bub('السلام عليكم', 'Assalamu alaykum', 'Peace be upon you')}<div class="dmic"><svg class="i"><use href="#mic"/></svg><u></u></div><p class="dhint">Tap, then say it</p>`)
  const m = s.querySelector('.dmic'), h = s.querySelector('.dhint'); await wait(1100); await tap(m, 0); m.classList.add('rec'); h.textContent = 'Listening…'; await wait(250); away(); await wait(1700); await tap(m, 120); at(66)
  const row = (n, w) => `<div class="drow"><span class="dpl">${PLAY}</span>${n}<span class="dwv">${w.map((x) => `<u style="--h:${x}"></u>`).join('')}</span></div>`
  m.remove(); h.remove(); s.querySelector('h3').textContent = 'Now compare'; s.insertAdjacentHTML('beforeend', `<div class="dcmp">${row('Mohamed', WAVE)}${row('You', YOU)}</div>`); const c = s.querySelector('.dcmp'); if (!calm) c.animate([{ opacity: 0, translate: '0 16px' }, { opacity: 1, translate: '0 0' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' }); await wait(700)
  for (const r of c.children) { await tap(r.querySelector('.dpl'), 0); for (const u of r.querySelectorAll('u')) { u.classList.add('on'); await wait(60) } await wait(200) }
  away(); await wait(700) }
const talk = async () => { const s = put(`<h3>Your friend asks how you are.</h3>${person('nour')}${bub('إزيك؟ عامل إيه؟', 'Ezzayyak? Amel eh?')}${opts([['مع السلامة', 'Ma’a el-salama'], ['الحمد لله', 'Alhamdulillah'], ['صباح النور', 'Sabaah el-noor']])}${sheet('Tamam! That fits.', 'الحمد لله', 'Alhamdulillah', 'I’m good, thank God')}`); await wait(1700); await answer(s, 1, 100) }
const end = async () => { away(); const s = put(`<h3>First lesson done</h3>${person('sayed')}${bub('ألف مبروك!', 'Alf mabrouk!', 'A thousand congratulations!').replace('A thousand congratulations!', 'Congratulations!')}<div class="dsteps">${['Hear it', 'Catch it', 'Say it', 'Use it'].map((t) => `<span><em>${STAR.replace(/<circle.*?>/, '').replace('</circle>', '')}${TICK}</em>${t}</span>`).join('')}</div><h3 class="dend">You just spoke Egyptian</h3>`)
  await wait(500); for (const x of s.querySelectorAll('.dsteps span')) { x.classList.add('on'); await wait(260) } await wait(2600) }

const face = () => { pp.ariaLabel = paused ? 'Play the lesson preview' : 'Pause the lesson preview'; pp.innerHTML = paused ? PLAY : '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4.500" height="14" rx="1.500"/><rect x="13.500" y="5" width="4.500" height="14" rx="1.500"/></svg>' }
const flip = () => { paused = !paused; face() }
pp.onclick = flip; box.querySelector('.iph').onclick = flip; face()
new IntersectionObserver(([e]) => { seen = e.isIntersecting }, { threshold: .3 }).observe(box.querySelector('.iph'))
const run = async () => { let s = hello(true); at(8); for (;;) { await wait(1500); await answer(s, 0, 30); await match(); await say(); await talk(); await end(); at(8); s = hello() } }
run()
}
