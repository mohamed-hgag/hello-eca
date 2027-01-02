// The journey: seven phases, their lessons and their conversations.
// Every phrase comes from Mohamed's own lessons (Phase 1: L0 to L07, Phase 2: L01 to L07, Phase 3: L01, L04, L06).
// Two forms in a list are ['man', 'woman'], when the word changes with the person who speaks or listens.
// re is the reply: what people answer, or what you answer them.
const q1 = (en, ar, fr, tip, re) => ({ en, ar, fr, tip, re })

// The letters are a reference beside the journey, not a lesson on it: nobody needs them to start speaking (sounds.js)
const LETTERS_PAGE = { zero: 1, name: 'The Arabic letters', sub: 'Open it when you’re curious, or when you forget one. You don’t need it to speak.', host: 'nour', art: 'letters', at: 'blue' }

const PHASE1 = [
  { name: 'Greetings & replies', sub: 'Say hello, and answer when they greet you.', host: 'sayed', art: 'trip', at: 'blue', groups: [
    ['When you meet', [
      q1('Hello', 'السلام عليكم', 'Assalamu alaykum', 'Word for word: peace be upon you.', ['وعليكم السلام', 'Walaykum assalam', 'Hello to you too']),
      q1('Good morning', 'صباح الخير', 'Sabaah el-kheir', 'The reply means “morning of light”.', ['صباح النور', 'Sabaah el-noor', 'Good morning to you too']),
      q1('A very good morning to you!', 'صباح الفل', 'Sabaah el-fol', 'Word for word: morning of jasmine.'),
      q1('Good evening', 'مساء الخير', 'Masaa el-kheir', 'The reply means “evening of light”.', ['مساء النور', 'Masaa el-noor', 'Good evening to you too'])]],
    ['How are you?', [
      q1('How are you?', 'إزيك؟', 'Ezzayyak?', 'Polite, and right with anyone. To a woman: Ezzayyek?', ['الحمد لله', 'Alhamdulillah', 'I’m well, thank God']),
      q1('How are you doing?', 'عامل إيه؟', 'Amel eh?', 'The way friends ask. To a woman: Amla eh?', ['كله تمام!', 'Kollo tamam!', 'Everything is great!']),
      q1('I’m good, and you?', ['أنا كويس، وإنت؟', 'أنا كويسة، وإنت؟'], ['Ana kwayes, w enta?', 'Ana kwayesa, w enta?'], 'Answer, then ask back. To a woman: w enti?'),
      q1('I’m doing great!', 'زي الفل!', 'Zay el-fol!', 'Word for word: like jasmine.')]],
    ['When you leave', [
      q1('Goodbye', 'مع السلامة', 'Ma’a el-salama', 'You can both say it.', ['أشوفك على خير', 'Ashoofak ala kheir', 'See you soon, take care']),
      q1('Good night', 'تصبح على خير', 'Tesbah ala kheir', 'Said right before sleep.', ['وإنت من أهله', 'W enta men ahlo', 'And you too'])]]],
    folds: [{ id: 'egypt', title: 'Why greetings are long here', note: 'A little culture, and two lines for special moments', text: 'In Egypt, hello is more than one word. People ask about you, then about your news, and they mean it. It’s care, not small talk.', qs: [
      q1('Have a blessed Friday', 'جمعة مباركة', 'Gom’a mobaraka', 'Friday is the day of the big prayer and of family. Say it all day long.'),
      q1('Glad you’re back safe!', 'الحمد لله على السلامة', 'Hamdella ala el-salama', 'For anyone who comes back from a trip.', ['الله يسلمك', 'Allah yesallemak', 'Thank you!'])] }],
    hear: { ar: 'صباح الفل! نورت!', fr: 'Sabaah el-fol! Nawwart!', en: 'A very good morning! You lit up the place!' } },

  { name: 'Kind words', sub: 'Thank you, please and sorry, said with warmth.', host: 'hoda', art: 'home', at: 'blue', groups: [
    ['To say thank you', [
      q1('Bless your hands', 'تسلم إيدك', 'Teslam edak', 'For someone who cooked, made coffee or fixed something. To a woman: Teslam edeki.'),
      q1('Thank you so much', 'شكراً جداً', 'Shukran geddan', 'You can end it with awi too: Shukran awi.', ['العفو، على إيه؟', 'El-afw, ala eh?', 'You’re welcome, it’s nothing']),
      q1('Thanks, I’ve troubled you', 'شكراً، تعبتك', 'Shukran, ta’abtak', 'It shows you saw their effort.'),
      q1('You lit up the place!', 'منور المكان!', 'Menawwar el-makan!', 'You’ll hear it at every door.', ['منور بوجودك', 'Menawwar be-wogodak', 'It’s lit by you'])]],
    ['To ask nicely', [
      q1('Excuse me, please', 'لو سمحت', 'Law samaht', 'Gets a waiter, a seller or a stranger to turn to you. To a woman: Law samahti.'),
      q1('Please', 'من فضلك', 'Men fadlak', 'Polite, for asking for anything.'),
      q1('Here you go, go ahead', 'اتفضل', 'Etfaddal', 'When you hand something over or offer a seat.'),
      q1('With absolute pleasure!', 'على راسي!', 'Ala rasi!', 'Word for word: on my head.')]],
    ['To say sorry', [
      q1('I’m sorry', ['آسف', 'آسفة'], ['Aasef', 'Aasfa'], 'For a real mistake.', ['ولا يهمك', 'Wala yhemmak', 'Don’t worry about it']),
      q1('Never mind, sorry', 'معلش!', 'Ma’alesh!', 'The magic word. It comforts, and it says a light sorry.'),
      q1('No problem', 'مش مشكلة', 'Mesh moshkela', 'For everyday little hitches.')]]],
    folds: [{ id: 'egypt', title: 'Polite here means a blessing', note: 'Why thank you sounds like a prayer', text: 'When an Egyptian thanks you, they often ask God to protect you. Teslam means “may you stay safe”. That is what gives your Arabic its soul.', qs: [
      q1('Bless you, my friend', 'تسلم يا غالي', 'Teslam ya ghali', 'Ghali means dear, or precious.'),
      q1('Later, God willing', 'بعدين إن شاء الله', 'Ba’den enshaa Allah', 'A soft way to put something off.')] }],
    hear: { ar: 'أهلاً بيك! اتفضل!', fr: 'Ahlan beek! Etfaddal!', en: 'Welcome! Come in!' } },

  { name: 'Words Egypt lives by', sub: 'What “enshaa Allah” and its friends mean, and when you’ll hear them.', host: 'nour', art: 'faith', at: 'blue', groups: [
    ['Every day', [
      q1('God willing', 'إن شاء الله', 'Enshaa Allah', 'You’ll hear it with every plan: “tomorrow, enshaa Allah”.'),
      q1('Praise be to God', 'الحمد لله', 'Alhamdulillah', 'The everyday answer to “how are you?”.'),
      q1('In the name of God', 'بسم الله', 'Bismillah', 'People say it before they eat, drink or start anything.'),
      q1('What God has willed', 'ما شاء الله', 'Masha’allah', 'Said when you see something beautiful.')]],
    ['When you feel something', [
      q1('Glory be to God', 'سبحان الله', 'Subhanallah', 'For wonder and surprise.'),
      q1('Oh Lord', 'يا رب', 'Ya rab', 'A hope from the heart.'),
      q1('I ask God’s forgiveness', 'أستغفر الله', 'Astaghfirullah', 'After a mistake, or when something shocks you.'),
      q1('We rely on God', 'توكلنا على الله', 'Tawakkalna ala Allah', 'Before a trip, or before work starts.')]],
    ['For other people', [
      q1('May God keep you', 'ربنا يخليك', 'Rabbena ykhallik', 'One of the most common ways to say thank you.'),
      q1('May God grant you success', 'ربنا يوفقك', 'Rabbena ywaffa’ak', 'Before an exam, an interview or a new start.'),
      q1('May God heal you', 'ربنا يشفيك', 'Rabbena yeshfik', 'To someone who is ill.')]]],
    folds: [{ id: 'akbar', title: 'What does “Allahu akbar” mean?', note: 'God is the greatest, and people say it with joy', text: 'You’ll hear it in the call to prayer, when a goal goes in, and when good news arrives. It’s joy and awe in two words.', qs: [
      q1('God is the greatest', 'الله أكبر', 'Allahu akbar', 'A phrase of joy, awe and celebration.')] },
      { id: 'egypt', top: 1, title: 'Who says these words?', note: 'Everyone, all day long', text: 'They are how Egypt talks. Muslims and Christians here use most of them in taxis, shops and phone calls. Knowing them helps you understand people and feel close to them. Saying them is always your choice.', qs: [
      q1('May God bless it', 'اللهم بارك', 'Allahomma barek', 'Said when you admire a child, a home or a car.'),
      q1('Our condolences', 'البقاء لله', 'El-baqaa lillah', 'The kind words for someone who lost a loved one.')] }],
    hear: { ar: 'ما شاء الله!', fr: 'Masha’allah!', en: 'When they hear how well you speak' } },

  { name: 'Introduce yourself', sub: 'Your name, your country and your work, in a short story.', host: 'tom', art: 'moved', at: 'blue', groups: [
    ['Who you are', [
      q1('My name is …', 'أنا اسمي …', 'Ana esmi …', 'The most direct way.'),
      q1('I’m from …', 'أنا من …', 'Ana men …', 'Works with a country or a city.'),
      q1('I’m new here', ['أنا جديد هنا', 'أنا جديدة هنا'], ['Ana gedid hena', 'Ana gedida hena'], 'Explains why you don’t know the way yet.')]],
    ['Where you live', [
      q1('I live in Maadi', ['أنا عايش في المعادي', 'أنا عايشة في المعادي'], ['Ana ayesh fel Maadi', 'Ana aysha fel Maadi'], 'Fel means “in the”. It comes before the neighbourhood.'),
      q1('I live alone', ['ساكن لوحدي', 'ساكنة لوحدي'], ['Saken lewahdi', 'Sakna lewahdi'], 'People may ask. It’s friendly.'),
      q1('My area is very quiet', 'منطقتي هادية جداً', 'Mante’ti hadya geddan', 'Hadya means calm.')]],
    ['What you do', [
      q1('I came here for work', ['أنا جاي عشان الشغل', 'أنا جاية عشان الشغل'], ['Ana gay ashan el-shoghl', 'Ana gaya ashan el-shoghl'], 'For studies, say ashan el-derasa.'),
      q1('I work from home', 'بشتغل من البيت', 'Bashtaghal men el-beit', 'Very common these days.'),
      q1('I love Egypt very much', 'بحب مصر أوي', 'Baheb Masr awi', 'Say this one, and watch them smile.')]]],
    folds: [{ id: 'egypt', title: 'They want a story, not a CV', note: 'What Egyptians hope to hear', text: 'Where are you from? What do you do? Who do you live with? Three short lines and a warm Alhamdulillah are enough.', qs: [
      q1('Praise be to God, all is well', 'الحمد لله، أموري كلها تمام', 'Alhamdulillah, omoori kollaha tamam', 'A lovely way to end your story.')] }],
    hear: { ar: 'تشرفنا!', fr: 'Tasharrafna!', en: 'Honoured to meet you!' } },

  { name: 'Rescue phrases', sub: 'When it’s too fast: slow people down, and ask again without panic.', host: 'ali', art: 'taxi', at: 'blue', groups: [
    ['Slow it down', [
      q1('A little slower', 'بالراحة شوية', 'Berraha shwaya', 'You’ll use this one every day.'),
      q1('Sorry, once more please', 'معلش، تاني لو سمحت', 'Ma’alesh, tani law samaht', 'Warm, and nobody minds.'),
      q1('Can you tell me again?', 'ممكن تقولي تاني؟', 'Momken te’olli tani?', 'To a woman: Momken te’oolili tani?')]],
    ['Ask what it means', [
      q1('I don’t understand', ['مش فاهم', 'مش فاهمة'], ['Mesh fahem', 'Mesh fahma'], 'Honest, with a smile.'),
      q1('What does this word mean?', 'يعني إيه الكلمة دي؟', 'Ya’ni eh el-kelma di?', 'Point at the word, or say it back.'),
      q1('Can you tell me in English?', 'ممكن تقولي بالإنجليزي؟', 'Momken te’olli bel-Englizi?', 'Your last card.')]],
    ['Say where you are', [
      q1('I speak a little Arabic', 'أنا بتكلم عربي شوية صغيرين', 'Ana batkallem arabi shwaya soghayyarin', 'Humble and charming. People slow down right away.'),
      q1('I’m still learning', 'أنا لسه بتعلم', 'Ana lessa bat’allem', 'It tells them you mean it.')]]],
    folds: [{ id: 'egypt', title: 'Asking again is a strength', note: 'Why you should never fake it', text: 'People love it when you ask instead of freezing. A smile and “berraha shwaya” show that you care about what they say.', qs: [] }],
    hear: { ar: 'ولا يهمك!', fr: 'Wala yhemmak!', en: 'Don’t worry at all!' } },

  { name: 'Family and friends', sub: 'Talk about the people closest to you.', host: 'hoda', art: 'love', at: 'blue', groups: [
    ['Your family', [
      q1('My father and my mother', 'والدي ووالدتي', 'Waldi w waldeti', 'Polite. At home people say baba w mama.'),
      q1('I have a brother and a sister', 'عندي أخ وأخت', 'Andi akh w okht', 'Andi means “I have”.'),
      q1('I have two brothers', 'عندي أخين', 'Andi akhein', 'Arabic has a special form for two.'),
      q1('My older sister', 'أختي الكبيرة', 'Okhti el-kebira', 'Younger is el-soghayyara.')]],
    ['Your people', [
      q1('My friend, who is like a brother', 'صاحبي اللي زي أخويا', 'Sahbi elli zay akhoya', 'It means real loyalty. Nobody says it lightly.'),
      q1('I live with my family', ['عايش مع أهلي', 'عايشة مع أهلي'], ['Ayesh ma’a ahli', 'Aysha ma’a ahli'], 'Very normal in Egypt, at any age.'),
      q1('The family house', 'بيت العيلة', 'Beit el-eila', 'Where everyone meets, often on Fridays.')]]],
    folds: [{ id: 'egypt', title: 'A blessing for every family', note: 'What to say when someone tells you about theirs', text: 'When someone names their children or parents, a blessing comes right after. It’s warm, and it’s expected.', qs: [
      q1('May God keep them for you', 'ربنا يخليهم لك', 'Rabbena ykhallihom lak', 'The classic one.'),
      q1('May God bless your family', 'ربنا يبارك في عيلتك', 'Rabbena ybarek fe eiltak', 'Good at the end of a visit.')] }],
    hear: { ar: 'عندك إخوات؟', fr: 'Andak ekhwat?', en: 'Do you have brothers or sisters?' } },

  { name: 'Yes, no, maybe', sub: 'React like people here do, and say no kindly.', host: 'nour', art: 'cafe', at: 'blue', groups: [
    ['Yes', [
      q1('Yes', 'أيوه', 'Aywa', 'The everyday yes.'),
      q1('Of course', 'طبعاً', 'Tab’an', 'Yes, with a smile in it.'),
      q1('Will do, right away', 'حاضر', 'Hader', 'Polite and respectful, for parents and elders too.'),
      q1('Okay, deal', 'ماشي', 'Mashi', 'Word for word: walking.')]],
    ['No, kindly', [
      q1('No, thank you', 'لأ، شكراً', 'La’, shukran', 'For tea, help or anything on sale.'),
      q1('Not right now', 'مش دلوقتي', 'Mesh delwa’ti', 'It leaves the door open.'),
      q1('I don’t need it', ['مش محتاج', 'مش محتاجة'], ['Mesh mehtag', 'Mesh mehtaga'], 'Direct, and still polite.')]],
    ['And everything else', [
      q1('Really?', 'بجد؟', 'Begadd?', 'Surprise or interest.'),
      q1('I’m not sure', ['مش متأكد', 'مش متأكدة'], ['Mesh mota’akked', 'Mesh mota’akkeda'], 'Better than guessing.'),
      q1('How wonderful!', 'يا سلام!', 'Ya salam!', 'For good news.')]]],
    folds: [{ id: 'egypt', title: 'It’s mostly in your tone', note: 'What “ya’niii” really says', text: 'A bare yes or no can sound cold. Add tab’an, shukran or ma’alesh. And when someone stretches “ya’niii”, they mean: not really.', qs: [
      q1('So-so, kind of', 'يعني...', 'Ya’ni...', 'Stretch it, and it’s a polite no.')] }],
    hear: { ar: 'حلو أوي!', fr: 'Helw awi!', en: 'Very nice!' } },

  { name: 'Ask your first questions', sub: 'Start a talk, and keep it going.', host: 'sayed', art: 'visit', at: 'blue', groups: [
    ['To open a talk', [
      q1('What’s your name?', 'اسمك إيه؟', 'Esmak eh?', 'The question word comes last. To a woman: Esmek eh?'),
      q1('What’s new with you?', 'أخبارك إيه؟', 'Akhbarak eh?', 'A lovely way to start with someone you know.'),
      q1('Where are you from?', 'إنت منين؟', 'Enta menen?', 'Everyone will ask you this. To a woman: Enti menen?')]],
    ['To know more', [
      q1('What do you do?', 'بتشتغل إيه؟', 'Beteshtaghal eh?', 'About work. To a woman: Beteshtaghali eh?'),
      q1('Since when are you here?', 'هنا من إمتى؟', 'Hena men emta?', 'Asked of every newcomer.'),
      q1('Do you like Egypt?', 'بتحب مصر؟', 'Bethebb Masr?', 'You’ll hear it a lot.', ['أيوه، جداً!', 'Aywa, geddan!', 'Yes, very much!'])]],
    ['To keep it going', [
      q1('And you?', 'وإنت؟', 'W enta?', 'Your best tool. It sends any question back. To a woman: W enti?')]]],
    folds: [{ id: 'egypt', title: 'Are these questions too personal?', note: 'Married? Working? Since when?', text: 'They aren’t nosy here. Asking about your life is how people show warmth. Answer as much as you like, then ask back.', qs: [
      q1('Married, or not yet?', 'متجوز ولا لسه؟', 'Metgawwez wala lessa?', '“Not yet” keeps it light. To a woman: Metgawweza wala lessa?')] }],
    hear: { ar: 'أهلاً بيك في مصر!', fr: 'Ahlan beek fe Masr!', en: 'Welcome to Egypt!' } },
]

const PHASE2 = [
  { name: 'Ask about anything', sub: 'Who, what, where, why and when.', host: 'nour', art: 'cafe', at: 'blue', groups: [
    ['Who and what', [
      q1('Who is this?', 'مين ده؟', 'Min da?', 'For a woman: Min di?'),
      q1('What is this?', 'إيه ده؟', 'Eh da?', 'Point, and ask.'),
      q1('What is this called?', 'اسمها إيه دي؟', 'Esmaha eh di?', 'Every answer is a new word for you.'),
      q1('What are you doing?', 'بتعمل إيه؟', 'Bete’mel eh?', 'Also a casual “what’s up?” To a woman: Bete’meli eh?')]],
    ['What’s going on', [
      q1('What’s it about?', 'إيه الموضوع؟', 'Eh el-mawdoo’?', 'When a talk has already started.'),
      q1('What’s the story?', 'إيه الحكاية؟', 'Eh el-hekaya?', 'When something surprises you.')]]] },
  { name: 'Numbers', sub: 'Zero to ten, the way people say them.', host: 'sayed', art: 'trip', at: 'blue', groups: [
    ['Zero to five', [
      q1('Zero', 'صفر', 'Sefr', 'You’ll use it in phone numbers.'), q1('One', 'واحد', 'Wahed', ''), q1('Two', 'اتنين', 'Etnein', ''), q1('Three', 'تلاتة', 'Talata', ''), q1('Four', 'أربعة', 'Arba’a', ''), q1('Five', 'خمسة', 'Khamsa', '')]],
    ['Six to ten', [
      q1('Six', 'ستة', 'Setta', ''), q1('Seven', 'سبعة', 'Sab’a', ''), q1('Eight', 'تمانية', 'Tamanya', ''), q1('Nine', 'تسعة', 'Tes’a', ''), q1('Ten', 'عشرة', 'Ashara', '')]]] },
  { name: 'Your work', sub: 'What you do, and how you feel about it.', host: 'tom', art: 'formal', at: 'blue', groups: [
    ['What you do', [
      q1('I work at a company', ['أنا شغال في شركة', 'أنا شغالة في شركة'], ['Ana shaghal fe sherka', 'Ana shaghala fe sherka'], 'Add its name at the end.'),
      q1('I work for myself', ['شغال لحسابي', 'شغالة لحسابي'], ['Shaghal le-hesabi', 'Shaghala le-hesabi'], 'For freelancers.')]],
    ['How it feels', [
      q1('I really love my work', 'بحب شغلي جداً', 'Baheb shoghli geddan', 'Said with pride.'),
      q1('My work is a bit tiring', 'شغلي متعب شوية', 'Shoghli mot’eb shwaya', 'For a hard week.'),
      q1('I have a lot of work these days', 'عندي شغل كتير اليومين دول', 'Andi shoghl keteer el-yomein dol', 'El-yomein dol: these days.')]]] },
  { name: 'Out with friends', sub: 'Meet again, make a plan, and joke a little.', host: 'ali', art: 'love', at: 'blue', groups: [
    ['When you meet again', [
      q1('Long time no see!', 'فينك من زمان؟', 'Fenak men zaman?', 'Word for word: where have you been?'),
      q1('Glad to see you', ['مبسوط أشوفك', 'مبسوطة أشوفك'], ['Mabsoot ashoofak', 'Mabsoota ashoofak'], 'Warm and real.'),
      q1('Anything new?', 'في جديد؟', 'Fe gedid?', 'Quick and casual.')]],
    ['When you make a plan', [
      q1('Are you free today?', 'فاضي النهاردة؟', 'Fadi el-naharda?', 'Ask it before you suggest a coffee. To a woman: Fadya?', ['فكرة حلوة أوي!', 'Fekra helwa awi!', 'Great idea!'])]]] },
  { name: 'Weather and mood', sub: 'Hot, cold, and how you feel today.', host: 'hoda', art: 'home', at: 'blue', groups: [
    ['The weather', [
      q1('How’s the weather today?', 'الجو عامل إيه النهاردة؟', 'El-gaw amel eh el-naharda?', 'El-gaw is the weather, and the vibe.'),
      q1('It’s mild and nice', 'الجو معتدل وحلو', 'El-gaw mo’tadel w helw', 'For spring and autumn.'),
      q1('It’s very hot', 'الجو حر أوي', 'El-gaw harr awi', 'You’ll need this one in August.'),
      q1('It’s a bit cold', 'الجو برد شوية', 'El-gaw bard shwaya', 'For winter mornings.')]],
    ['In any weather', [
      q1('Praise God, whatever comes', 'الحمد لله على كل حال', 'Alhamdulillah ala kol hal', 'A calm answer to anything.')]]] },
  { name: 'Your day', sub: 'What you do from morning to night.', host: 'nour', art: 'moved', at: 'blue', groups: [
    ['Morning', [
      q1('I wake up early every day', 'بصحى بدري كل يوم', 'Bas-ha badri kol yom', 'Kol yom: every day.'),
      q1('I drink coffee in the morning', 'بشرب قهوة الصبح', 'Bashrab ahwa el-sobh', 'For tea, say shay.')]],
    ['Later on', [
      q1('I study Arabic every day', 'بذاكر عربي كل يوم', 'Bazaker arabi kol yom', 'And now it’s true.'),
      q1('I go out with my friends', 'بخرج مع صحابي', 'Bakhrog ma’a sohabi', 'Often on Thursday night.'),
      q1('I come home at night', 'برجع البيت بالليل', 'Barga’ el-beit bel-leil', 'Leil is night.'),
      q1('I read before I sleep', 'بقرأ قبل ما أنام', 'Ba’ra abl ma anam', 'Abl ma: before.')]]] },
]

// The conversation at the end of a phase. It covers every lesson, and it is also the way to skip ahead.
// do: what happens. say: what the other person says. ok is the best reply, no the other two, from: the lesson that teaches it.
const TEST1 = { host: 'sayed', who: 'Hag Sayed', where: 'at his ful cart', need: 10, turns: [
  { say: ['السلام عليكم!', 'Assalamu alaykum!', 'Peace be upon you!'], ok: ['وعليكم السلام', 'Walaykum assalam', 'And peace upon you'], no: [['مع السلامة', 'Ma’a el-salama'], ['جمعة مباركة', 'Gom’a mobaraka']], from: 0 },
  { say: [['إزيك؟ عامل إيه؟', 'إزيك؟ عاملة إيه؟'], ['Ezzayyak? Amel eh?', 'Ezzayyek? Amla eh?'], 'How are you doing?'], ok: ['الحمد لله، كله تمام', 'Alhamdulillah, kollo tamam', 'Praise be to God, all is great'], no: [['تصبح على خير', 'Tesbah ala kheir'], ['العفو، على إيه؟', 'El-afw, ala eh?']], from: 0 },
  { do: 'He hands you a hot plate of ful.', say: [['اتفضل!', 'اتفضلي!'], ['Etfaddal!', 'Etfaddali!'], 'Here you go!'], ok: ['تسلم إيدك', 'Teslam edak', 'Bless your hands'], no: [['يا ساتر', 'Ya satir'], ['ولا يهمك', 'Wala yhemmak']], from: 1 },
  { do: 'Before the first bite, people around you say two words. Which ones?', ok: ['بسم الله', 'Bismillah', 'In the name of God'], no: [['البقاء لله', 'El-baqaa lillah'], ['ربنا يشفيك', 'Rabbena yeshfik']], from: 2 },
  { say: ['اسمك إيه؟', ['Esmak eh?', 'Esmek eh?'], 'What’s your name?'], ok: [['أنا اسمي ميلاد', 'أنا اسمي نادية'], ['Ana esmi Meelad', 'Ana esmi Nadia'], 'My name is …'], no: [['أنا من كندا', 'Ana men Canada'], ['عندي أخين', 'Andi akhein']], from: 3 },
  { say: [['إنت منين؟', 'إنتي منين؟'], ['Enta menen?', 'Enti menen?'], 'Where are you from?'], ok: ['أنا من كندا', 'Ana men Canada', 'I’m from Canada'], no: [['بشتغل من البيت', 'Bashtaghal men el-beit'], [['ساكن لوحدي', 'ساكنة لوحدي'], ['Saken lewahdi', 'Sakna lewahdi']]], from: 3 },
  { do: 'Now send the question back to him.', ok: ['وإنت؟', 'W enta?', 'And you?'], no: [['بجد؟', 'Begadd?'], ['يعني إيه؟', 'Ya’ni eh?']], from: 7 },
  { do: 'He answers with a long line, very fast. You miss it.', ok: ['معلش، تاني لو سمحت', 'Ma’alesh, tani law samaht', 'Sorry, once more please'], no: [['حاضر', 'Hader'], ['ربنا يوفقك', 'Rabbena ywaffa’ak']], from: 4 },
  { say: ['عندك إخوات؟', ['Andak ekhwat?', 'Andek ekhwat?'], 'Do you have brothers or sisters?'], ok: ['أيوه، عندي أخ وأخت', 'Aywa, andi akh w okht', 'Yes, a brother and a sister'], no: [['أيوه، بحب مصر أوي', 'Aywa, baheb Masr awi'], ['منطقتي هادية جداً', 'Mante’ti hadya geddan']], from: 5 },
  { do: 'He shows you a photo of his little grandson. What do Egyptians say here?', say: ['ده حفيدي', 'Da hafidi', 'This is my grandson'], ok: ['ما شاء الله!', 'Masha’allah!', 'What God has willed'], no: [['أستغفر الله', 'Astaghfirullah'], ['معلش!', 'Ma’alesh!']], from: 2 },
  { do: 'He offers you a second plate. You’re full.', ok: ['لأ، شكراً', 'La’, shukran', 'No, thank you'], no: [['أيوه', 'Aywa'], ['آه، طبعاً', 'Ah, tab’an']], from: 6 },
  { do: 'You get up to go.', say: ['مع السلامة!', 'Ma’a el-salama!', 'Goodbye!'], ok: ['مع السلامة', 'Ma’a el-salama', 'Goodbye'], no: [['صباح الفل', 'Sabaah el-fol'], ['اسمك إيه؟', 'Esmak eh?']], from: 0 }] }

const TEST2 = { host: 'nour', who: 'Nour', where: 'at the café', need: 8, turns: [
  { say: ['فينك من زمان؟', ['Fenak men zaman?', 'Fenek men zaman?'], 'Long time no see!'], ok: ['عندي شغل كتير اليومين دول', 'Andi shoghl keteer el-yomein dol', 'I have a lot of work these days'], no: [['الجو برد شوية', 'El-gaw bard shwaya'], ['خمسة', 'Khamsa']], from: 3 },
  { say: [['بتشتغل إيه؟', 'بتشتغلي إيه؟'], ['Beteshtaghal eh?', 'Beteshtaghali eh?'], 'What do you do?'], ok: [['أنا شغال في شركة', 'أنا شغالة في شركة'], ['Ana shaghal fe sherka', 'Ana shaghala fe sherka'], 'I work at a company'], no: [['بصحى بدري كل يوم', 'Bas-ha badri kol yom'], ['الجو حر أوي', 'El-gaw harr awi']], from: 2 },
  { say: [['مبسوط في شغلك؟', 'مبسوطة في شغلك؟'], ['Mabsoot fe shoghlak?', 'Mabsoota fe shoghlek?'], 'Are you happy with your job?'], ok: ['بحب شغلي جداً', 'Baheb shoghli geddan', 'I really love my work'], no: [['برجع البيت بالليل', 'Barga’ el-beit bel-leil'], ['مين ده؟', 'Min da?']], from: 2 },
  { say: ['الجو عامل إيه النهاردة؟', 'El-gaw amel eh el-naharda?', 'How’s the weather today?'], ok: ['الجو معتدل وحلو', 'El-gaw mo’tadel w helw', 'It’s mild and nice'], no: [['بذاكر عربي كل يوم', 'Bazaker arabi kol yom'], ['في جديد؟', 'Fe gedid?']], from: 4 },
  { do: 'She asks when you wake up.', ok: ['بصحى بدري كل يوم', 'Bas-ha badri kol yom', 'I wake up early every day'], no: [['برجع البيت بالليل', 'Barga’ el-beit bel-leil'], ['بقرأ قبل ما أنام', 'Ba’ra abl ma anam']], from: 5 },
  { do: 'You hear friends laughing, and you missed the reason.', ok: ['إيه الحكاية؟', 'Eh el-hekaya?', 'What’s the story?'], no: [['مين معاك؟', 'Min ma’ak?'], ['الجو برد شوية', 'El-gaw bard shwaya']], from: 0 },
  { do: 'A drink on the next table looks new to you. Ask for its name.', ok: ['اسمها إيه دي؟', 'Esmaha eh di?', 'What is this called?'], no: [['فينك من زمان؟', 'Fenek men zaman?'], ['بتعملي إيه؟', 'Bete’meli eh?']], from: 0 },
  { do: 'The waiter asks how many cups. You want two.', ok: ['اتنين', 'Etnein', 'Two'], no: [['تمانية', 'Tamanya'], ['تلاتة', 'Talata']], from: 1 },
  { say: [['فاضي النهاردة؟ نشرب قهوة؟', 'فاضية النهاردة؟ نشرب قهوة؟'], ['Fadi el-naharda? Neshrab ahwa?', 'Fadya el-naharda? Neshrab ahwa?'], 'Free today? Shall we have a coffee?'], ok: ['فكرة حلوة أوي!', 'Fekra helwa awi!', 'Great idea!'], no: [['إيه ده؟', 'Eh da?'], ['شغلي متعب شوية', 'Shoghli mot’eb shwaya']], from: 3 },
  { do: 'You are happy that you met her today.', ok: [['مبسوط أشوفك', 'مبسوطة أشوفك'], ['Mabsoot ashoofek', 'Mabsoota ashoofek'], 'Glad to see you'], no: [['إيه الموضوع؟', 'Eh el-mawdoo’?'], [['شغال لحسابي', 'شغالة لحسابي'], ['Shaghal le-hesabi', 'Shaghala le-hesabi']]], from: 3 }] }

// line: the one sentence that a locked phase lets you see
const PHASES = [
  { name: 'Survival basics', what: 'Greet people, introduce yourself, and ask people to say it again.', line: ['معلش، تاني لو سمحت', 'Ma’alesh, tani law samaht', 'Sorry, once more please'], hue: 'navy', mark: 'giza', lessons: PHASE1, test: TEST1 },
  { name: 'Core conversations', what: 'Talk about your day, your work and your friends.', line: ['فينك من زمان؟', 'Fenak men zaman?', 'Long time no see!'], hue: 'navy', mark: 'tower', lessons: PHASE2, test: TEST2 },
  { name: 'Real-life situations', what: 'Order food, bargain, take a taxi and book an appointment.', line: ['إيه أحسن أكل عندكم؟', 'Eh ahsan akl andokom?', 'What’s your best dish?'], hue: 'navy', mark: 'souq', places: 1, lessons: [
    { place: 'taxi', name: 'In a taxi', sub: 'The meter, the AC, and “stop here, please”.', host: 'ali', art: 'taxi', at: 'taxi' },
    { place: 'cafe', name: 'At a café', sub: 'Coffee the way you like it, Wi-Fi and the bill.', host: 'nour', art: 'cafe', at: 'cafe' },
    { place: 'pharmacy', name: 'At the pharmacy', sub: 'What hurts, what you need, and how to take it.', host: 'pharmacist', art: 'pharmacy', at: 'pharmacy' }] },
  { name: 'Social talk', what: 'Say what you think, and disagree like a friend.', line: ['أنا شايف العكس', 'Ana shayef el-aks', 'I see it the other way'], hue: 'navy', mark: 'felucca' },
  { name: 'Effective communication', what: 'Tell a story, react, and keep the conversation going.', line: ['بص يا سيدي', 'Boss ya sidi', 'So, here’s what happened'], hue: 'navy', mark: 'temple' },
  { name: 'Work talk', what: 'Introduce yourself in a meeting and ask clear questions.', line: ['ممكن توضّح أكتر؟', 'Momken tewaddah aktar?', 'Could you explain a bit more?'], hue: 'navy', mark: 'citadel' },
  { name: 'Advanced communication', what: 'Talk freely for ten minutes, with everyday idioms.', line: ['كبّر دماغك', 'Kabbar demaghak', 'Don’t let it bother you'], hue: 'navy', mark: 'palm' },
]
