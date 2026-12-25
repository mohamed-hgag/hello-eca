// Khayamiya drawing: every shape is a piece of cloth with a stitch line just inside its edge.
const C = { nila: '#21398a', kark: '#b9174f', saff: '#f2a93b', turq: '#17878d', cot: '#fff6ec', peach: '#f0a68a', rose: '#e07f77', wood: '#7d4229', skin: '#c88858', skin2: '#dfa579', night: '#182455', sky: '#bfe3e2', far: '#93cbcb', gal: '#7ea3dd' }
const circ = (x, y, r, q = r) => `M${x - r} ${y}a${r} ${q} 0 1 0 ${2 * r} 0a${r} ${q} 0 1 0 ${-2 * r} 0Z`
const box = (x, y, w, h, q = 0) => `M${x + q} ${y}h${w - 2 * q}q${q} 0 ${q} ${q}v${h - 2 * q}q0 ${q} ${-q} ${q}h${2 * q - w}q${-q} 0 ${-q} ${-q}v${2 * q - h}q0 ${-q} ${q} ${-q}Z`
// p: a sewn piece. k is the lesson that sews it. d: a small detail with no stitch. l: a thick line (arms, ropes).
const p = (path, c, k = 0, s = '#fff') => `<g class="p k${k}" style="--c:${c};--s:${s}"><path class="f" d="${path}"/><path class="s" d="${path}"/></g>`
const d = (path, c, k = 0) => `<path class="d k${k}" style="--c:${c}" d="${path}"/>`
const l = (path, c, w, k = 0) => `<path class="l k${k}" style="--c:${c};--w:${w}" d="${path}"/>`
const at = (x, y, s, inner, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inner}</g>`
const petals = (n, r1, r2, w) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI, f = (r, t) => `${(r * Math.cos(a + t)).toFixed(1)} ${(r * Math.sin(a + t)).toFixed(1)}`; return `M${f(r1, 0)}Q${f((r1 + r2) / 2, w)} ${f(r2, 0)}Q${f((r1 + r2) / 2, -w)} ${f(r1, 0)}Z` }).join('')
const star = (r, n = 8, q = 0.765) => 'M' + Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n - Math.PI / 2, t = i % 2 ? r * q : r; return `${(t * Math.cos(a)).toFixed(1)} ${(t * Math.sin(a)).toFixed(1)}` }).join('L') + 'Z'
const lantern = (x, y, s, c, k = 0) => at(x, y, s, l('M0 -46V-30', C.saff, 2.5, k) + p('M-13 -14Q0 -36 13 -14Z', C.saff, k) + p('M-17 -12H17L12 22H-12Z', c, k) + d('M0 -5Q9 6 0 15Q-9 6 0 -5Z', '#ffe2a0', k) + p('M-14 25H14L10 33H-10Z', C.saff, k))
const face = (y = 0) => d(circ(-8, y, 2.4) + circ(8, y, 2.4), '#2b1a2c')


const souq = () => (
  p('M26 214V92Q30 26 130 12Q230 26 234 92V214Z', C.peach, 0) + p('M62 214V112Q66 62 130 42Q194 62 198 112V214Z', C.night, 0) + [[44, 120], [216, 120], [44, 165], [216, 165]].map(([x, y]) => at(x, y, 1, p(star(9), C.turq, 1))).join('') +
  lantern(94, 118, .85, C.kark, 1) + lantern(130, 104, 1.05, C.turq, 1) + lantern(166, 118, .85, C.kark, 1) +
  [[88, C.saff], [116, C.kark], [144, C.turq], [172, C.rose]].map(([x, c]) => p(`M${x - 13} 184L${x} 158L${x + 13} 184Z`, c, 2)).join('') + p(box(66, 186, 128, 28, 4), C.wood, 3) + d(box(76, 197, 108, 5, 2), C.saff, 3)).replace(/class="(\w) k/g, 'class="$1 off k')

// Egypt in thread: only stitches on the cloth, no colour. Every landmark stands on y = 0.
// t: a sewn outline. n: a fine line inside it. k is the lesson that sews it.
const t = (path, k = 0) => `<path class="t k${k}" d="${path}"/>`
const n = (path, k = 0) => `<path class="t n k${k}" d="${path}"/>`
const giza = () =>
  t('M-152 0L-94 -78L-36 0Z', 2) + n('M-94 -78L-80 0', 2) + t('M30 0L98 -92L166 0Z', 1) + n('M98 -92L116 0', 1) +
  t('M-98 0L2 -138L102 0Z', 0) + n('M2 -138L30 0M-18 -110L-9 -103L0 -111L9 -102L20 -112', 0) +
  at(-104, 0, 1, t('M-66 0V-12H-30V-28Q-24 -44 -4 -44H40Q66 -42 70 0Z', 3) + n('M-60 -6H-24M36 0Q30 -28 54 -32', 3) + t('M-46 -22L-34 -66Q-18 -84 -2 -66L10 -22Q-2 -16 -8 -24H-28Q-34 -16 -46 -22Z', 3) + t('M-29 -60Q-18 -68 -7 -60V-42Q-18 -28 -29 -42Z', 3) + n('M-25 -53h4M-15 -53h4M-22 -41h8M-36 -50L-30 -48M-39 -38L-30 -36M0 -50L-6 -48M3 -38L-6 -36', 3))
const temple = () =>
  [-66, -33, 0, 33, 66].map((x) => t(`M${x - 7} -8V-68Q${x - 14} -76 ${x - 11} -88H${x + 11}Q${x + 14} -76 ${x + 7} -68V-8Z`) + n(`M${x - 7} -62H${x + 7}M${x} -56V-14`)).join('') +
  t(box(-82, -102, 164, 14)) + t('M-82 -102V-116H18L26 -102Z') + t(box(-90, -8, 180, 8))
const obelisk = () => t('M-9 -12L-6 -140L0 -154L6 -140L9 -12Z') + n('M-6 -140H6M-2 -122h4M-2 -106h4M-3 -90h6M-3 -74h6M-3 -58h6M-3 -42h6') + t(box(-15, -12, 30, 12))
const tower = () => {
  const half = (y) => 9 + 6 * Math.pow(Math.abs(y + 112) / 112, 1.6), rows = Array.from({ length: 9 }, (_, i) => -12 - i * 20)
  return t('M-15 -8C-10 -60 -8 -130 -14 -194H14C8 -130 10 -60 15 -8Z', 0) + n(rows.map((y) => { const a = (half(y) - 2).toFixed(1), b = (half(y - 20) - 2).toFixed(1); return `M-${a} ${y}L${b} ${y - 20}M${a} ${y}L-${b} ${y - 20}` }).join(''), 1) +
    t('M-14 -194L-22 -216H22L14 -194Z', 2) + n('M-7 -195L-11 -215M0 -195V-215M7 -195L11 -215', 2) + t(box(-18, -227, 36, 11, 2), 2) + t(box(-12, -238, 24, 11, 2), 3) + t('M-3 -238L0 -280L3 -238Z', 3) + t(box(-28, -8, 56, 8), 0) }
const minaret = (x) => at(x, 0, 1, t('M-6 0V-132H6V0Z') + t('M-6 -132L0 -170L6 -132Z') + t(box(-9, -66, 18, 6)) + t(box(-9, -110, 18, 6)) + n('M0 -170V-178'))
const citadel = () => minaret(-92) + minaret(92) +
  t('M-40 -62Q-42 -114 0 -122Q42 -114 40 -62Z') + n('M0 -122V-136M-18 -66Q-20 -104 0 -120M18 -66Q20 -104 0 -120') + t('M-78 -46Q-78 -78 -56 -80Q-34 -78 -34 -46Z') + t('M78 -46Q78 -78 56 -80Q34 -78 34 -46Z') +
  t(box(-46, -64, 92, 18)) + n([-34, -17, 0, 17, 34].map((x) => `M${x - 4} -50V-56Q${x} -61 ${x + 4} -56V-50`).join('')) + t(box(-82, -46, 164, 46)) + n([-64, -40, 40, 64].map((x) => `M${x - 8} 0V-22Q${x} -36 ${x + 8} -22V0`).join('')) + n('M-15 0V-26Q0 -42 15 -26V0')
const church = () => t('M-22 -58Q-22 -84 0 -88Q22 -84 22 -58Z') + n('M0 -88V-106M-6 -99H6') +
  [-38, 38].map((x) => at(x, 0, 1, t(box(-14, -94, 28, 94)) + t('M-14 -94Q-13 -114 0 -118Q13 -114 14 -94Z') + n('M0 -118V-138M-6 -130H6M-5 -62V-74Q0 -82 5 -74V-62ZM-5 -26V-38Q0 -46 5 -38V-26ZM-14 -52H14'))).join('') + t('M-24 0V-46L0 -66L24 -46V0Z') + n('M-8 0V-22Q0 -34 8 -22V0M0 -52V-42M-4 -48H4')
const leaf = (x, y, r) => `M0 -74Q${x * .45 - r} ${-74 + y * .9 - 14} ${x} ${-74 + y}Q${x * .45 + r} ${-74 + y * .5 + 2} 0 -74Z`
const palm = () => t('M-4 0Q2 -36 -3 -74H3Q8 -36 5 0Z') + n('M-1 -16h5M0 -32h5M0 -48h4') + [[-40, 20, 0], [40, 20, 0], [-42, -4, 0], [42, -4, 0], [-22, -28, 5], [24, -28, -5]].map((q) => t(leaf(...q))).join('')
const felucca = () => t('M2 -6L34 -112Q52 -52 46 -6Z') + n('M10 -32L45 -20M18 -60L46 -48') + t('M-6 -6L-10 -70Q-36 -34 -36 -6Z') + t('M-50 -2H56Q44 16 20 16H-20Q-42 14 -50 -2Z')
const waves = (x, w, y = 0) => n([0, 1, 2].map((r) => `M${x + r * 14} ${y + r * 9}` + 'q8 -6 16 0t16 0'.repeat(Math.round((w - r * 28) / 32))).join(''))
const ground = (a, b, y) => `<path class="t line" d="M${a} ${y}H${b}"/>`

// The foot of the page: the same landmarks in thread, and the road sews itself in front of them
const trip = (big) => {
  const W = big ? 1440 : 390, H = big ? 316 : 196
  const road = big ? [[-40, 266], [180, 278], [360, 262], [540, 278], [720, 262], [900, 278], [1080, 262], [1260, 278], [1480, 260]] : [[-20, 160], [70, 168], [150, 158], [235, 169], [320, 158], [410, 168]]
  const back = big
    ? [[192, 1, giza], [388, 1, palm], [506, .95, temple], [634, 1, obelisk], [738, .86, tower], [858, 1, () => waves(-72, 150, -2) + at(0, -14, .92, felucca())], [1032, 1, citadel], [1210, 1, church], [1350, .68, () => at(-130, -214, 1, souq())]]
    : [[74, .44, giza], [182, .5, tower], [264, .44, citadel], [350, .5, church]]
  const stops = big ? [326, 584, 684, 794, 930, 1140, 1274] : [146, 210, 316]
  const yAt = (x) => { const i = road.findIndex((q) => q[0] > x), a = road[i - 1], b = road[i], f = (x - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * (1 - Math.cos(Math.PI * f)) / 2 }
  const line = road.reduce((s, q, i) => i ? s + `C${(road[i - 1][0] + q[0]) / 2} ${road[i - 1][1]} ${(road[i - 1][0] + q[0]) / 2} ${q[1]} ${q[0]} ${q[1]}` : `M${q[0]} ${q[1]}`, '')
  const put = (x, y, s, art) => `<g class="piece" style="--i:${(x / W * 11).toFixed(1)}">${at(x, y, s, art)}</g>`
  return `<svg viewBox="0 ${big ? -36 : -14} ${W} ${H + (big ? 36 : 14)}" class="thread lit" role="img" aria-label="Egypt sewn in thread along a road: the pyramids and the Sphinx, a temple and an obelisk, the Cairo Tower, a felucca on the Nile, the Citadel, a church and a lantern shop">
${back.map(([x, s, f]) => put(x, yAt(x) - (big ? 14 : 9), s, f())).join('')}
<path class="road" pathLength="1" d="${line}" stroke-width="${big ? 18 : 11}"/><path class="road-sew" d="${line}"/>
${stops.map((x, i) => put(x, yAt(x), big ? .6 : .36, p(star(24), i % 2 ? C.kark : C.saff, 0, '#fff'))).join('')}</svg>` }

// Behind the front page: the same landmarks, large and faint. They stand on the woven edge, around the words and the phone
const horizon = (W, H, L, R, a, b, stage) => { const put = (x, s, f) => at(x.toFixed(1), H, s.toFixed(3), f())
  if (W < 1000) { const s = stage / 275, room = Math.min(a, 210); return put(room * .37, s * .96, giza) + put(W - room * .55, s, tower) }
  const z = Math.min(1.3, (H - 104) / 604), tall = Math.min(z, (a - R) * .0078) // the tower stands midway between the words and the phone
  const x = (R + a) / 2, low = Math.min(z, .92), t = x - 60 * tall - 20 - 96 * low // then the temple beside it, and the pyramids up to the temple
  return (W > 1700 ? put(W / 2 - 880, 1.4 * z, palm) + put(W / 2 + 885, 1.7 * z, church) : '') + put(b + 100 * z, 1.6 * z, citadel) + put(t - 419 * low, 1.95 * low, giza) + put(t, low, temple) + put(x, 2.12 * tall, tower) }

// Made for you if: each drawing says its card's title. The place is thread, the one thing that matters is sewn in colour.
const g = (cls, inner) => `<g class="${cls}">${inner}</g>`
const heart = (s = 1) => `M0 ${16 * s}C${-26 * s} ${-2 * s} ${-18 * s} ${-22 * s} 0 ${-9 * s}C${18 * s} ${-22 * s} ${26 * s} ${-2 * s} 0 ${16 * s}Z`
const balcony = (x, y, w) => n(`M${x} ${y}h${w}M${x + 3} ${y}v16M${x + w - 3} ${y}v16M${x} ${y + 16}h${w}` + Array.from({ length: Math.round(w / 9) - 1 }, (_, i) => `M${x + (i + 1) * 9} ${y}v16`).join(''))
const pane = (x, y, w = 16, h = 24) => n(`M${x} ${y + h}V${y + 7}Q${x + w / 2} ${y - 4} ${x + w} ${y + 7}V${y + h}ZM${x + w / 2} ${y + 2}V${y + h}`)
const block = (x) => at(x, 0, 1, t(box(-46, -150, 92, 150)) + t(box(-52, -160, 104, 10)) + pane(-34, -138) + pane(18, -138) + balcony(-40, -114, 28) + balcony(12, -114, 28) + pane(-34, -86) + pane(18, -86) + balcony(-40, -62, 28) + balcony(12, -62, 28) + n('M-14 0V-32Q0 -48 14 -32V0M0 -38V0M-36 -10V-30H-22V-10ZM22 -10V-30H36V-10Z'))
const dish = (x, y) => n(`M${x} ${y}V${y - 10}M${x - 9} ${y - 20}Q${x - 4} ${y - 6} ${x + 9} ${y - 9}ZM${x} ${y - 14}L${x + 6} ${y - 20}`)
const bag = (c) => g('bag', l('M-10 -48V-66H10V-48', C.cot, 3.5) + p(box(-21, -48, 42, 44, 7), c) + d(box(-24, -35, 48, 6), C.kark) + d(box(-24, -19, 48, 6), C.kark) + d(circ(-12, 1, 4.5) + circ(12, 1, 4.5), C.cot))
const sprig = (x, y, s) => at(x, y, s, d(star(7, 4, .3), C.saff))
const plane = () => g('plane', p('M-34 4Q-30 -7 -14 -8L30 -8Q46 -6 48 2Q46 9 30 9H-20Q-32 10 -34 4Z', C.cot, 0, C.kark) + p('M-4 2L-22 26H-10L16 3Z', C.kark) + p('M-30 -4L-42 -24H-31L-16 -7Z', C.kark) + d(circ(8, -1, 2) + circ(17, -1, 2) + circ(26, -1, 2), C.nila))
const PLACES = {
  // a Cairo street with balconies, and your suitcase at the door
  moved: ['-126 -186 262 200', () => block(-46) + dish(-74, -160) + dish(-22, -160) + at(90, 0, .98, palm()) + n('M-122 0H132') + at(37, 1, 1.12, bag(C.saff))],
  // the Nile, a felucca, and a heart above it
  love: ['-140 -152 280 188', () => waves(-128, 258, 14) + n('M-134 -10q14 -10 28 0q10 -14 26 -4M84 -8q12 -12 26 0q12 -8 22 2') + at(108, -8, .5, palm()) + at(-112, -8, .44, palm()) + g('boat', at(-14, 2, 1, p('M2 -6L34 -112Q52 -52 46 -6Z', C.cot, 0, C.nila) + p('M-6 -6L-10 -70Q-36 -34 -36 -6Z', C.saff) + t('M-50 -2H56Q44 16 20 16H-20Q-42 14 -50 -2Z'))) + g('heart', at(-52, -102, 1.25, p(heart(), '#ff5c86'))) + g('heart two', at(74, -122, .62, p(heart(), '#ff9db4')))],
  // the grammar book, and the street answering it
  formal: ['-124 -170 248 188', () => t('M0 -8Q-46 -28 -96 -10V-78Q-46 -96 0 -74Z') + t('M0 -8Q46 -28 96 -10V-78Q46 -96 0 -74Z') + n('M-82 -64Q-46 -76 -14 -62M-82 -50Q-46 -62 -14 -48M-82 -36Q-46 -48 -14 -34M14 -62Q46 -76 82 -64M14 -48Q46 -62 82 -50M14 -34Q46 -48 82 -36') + n('M-104 -4Q-50 -20 0 0Q50 -20 104 -4') + g('chat', p('M-52 -160H52Q68 -160 68 -144V-122Q68 -106 52 -106H16L2 -88L-6 -106H-52Q-68 -106 -68 -122V-144Q-68 -160 -52 -160Z', C.saff) + `<text class="word" x="0" y="-123" text-anchor="middle" direction="rtl">إزيك؟</text>`)],
  // the plane coming in over the pyramids
  visit: ['-172 -196 336 214', () => at(0, 0, .92, giza()) + `<path class="t fly" d="M-166 -128Q-96 -190 -6 -168"/>` + at(28, -160, .92, g('tilt', plane()))],
  // behind the two paths
  home: ['-330 -230 660 240', () => at(-222, 0, 1.12, block(0)) + dish(-250, -179) + at(-122, 0, .86, block(0)) + at(238, 0, 1.2, block(0)) + dish(214, -192) + at(142, 0, .9, block(0)) + at(-52, 0, 1.05, palm()) + at(62, 0, .8, citadel()) + n('M-164 -150Q-60 -118 90 -146') + [[-136, -142], [-100, -134], [-62, -130], [-22, -130], [18, -134], [56, -140]].map(([x, y], i) => d(`M${x} ${y}h16l-8 15Z`, [C.kark, C.saff, C.turq, C.cot][i % 4])).join('')],
  trip: ['-330 -230 660 240', () => at(-130, 0, 1.15, giza()) + at(150, 0, 1.05, temple()) + at(286, 0, 1.08, obelisk()) + `<path class="t fly" d="M-20 -150Q40 -206 128 -186"/>` + at(168, -178, 1, g('tilt', plane()))],
}

// Real life situations: the place in thread, and the thing you came for sewn in colour
const cab = () => p('M-118 -20V-44Q-116 -56 -100 -58L-72 -62L-46 -94Q-42 -99 -34 -99H34Q42 -99 47 -94L76 -62L104 -57Q118 -53 118 -40V-20Z', C.cot, 0, C.kark) +
  d('M-60 -62L-39 -89H-5V-62ZM4 -62V-89H32L61 -62Z', '#bfe3e2') + d(Array.from({ length: 24 }, (_, i) => box(-108 + i * 9, i % 2 ? -52 : -43, 9, 9)).join(''), C.night) + d(box(-22, -66 + 34, 14, 3, 1) + box(44, -32, 14, 3, 1), C.night) +
  p(box(-27, -121, 54, 20, 5), C.saff) + `<text class="sign" x="0" y="-106" text-anchor="middle" direction="rtl">تاكسي</text>` + [-70, 72].map((x) => d(circ(x, -18, 18), C.night) + d(circ(x, -18, 8), C.cot)).join('')
const cup = () => p('M-34 -58H34Q34 -10 12 -6H-12Q-34 -10 -34 -58Z', C.cot, 0, C.kark) + d('M-28 -52H28Q27 -42 25 -34Q0 -26 -25 -34Q-27 -42 -28 -52Z', C.wood) + l('M36 -48Q58 -50 54 -34Q50 -20 30 -24', C.cot, 7) + p('M-52 -4H52Q46 8 30 8H-30Q-46 8 -52 -4Z', C.saff)
const steam = () => n('M-14 -70q-8 -10 0 -20t0 -20M2 -70q-8 -10 0 -20t0 -20M18 -70q-8 -10 0 -20t0 -20')
const plus = () => p('M-12 -34H12V-12H34V12H12V34H-12V12H-34V-12H-12Z', C.cot, 0, C.turq)
const flask = (c) => p('M-20 0V-46Q-20 -56 -9 -59V-68H9V-59Q20 -56 20 -46V0Z', c) + p(box(-12, -80, 24, 13, 3), C.cot, 0, C.turq) + d(box(-13, -40, 26, 22, 3), C.cot) + d('M-2.500 -37h5v5h5v5h-5v5h-5v-5h-5v-5h5Z', C.turq)
const jar = (x, y, s = 1) => at(x, y, s, n('M-7 0V-18Q-7 -22 -3 -23V-27H3V-23Q7 -22 7 -18V0ZM-7 -7H7'))
const seat = (f) => `<g transform="scale(${f} 1)">${t('M-20 -46H22V-38H-20Z') + t('M-22 -100Q-16 -106 -14 -100L-12 -46H-20Z') + n('M-17 -38L-22 0M18 -38L22 0M-19 -18H20')}</g>`
const sheet = (x, w) => p(`M${x} -186H${x + w}V-160Q${x + w / 2} -146 ${x} -160Z`, C.cot, 0, C.kark)
PLACES.taxi = ['-330 -230 660 240', () => at(-262, 0, .92, block(0)) + at(-150, 0, .74, tower()) + at(-76, 0, .7, citadel()) + at(188, 0, .94, block(0)) + at(292, 0, .96, palm()) + ground(-360, 360, 0) + at(-70, 3, 1.16, cab())]
PLACES.cafe = ['-330 -230 660 240', () => t(box(-250, -186, 420, 186)) + t(box(-262, -204, 444, 20)) + [-222, -152, 92].map((x) => t(`M${x} 0V-96Q${x + 28} -138 ${x + 56} -96V0`) + n(`M${x + 28} -118V0M${x} -60H${x + 56}`)).join('') + at(-124, -140, .8, lantern(0, 0, 1, C.saff)) + at(68, -140, .8, lantern(0, 0, 1, C.turq)) + at(-190, 0, 1, seat(1)) + at(16, 0, 1, seat(-1)) + t(box(-148, -66, 122, 8, 3)) + n('M-132 -58L-112 0M-42 -58L-62 0M-118 -18H-56') + at(-87, -74, .86, cup()) + at(-87, -72, .86, steam()) + at(256, 0, 1.1, palm()) + ground(-360, 360, 0)]
PLACES.pharmacy = ['-330 -230 660 240', () => t(box(-236, -166, 400, 166)) + t(box(-248, -200, 424, 34)) + `<text class="word2" x="-36" y="-175" text-anchor="middle" direction="rtl">صيدلية</text>` + [-122, -82].map((y) => n(`M-222 ${y}H20`)).join('') + [-206, -184, -162, -140, -118, -96, -74, -52, -30, -8].map((x, i) => jar(x, -122, i % 3 ? .9 : 1.15) + jar(x, -82, i % 2 ? 1.1 : .85)).join('') + t(box(-228, -46, 256, 46)) + n('M-164 -46V0M-100 -46V0M-36 -46V0') + n('M48 0V-140H148V0M98 -140V0') + at(-92, -48, .86, flask(C.saff)) + at(-46, -48, .6, flask(C.rose)) + at(-128, -183, .34, plus()) + at(56, -183, .34, plus()) + at(262, 0, 1.05, palm()) + ground(-360, 360, 0)]
// small versions for the place buttons
const TOKENS = { taxi: ['-126 -128 252 134', cab], cafe: ['-64 -116 128 128', () => cup() + steam()], pharmacy: ['-62 -88 124 94', () => at(-28, -44, 1, p(circ(0, 0, 32), C.turq) + d('M-6 -19H6V-6H19V6H6V19H-6V6H-19V-6H-6Z', C.cot)) + at(34, 0, .98, flask(C.saff))] }
// the mosque of the citadel, for the words of faith
PLACES.faith = ['-330 -230 660 240', () => at(0, 0, 1.16, citadel()) + at(-222, 0, .96, block(0)) + at(236, 0, .96, block(0)) + at(-150, 0, .8, palm()) + at(158, 0, .8, palm()) + ground(-360, 360, 0)]

// the wall of letters, for lesson 0
PLACES.letters = ['-330 -230 660 240', () => [['أ', -250, -40], ['ب', -170, -120], ['ح', -84, -46], ['ع', 30, -118], ['ق', 176, -46], ['ص', 250, -132], ['3', -20, -30], ['7', 108, -150], ['2', -262, -160]].map(([x, a, b]) => t(box(a - 38, b - 44, 76, 76, 12)) + `<text class="glyph" x="${a}" y="${b + 10}" text-anchor="middle">${x}</text>`).join('') + ground(-360, 360, 0)]
