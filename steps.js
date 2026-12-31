// The four steps of a lesson: Hear it is cut in small parts, each with quick questions from real moments (parts).
// Hear it (the cards, now.js), Catch it, Say it and Use it. Only lesson 1 has them for now.
// spare: easy questions that stand between a missed one and its return, so it never comes straight back. They count for nothing.
// pairs: a phrase and its reply, to be sewn together. pick: the number of a phrase in the lesson, the moment it fits, two moments that do not, and who says it. say: the phrases to record. talk: the same shape as a phase conversation.
const STEPS = { '0-0': { host: 'sayed', who: 'Hag Sayed', at: 'blue', can: 'You can now say hello, ask how someone is, and say goodbye.',
  parts: [
    { can: 'You can now greet anyone, morning or evening.', cheer: ['صباح الفل!', 'Sabaah el-fol!', 'Morning of jasmine!'], ask: [
      { who: 'nour', at: 'It’s 9 in the morning. You meet a friend.', ok: ['صباح الخير', 'Sabaah el-kheir', 'Good morning'], no: [['مساء الخير', 'Masaa el-kheir'], ['وعليكم السلام', 'Walaykum assalam']] },
      { who: 'hoda', at: 'Your neighbour greets you on the street.', say: ['السلام عليكم!', 'Assalamu alaykum!'], ok: ['وعليكم السلام', 'Walaykum assalam', 'And peace upon you'], no: [['صباح النور', 'Sabaah el-noor'], ['مساء النور', 'Masaa el-noor']], clips: ['01-salam'] }],
      spare: [{ who: 'sayed', at: 'It’s 8 in the evening. You walk into a small shop.', ok: ['مساء الخير', 'Masaa el-kheir', 'Good evening'], no: [['صباح الخير', 'Sabaah el-kheir'], ['مع السلامة', 'Ma’a el-salama']] },
        { who: 'ali', at: 'Your friend Ali greets you in the morning.', say: ['صباح الخير!', 'Sabaah el-kheir!'], ok: ['صباح الفل', 'Sabaah el-fol', 'Morning of jasmine'], no: [['مساء النور', 'Masaa el-noor'], ['مع السلامة', 'Ma’a el-salama']], clips: ['02-sabah-el-kheir'] }] },
    { can: 'You can now ask how someone is, and answer them.', cheer: ['زي الفل!', 'Zay el-fol!', 'Like jasmine! Super!'], ask: [
      { who: 'ali', at: 'You run into your friend Ali. Ask how he is.', ok: ['إزيك؟', 'Ezzayyak?', 'How are you?'], no: [['زي الفل!', 'Zay el-fol!'], ['وعليكم السلام', 'Walaykum assalam']] },
      { who: 'sayed', at: 'The waiter asks about you. Answer, then ask back.', say: [['عامل إيه؟', 'عاملة إيه؟'], ['Amel eh?', 'Amla eh?']], ok: [['أنا كويس، وإنت؟', 'أنا كويسة، وإنت؟'], ['Ana kwayes, w enta?', 'Ana kwayesa, w enta?'], 'I’m good, and you?'], no: [['صباح النور', 'Sabaah el-noor'], ['إزيك؟', 'Ezzayyak?']], clips: [['06-amel-eh'], ['06-her-amla-eh']] }],
      spare: [{ who: 'nour', at: 'Nour asks how you are. You feel super.', say: ['إزيك؟', ['Ezzayyak?', 'Ezzayyek?']], ok: ['زي الفل!', 'Zay el-fol!', 'Like jasmine! Super!'], no: [['مع السلامة', 'Ma’a el-salama'], ['صباح الخير', 'Sabaah el-kheir']], clips: [['05-ezzayyak'], ['05-her-ezzayyek']] },
        { who: 'tom', at: 'You meet your friend Tom. Ask how he’s doing.', ok: ['عامل إيه؟', 'Amel eh?', 'How are you doing?'], no: [['مع السلامة', 'Ma’a el-salama'], ['وعليكم السلام', 'Walaykum assalam']] }] },
    { can: 'You can now say goodbye, and good night.', cheer: ['كله تمام!', 'Kollo tamam!', 'Everything is great!'], ask: [
      { who: 'tom', at: 'A friend had lunch at your home, and gets up to go.', ok: ['مع السلامة', 'Ma’a el-salama', 'Go in peace'], no: [['صباح الخير', 'Sabaah el-kheir'], ['إزيك؟', 'Ezzayyak?']] },
      { who: 'ali', at: 'It’s midnight, and you’re off to bed.', ok: ['تصبح على خير', 'Tesbah ala kheir', 'Good night'], no: [['مساء الخير', 'Masaa el-kheir'], ['صباح الفل', 'Sabaah el-fol']] }],
      spare: [{ who: 'ali', at: 'Ali drops you off in his taxi. You get out.', ok: ['مع السلامة', 'Ma’a el-salama', 'Go in peace'], no: [['إزيك؟', 'Ezzayyak?'], ['صباح النور', 'Sabaah el-noor']] },
        { who: 'sayed', at: 'It’s late, and Hag Sayed is going to sleep.', ok: ['تصبح على خير', 'Tesbah ala kheir', 'Good night'], no: [['صباح الفل', 'Sabaah el-fol'], ['مساء النور', 'Masaa el-noor']] }] }],
  pairs: [[['السلام عليكم', 'Assalamu alaykum'], ['وعليكم السلام', 'Walaykum assalam']], [['صباح الخير', 'Sabaah el-kheir'], ['صباح النور', 'Sabaah el-noor']], [['مساء الخير', 'Masaa el-kheir'], ['مساء النور', 'Masaa el-noor']], [['مع السلامة', 'Ma’a el-salama'], ['الله يسلمك', 'Allah yesallemak']]],
  pick: [[5, 'You want to know how a friend is', 'You leave a party', 'You go to bed', 'ali'], [3, 'You walk into a restaurant at 8 in the evening', 'You wake up at 7', 'You go to bed', 'hoda'], [7, 'Someone asks how you are, and you feel great', 'You leave a shop', 'You meet someone new', 'nour']],
  spare: [[1, 'You meet a friend at 9 in the morning', 'You leave a party', 'You go to bed', 'tom'], [8, 'You leave a friend’s home', 'You walk into a shop', 'You wake up at 7', 'ali']],
  say: [0, 4, 8],
  talk: [
    { say: ['السلام عليكم!', 'Assalamu alaykum!', 'Peace be upon you!'], ok: ['وعليكم السلام', 'Walaykum assalam', 'And peace upon you'], no: [['مع السلامة', 'Ma’a el-salama'], ['تصبح على خير', 'Tesbah ala kheir']], clips: ['01-salam'] },
    { say: ['صباح الخير!', 'Sabaah el-kheir!', 'Good morning!'], ok: ['صباح النور', 'Sabaah el-noor', 'Morning of light'], no: [['مساء النور', 'Masaa el-noor'], ['الله يسلمك', 'Allah yesallemak']], clips: ['02-sabah-el-kheir'] },
    { say: [['إزيك؟ عامل إيه؟', 'إزيك؟ عاملة إيه؟'], ['Ezzayyak? Amel eh?', 'Ezzayyek? Amla eh?'], 'How are you doing?'], ok: [['أنا كويس، وإنت؟', 'أنا كويسة، وإنت؟'], ['Ana kwayes, w enta?', 'Ana kwayesa, w enta?'], 'I’m good, and you?'], no: [['صباح النور', 'Sabaah el-noor'], ['وعليكم السلام', 'Walaykum assalam']], clips: [['05-ezzayyak', '06-amel-eh'], ['05-her-ezzayyek', '06-her-amla-eh']] },
    { do: 'Tell him your day is super', say: ['الحمد لله، كله تمام!', 'Alhamdulillah, kollo tamam!', 'Praise be to God, all is great!'], ok: ['زي الفل!', 'Zay el-fol!', 'Like jasmine! Super!'], no: [['مع السلامة', 'Ma’a el-salama'], ['مساء الخير', 'Masaa el-kheir']], clips: ['05-reply', '06-reply'] },
    { do: 'You get up to go', say: ['مع السلامة!', 'Ma’a el-salama!', 'Go in peace!'], ok: ['الله يسلمك', 'Allah yesallemak', 'May God keep you safe'], no: [['صباح الفل', 'Sabaah el-fol'], ['إزيك؟', 'Ezzayyak?']], clips: ['09-maa-el-salama'] }] } }
// What a wrong choice really means, so the learner sees why it did not fit. LIT: word for word, where it helps to remember
const MEANS = { 'مساء الخير': 'Good evening', 'وعليكم السلام': 'And peace upon you', 'صباح النور': 'Morning of light', 'مساء النور': 'Evening of light', 'زي الفل': 'Super', 'إزيك': 'How are you?', 'صباح الخير': 'Good morning', 'صباح الفل': 'Morning of jasmine', 'تصبح على خير': 'Good night', 'مع السلامة': 'Goodbye', 'الله يسلمك': 'May God keep you safe' }
const LIT = { 'صباح الخير': 'morning of goodness', 'مساء الخير': 'evening of goodness', 'تصبح على خير': 'may you wake up to goodness' }
const FOUR = ['Hear it', 'Catch it', 'Say it', 'Use it']
// top: how far the learner got in this lesson, 1 to 4. It is kept on this device, so tomorrow goes on from the same step
const WALK = { key: '0-0', get parts() { return STEPS[this.key].parts },
  // part: how many parts of Hear it are done, kept on this device too
  get part() { if (this.top > 1) return this.parts.length; try { return Math.min(this.parts.length, +JSON.parse(localStorage.getItem('eca-parts'))?.[this.key] || 0) } catch { return 0 } },
  did(n) { if (n < this.part) return; try { localStorage.setItem('eca-parts', JSON.stringify({ ...JSON.parse(localStorage.getItem('eca-parts')), [this.key]: n + 1 })) } catch {} },
  get top() { const [i, j] = this.key.split('-').map(Number); if (i + 1 < TRIP.open || j < TRIP.n[i]) return 4; try { return Math.min(4, +JSON.parse(localStorage.getItem('eca-steps'))?.[this.key] || 1) } catch { return 1 } },
  reach(n) { if (n <= this.top) return; try { localStorage.setItem('eca-steps', JSON.stringify({ ...JSON.parse(localStorage.getItem('eca-steps')), [this.key]: n })) } catch {} } }

{
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const v = (x) => Array.isArray(x) ? x[TRIP.her] : x, page = $('#practise'), them = $('#pthem'), opts = $('#popts'), host = $('#phost'), sheet = $('#pnote'), bare = (ar) => ar.replace(/[!؟،.]/g, '').trim()
const PLAY = '<svg aria-hidden="true"><use href="#play"/></svg>', WAVE = (levels) => `<div class="wave" aria-hidden="true">${levels.map((h) => `<i style="height:${h}%"></i>`).join('')}</div>`, FLOW = [18, 34, 62, 88, 70, 44, 26, 40, 74, 100, 82, 58, 36, 20, 30, 56, 78, 52, 30, 16]
const CROSS = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>'
const TICK = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>'
const put = (el, html) => { el.innerHTML = html; if (!calm) el.animate([{ opacity: 0, translate: '0 14px', scale: .96 }, { opacity: 1, translate: '0 0', scale: 1 }], { duration: 480, easing: 'cubic-bezier(.22,1,.36,1)' }) }
const trio = ([ar, fr, en], open = true) => `${open ? `<b lang="ar" dir="rtl">${v(ar)}</b>` : ''}<i lang="ar-Latn">${v(fr)}</i>${open ? `<span class="en">${en}</span>` : ''}`
const missed = new Set()
let S = null, all = [], spares = 0, step = 2, bit = 0, line = [], turn = 0, sewn = 0, mic = null, mine = null

// The four steps, on top of the lesson and of the practice. Tick: finished. Saffron: do this one next. Sewn line under the name: you are here.
// A step that waits says no with a small shake
const four = (el, at) => { const top = WALK.top, all = WALK.done || WALK.over(); el.hidden = false; el.innerHTML = FOUR.map((name, i) => { const n = i + 1, done = all || n < top, state = [n === at && 'at', done ? 'did' : n === top ? 'todo' : 'later'].filter(Boolean).join(' '); return `<li class="${state}"><button data-step="${n}"${n === at ? ' aria-current="step"' : ''}${n > top && !done ? ` aria-disabled="true" aria-label="${name}. Opens after ${FOUR[i - 1]}"` : ` aria-label="${name}${done ? ', done' : ''}"`}><span class="num4"><svg viewBox="-15 -15 30 30" aria-hidden="true"><path d="${star(14)}"/></svg><b>${done ? TICK : n}</b></span><span class="nm">${name}</span></button></li>` }).join('') }
const press = (e) => { const b = e.target.closest('[data-step]'); if (!b) return; const n = +b.dataset.step
  if (b.ariaDisabled) { if (!calm) b.animate([{ translate: '0' }, { translate: '-5px' }, { translate: '4px' }, { translate: '0' }], { duration: 320, easing: 'ease-in-out' }); return }
  if (b.ariaCurrent) return; if (n === 1) { location.hash = 'now' } else if (location.hash === '#practise') go(n); else { step = n; location.hash = 'practise' } }
$('#four').onclick = $('#fourhere').onclick = press
// now.js asks this for every lesson it opens
WALK.show = (key) => { const has = key in STEPS; if (has) { WALK.key = key; four($('#fourhere'), 1) } else $('#fourhere').hidden = true; return has }
WALK.next = () => { step = WALK.top > 1 && !WALK.over() ? WALK.top : 2; return FOUR[step - 1] }
WALK.over = () => { const [i, j] = WALK.key.split('-').map(Number); return i + 1 < TRIP.open || j < TRIP.n[i] }
WALK.quiz = (n) => { step = 1; bit = n; location.hash = 'practise' }
WALK.go = () => { WALK.next(); WALK.reach(2); location.hash = 'practise' }

// Who is in the scene, and what they say. With nothing to say, the character stands in the middle
const scene = (who, html = '') => { const src = `img/p-${who || S.host}.webp`; if (host.getAttribute('src') !== src) host.src = src; them.hidden = !html; if (html) put(them, html) }
// What the host says: a player once Mohamed's voice is in, and until then one honest line
const player = (clips) => VOICE.on && clips ? `<div class="pl"><button class="play" aria-label="Hear it again">${PLAY}</button>${WAVE(FLOW)}<button class="slow" aria-pressed="false">Slow</button></div>` : '<small>Voice coming soon</small>'
const speaks = (clips) => { const b = them.querySelector('.play'); if (!b) return; const slow = them.querySelector('.slow'), say = () => VOICE.play(clips, [...them.querySelectorAll('.wave i')], slow.ariaPressed === 'true')
  b.onclick = say; slow.onclick = () => { slow.ariaPressed = slow.ariaPressed !== 'true'; say() }; say() }
const total = () => step === 1 ? S.parts[bit].ask.length : step === 2 ? S.pick.length + 1 : line.length
const bar = () => { const n = Math.round(100 * sewn / total()); $('#pseam').style.setProperty('--at', `${n}%`); $('#pseam').ariaValueNow = n }
const sew = () => { sewn++; bar() }
const ask = (title, sub, again) => { $('#pdo').textContent = title; $('#pask').textContent = sub; $('#pask').hidden = !sub; $('#pstep').hidden = !again }
// The answer comes up from the bottom, so the page never moves: yellow with a tick, or red with a cross. The words stay kind
const CHEERS = ['That’s right!', 'Tamam! That fits.', 'Exactly!']
let cheers = 0, after
const answer = (ok, next, { note = '', phrase, clips, title } = {}) => { const say = clips || phrase && VOICE.clip(v(phrase[0])), lit = phrase && LIT[bare(v(phrase[0]))]
  sheet.classList.toggle('miss', !ok); $('#psaid').innerHTML = `<h2><span class="sign">${ok ? TICK : CROSS}</span>${title || (ok ? CHEERS[cheers++ % 3] : 'Not quite')}</h2>${note ? `<p class="pn">${note}</p>` : ''}${phrase ? `<div class="big1"><div><b lang="ar" dir="rtl">${v(phrase[0])}</b><i lang="ar-Latn">${v(phrase[1])}</i><span>${phrase[2]}</span>${lit ? `<span>Word for word: ${lit}</span>` : ''}</div>${say ? `<button class="play" aria-label="Hear it">${PLAY}</button>` : ''}</div>` : ''}`
  if (!title) CHIME.play(ok ? 'right' : 'wrong'); if (say) { sheet.querySelector('.play').onclick = () => VOICE.play(say); clearTimeout(after); after = setTimeout(() => sheet.classList.contains('open') && VOICE.play(say), CHIME.on ? 620 : 380) }
  $('#pnext').textContent = next; setTimeout(() => { sheet.inert = false; sheet.classList.add('open'); $('#pnext').focus({ preventScroll: true }) }, calm ? 0 : 380) }
const mark = (b, ok) => { opts.querySelectorAll('.pick1').forEach((x) => { const s = x === b ? ok ? 'right' : 'wrong' : ''; x.disabled = true; if (s) { x.classList.add(s); x.insertAdjacentHTML('afterbegin', `<span class="sign">${ok ? TICK : CROSS}</span>`) } }) }
const choices = (list) => put(opts, list.map(([o, ok]) => Array.isArray(o) ? `<button class="pick1" data-ok="${ok}" data-means="${MEANS[bare(v(o[0]))] || ''}"><i lang="ar-Latn">${v(o[1])}</i><b lang="ar" dir="rtl">${v(o[0])}</b></button>` : `<button class="pick1 one" data-ok="${ok}">${o}</button>`).join(''))
const picked = (b) => b.dataset.means ? `You picked “${b.dataset.means}”.` : ''
const heard = (clips) => VOICE.on && clips ? player(clips) : ''
const mix = (ok, no, k) => { const o = no.map((x) => [x, 0]); o.splice([1, 0, 2, 1, 0][k % 5], 0, [ok, 1]); return o }

// A missed question waits for its turn at the end. With nothing left before it, another question stands in between
const spareOf = () => (step === 1 ? S.parts[bit] : S).spare || []
const later = (q) => { const more = spareOf(); if (more.includes(q)) return; missed.add(q); if (turn === line.length - 1 && more.length) line.push(more[spares++ % more.length]); line.push(q) }
const counts = (q) => !spareOf().includes(q)

// 1. Hear it: after each part, quick questions from real moments. A missed one comes back at the end
// With his voice in, a greeting is heard only: the words show with the answer
const quickIt = () => { const q = line[turn], clips = q.clips && (Array.isArray(q.clips[0]) ? q.clips[TRIP.her] : q.clips), sound = q.say && heard(clips)
  ask(q.at, q.say ? '' : 'What do you say?', missed.has(q)); scene(q.who, q.say ? sound || `<div class="shown">${trio([q.say[0], q.say[1], ''])}</div>` : ''); if (q.say) speaks(clips)
  choices(mix(q.ok, q.no, bit * 2 + turn)) }
const quicked = (b, ok) => { const q = line[turn]; mark(b, ok); if (!ok) later(q); else if (counts(q)) sew()
  answer(ok, turn + 1 < line.length ? 'Continue' : `Finish part ${bit + 1}`, { note: ok ? '' : `${picked(b)} This one fits:`, phrase: q.ok }) }
const partDone = () => { CHIME.play('part'); const P = S.parts[bit], last = bit === S.parts.length - 1; WALK.did(bit); if (last) WALK.reach(2); page.classList.add('over'); four($('#four'), 1); scene(S.host, `<div class="shown">${trio(P.cheer)}</div>`)
  put($('#pend'), `<h1>Part ${bit + 1} is <mark>done</mark></h1><p class="lead">${P.can}</p><div class="ends"><button class="btn" id="pon">${last ? 'Next step: Catch it' : `Go on to part ${bit + 2}`}</button><button class="btn line" id="pagain">See part ${bit + 1} again</button></div>`)
  const see = (n) => () => { WALK.auto = n; location.hash = 'now' }
  $('#pon').onclick = last ? () => go(2) : see(bit + 1); $('#pagain').onclick = see(bit); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }) }

// 2. Catch it: sew each phrase to its reply, then hear one phrase and pick the moment it fits. A phrase that was missed comes back at the end, until it is caught
const catchIt = () => { page.dataset.kind = line[turn].pairs ? 'pairs' : ''; if (line[turn].pairs) return pairIt(line[turn].pairs)
  const [n, fits, a, b, who] = line[turn], q = all[n], clips = VOICE.clip(v(q.ar))
  ask('When do you say it?', '', missed.has(line[turn])); scene(who, heard(clips) || `<div class="shown">${trio([q.ar, q.fr, ''])}</div>`); speaks(clips); choices(mix(fits, [a, b], turn)) }
const caught = (b, ok) => { const [n, fits] = line[turn], q = all[n]; mark(b, ok); if (!ok) later(line[turn]); else if (counts(line[turn])) sew()
  answer(ok, turn + 1 < line.length ? 'Continue' : 'On to Say it', { note: ok ? '' : `It fits when ${fits[0].toLowerCase()}${fits.slice(1)}.`, phrase: [q.ar, q.fr, q.en] }) }
// Two pieces of cloth: the right pair moves together and a star sews it. A wrong pair turns red for a moment, and costs nothing
const pairIt = (P) => { ask('Find the reply', 'Tap a phrase, then its answer.'); scene(S.host); const order = [2, 3, 0, 1], piece = ([ar, fr], k, side) => `<button class="piece" data-k="${k}" data-side="${side}"><b lang="ar" dir="rtl">${ar}</b><i lang="ar-Latn">${fr}</i></button>`
  put(opts, `<div class="pairs">${P.map(([l], k) => `<div class="pair">${piece(l, k, 0)}${piece(P[order[k]][1], order[k], 1)}<svg viewBox="-15 -15 30 30" aria-hidden="true"><path d="${star(13)}"/><circle r="3.500"/></svg></div>`).join('')}</div><p class="sr2" role="status" id="pairsaid"></p>`)
  let on = null, left = P.length, busy = false
  opts.firstChild.onclick = (e) => { const b = e.target.closest('.piece'); if (!b || busy || b.closest('.sewn')) return; const c = VOICE.clip(b.querySelector('b').textContent); if (c) VOICE.play(c)
    if (!on || on.dataset.side === b.dataset.side) { const same = on === b; if (on) on.ariaPressed = false; on = same ? null : b; if (on) on.ariaPressed = true; return }
    const a = on; on = null; a.ariaPressed = false
    if (a.dataset.k !== b.dataset.k) { busy = true; CHIME.play('wrong'); for (const x of [a, b]) { x.classList.add('bad'); if (!calm) x.animate([{ translate: '0' }, { translate: '-6px' }, { translate: '5px' }, { translate: '0' }], { duration: 340, easing: 'ease-in-out' }) } $('#pairsaid').textContent = 'Not a pair. Try again.'; setTimeout(() => { a.classList.remove('bad'); b.classList.remove('bad'); busy = false }, 620); return }
    const l = a.dataset.side === '0' ? a : b, r = l === a ? b : a, row = l.parentNode, other = row.querySelector('[data-side="1"]')
    if (other !== r) { const from = [r, other].map((x) => x.getBoundingClientRect().top), home = r.parentNode, spot = r.nextSibling; row.insertBefore(r, other); home.insertBefore(other, spot)
      if (!calm) [r, other].forEach((x, i) => x.animate([{ translate: `0 ${from[i] - x.getBoundingClientRect().top}px` }, { translate: '0 0' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' })) }
    setTimeout(() => row.classList.add('sewn'), calm ? 0 : 300); l.disabled = r.disabled = true; $('#pairsaid').textContent = 'A pair.'; CHIME.play(left > 1 ? 'pair' : 'part', calm ? 0 : .3)
    if (!--left) setTimeout(() => { sew(); answer(true, 'Continue', { title: 'All four pairs!', note: 'Now you know what to answer.' }) }, calm ? 0 : 700) } }

// 3. Say it: the learner records one phrase and hears it beside Mohamed's. The recording stays in this page and is never sent
const drop = () => { mic?.end(); mic = null; if (mine) URL.revokeObjectURL(mine.url); mine = null }
const sayIt = () => { drop(); const q = all[line[turn]], clips = VOICE.clip(v(q.ar)); ask('Say it out loud', ''); scene(S.host, (clips ? player(clips) : '') + `<div class="shown">${trio([q.ar, q.fr, q.en])}</div>`); speaks(clips); ready() }
const ready = () => { put(opts, `<div class="micbox"><button class="recb" id="rec" aria-label="Record yourself"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><use href="#mic"/></svg><i class="stopper"></i></button><p id="recsay" role="status">Tap, then say it</p><p class="kept">Your recording stays on this device.</p></div><button class="plain" id="mute">I can’t speak right now</button>`)
  $('#rec').onclick = record; $('#mute').onclick = () => go(4) }
const record = async () => { if (mic) return mic.stop(); VOICE.stop(); const b = $('#rec'), t = $('#recsay'); b.disabled = true; const wait = setTimeout(() => { t.textContent = 'Allow the microphone, then say it' }, 500)
  let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }) } catch { return shy() } finally { clearTimeout(wait) }
  if (page.hidden || step !== 3 || !b.isConnected) return stream.getTracks().forEach((x) => x.stop())
  // Some browsers inside other apps cannot record, or cannot measure the sound. The first is the same as no microphone; without the second the recording still works, only its bars stay calm
  let M; try { M = new MediaRecorder(stream); M.start() } catch { stream.getTracks().forEach((x) => x.stop()); return shy() }
  const bits = [], levels = [], wave = new Uint8Array(512); let ctx, ear; try { ctx = new (window.AudioContext || window.webkitAudioContext)(); ear = ctx.createAnalyser(); ear.fftSize = 512; ctx.createMediaStreamSource(stream).connect(ear); ctx.resume?.()?.catch(() => {}) } catch { ear = null }
  const listen = setInterval(() => { if (!ear) return; ear.getByteTimeDomainData(wave); const k = Math.max(...wave.map((x) => Math.abs(x - 128))) / 128; levels.push(k); b.style.setProperty('--loud', Math.min(1, k * 2.200).toFixed(2)) }, 60)
  const close = () => { clearInterval(listen); clearTimeout(limit); stream.getTracks().forEach((x) => x.stop()); ctx?.close().catch(() => {}) }, limit = setTimeout(() => mic?.stop(), 6000)
  mic = { stop: () => { if (M.state !== 'inactive') M.stop() }, end: () => { M.onstop = null; if (M.state !== 'inactive') M.stop(); close() } }
  M.ondataavailable = (e) => bits.push(e.data); M.onstop = () => { close(); mic = null; compare(new Blob(bits, { type: M.mimeType }), levels) }
  b.disabled = false; b.classList.add('live'); b.ariaLabel = 'Stop'; t.textContent = 'Listening. Tap when you finish' }
// twenty bars from the learner's own sound, so the picture beside Mohamed's is really theirs
const shape = (levels) => { const top = Math.max(.05, ...levels); if (!levels.length) return Array(20).fill(40); return Array.from({ length: 20 }, (_, i) => { const a = Math.floor(i * levels.length / 20), b = Math.max(a + 1, Math.floor((i + 1) * levels.length / 20)); return Math.round(12 + 88 * Math.max(0, ...levels.slice(a, b)) / top) }) }
const compare = (blob, levels) => { const q = all[line[turn]], clips = VOICE.clip(v(q.ar)); mine = { url: URL.createObjectURL(blob) }; $('#pdo').textContent = 'Now compare'; sew()
  put(opts, `<div class="both"><div class="hearrow">${clips ? `<button class="play" id="him" aria-label="Hear Mohamed">${PLAY}</button><b>Mohamed</b>${WAVE(FLOW)}` : '<img src="photo.webp" alt="" width="56" height="56"><b>Mohamed</b><span>Voice coming soon</span>'}</div><div class="hearrow"><button class="play" id="me" aria-label="Hear yourself">${PLAY}</button><b>You</b>${WAVE(shape(levels))}</div></div><div class="ends"><button class="btn" id="fine">${turn + 1 < line.length ? 'Next' : 'Next step: Use it'}</button><button class="btn line" id="redo">Say it again</button></div>`)
  const bars = (id) => [...$(id).parentNode.querySelectorAll('.wave i')], me = () => VOICE.play([mine.url], bars('#me')), him = () => VOICE.play(clips, bars('#him'))
  $('#me').onclick = me; if (clips) { $('#him').onclick = him; VOICE.play(clips, bars('#him'), false, me) } else me()
  $('#fine').onclick = forward; $('#redo').onclick = () => { drop(); VOICE.stop(); sewn--; bar(); $('#pdo').textContent = 'Say it out loud'; ready() }; $('#fine').focus({ preventScroll: true }) }
// No microphone, or the learner said no to it: saying it out loud is what counts
const shy = () => { put(opts, `<div class="micbox"><p id="recsay" role="status"><b>The microphone is off, and that’s fine.</b> Say it out loud three times, then go on.</p></div><div class="ends"><button class="btn" id="fine">I said it</button><button class="btn line" id="redo">Try the microphone again</button></div>`)
  $('#fine').onclick = () => { sew(); forward() }; $('#redo').onclick = () => { ready(); record() }; $('#fine').focus({ preventScroll: true }) }

// 4. Use it: a short talk with the host, with the phrases of this lesson only
const useIt = () => { const q = line[turn], clips = q.clips && (Array.isArray(q.clips[0]) ? q.clips[TRIP.her] : q.clips); ask(q.do || 'What do you say back?', ''); scene(S.host, heard(clips) + `<div class="shown">${trio([q.say[0], q.say[1], ''])}</div>`); speaks(clips); choices(mix(q.ok, q.no, turn + 1)) }
const used = (b, ok) => { const q = line[turn]; mark(b, ok); sew(); them.querySelector('.en').textContent = q.say[2]
  answer(ok, turn + 1 < line.length ? 'Continue' : 'Finish the lesson', { note: ok ? '' : `${picked(b)} This one fits better:`, phrase: q.ok }) }

const run = () => { sheet.classList.remove('open'); sheet.inert = true; page.dataset.kind = ''; [null, quickIt, catchIt, sayIt, useIt][step]() }
const forward = () => { VOICE.stop(); turn++; if (turn < line.length) { run(); scrollTo({ top: 0, behavior: 'instant' }); $('#pdo').focus({ preventScroll: true }) } else if (step === 1) { sheet.classList.remove('open'); sheet.inert = true; partDone() } else if (step < 4) go(step + 1); else over() }
const go = (n) => { VOICE.stop(); drop(); step = n; WALK.reach(n); const [i, j] = WALK.key.split('-').map(Number); S = STEPS[WALK.key]; all = PHASES[i].lessons[j].groups.flatMap(([, qs]) => qs); turn = sewn = spares = 0; missed.clear(); line = [...(n === 1 ? S.parts[bit].ask : n === 2 ? [{ pairs: S.pairs }, ...S.pick] : n === 3 ? S.say : S.talk)]
  page.dataset.at = S.at; page.classList.remove('over'); TRIP.ended = 0; page.dataset.step = n; bar(); run(); scrollTo({ top: 0, behavior: 'instant' }) }
// The lesson counts here, at once, so a closed page loses nothing
const over = () => { CHIME.play('lesson'); const [i, j] = WALK.key.split('-').map(Number), first = !WALK.over(); TRIP.done(i, j); sheet.classList.remove('open'); sheet.inert = true; page.classList.add('over'); WALK.done = 1; four($('#four'), 0); WALK.done = 0
  scene(S.host, `<div class="shown">${trio(['ألف مبروك!', 'Alf mabrouk!', 'A thousand congratulations!'])}</div>`)
  put($('#pend'), TRIAL ? `<h1>First lesson <mark>done</mark>!</h1><p class="lead">${S.can}</p><p class="fee"><b>Lesson 1 is free.</b> The full journey will be a monthly subscription.</p><div class="ends one"><a class="btn" data-tell="wa">Notify me when lesson 2 opens <svg class="out" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.500 11.500l7-7M5.500 4.500h6v6"/></svg></a><p class="kept" role="status">One WhatsApp message when it opens, nothing else. <a data-tell="mail">Use email instead</a></p><a class="btn goto" href="#map">Back to my journey</a></div><button class="plain" id="pagain">Practise again</button>`
    : `<h1>Lesson ${TRIP.no(i, j)} is <mark>done</mark></h1><p class="lead">${S.can}</p><div class="ends"><a class="btn" href="#map">${first ? 'Open the next lesson' : 'Back to my journey'}</a><button class="btn line" id="pagain">Practise again</button></div>`)
  $('#pagain').onclick = () => go(2); TRIP.ended = 1; TRIP.tell?.($('#pend'), 'Please tell me when lesson 2 opens', 'I finished lesson 1. Please tell me when lesson 2 opens.')
   scrollTo({ top: 0, behavior: 'instant' }) }

opts.addEventListener('click', (e) => { const b = e.target.closest('.pick1'); if (!b || b.disabled) return; const ok = b.dataset.ok === '1'; [null, quicked, caught, null, used][step](b, ok) })
$('#pnext').onclick = forward
$('#ding').ariaPressed = CHIME.on; $('#ding').onclick = () => { CHIME.set(!CHIME.on); $('#ding').ariaPressed = CHIME.on; CHIME.play('right') }
$('#pseam svg').innerHTML = `<path d="${star(14)}"/><circle r="3.600"/>`
addEventListener('hashchange', () => { if (location.hash === '#practise') { TRIP.practise(); go(step) } else { VOICE.stop(); drop() } })
if (location.hash === '#practise') { WALK.next(); if (WALK.part < WALK.parts.length) { step = 1; bit = WALK.part } setTimeout(() => go(step)) }
}
