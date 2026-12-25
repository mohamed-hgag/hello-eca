// Mohamed's voice: the clips of lesson 1 are in voice/lesson-1, each phrase at its normal speed and a slow one. on: false brings back "coming soon" everywhere.
const VOICE = { on: true, dir: 'voice/lesson-1/', end: '.mp4',
  clips: { 'السلام عليكم': '01-salam', 'صباح الخير': '02-sabah-el-kheir', 'صباح الفل': '03-sabah-el-fol', 'مساء الخير': '04-masaa-el-kheir', 'إزيك': '05-ezzayyak', 'عامل إيه': '06-amel-eh', 'عاملة إيه': '06-her-amla-eh', 'أنا كويس وإنت': '07-ana-kwayes', 'أنا كويسة وإنت': '07-her-ana-kwayesa', 'زي الفل': '08-zay-el-fol', 'مع السلامة': '09-maa-el-salama', 'تصبح على خير': '10-tesbah-ala-kheir', 'جمعة مباركة': '11-gomaa-mobaraka', 'الحمد لله على السلامة': '12-hamdella-ala-el-salama',
    'وعليكم السلام': '01-reply', 'صباح النور': '02-reply', 'مساء النور': '04-reply', 'الحمد لله': '05-reply', 'كله تمام': '06-reply', 'الله يسلمك': '09-12-reply', 'وإنت من أهله': '10-reply' },
  tape: new Audio(), clear: null,
  clip(ar) { const n = this.on && this.clips[ar.replace(/[!؟،.]/g, '').trim()]; return n ? [n] : null },
  stop() { this.tape.onended = this.tape.onerror = null; this.tape.pause(); this.clear?.(); this.clear = null },
  // one clip or a few in a row, while the bars fill with the sound. from: a clip's name, or the learner's own recording as an address
  play(names, bars = [], slow = false, then) { this.stop(); let n = 0, frame; const t = this.tape
    const paint = () => { const k = t.duration > 0 && isFinite(t.duration) ? (n + t.currentTime / t.duration) / names.length : n / names.length; bars.forEach((b, i) => b.classList.toggle('on', i < k * bars.length)); frame = requestAnimationFrame(paint) }
    const next = () => { if (n >= names.length) { this.stop(); then?.(); return } t.src = /^blob:/.test(names[n]) ? names[n] : this.dir + names[n] + (slow ? '-slow' : '') + this.end; t.play().catch(() => {}) }
    this.clear = () => { cancelAnimationFrame(frame); bars.forEach((b) => b.classList.remove('on')) }
    t.onended = () => { n++; next() }; t.onerror = () => this.stop(); next(); paint() } }

// Answer sounds: a plucked string like a qanun and a soft tabla, made here in the browser, so there is no file to load. The learner can switch them off
const CHIME = { on: (() => { try { return localStorage.getItem('eca-sounds') !== 'off' } catch { return true } })(), box: null, made: {}, run: 0,
  set(on) { this.on = on; try { localStorage.setItem('eca-sounds', on ? 'on' : 'off') } catch {} },
  // [note in Hz, when it starts, how loud, how long it rings]. Right opens upwards like a smile. The wrong one is low, short and soft, and its last note rises a little: try once more, never a buzzer
  tunes: { pair: [[880, 0, .42, .6], [1760, .012, .1, .4]],
    right: [[587.330, 0, .42, .6], [739.990, .075, .4, .6], [880, .15, .55, 1.200], [1760, .162, .1, .7]],
    wrong: [[246.940, 0, .4, .3], [196, .14, .42, .42], [220, .32, .26, .5]],
    part: [[440, 0, .4, .6], [587.330, .11, .42, .7], [739.990, .22, .45, .8], [880, .33, .55, 1.500], [587.330, .345, .3, 1.500]],
    // a run up the strings, a small turn, then the whole chord together
    lesson: [[293.660, 0, .42, .8], [369.990, .07, .4, .8], [440, .14, .42, .8], [587.330, .21, .45, .9], [739.990, .28, .46, .9], [880, .35, .5, 1], [987.770, .56, .42, .5], [880, .7, .42, .5], [739.990, .84, .42, .5], [880, .98, .5, .7],
      [293.660, 1.260, .45, 2.200], [440, 1.275, .4, 2.200], [587.330, 1.290, .45, 2.200], [739.990, 1.305, .42, 2.200], [1174.660, 1.320, .5, 2.200]] },
  // the tabla: a round low dum and a light tak, in the everyday Egyptian beat (maqsum)
  beats: { part: [['dum', .33, .4]], lesson: [['dum', 0, .5], ['tak', .14, .26], ['tak', .42, .26], ['dum', .56, .46], ['tak', .84, .28], ['dum', 1.260, .62], ['tak', 1.400, .16]] },
  // one string: a short burst of noise that goes round and round, a little softer each time
  string(hz, ring) { const key = hz.toFixed(1) + '-' + ring; if (this.made[key]) return this.made[key]; const rate = this.box.sampleRate, n = Math.ceil(rate * (ring + .15)), b = this.box.createBuffer(1, n, rate), d = b.getChannelData(0), size = Math.round(rate / hz - .5), keep = Math.pow(.02, 1 / (hz * ring)); let seed = 7, was = 0
    for (let i = 0; i < n; i++) { if (i < size) { seed = seed * 16807 % 2147483647; const x = seed / 1073741823.500 - 1; was += (x - was) * (hz < 260 ? .3 : .45); d[i] = was } else d[i] = keep * .5 * (d[i - size] + d[Math.max(0, i - size - 1)]) }
    const end = Math.round(rate * .06); for (let i = 0; i < end; i++) d[n - 1 - i] *= i / end; let top = 0; for (const x of d) top = Math.max(top, Math.abs(x)); for (let i = 0; i < n; i++) d[i] /= top; return this.made[key] = b },
  drum(kind) { if (this.made[kind]) return this.made[kind]; const rate = this.box.sampleRate, low = kind === 'dum', long = low ? .34 : .09, n = Math.ceil(rate * long), b = this.box.createBuffer(1, n, rate), d = b.getChannelData(0); let turn = 0, seed = 11, was = 0
    for (let i = 0; i < n; i++) { const s = i / rate, fade = Math.min(1, s / .002) * Math.exp(-s / (low ? .085 : .018)) * Math.min(1, (n - i) / (rate * .01)); seed = seed * 16807 % 2147483647; const x = seed / 1073741823.500 - 1; was += (x - was) * .5
      turn += 2 * Math.PI * (low ? 92 + 70 * Math.exp(-s / .03) : 640) / rate; d[i] = fade * (low ? Math.sin(turn) + .12 * was * Math.exp(-s / .006) : .45 * Math.sin(turn) + .6 * (x - was)) }
    return this.made[kind] = b },
  // a small warm room around the strings
  room() { if (this.hall) return this.hall; const A = this.box, rate = A.sampleRate, n = Math.ceil(rate * .9), b = A.createBuffer(2, n, rate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let seed = 31 + c * 12, was = 0; for (let i = 0; i < n; i++) { seed = seed * 16807 % 2147483647; was += (seed / 1073741823.500 - 1 - was) * .28; d[i] = was * Math.exp(-i / rate / .2) } }
    const all = A.createGain(), wet = A.createConvolver(), soft = A.createGain(); all.gain.value = .42; soft.gain.value = .3; wet.buffer = b; all.connect(A.destination); all.connect(wet).connect(soft).connect(A.destination); return this.hall = all },
  // up: each right answer in a row starts a step higher, so a good run can be heard
  cast(name, at, up = 1) { const put = (buffer, when, loud) => { const s = this.box.createBufferSource(), g = this.box.createGain(); s.buffer = buffer; g.gain.value = loud; s.connect(g).connect(this.room()); s.start(at + when) }
    for (const [hz, when, loud, ring] of this.tunes[name]) put(this.string(hz * up, ring), when, loud); for (const [kind, when, loud] of this.beats[name] || []) put(this.drum(kind), when, loud) },
  play(name, wait = 0) { const up = name === 'right' ? [1, 1.125, 1.250, 1.335, 1.500][Math.min(this.run++, 4)] : 1; if (name !== 'right' && name !== 'pair') this.run = 0; if (!this.on) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return
    try { this.box ||= new A(); const go = () => this.cast(name, this.box.currentTime + wait + .02, up); this.box.state === 'suspended' ? this.box.resume().then(go, () => {}) : go() } catch {} } }
