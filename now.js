{
// Real life situations, Phase 3: three places, each in the order the moment happens. Every phrase comes from Mohamed's own lessons
// (Ph3 L01 food, L04 transport, L06 health, Ph1 L04 rescue). ['man', 'woman'] when the word changes with the speaker.
// _ is a gap that the learner fills from pick, or by typing when type is set.
const NOW = {
  taxi: { host: 'ali', groups: [
    ['Before you get in', [
      { en: 'Excuse me, are you free?', ar: 'لو سمحت، فاضي؟', fr: 'Law samaht, fadi?', tip: 'The classic opener when you stop a street taxi.' },
      { en: 'Open the boot, please', ar: 'افتح الشنطة لو سمحت', fr: 'Eftah el-shanta law samaht', tip: 'El-shanta means the boot, and a bag too.' },
      { en: 'Turn on the meter, please', ar: 'شغل العداد لو سمحت', fr: 'Shaghghal el-addad law samaht', tip: 'El-addad, the meter, keeps white taxi fares fair and clear.' }]],
    ['On the way', [
      { en: 'Follow the location, please', ar: 'على اللوكيشن لو سمحت', fr: 'Ala el-location law samaht', tip: 'The everyday phrase for app drivers.' },
      { en: 'Could you slow down a bit?', ar: 'ممكن تهدي السرعة شوية؟', fr: 'Momken tehaddi el-sor’a shwaya?', tip: 'Polite and firm.' },
      { en: 'Could you turn on the AC?', ar: 'ممكن تشغل التكييف؟', fr: 'Momken teshaghghal el-takyeef?', tip: 'El-takyeef is the AC. You’ll want it on a warm day.' },
      { en: 'This street is so crowded', ar: 'الشارع ده زحمة أوي', fr: 'El-share’ da zahma awi', tip: 'Zahma, traffic, comes up every day in Egypt.' },
      { en: 'Could you turn around here?', ar: 'ممكن تلف من هنا؟', fr: 'Momken teleff men hena?', tip: 'Useful when you’re close to your door.' }]],
    ['When you arrive', [
      { en: 'Here is good, on the side please', ar: 'هنا تمام، على جنب لو سمحت', fr: 'Hena tamam, ala gamb law samaht', tip: 'Ala gamb, on the side, is the golden phrase to stop.' },
      { en: 'Don’t you have change?', ar: 'مفيش فكة؟', fr: 'Mafeesh fakka?', tip: 'Common when you pay with a big note.' },
      { en: 'Bless your hands, safe roads', ar: 'تسلم إيدك، ربنا يستر طريقك', fr: 'Teslam edak, rabbena yestor tari’ak', tip: 'A warm goodbye for drivers.' }]]],
    hear: { ar: 'حاضر، ربنا يوصلك بالسلامة!', fr: 'Hader, rabbena ywassalak bel-salama!', en: 'Sure, may God get you there safely!' } },
  cafe: { host: 'nour', groups: [
    ['When you order', [
      { en: 'One coffee, please', ar: 'واحد قهوة لو سمحت', fr: 'Wahed ahwa law samaht', tip: 'The classic way to order an Egyptian coffee.' },
      { en: 'Coffee with _', ar: 'قهوة _', fr: 'Ahwa _', tip: 'You choose the sugar when you order, not after.', pick: [['medium sugar', 'مظبوط', 'mazboot'], ['no sugar', 'سادة', 'sada'], ['extra sugar', 'زيادة', 'zeyada']] },
      { en: 'Tea with mint, please', ar: 'شاي بالنعناع لو سمحت', fr: 'Shay bel-na’na’ law samaht', tip: 'One of the most loved drinks in Egypt.' },
      { en: 'Could I get an iced coffee?', ar: 'ممكن قهوة متلجة؟', fr: 'Momken ahwa metallaga?', tip: 'For modern cafés on a warm day.' },
      { en: '_ juice', ar: 'عصير _', fr: 'Asir _', tip: 'Asab, sugarcane, is a true Egyptian treat.', pick: [['Mango', 'مانجا', 'manga'], ['Sugarcane', 'قصب', 'asab']] }]],
    ['While you sit', [
      { en: 'Could I get cold water?', ar: 'ممكن مية ساقعة؟', fr: 'Momken mayya sa’a?', tip: 'Mayya is water, sa’a is cold.' },
      { en: 'Is there Wi-Fi here?', ar: 'في واي فاي هنا؟', fr: 'Fe Wi-Fi hena?', tip: 'It’s nearly the same word.' },
      { en: 'Is there a socket nearby?', ar: 'ممكن فيشة قريبة؟', fr: 'Momken fisha orayyeba?', tip: 'Fisha is the power socket.' },
      { en: 'It’s so chill here', ar: 'القاعدة هنا رايقة جداً', fr: 'El-a’da hena raye’a geddan', tip: 'El-a’da is the place and the company together.' }]],
    ['When you leave', [
      { en: 'The bill, please', ar: 'الحساب لو سمحت', fr: 'El-hesab law samaht', tip: 'Polite anywhere.' },
      { en: 'Boss, how much is it?', ar: 'يا أسطى، الحساب كام؟', fr: 'Ya osta, el-hesab kam?', tip: 'Friendly, for a traditional ahwa.' },
      { en: 'May God bless your work', ar: 'ربنا يباركلك في رزقك', fr: 'Rabbena ybareklak fe rez’ak', tip: 'A kind thing to say to the owner.' }]]],
    hear: { ar: 'بالهنا والشفا، نورتنا!', fr: 'Bel-hana w el-shefa, nawwartena!', en: 'Enjoy it, you lit up our place!' } },
  pharmacy: { host: 'pharmacist',
    urgent: [
      { en: 'Could you call the ambulance?', ar: 'ممكن تكلم الإسعاف؟', fr: 'Momken tekallem el-es’af?', tip: 'El-es’af is the ambulance.' },
      { en: 'I can’t breathe well', ar: ['مش قادر أتنفس كويس', 'مش قادرة أتنفس كويس'], fr: ['Mesh ader atnaffas kwayes', 'Mesh adra atnaffas kwayes'], tip: 'Get medical help right away.' },
      { en: 'I feel like I’m going to faint', ar: ['حاسس إني هيغمى عليا', 'حاسة إني هيغمى عليا'], fr: ['Hasses enni hayoghma alayya', 'Hassa enni hayoghma alayya'], tip: 'Say it to whoever is closest.' },
      { en: 'I need to go to a hospital', ar: ['محتاج أروح مستشفى', 'محتاجة أروح مستشفى'], fr: ['Mehtag aroh mostashfa', 'Mehtaga aroh mostashfa'], tip: 'Works with a taxi driver too.' }],
    groups: [
    ['What you need', [
      { en: 'I need medicine for _', ar: ['لو سمحت، عايز دواء _', 'لو سمحت، عايزة دواء _'], fr: ['Law samaht, aayez dawa _', 'Law samaht, aayza dawa _'], tip: 'Dawa is the everyday word for medicine.', pick: [['a headache', 'للصداع', 'lel-soda’'], ['a cold', 'للبرد', 'lel-bard'], ['a cough', 'للكحة', 'lel-kohha']] },
      { en: 'Could I get a painkiller for a headache?', ar: 'ممكن مسكن للصداع؟', fr: 'Momken mosakken lel-soda’?', tip: 'Mosakken is a painkiller.' },
      { en: 'I need plasters or gauze', ar: ['محتاج لزقة جروح أو شاش', 'محتاجة لزقة جروح أو شاش'], fr: ['Mehtag laza’et goroh aw shash', 'Mehtaga laza’et goroh aw shash'], tip: 'For small cuts and blisters.' },
      { en: 'Is there a pharmacist here?', ar: 'في صيدلي هنا؟', fr: 'Fe saydali hena?', tip: 'In Egypt people often ask the pharmacist first.' }]],
    ['What’s wrong', [
      { en: 'I have pain in my _', ar: 'عندي وجع في _', fr: 'Andi waga’ fe _', tip: 'You can point too.', pick: [['stomach', 'بطني', 'batni'], ['back', 'ضهري', 'dahri'], ['teeth', 'سناني', 'senani']] },
      { en: 'My stomach is bothering me', ar: 'معدتي تعباني', fr: 'Me’dati ta’bani', tip: 'The natural way to say it.' },
      { en: 'I’m dizzy', ar: 'عندي دوخة', fr: 'Andi dokha', tip: 'Common in the summer heat.' },
      { en: 'I have a fever', ar: 'عندي سخونية', fr: 'Andi sokhoneyya', tip: 'The everyday Egyptian word for fever.' }]],
    ['Before you take it', [
      { en: 'I’m allergic to _', ar: 'عندي حساسية من _', fr: 'Andi hassaseya men _', tip: 'Say this before you take any medicine.', type: 'Type its name' },
      { en: 'I’m _', ar: 'أنا _', fr: 'Ana _', tip: 'Say this before you take any medicine.', her: 1, pick: [['pregnant', 'حامل', 'hamel'], ['breastfeeding', 'برضع', 'beradda’']] },
      { en: 'Is this before food or after?', ar: 'ده يتاخد قبل الأكل ولا بعده؟', fr: 'Da yetakhad abl el-akl wala ba’do?', tip: 'Ask it every time.' },
      { en: 'How many times a day?', ar: 'كام مرة في اليوم؟', fr: 'Kam marra fel yom?', tip: 'You can show the number with your fingers.' }]]],
    hear: { ar: ['ألف سلامة عليك!', 'ألف سلامة عليكي!'], fr: ['Alf salama aleik!', 'Alf salama aleiki!'], en: 'Get well soon. Word for word, a thousand safeties on you.' } },
}
const HELP = [
  { en: 'Sorry, once more please', ar: 'معلش، تاني لو سمحت', fr: 'Ma’alesh, tani law samaht', tip: 'Warm, and nobody minds.' },
  { en: 'A little slower', ar: 'بالراحة شوية', fr: 'Berraha shwaya', tip: 'You’ll use this one every day.' },
  { en: 'I don’t understand', ar: ['مش فاهم', 'مش فاهمة'], fr: ['Mesh fahem', 'Mesh fahma'], tip: 'Honest, with a smile.' },
  { en: 'Can you tell me in English?', ar: 'ممكن تقولي بالإنجليزي؟', fr: 'Momken te’olli bel-Englizi?', tip: 'Your last card.' }]

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)]
const page = $('#now'), side = $('#now .picks'), big = $('#big'), list = $('#list'), desk = matchMedia('(min-width:1000px)')
let walks = false, L = null, home = [0, 0], place = '', her = TRIP.her, line = [], at0 = 0, from = null, timer
const v = (x) => Array.isArray(x) ? x[her] : x
const gap = (q, i) => q.pick ? q.pick[q.on || 0][i] : q.typed || '…'
const fill = (q, key, i) => v(q[key]).replace('_', key === 'en' || !q.pick && !q.type ? gap(q, i) : `<u>${gap(q, i)}</u>`)
const clean = (s) => s.replace(/[<>&"]/g, '')
const row = (q) => `<li><button class="row" data-n="${line.push(q) - 1}"><span><b>${fill(q, 'en', 0)}</b><i lang="ar-Latn">${fill(q, 'fr', 2)}</i></span><strong lang="ar" dir="rtl">${fill(q, 'ar', 1)}</strong></button></li>`

// A lesson cut in small parts: a few phrases, two quick questions, and the next part opens
const parts = () => walks && WALK.parts
const ICONS = { now: '<path d="M5 12h13M13 6l6 6-6 6"/>', did: '<path d="M6 9l6 6 6-6"/>', later: '<rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>' }
const many = (n) => `${n} phrases, ${WALK.parts[0].ask.length} quick questions`
const partBox = ([t, qs], n) => { const state = n < WALK.part ? 'did' : n === WALK.part ? 'now' : 'later', when = `Part ${n + 1}, ${t[0].toLowerCase()}${t.slice(1)}`
  return `<div class="part" data-part="${n}" data-state="${state}"><button class="part-btn" aria-controls="part${n}"${state === 'later' ? ' aria-disabled="true"' : state === 'did' ? ' aria-expanded="false"' : ''}><span class="num4"><svg viewBox="-15 -15 30 30" aria-hidden="true"><path d="${star(14)}"/></svg><b>${state === 'did' ? '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>' : n + 1}</b></span><b class="pt">${t}</b><span class="ps">${many(qs.length)}</span><svg class="i go" viewBox="0 0 24 24" aria-hidden="true">${ICONS[state]}</svg></button><div class="slide" id="part${n}"><div><ol>${qs.map((q) => row(Object.assign(q, { when, part: n }))).join('')}</ol></div></div></div>` }
const no = (el) => { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) el.animate([{ translate: '0' }, { translate: '-5px' }, { translate: '4px' }, { translate: '0' }], { duration: 320, easing: 'ease-in-out' }) }
const wireParts = () => $$('.part-btn').forEach((b) => { const box = b.parentNode, k = +box.dataset.part, st = box.dataset.state, i = line.findIndex((q) => q.part === k), say = b.querySelector('.ps')
  if (st === 'later') { b.onpointerenter = (e) => { if (e.pointerType === 'mouse') no(b.querySelector('.go')) }; b.onclick = () => { no(b); say.textContent = `Opens after part ${k}`; clearTimeout(b.t); b.t = setTimeout(() => { say.textContent = many(line.filter((q) => q.part === k).length) }, 2600) } }
  else if (st === 'did') b.onclick = () => { b.ariaExpanded = box.classList.toggle('open') }
  else b.onclick = () => desk.matches ? pose(i) : open(stopped(), b) })
// Beside the card, on a computer, the phrases of its part are in sight. One part at a time: when the card goes on to another part, the one before it closes
let beside = null
const fit = () => { const part = desk.matches ? line[at0]?.part ?? null : null, moved = part !== beside; beside = part
  $$('.part').forEach((x) => { const on = +x.dataset.part === part && part !== null; if (x.dataset.state === 'now') x.classList.toggle('open', on); else if (on || moved) { x.classList.toggle('open', on); x.firstChild.ariaExpanded = on } }) }
// A part closing above the phrase just pressed must not pull it away from the mouse: the page follows it until everything is still
const hold = (el, act) => { const top = el.getBoundingClientRect().top, t0 = performance.now(); let done = false; const free = () => { done = true }; for (const e of ['wheel', 'pointerdown', 'keydown']) addEventListener(e, free, { once: true, passive: true }); act()
  const keep = () => { if (done || !el.isConnected) return; const by = el.getBoundingClientRect().top - top; if (Math.abs(by) > .5) scrollBy({ top: by, behavior: 'instant' }); if (performance.now() - t0 < 900) requestAnimationFrame(keep) }; keep() }

const draw = () => { const P = place ? NOW[place] : L, last = PHASES[home[0]].lessons.length; line = []; page.dataset.at = L.at; page.classList.toggle('zero', !!L.zero); big.removeAttribute('data-at'); $('#begin').textContent = L.zero ? 'See the letters one by one' : 'Start with the first phrase'; const two = [P.groups, P.urgent, P.folds, P.hear].some(function deep(x) { return x && typeof x === 'object' && (Array.isArray(x.ar) || Object.values(x).some(deep)) })
  $('#lchip').textContent = place ? 'Phase 3, situations' : L.zero ? 'A reference, not a lesson' : `Phase ${home[0] + 1}, lesson ${TRIP.no(...home)}`; $('#ltitle').textContent = place ? 'Real-life situations' : L.name; $('#llead').textContent = place ? 'Pick a place, then follow it the way it happens.' : L.sub; $('#now .where').hidden = !place; $('#now .whoami').hidden = !two
  $$('.where button').forEach((b) => { b.ariaPressed = b.dataset.place === place })
  $$('#now .whoami button').forEach((b) => { b.ariaPressed = +b.dataset.her === her })
  if (L.zero) { line = ZERO.line(); list.innerHTML = ZERO.page(line) + `<button class="btn finish">${ending()}</button>`; $('.finish').onclick = finish; ZERO.wire(list, matchMedia('(prefers-reduced-motion: reduce)').matches); return }
  const fold = (id, title, note, top, qs, when) => `<div class="sos" data-fold="${id}"><button class="sos-btn" aria-expanded="false" aria-controls="${id}"><b>${title}</b><span>${note}</span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="slide" id="${id}"><div>${top}<ol>${qs.map((q) => row(Object.assign(q, { when, apart: id }))).join('')}</ol></div></div></div>`
  const main = parts() ? P.groups.map(partBox).join('') : P.groups.map(([t, qs]) => `<section><h2><svg viewBox="-14 -14 28 28" aria-hidden="true">${d(star(13), 'var(--spot)')}</svg>${t}</h2><ol>${qs.filter((q) => !q.her || her).map((q) => row(Object.assign(q, { when: t }))).join('')}</ol></section>`).join('')
  const sos = P.urgent ? fold('sos', 'Is it urgent?', 'Four phrases and the ambulance number', '<a class="btn" href="tel:123">Ambulance in Egypt: 123</a>', P.urgent, 'Urgent') : ''
  const side2 = (top) => (P.folds || []).filter((f) => !!f.top === top).map((f) => fold(f.id, f.title, f.note, `<p class="why">${f.text}</p>`, f.qs, 'Good to know')).join('')
  list.innerHTML = sos + side2(true) + main + (P.hear ? `<figure class="hear"><img src="img/p-${P.host}.webp" alt=""><div><p>You may hear</p><blockquote><b lang="ar" dir="rtl">${v(P.hear.ar)}</b><i lang="ar-Latn">${v(P.hear.fr)}</i><span>${P.hear.en}</span></blockquote></div></figure>` : '') + side2(false) + (place ? fold('fast', 'Too fast for you?', 'Your four phrases from phase 1 help here too', '', HELP, 'From phase 1') : '') + `<button class="btn finish">${ending()}</button>`
  $('.finish').onclick = () => finish(); wireParts()
  $$('.sos-btn').forEach((s) => { s.onclick = () => { s.ariaExpanded = s.closest('.sos').classList.toggle('open') } })
  $('#big .scene').innerHTML = `<i><svg viewBox="${PLACES[L.art][0]}" class="thread lit" aria-hidden="true">${PLACES[L.art][1]()}</svg></i><img src="img/p-${L.host}.webp" alt="">`
}
// The last step of a lesson goes back to the journey, where the next lock opens
const fresh = () => !place && home[0] + 1 === TRIP.open && home[1] === TRIP.n[home[0]]
const ending = (n = WALK.part) => parts() && n < WALK.parts.length ? `Answer ${WALK.parts[n].ask.length} quick questions` : walks ? `Next step: ${WALK.next()}` : place && TRIP.open === 3 && !TRIP.sits.includes(home[1]) ? 'Finish this situation' : fresh() ? 'Finish this lesson' : 'Back to my journey'
const finish = (n = WALK.part) => { if (walks) { shut(); return parts() && n < WALK.parts.length ? WALK.quiz(n) : WALK.go() } try { localStorage.removeItem('eca-here') } catch {} shut(); TRIP.finish(...home) }
// The big card: beside the list on a computer, the whole screen on a phone, so it can be shown to the other person
const quiet = () => { clearInterval(timer); VOICE.stop() }
// The phrases that belong together: one part, the whole lesson, or one box beside it
const span = () => { const q = line[at0], same = (x) => x.apart === q.apart && x.part === q.part; return [line.findIndex(same), line.findLastIndex(same)] }
// A short phrase stays as big as it can be on one line
const oneLine = (el, size) => { el.dataset.len = size; if (size !== 's' || desk.matches) return; const tall = () => el.offsetHeight > 1.8 * parseFloat(getComputedStyle(el).fontSize) * 1.45; if (tall()) el.dataset.len = 'm'; if (tall()) el.dataset.len = 'l'; if (tall()) el.dataset.len = size }
const paint = () => { const q = line[at0]; if (L.zero) return letter(q); const len = v(q.ar).replace('_', q.pick ? gap(q, 1) : '').length
  $('#big .voice').classList.toggle('mute', !VOICE.clip(v(q.ar))); $('#when').textContent = q.when; $('#ar').innerHTML = fill(q, 'ar', 1); oneLine($('#ar'), len > 22 ? 'l' : len > 13 ? 'm' : 's')
  $('#fr').innerHTML = fill(q, 'fr', 2); $('#en').textContent = fill(q, 'en', 0); $('#tip').textContent = q.tip; $('#said').textContent = ''
  const [a, z] = span(), end = !q.apart && at0 === z; $('#step').textContent = `${at0 - a + 1} of ${z - a + 1}`; $('#prev').disabled = at0 === a; $('#more').classList.toggle('end', end); $('#more').ariaLabel = end ? ending(q.part) : 'Next phrase'; $('#more').disabled = !end && at0 === z
  $('#re').innerHTML = q.re ? `<span>They may answer</span><b lang="ar" dir="rtl">${q.re[0]}</b><i lang="ar-Latn">${q.re[1]}</i><em>${q.re[2]}</em>` : ''
  $$('.row').forEach((r) => { const on = line[r.dataset.n] === q; r.ariaCurrent = on ? 'true' : null; if (on) { const t = document.createElement('template'); t.innerHTML = row(q); line.pop(); r.innerHTML = t.content.querySelector('.row').innerHTML } }) }
// The letters: one letter fills the card, with its picture and its words
const letter = (q) => { $('#big .voice').classList.add('mute'); big.dataset.at = page.dataset.at = q.at; const end = at0 === main() - 1
  $('#when').textContent = q.when; $('#ar').textContent = q.ar; $('#ar').dataset.len = 's'; $('#fr').innerHTML = q.fr; $('#en').textContent = q.name; $('#tip').textContent = q.tip; $('#said').textContent = ''; $('#re').innerHTML = ZERO.words(q)
  $('#step').textContent = end || at0 < 7 ? `${at0 + 1} of 7` : `${at0 - 6} of 21`; $('#prev').disabled = !at0; $('#more').classList.toggle('end', end); $('#more').ariaLabel = end ? 'On to the chat' : 'Next letter'; $('#more').disabled = at0 === line.length - 1
  $$('.tile').forEach((b) => { const on = +b.dataset.n === at0; b.ariaCurrent = on ? 'true' : null }) }
const chat = () => { shut(); $('#texts').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }
const tools = () => { const q = line[at0]; $('#fill').innerHTML = q.pick ? q.pick.map((o, i) => `<button aria-pressed="${i === (q.on || 0)}">${o[0]}</button>`).join('') : q.type ? `<input id="typed" maxlength="22" autocomplete="off" aria-label="${q.type}" placeholder="${q.type}" value="${q.typed || ''}">` : ''
  $$('#fill button').forEach((b, i) => { b.onclick = () => { q.on = i; $$('#fill button').forEach((x) => { x.ariaPressed = x === b }); paint() } })
  const t = $('#typed'); if (t) t.oninput = () => { q.typed = clean(t.value.trim()); paint() } }
// The whole card takes its new colour in one frame (.swap holds every fade still), so quick taps never mix two colours. The letter's small entrance waits until the taps slow down.
let posed = 0
// Where the learner stopped: a reload, a closed tab or tomorrow's visit goes back to the same phrase
const here = () => { try { return JSON.parse(localStorage.getItem('eca-here')) || {} } catch { return {} } }, mark = () => { try { localStorage.setItem('eca-here', JSON.stringify({ at: home, n: at0 })) } catch {} }
const stopped = () => { const h = here(); return h.at + '' === home + '' && h.n > base() && h.n < main() && line[h.n].part === line[base()].part ? h.n : base() }
const invite = () => { $('#begin').classList.toggle('onward', !!walks && WALK.top > 1 && !WALK.over()); if (walks && WALK.top > 1 && !WALK.over() && stopped() === base()) $('#begin').textContent = `Next step: ${WALK.next()}`; else if (parts()) $('#begin').textContent = WALK.part < WALK.parts.length ? `${stopped() > base() ? 'Continue' : 'Start'} part ${WALK.part + 1}` : stopped() > base() ? 'Continue part 1' : 'Start again from part 1'; else if (!L.zero) $('#begin').textContent = stopped() > first() ? `Continue from phrase ${stopped() - first() + 1}` : 'Start with the first phrase' }
const pose = (n) => { quiet(); at0 = n; const calm = performance.now() - posed > 420; posed = performance.now(); if (desk.matches || big.matches('.open')) big.classList.add('swap'); big.classList.remove('flip', 'fresh'); $('#flip').ariaPressed = false; paint(); tools(); fit(); if (!page.hidden) mark(); void big.offsetWidth; big.classList.remove('swap'); if (calm) big.classList.add('fresh') }
const open = (n, by) => { pose(n); if (desk.matches) return; from = by; big.classList.add('open'); big.role = 'dialog'; big.ariaModal = 'true'; side.inert = true; $('#now .bar').inert = true; document.documentElement.style.overflow = 'hidden'; $('#shut').focus({ preventScroll: true }) }
const shut = () => { if (!big.classList.contains('open')) return; quiet(); invite(); big.classList.remove('open', 'flip'); big.role = 'region'; big.ariaModal = null; for (const x of [side, $('#now .bar')]) x.inert = false; document.documentElement.style.overflow = ''; from?.isConnected && from.focus({ preventScroll: true }) }
const base = () => parts() && WALK.part < WALK.parts.length ? line.findIndex((q) => q.part === WALK.part) : first()
const first = () => line.findIndex((q) => !q.apart), main = () => line.findLastIndex((q) => !q.apart) + 1
const go = () => { draw(); const n = stopped(); at0 = n; mark(); pose(n); invite() }
// The letters sit beside the journey: home is no lesson, so nothing is counted
const letters = () => { walks = WALK.show('letters'); L = LETTERS_PAGE; home = [0, -1]; place = ''; TRIP.aside = 1; TRIP.at = 'letters'; go() }
const teach = (i, j) => { TRIP.aside = 0; L = PHASES[i].lessons[j]; home = [i, j]; TRIP.at = `${i}-${j}`; place = L.place || ''; walks = WALK.show(`${i}-${j}`); go() }

list.onclick = (e) => { const r = e.target.closest('.row,.tile'); if (!r) return; const go = () => open(+r.dataset.n, r); desk.matches && r.closest('.part') ? hold(r, go) : go() }
$$('.where button').forEach((b) => { b.onclick = () => { teach(2, PHASES[2].lessons.findIndex((x) => x.place === b.dataset.place)) } })
$$('#now .whoami button').forEach((b) => { b.onclick = () => { her = TRIP.her = +b.dataset.her; const k = at0; draw(); pose(Math.min(k, line.length - 1)); invite() } })
$('#shut').onclick = shut
$('#prev').onclick = () => pose(at0 - 1); $('#more').onclick = (e) => e.currentTarget.matches('.end') ? L.zero ? chat() : finish(line[at0].part) : pose(at0 + 1)
$('#flip').onclick = (e) => { const on = big.classList.toggle('flip'); e.currentTarget.ariaPressed = on }
$('#begin').onclick = (e) => $('#begin').textContent.startsWith('Next step') ? WALK.go() : open(L.zero ? first() : stopped(), e.currentTarget)
$('#sayit').onclick = () => { const c = VOICE.clip(v(line[at0].ar)); if (c) VOICE.play(c, $$('#big .wave i'), $('#easy').ariaPressed === 'true') }
$('#easy').onclick = (e) => { const b = e.currentTarget; b.ariaPressed = b.ariaPressed !== 'true'; $('#sayit').click() }
addEventListener('keydown', (e) => { if (page.hidden || e.target.matches('input')) return; if (e.key === 'Escape') shut(); if (e.key === 'ArrowRight' && !$('#more').matches('.end') && !$('#more').disabled) pose(at0 + 1); if (e.key === 'ArrowLeft' && !$('#prev').disabled) pose(at0 - 1) })
addEventListener('hashchange', () => { shut(); if (location.hash === '#now' && parts()) { her = TRIP.her; go(); const k = WALK.auto; WALK.auto = null; if (k != null) setTimeout(() => { const i = line.findIndex((q) => q.part === k); desk.matches ? pose(i) : open(i, $('#begin')) }) } })
desk.addEventListener('change', () => { shut(); fit() })
document.addEventListener('click', (e) => { const a = e.target.closest('a[data-lesson][href="#now"]'); if (a && !a.ariaDisabled) { her = TRIP.her; if (a.dataset.lesson === 'letters') letters(); else { TRIP.practise(); teach(...a.dataset.lesson.split('-').map(Number)) } } })
$$('.where svg').forEach((s) => { const k = s.closest('button').dataset.place; s.setAttribute('viewBox', TOKENS[k][0]); s.innerHTML = TOKENS[k][1]() })
const was = here(), wasL = was.at && !(TRIAL && was.at + '' !== '0,0') && was.at[0] < TRIP.open && (was.at[1] < 0 || PHASES[was.at[0]]?.lessons[was.at[1]])
if (location.hash === '#now' && wasL) was.at[1] < 0 ? letters() : teach(...was.at)
else { teach(TRIP.open - 1, TRIAL || PHASES[TRIP.open - 1].places ? 0 : Math.min(TRIP.n[TRIP.open - 1] || 0, PHASES[TRIP.open - 1].lessons.length - 1)); try { was.at ? localStorage.setItem('eca-here', JSON.stringify(was)) : localStorage.removeItem('eca-here') } catch {} }
}
