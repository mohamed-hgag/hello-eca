// The letters, a reference from Mohamed's own file (Ph1-L0): the 28 letters with his words, the chat numbers, and a small reading game.
// The platform always writes Arabic in plain Latin letters (Ahwa). The numbers (2ahwa) are shown only so learners recognise them in a chat.
// His file has the words in Latin letters only, so the Arabic spelling here waits for his check.
// One small sewn picture for each letter, drawn inside a 100 x 100 square
const PIC = {
  arnab: () => p('M-16 -14Q-24 -46 -12 -46Q-3 -44 -5 -18ZM5 -18Q3 -44 12 -46Q24 -46 16 -14Z', C.gal) + p(circ(0, 8, 29, 27), C.gal) + d(circ(-10, 3, 3.2) + circ(10, 3, 3.2), C.night) + d('M-5 11H5L0 17Z', C.kark) + l('M0 17V22', C.night, 2) + d(box(-5, 23, 10, 9, 2), C.cot),
  bab: () => p('M-26 42V-18Q-26 -42 0 -42Q26 -42 26 -18V42Z', C.wood, 0, C.saff) + p('M-15 34V-16Q-15 -30 0 -30Q15 -30 15 -16V34Z', C.turq) + d(circ(8, 8, 3.4), C.saff),
  toffah: () => p('M0 -16C-12 -28 -36 -20 -34 6C-32 30 -14 42 0 34C14 42 32 30 34 6C36 -20 12 -28 0 -16Z', C.kark) + l('M0 -17Q0 -30 6 -38', C.wood, 5) + p('M8 -28Q20 -42 32 -34Q24 -20 8 -28Z', C.turq),
  mosallas: () => p('M0 -36L38 32H-38Z', C.nila) + p('M0 -10L18 22H-18Z', C.saff),
  gebna: () => p('M-40 6L30 -26Q40 -12 40 6Z', C.saff) + p(box(-40, 6, 80, 28, 3), '#ffd373', 0, C.wood) + d(circ(-18, 20, 6) + circ(10, 16, 4.500) + circ(24, 25, 5), '#d98a1c'),
  helw: () => p('M-22 -6L-44 -20V20L-22 8ZM22 -6L44 -20V20L22 8Z', C.saff) + p(circ(0, 0, 25), C.kark) + l('M-12 -14Q4 0 -8 16M6 -18Q20 0 8 16', C.cot, 4),
  khokh: () => p(circ(0, 8, 33, 31), C.peach) + d('M4 -20Q-14 6 4 36Q-4 8 4 -20Z', C.kark) + p('M2 -24Q16 -44 34 -34Q24 -18 2 -24Z', C.turq),
  dawa: () => p(box(-24, -20, 48, 60, 9), C.turq) + p(box(-17, -42, 34, 17, 4), C.cot, 0, C.turq) + d(box(-17, -5, 34, 32, 4), C.cot) + d('M-4 0H4V7H11V15H4V22H-4V15H-11V7H-4Z', C.kark),
  lazeez: () => p('M-15 2L0 44L15 2Z', C.saff, 0, C.wood) + p(circ(-13, -6, 14), C.rose) + p(circ(13, -6, 14), C.cot, 0, C.kark) + p(circ(0, -25, 14), C.kark),
  roz: () => d(circ(-16, -8, 13) + circ(0, -18, 15) + circ(16, -8, 13), C.cot) + d('M-14 -14l6 -3M-2 -26l6 3M8 -12l6 -3M-4 -12l6 2', C.saff) + l('M-14 -12l7 -4M-2 -25l6 3M9 -11l7 -4M-3 -12l6 2', C.saff, 2.500) + p('M-40 -2H40Q36 34 14 38H-14Q-36 34 -40 -2Z', C.nila),
  zebda: () => p('M-44 22H44Q38 36 26 36H-26Q-38 36 -44 22Z', C.turq) + p('M-30 -10L-16 -22H34V8L22 20H-30Z', C.saff) + l('M-30 -9H20L34 -21M20 -9V20', C.wood, 2.500),
  saa: () => p(circ(0, 0, 40), C.nila) + d(circ(0, 0, 30), C.cot) + l('M0 -18V0L13 8', C.night, 5.500) + d(circ(0, -25, 2.200) + circ(0, 25, 2.200) + circ(25, 0, 2.200) + circ(-25, 0, 2.200) + circ(0, 0, 4), C.kark),
  shai: () => l('M-10 -34q-6 -7 0 -14M8 -34q-6 -7 0 -14', C.far, 3.500) + p('M-23 -26H23L17 34H-17Z', C.cot, 0, C.far) + d('M-19.500 -12H19.500L15 30H-15Z', '#a8451d') + l('M23 -14Q40 -14 36 4Q33 14 21 14', C.far, 5) + d('M-32 38H32V44H-32Z', C.saff),
  sabah: () => d(Array.from({ length: 9 }, (_, i) => { const a = Math.PI + i * Math.PI / 8, f = (r, o) => `${(r * Math.cos(a + o)).toFixed(1)} ${(16 + r * Math.sin(a + o)).toFixed(1)}`; return `M${f(32, -.11)}L${f(47, 0)}L${f(32, .11)}Z` }).join(''), C.saff) + p('M-25 16A25 25 0 0 1 25 16Z', C.saff, 0, C.wood) + p('M-44 22H44V30Q22 38 0 30T-44 30Z', C.turq),
  dalma: () => p(circ(0, 0, 42), C.night) + p('M10 -28A28 28 0 1 0 26 14A23 23 0 0 1 10 -28Z', C.saff, 0, C.wood) + d(at0star(22, -12, 6) + at0star(8, 4, 4), C.cot),
  tarabeza: () => l('M-28 -8L-34 38M28 -8L34 38', C.wood, 8) + p(box(-44, -20, 88, 14, 4), C.wood, 0, C.saff) + d('M-16 -20V-30Q-16 -36 -8 -36H0Q8 -36 8 -30V-20Z', C.turq) + l('M8 -31Q16 -31 14 -25Q12 -23 8 -24', C.turq, 3),
  zarf: () => p(box(-42, -28, 84, 58, 5), C.cot, 0, C.kark) + l('M-40 -24L0 8L40 -24', C.kark, 3.500) + d('M0 22C-14 11 -10 0 0 7C10 0 14 11 0 22Z', C.kark),
  eish: () => p(circ(0, 0, 41, 34), '#d9995a', 0, C.wood) + d(circ(-14, -10, 9, 6) + circ(12, -14, 6, 4) + circ(18, 6, 10, 7) + circ(-10, 13, 8, 5), '#b5713a') + d(circ(-26, 4, 2) + circ(2, 2, 2) + circ(4, 20, 2) + circ(-2, -22, 2), C.cot),
  ghassala: () => p(box(-34, -42, 68, 84, 7), C.cot, 0, C.gal) + d(box(-26, -35, 24, 8, 3), C.gal) + d(circ(18, -31, 4.500), C.kark) + p(circ(0, 9, 23), C.nila) + d(circ(0, 9, 16), C.sky) + d('M-16 9Q-8 2 0 9T16 9A16 16 0 0 1 -16 9Z', C.turq),
  fekra: () => p('M-12 18Q-12 8 -20 0A27 27 0 1 1 20 0Q12 8 12 18Z', C.saff, 0, C.wood) + l('M-7 16V-4L0 3L7 -4V16', C.wood, 3) + p(box(-11, 23, 22, 15, 4), C.nila),
  ahwa: () => at(-4, 26, .78, cup()) + l('M-12 -26q-6 -7 0 -14M4 -26q-6 -7 0 -14', C.wood, 3.500),
  kobbaya: () => p('M-24 -36H24L18 38H-18Z', C.sky, 0, C.nila) + d('M-20.500 -8H20.500L16 34H-16Z', C.turq) + l('M-12 -26L-10 -14', C.cot, 4),
  lamba: () => l('M0 -48V-34', C.night, 3) + p('M-34 8Q-30 -32 0 -32Q30 -32 34 8Z', C.kark) + d(circ(0, 13, 9), '#ffe2a0') + d('M-24 22L-32 42H32L24 22Z', '#ffd373'),
  mayya: () => p('M0 -42Q34 2 28 18A28 28 0 0 1 -28 18Q-34 2 0 -42Z', C.turq) + l('M-15 16Q-13 29 0 31', C.cot, 4.500),
  noss: () => p('M-44 -12H44Q40 34 0 34T-44 -12Z', '#1c7a55') + d('M-35 -9H35Q30 24 0 24T-35 -9Z', C.cot) + d('M-31 -9H31Q26 19 0 19T-31 -9Z', C.kark) + d(circ(-14, 0, 2.600, 3.600) + circ(0, 7, 2.600, 3.600) + circ(14, 0, 2.600, 3.600), C.night),
  hedoum: () => p('M-15 -34L-44 -18L-34 2L-24 -4V38H24V-4L34 2L44 -18L15 -34Q0 -20 -15 -34Z', C.nila) + l('M0 -24V38', C.saff, 3) + d(circ(6, -10, 2.500) + circ(6, 4, 2.500) + circ(6, 18, 2.500), C.saff),
  wesh: () => p(circ(0, 4, 34, 36), C.skin2, 0, C.wood) + d('M-36 0Q-38 -42 0 -42T36 0Q26 -20 8 -22Q-20 -20 -36 0Z', C.night) + d(circ(-12, 4, 3.600) + circ(12, 4, 3.600), C.night) + l('M-12 19Q0 30 12 19', C.kark, 4),
  yemeen: () => p('M-40 34V-2Q-40 -20 -22 -20H8V-38L44 -8L8 22V4H-14V34Z', C.kark) }
function at0star(x, y, r) { return 'M' + Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}` }).join('L') + 'Z' }

// letter, name, how people write it in a chat, how to make the sound, the picture, then the words. new: 1 = English has no such sound
const L0 = (ar, name, chat, tip, pic, ...words) => ({ ar, name, chat, tip, pic, words: words.map((w) => w.split('|')) })
const LETTERS = [
  L0('ا', 'alif', 'a', 'A long “aa”. At the start of a word it can carry any short vowel.', 'arnab', 'أرنب|Arnab|Rabbit', 'أنا|Ana|I, me', 'أسد|Asad|Lion', 'أيوه|Aywa|Yes'),
  L0('ب', 'baa', 'b', 'Like the b in book. Arabic has no p, so Pepsi is “Bebsi”.', 'bab', 'باب|Bab|Door', 'بنت|Bent|Girl', 'كتاب|Ketab|Book', 'بسكوت|Baskoot|Biscuits', 'كلب|Kalb|Dog', 'بكرة|Bokra|Tomorrow'),
  L0('ت', 'taa', 't', 'A light t, as in tea.', 'toffah', 'تفاح|Toffah|Apples', 'تاني|Tani|Again, other', 'تمام|Tamam|Perfect', 'تلاجة|Tallaga|Fridge', 'تونة|Tuna|Tuna'),
  L0('ث', 'thaa', 's or t', 'Formal Arabic says “th”. In Egypt it’s mostly an s, or a t.', 'mosallas', 'مثلث|Mosallas|Triangle', 'ثانية|Sanya|Second', 'مثال|Mesal|Example', 'مؤنث|Mo’annas|Feminine', 'ميراث|Meras|Legacy'),
  L0('ج', 'geem', 'g', 'Always a hard g, as in go. That is how people know you’re speaking Egyptian.', 'gebna', 'جبنة|Gebna|Cheese', 'جامد|Gamed|Great, strong', 'جداً|Geddan|Very', 'جديد|Gedid|New', 'جوه|Gowwa|Inside'),
  L0('ح', 'haa', '7', 'Breathe out from deep in your throat, as if you were warming cold glass.', 'helw', 'حلو|Helw|Sweet, beautiful', 'حالاً|Halan|Right now', 'حاجة|Haga|Thing', 'حاضر|Hader|Okay, right away', 'حر|Harr|Hot weather'),
  L0('خ', 'khaa', '5 or kh', 'The end of the Scottish “loch”.', 'khokh', 'خوخ|Khokh|Peaches', 'خلاص|Khalas|Finished, done', 'خير|Kheir|Goodness', 'خفيف|Khafif|Light', 'خردة|Khorda|Scrap'),
  L0('د', 'daal', 'd', 'Like the d in day.', 'dawa', 'دوا|Dawa|Medicine', 'دلوقتي|Delwa’ti|Now', 'دنيا|Donya|World, life', 'درس|Dars|Lesson'),
  L0('ذ', 'zaal', 'z', 'Formal Arabic says “th”, as in this. In Egypt it’s mostly a z.', 'lazeez', 'لذيذ|Lazeez|Tasty', 'ذكي|Zaki|Smart', 'كذاب|Kazzab|Liar', 'أستاذ|Ostaz|Teacher', 'ذوق|Zo’|Politeness', 'جاذبية|Gazebeya|Gravity'),
  L0('ر', 'raa', 'r', 'One quick tap of the tongue, as in the Spanish “pero”.', 'roz', 'رز|Roz|Rice', 'رايح|Rayeh|Going', 'رخيص|Rekhis|Cheap', 'راجل|Ragel|Man'),
  L0('ز', 'zein', 'z', 'Like the z in zoo.', 'zebda', 'زبدة|Zebda|Butter', 'إزيك|Ezzayyak|How are you?', 'زهقان|Zah’an|Bored', 'زعلان|Za’lan|Sad, upset', 'زيت|Zeit|Oil'),
  L0('س', 'seen', 's', 'A light s, as in see.', 'saa', 'ساعة|Sa’a|Clock, hour', 'سلام|Salam|Peace, bye', 'سهل|Sahl|Easy', 'سبعة|Sab’a|Seven', 'سوا|Sawa|Together'),
  L0('ش', 'sheen', 'sh', 'Like the sh in shop.', 'shai', 'شاي|Shai|Tea', 'شكراً|Shukran|Thank you', 'شغل|Shoghl|Work', 'شوية|Shwaya|A little', 'شاطر|Shater|Clever'),
  L0('ص', 'saad', '9 or s', 'A heavy s. Drop the back of your tongue, and the word turns deep and round.', 'sabah', 'صباح|Sabah|Morning', 'صاحبي|Sahbi|My friend', 'صعب|Sa’b|Difficult', 'صقر|Sa’r|Falcon', 'الصين|El-Seen|China'),
  L0('ض', 'daad', 'd', 'A heavy d. Arabic is called “the language of daad” after it.', 'dalma', 'ضلمة|Dalma|Dark', 'ضابط|Dabet|Police officer', 'ضيق|Dayya’|Narrow, tight', 'ضمان|Daman|Guarantee', 'ضفر|Dofr|Fingernail', 'ضرب|Darb|Hitting'),
  L0('ط', 'taa, heavy', 't or 6', 'A heavy t. Keep your mouth round and the sound deep.', 'tarabeza', 'طرابيزة|Tarabeza|Table', 'طيب|Tayyeb|Kind, okay', 'طريق|Tari’|Road', 'طازة|Taza|Fresh', 'طالب|Taleb|Student'),
  L0('ظ', 'zaa, heavy', 'z', 'A heavy z.', 'zarf', 'ظرف|Zarf|Envelope', 'محفظة|Mahfaza|Wallet', 'وظيفة|Wazifa|Job', 'ظالم|Zalem|Unfair', 'الظهر|El-Dohr|Noon'),
  L0('ع', 'ein', '3', 'A gentle squeeze in the throat, as in “aah” at the doctor. It looks like a 3 turned around.', 'eish', 'عيش|Eish|Bread', 'عارف|Aref|I know', 'عايز|Ayez|I want', 'عشان|Ashan|Because, for', 'عربية|Arabeya|Car'),
  L0('غ', 'ghein', '8 or gh', 'A soft gargle, close to the French r.', 'ghassala', 'غسالة|Ghassala|Washing machine', 'غالي|Ghali|Expensive, dear', 'غلط|Ghalat|Wrong', 'غدا|Ghada|Lunch', 'غطا|Ghata|Cover'),
  L0('ف', 'faa', 'f', 'Like the f in fun.', 'fekra', 'فكرة|Fekra|Idea', 'فين|Fein|Where', 'فلوس|Folous|Money', 'فطار|Fetar|Breakfast', 'فرصة|Forsa|Opportunity'),
  L0('ق', 'qaaf', '2', 'In Egypt it’s a tiny stop in the throat, as in the middle of “uh-oh”.', 'ahwa', 'قهوة|Ahwa|Coffee', 'قريب|Orayyeb|Near', 'قلم|Alam|Pen', 'قلب|Alb|Heart', 'قطة|Otta|Cat'),
  L0('ك', 'kaaf', 'k', 'Like the k in key.', 'kobbaya', 'كوباية|Kobbaya|Glass, cup', 'كويس|Kwayes|Good, fine', 'كفاية|Kefaya|Enough', 'كله|Kollo|Everything', 'كلام|Kalam|Talk'),
  L0('ل', 'laam', 'l', 'A light l, as in light.', 'lamba', 'لمبة|Lamba|Lamp', 'لأ|La’|No', 'لو سمحت|Law samaht|Please', 'لسه|Lessa|Not yet', 'لبس|Lebs|Clothes'),
  L0('م', 'meem', 'm', 'Like the m in moon.', 'mayya', 'مية|Mayya|Water', 'ماشي|Mashi|Okay', 'مش|Mesh|Not', 'ممكن|Momken|Possible, can I?', 'مع السلامة|Ma’a el-salama|Goodbye'),
  L0('ن', 'noon', 'n', 'Like the n in noon.', 'noss', 'نص|Noss|Half', 'النهاردة|El-naharda|Today', 'نور|Noor|Light', 'نعم|Na’am|Yes, polite', 'نفسي|Nefsi|I wish'),
  L0('ه', 'haa, light', 'h', 'The easy h of hello.', 'hedoum', 'هدوم|Hedoum|Clothes', 'هنا|Hena|Here', 'هناك|Henak|There', 'هو|Howwa|He', 'هي|Heyya|She'),
  L0('و', 'waw', 'w, o or ou', 'A w, or a long “oo”.', 'wesh', 'وش|Wesh|Face', 'و|W|And', 'وقت|Wa’t|Time', 'ورا|Wara|Behind', 'والله|Wallahi|Really, I swear'),
  L0('ي', 'yaa', 'y, i or ee', 'A y, or a long “ee”.', 'yemeen', 'يمين|Yemeen|Right', 'يلا|Yalla|Let’s go', 'يوم|Yom|Day', 'يد|Yad|Hand', 'فلسطين|Falasteen|Palestine')]
const BRIGHT = { ح: 'blue', خ: 'blue', ص: 'blue', ط: 'blue', ع: 'blue', غ: 'blue', ق: 'blue' }

// The numbers inside a chat, and what each one stands for
const DIGITS = [['2', 'أ ق', 'hamza'], ['3', 'ع', 'ein'], ['5', 'خ', 'khaa'], ['7', 'ح', 'haa'], ['8', 'غ', 'ghein'], ['9', 'ص', 'saad']]
const TEXTS = [
  ['her', 'Salamu 3alaykum! 3amel eh?', 'السلام عليكم! عامل إيه؟', 'Peace be upon you! How are you?'],
  ['him', 'El7amdulellah, tamam!', 'الحمد لله، تمام!', 'Praise be to God, I’m good!'],
  ['her', 'Teshrab 2ahwa bokra el 9ob7?', 'تشرب قهوة بكرة الصبح؟', 'Coffee tomorrow morning?'],
  ['him', 'Enshaa Allah! 5alas, bokra.', 'إن شاء الله! خلاص، بكرة.', 'God willing! Done, tomorrow.'],
  ['her', 'El 2ahwa 3alaya, mesh 8alya!', 'القهوة عليّا، مش غالية!', 'Coffee’s on me, it’s not expensive!']]
const READS = [['7elw', 'حلو', 'Sweet, nice', 'Bread'], ['3eish', 'عيش', 'Bread', 'Coffee', 1], ['2ahwa', 'قهوة', 'Coffee', 'Morning'], ['5alas', 'خلاص', 'Done, finished', 'Expensive', 1]]

// How we write each sound, then the number some people type for it
const PLAIN = { ح: 'h', خ: 'kh', ص: 's', ط: 't', ع: '’', غ: 'gh', ق: '’' }
const LATIN = (x) => { const num = x.chat.match(/\d/); return `<span>We write it</span> ${(PLAIN[x.ar] || x.chat).replace(/ or /g, ' <span>or</span> ')}${num ? `<small>In a chat: ${num[0]}</small>` : ''}` }

const ZERO = {
  // The seven new sounds come first when you step through, then the rest in order
  line: () => [...LETTERS.filter((x) => BRIGHT[x.ar]), ...LETTERS.filter((x) => !BRIGHT[x.ar])].map((x, i) => ({ ...x, en: x.name, fr: LATIN(x), when: i < 7 ? 'New sounds' : 'The rest of the 28', apart: i > 6, at: 'blue' })),
  words: (q) => { const [a, ...rest] = q.words; return `<div class="hero0"><svg viewBox="-58 -58 116 116" aria-hidden="true">${PIC[q.pic]()}</svg><p><b lang="ar" dir="rtl">${a[0]}</b><i lang="ar-Latn">${a[1]}</i><em>${a[2]}</em></p></div><ul>${rest.map((w) => `<li><i lang="ar-Latn">${w[1]}</i><b lang="ar" dir="rtl">${w[0]}</b><em>${w[2]}</em></li>`).join('')}</ul>` },
  page: (line) => `<section><h2>28 letters</h2><p class="why0">The seven bright ones have sounds that English doesn’t. Start there, and come back to the rest any time.</p>
    <div class="quilt" dir="rtl">${LETTERS.map((x) => `<button class="tile${BRIGHT[x.ar] ? ' new' : ''}"${BRIGHT[x.ar] ? ` data-at="${BRIGHT[x.ar]}"` : ''} data-n="${line.findIndex((q) => q.ar === x.ar)}" aria-label="${x.name}"><b lang="ar">${x.ar}</b><span dir="ltr">${x.name.split(',')[0]}</span></button>`).join('')}</div></section>
    <section id="texts"><h2>If someone texts you like this</h2><p class="why0">Here you always read plain Latin letters, like Ahwa. In a chat, some Egyptians put a number in place of a sound: 2ahwa. Good to recognise, no need to learn.</p>
    <div class="digits" role="group" aria-label="Pick a number to find it in the chat">${DIGITS.map(([n, ar, name]) => `<button data-d="${n}" aria-pressed="false"><b>${n}</b><span lang="ar" dir="rtl">${ar}</span><i>${name}</i></button>`).join('')}</div>
    <div class="phone">${TEXTS.map(([who, fr, ar, en]) => `<div class="text ${who}"><p lang="ar-Latn">${fr.split(' ').map((w) => `<span>${w.replace(/\d/g, (x) => `<mark data-d="${x}">${x}</mark>`)}</span>`).join(' ')}</p><div class="slide"><div><b lang="ar" dir="rtl">${ar}</b><span>${en}</span></div></div></div>`).join('')}<button class="btn line small" id="reveal" aria-pressed="false">Show what it means</button></div></section>
    <section class="reading"><h2>Can you read it?</h2><div class="read0" aria-live="polite"></div></section>`,
  wire: (list, calm) => {
    const $ = (s) => list.querySelector(s), $$ = (s) => [...list.querySelectorAll(s)]
    $$('.digits button').forEach((b) => { b.onclick = () => { const on = b.ariaPressed !== 'true'; $$('.digits button').forEach((x) => { x.ariaPressed = x === b && on }); $$('.phone mark').forEach((m) => { m.classList.toggle('lit', on && m.dataset.d === b.dataset.d) }); $('.phone').classList.toggle('dim', on) } })
    $('#reveal').onclick = (e) => { const on = $('.phone').classList.toggle('told'); $$('.text').forEach((x, i) => { x.style.setProperty('--i', i); x.classList.toggle('open', on) }); e.currentTarget.ariaPressed = on; e.currentTarget.textContent = on ? 'Hide the meaning' : 'Show what it means' }
    let n = 0, right = 0; const box = $('.read0')
    const ask = () => { const [fr, ar, ok, no, flip] = READS[n], o = [[ok, 1], [no, 0]]; if (flip) o.reverse()
      box.innerHTML = `<p class="count0">${n + 1} of ${READS.length}</p><p class="big0" lang="ar-Latn">${fr.replace(/\d/g, '<mark>$&</mark>')}</p><div class="two0">${o.map(([t, k]) => `<button class="opt" data-k="${k}">${t}</button>`).join('')}</div><p class="after0"></p>`
      if (!calm) box.animate([{ opacity: 0, translate: '18px 0' }, { opacity: 1, translate: '0 0' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' })
      box.querySelectorAll('.opt').forEach((b) => { b.onclick = () => { const ok2 = b.dataset.k === '1'; right += ok2; box.querySelectorAll('.opt').forEach((x) => { x.disabled = true; x.classList.toggle('right', x.dataset.k === '1'); x.classList.toggle('wrong', x === b && !ok2) })
        box.querySelector('.after0').innerHTML = `<b lang="ar" dir="rtl">${ar}</b><button class="btn small">${n + 1 < READS.length ? 'Next' : 'Done'}</button>`; box.querySelector('.after0 .btn').onclick = () => { n++; n < READS.length ? ask() : over() }; box.querySelector('.after0 .btn').focus({ preventScroll: true }) } }) }
    const over = () => { box.innerHTML = `<p class="big0">${right} of ${READS.length}</p><p>${right > 2 ? 'You can already read an Egyptian text.' : 'A few more looks at the numbers, and you’ll read them all.'}</p><button class="btn line small">Play again</button>`; box.querySelector('button').onclick = () => { n = right = 0; ask() } }
    ask() } }
