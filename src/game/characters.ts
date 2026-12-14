import { CharacterDef, CharacterId, SpeechLine } from './types';

export const CHARACTERS: CharacterDef[] = [
  {
    id: 'shamim',
    name: 'SHAMIM BHAI',
    nameBn: 'শামীম ভাই',
    priceTag: 'SHAMIM BHAI - ৳৯৯ ONLY',
    roleTitle: 'JHOLA INTELLECTUAL',
    defaultMood: 'suspicious',
    moodSticker: 'SUSPICIOUS',
    petClusters: ['ideas'],
    petTopicIds: ['id_mag', 'id_poet', 'id_city', 'id_news', 'no_band', 'no_cassette'],
    assetId: 'char_shamim',
    talkAssetId: 'char_shamim_talk',
    annoyedAssetId: 'char_shamim_annoyed',
    seedOffset: 101,
  },
  {
    id: 'kabir',
    name: 'KABIR CHACHA',
    nameBn: 'কবির চাচা',
    priceTag: 'KABIR CHACHA - ৳১২০ ONLY',
    roleTitle: 'CRICKET UNCLE',
    defaultMood: 'excited',
    moodSticker: 'EXCITED',
    petClusters: ['cricket'],
    petTopicIds: ['cr_squad', 'cr_umpire', 'cr_1997', 'cr_spin', 'cr_bpl', 'cr_radio'],
    assetId: 'char_kabir',
    talkAssetId: 'char_kabir_talk',
    annoyedAssetId: 'char_kabir_annoyed',
    seedOffset: 202,
  },
  {
    id: 'rahim',
    name: 'RAHIM SIR',
    nameBn: 'রহিম স্যার',
    priceTag: 'RAHIM SIR - ৳৭৫ ONLY',
    roleTitle: 'RETIRED CLERK & TEACHER',
    defaultMood: 'nostalgic',
    moodSticker: 'NOSTALGIC',
    petClusters: ['nostalgia'],
    petTopicIds: ['id_pension', 'no_btv', 'no_exam', 'no_load', 'no_dd'],
    assetId: 'char_rahim',
    talkAssetId: 'char_rahim_talk',
    annoyedAssetId: 'char_rahim_annoyed',
    seedOffset: 303,
  },
  {
    id: 'dulal',
    name: 'DULAL MAMA',
    nameBn: 'দুলাল মামা',
    priceTag: 'DULAL MAMA - ৳৫০ ONLY',
    roleTitle: 'THE RUMOUR MAN',
    defaultMood: 'grumpy',
    moodSticker: 'GRUMPY',
    petClusters: ['gossip', 'food'],
    petTopicIds: [
      'go_mama',
      'go_bhabhi',
      'go_biye',
      'go_rent',
      'go_jam',
      'fd_cha',
      'fd_singara',
      'fd_ilish',
      'fd_biryani',
      'fd_bazar',
      'fd_biscuit',
    ],
    assetId: 'char_dulal',
    talkAssetId: 'char_dulal_talk',
    annoyedAssetId: 'char_dulal_annoyed',
    seedOffset: 404,
  },
];

export const CHARACTER_MAP: Record<CharacterId, CharacterDef> = Object.fromEntries(
  CHARACTERS.map((c) => [c.id, c])
) as Record<CharacterId, CharacterDef>;

export const NUDGE_INTERJECTIONS: { bn: string; en: string }[] = [
  { bn: 'আর বলিস না!', en: "Don't even start!" },
  { bn: 'তারপর কী হলো?', en: 'And then what?' },
  { bn: 'আরেক কাপ চা দে!', en: 'One more cup of tea!' },
  { bn: 'এটা একদম ঠিক না!', en: 'That is just wrong!' },
  { bn: 'শোনেন ভাই, আসল কথা—', en: 'Listen, the real story—' },
  { bn: 'ওই দিকটা দেখছেন?', en: 'Look at it this way!' },
];

export const DIALOGUE_LINES: Record<CharacterId, Record<string, SpeechLine[]>> = {
  shamim: {
    cr_squad: [
      { bn: 'দলটা তো কর্পোরেট সিন্ডিকেটের হাতে চলে গেছে মিয়া।', en: 'The whole squad is run by corporate syndicates now.' },
      { bn: 'প্লেয়াররা এখন বিজ্ঞাপনেই বেশি ফোকাস করে!', en: 'Players care more about commercials than form!' },
    ],
    cr_umpire: [
      { bn: 'থার্ড আম্পায়ারের অ্যাঙ্গেলটাই তো পুরো বায়াসড ছিল!', en: 'Even the third umpire camera angle was biased!' },
      { bn: 'এই ডিসিশনটা সিস্টেমের ভেতরের পচন দেখায়।', en: 'That call proves the whole system is rigged.' },
    ],
    cr_1997: [
      { bn: '৯৭-এর জয়টা ছিল মধ্যবিত্তের সাংস্কৃতিক রেনেসাঁ!', en: 'The 97 win was a middle-class cultural renaissance!' },
      { bn: 'সেই আকরাম খানের ইনিংসে একটা বিপ্লবী মেজাজ ছিল।', en: 'Akram Khan played with pure revolutionary grit.' },
    ],
    cr_spin: [
      { bn: 'স্পিনারদের খেলাটা আসলে ধৈর্যের দর্শন, ভাই।', en: 'Spin bowling is basically a philosophy of patience.' },
    ],
    cr_bpl: [
      { bn: 'বিপিএল হলো চাকচিক্য আর পুঁজির সস্তা সার্কাস!', en: 'BPL is just a loud circus of flashy capital!' },
    ],
    cr_radio: [
      { bn: 'রেডিওর সেই ধারাভাষ্যে একটা কবিতার ছন্দ ছিল।', en: 'Old radio commentary had the cadence of poetry.' },
    ],
    no_btv: [
      { bn: 'হুমায়ূন আহমেদের নাটকের সেই মেটাফর এখন আর নাই।', en: 'Nobody writes metaphors like old Humayun dramas now.' },
    ],
    no_band: [
      { bn: 'নব্বইয়ের রক ব্যান্ডগুলোই ছিল আসল প্রতিবাদী কণ্ঠ!', en: '90s rock bands were the real voice of dissent!' },
      { bn: 'মাকসুদ আর আইয়ুব বাচ্চুর গিটার শুনলেই গায়ে কাঁটা দিত।', en: 'One guitar riff from those bands gave instant goosebumps.' },
    ],
    no_load: [
      { bn: 'লোডশেডিংয়ে হারিকেন জ্বালিয়ে আমরা জীবনানন্দ পড়তাম।', en: 'During blackouts we read Jibanananda by hurricane lamp.' },
    ],
    no_exam: [
      { bn: 'মুখস্থ বিদ্যা দিয়ে কি কখনো মৌলিক চিন্তা তৈরি হয়?', en: 'Does rote memorization ever build original thought?' },
    ],
    no_cassette: [
      { bn: 'পেন্সিল দিয়ে ফিতা ঘুরিয়ে ঠিক করার ফিলটাই আলাদা!', en: 'Rewinding tape with a pencil had its own soulful ritual!' },
      { bn: 'নীলক্ষেত থেকে ডাবিং করা ক্যাসেট কিনতাম পকেটমানি বাঁচিয়ে।', en: 'Used to save pocket money for dubbed cassettes at Nilkhet.' },
    ],
    no_dd: [
      { bn: 'রবিবারের দুপুরের সিনেমায় পুরো পাড়া চুপ হয়ে যেত।', en: 'Sunday matinee films made the whole lane fall silent.' },
    ],
    fd_cha: [
      { bn: 'চায়ের দাম বাড়ছে, অথচ কাপে চায়ের চেয়ে ফেনা বেশি!', en: 'Tea prices keep climbing while the cup is half foam!' },
    ],
    fd_singara: [
      { bn: 'সিঙ্গারার আলুতে এখন পেঁয়াজের বদলে শুধু ময়দা দেয়।', en: 'Singaras these days are all dough and no soul.' },
    ],
    fd_ilish: [
      { bn: 'ইলিশ তো এখন মধ্যবিত্তের নাগালের বাইরে, খালি ছবি দেখি।', en: 'Hilsa is a museum piece for the middle class now.' },
    ],
    fd_biryani: [
      { bn: 'পুরান ঢাকার তেহারির ঘ্রাণটাই আসল ঐতিহ্য, কাচ্চি তো হাইপ।', en: 'Old Dhaka tehari is real heritage; kacchi is overhyped.' },
    ],
    fd_bazar: [
      { bn: 'বাজারের সিন্ডিকেট না ভাঙলে কবিতা লিখে পেট ভরবে না।', en: 'Poetry cannot feed anyone until bazar cartels break.' },
    ],
    fd_biscuit: [
      { bn: 'চায়ে ডুবানো বিস্কুট ভেঙে যাওয়ার দুঃখটা বড়ই অস্তিত্ববাদী।', en: 'A biscuit sinking into tea is pure existential tragedy.' },
    ],
    go_mama: [
      { bn: 'সবাই খালি অমুক মামার রেফারেন্সে চাকরি খোঁজে!', en: 'Everyone just hunts jobs using some uncle’s clout!' },
    ],
    go_bhabhi: [
      { bn: 'পাশের ফ্ল্যাটের গসিপটাই এখন শহরের একমাত্র গণমাধ্যম।', en: 'Apartment corridor gossip is the only honest news left.' },
    ],
    go_biye: [
      { bn: 'বিয়েবাড়ির লাইটিংয়ে যত খরচ, তার দশ ভাগের এক ভাগ বইয়ে দেয় না।', en: 'They spend lakhs on wedding lights and zero on books.' },
    ],
    go_rent: [
      { bn: 'বাড়িভাড়া যা বাড়ছে, ঝোলা কাঁধে ফুটপাতেই নামতে হবে!', en: 'At this rent, I will soon live out of my jhola bag!' },
    ],
    go_jam: [
      { bn: 'জ্যামে বসে বসেই তো মানুষের অর্ধেক যৌবন শেষ হয়ে গেল।', en: 'Half our youth just evaporates stuck in Dhaka traffic.' },
    ],
    id_mag: [
      { bn: 'লিটল ম্যাগাজিনের প্রচ্ছদটা এবার ছাপাখানায় দারুণ উঠেছে!', en: 'Our new little magazine cover came off the press sharp!' },
      { bn: 'সাহিত্য বাজারের পণ্য না—এটা কটা মানুষ বোঝে?', en: 'Literature is not a commodity—who even gets that now?' },
    ],
    id_pension: [
      { bn: 'লাল ফিতার দৌরাত্ম্যে মানুষের পুরো জীবনটা ফাইলবন্দি।', en: 'Red tape traps an entire lifetime inside dusty folders.' },
    ],
    id_city: [
      { bn: 'ফুটপাতগুলো হকার আর মোটরসাইকেলের দখলে—হাঁটব কোথায়?', en: 'Footpaths are taken over by bikes—where do walkers go?' },
      { bn: 'একটা শহরের চরিত্র বোঝা যায় তার ফুটপাত দেখে।', en: 'You judge a city by how it treats its sidewalks.' },
    ],
    id_poet: [
      { bn: 'গদ্যের ভেতরেই আসল রাজনীতি লুকিয়ে থাকে, ছন্দে না।', en: 'Sharp prose hides real politics far better than rhyme.' },
      { bn: 'এখন তো ফেসবুকের দুই লাইন স্ট্যাটাসেই সবাই কবি!', en: 'Now every two-line status update thinks it is poetry!' },
    ],
    id_news: [
      { bn: 'কাগজের প্রথম পাতা পড়লেই বোঝা যায় আজ হাওয়া কোন দিকে।', en: 'One glance at the front page tells which way the wind blows.' },
      { bn: 'সম্পাদকীয় পাতা ছাড়া আর কিছু পড়ার মতো থাকে না।', en: 'Only the editorial column is worth reading anymore.' },
    ],
  },

  kabir: {
    cr_squad: [
      { bn: 'চার নম্বর পজিশনে অ্যাটাকিং ব্যাটার না নিলে ম্যাচ বাঁচবে না!', en: 'Without an attacking number four, we cannot save this match!' },
      { bn: 'ওপেনিং জুটিটা দাঁড়াতেই পারছে না, ভাই!', en: 'The opening pair just cannot stay at the crease!' },
    ],
    cr_umpire: [
      { bn: 'অফ-স্টাম্পের এত বাইরে বল, তবু আঙুল তুলে দিল রে ভাই!', en: 'Ball pitched miles outside off, still raised the finger!' },
      { bn: 'ডিআরএস-এও যদি এমন ভুল হয়, খেলা দেখে লাভ কী!', en: 'If DRS gets it wrong too, what is the point!' },
    ],
    cr_1997: [
      { bn: 'কুয়ালালামপুরের সেই বৃষ্টিভেজা ফাইনাল আজও চোখে ভাসে!', en: 'That rain-soaked Kuala Lumpur final still shines in my eyes!' },
      { bn: 'শেষ বলে হাসিবুল যখন দৌড় দিল, পুরো দেশ লাফিয়ে উঠেছিল!', en: 'When Hasibul ran that final leg-bye, the whole nation jumped!' },
    ],
    cr_spin: [
      { bn: 'বাঁহাতি স্পিনের ফ্লাইট আর টার্ন না থাকলে মজা কোথায়?', en: 'Without left-arm spin flight and turn, where is the thrill?' },
      { bn: 'মিরপুরের পিচে স্পিনাররা তো একাই ম্যাচ ঘুরিয়ে দেয়!', en: 'On Mirpur tracks, spinners flip games single-handedly!' },
    ],
    cr_bpl: [
      { bn: 'বিপিএলের শেষ ওভারের সাসপেন্স দেখলে প্রেসার বেড়ে যায়!', en: 'Last-over BPL drama sends my blood pressure sky high!' },
      { bn: 'দেশি তরুণ ফাস্ট বোলারগুলো দারুণ ইয়র্কার দিচ্ছে এবার!', en: 'Young local pacers are nailing deadly yorkers this season!' },
    ],
    cr_radio: [
      { bn: 'কানে ট্রানজিস্টর চেপে কমেন্ট্রি শোনার উত্তেজনাই ছিল আলাদা!', en: 'Pressing a transistor radio to your ear was pure electricity!' },
      { bn: 'বল ব্যাটে লাগার আওয়াজটা রেডিওতেই সবচেয়ে জোরালো শোনা যেত!', en: 'The crack of bat on ball sounded loudest on AM radio!' },
    ],
    no_btv: [
      { bn: 'খেলার হাইলাইটস দেখার জন্যই তো রাত আটটায় টিভির সামনে বসতাম!', en: 'We only tuned in at eight hoping for match highlights!' },
    ],
    no_band: [
      { bn: 'বিশ্বকাপের থিম সং বাজলেই পাড়ার মোড়ে মাইক চলত!', en: 'Every World Cup anthem blasted from street loudspeakers!' },
    ],
    no_load: [
      { bn: 'ম্যাচের শেষ ওভারে কারেন্ট গেলে আমরা ছাদে উঠে চিৎকার করতাম!', en: 'When power failed in the final over, we yelled from rooftops!' },
    ],
    no_exam: [
      { bn: 'পরীক্ষার আগের রাতেও লুকিয়ে টেস্ট ম্যাচের স্কোর শুনতাম!', en: 'Even before board exams I secretly followed Test scores!' },
    ],
    no_cassette: [
      { bn: 'খেলা শেষে দোকানে বসে গানের ক্যাসেট চালিয়ে সেলিব্রেশন হতো!', en: 'After wins, the shop blasted cassette hits all evening!' },
    ],
    no_dd: [
      { bn: 'ছুটির দিনে পাড়ার মাঠে টেপ-টেনিস টুর্নামেন্ট জমত দারুণ!', en: 'Sundays meant fierce tape-tennis tournaments in the field!' },
    ],
    fd_cha: [
      { bn: 'খেলা দেখতে দেখতে এক কাপ কড়া লিকার চা না হলে জমেই না!', en: 'Match viewing needs strong liquor tea or it falls flat!' },
    ],
    fd_singara: [
      { bn: 'ইনিংস ব্রেকের আগে গরম সিঙ্গারা আনাও তো মামা!', en: 'Bring hot singaras before the innings break starts!' },
    ],
    fd_ilish: [
      { bn: 'বড় ম্যাচ জিতলে বউকে বলে রাখি—আজ ঘরে ইলিশ ভাজা হবে!', en: 'Whenever we win big, I tell home: fry hilsa tonight!' },
    ],
    fd_biryani: [
      { bn: 'টুর্নামেন্ট চ্যাম্পিয়ন হলে কাচ্চি খাওয়াবি কিন্তু বাজি ধরলাম!', en: 'Bet is on: if we lift the trophy, kacchi is on you!' },
    ],
    fd_bazar: [
      { bn: 'বাজারে যে ঝাঁজ, তার চেয়ে ব্যাটসম্যানদের রানরেট কম!', en: 'Inflation has a higher strike rate than our openers!' },
    ],
    fd_biscuit: [
      { bn: 'হাফ-টাইমে দুটো টোস্ট বিস্কুটই আমাদের এনার্জি ড্রিংক!', en: 'Two toast biscuits at drinks break is our energy drink!' },
    ],
    go_mama: [
      { bn: 'ওই ছেলেটার মামা নাকি বোর্ডের সিলেকশনে খুব চেনাজানা!', en: 'Word is that kid’s uncle knows folks on the selection panel!' },
    ],
    go_bhabhi: [
      { bn: 'চারতলার ভাবি তো ম্যাচের দিন ছাদ থেকে স্কোর জিজ্ঞেস করে!', en: 'The 4th-floor neighbour yells down from her roof for scores!' },
    ],
    go_biye: [
      { bn: 'ফাইনালের দিন বিয়ে ফেলে রাখলে চলে? প্রজেক্টর লাগাও ওখানে!', en: 'A wedding on finals night? Put up a projector by the stage!' },
    ],
    go_rent: [
      { bn: 'বাড়িওয়ালা স্ট্যাম্পের চেয়েও টাইট লাইনে ভাড়া আদায় করে!', en: 'Our landlord bowls tighter lines than a death-over pacer!' },
    ],
    go_jam: [
      { bn: 'মিরপুর স্টেডিয়ামে পৌঁছাতে গিয়েই জ্যামে অর্ধেক ওভার শেষ!', en: 'Traffic eats twenty overs before you even reach Mirpur!' },
    ],
    id_mag: [
      { bn: 'আরে ওসব কাগজে ক্রীড়া পাতা রাখিস নাকি? ফিচার লিখিস না কেন?', en: 'Do your little mags even print a sports column?' },
    ],
    id_pension: [
      { bn: 'অবসর নিলেও খেলার মাঠের নেশা কি কখনো পেনশনে যায়!', en: 'You may retire from office, never from cricket fever!' },
    ],
    id_city: [
      { bn: 'শহরের সব খালি মাঠ তো দালান হয়ে গেল, বাচ্চারা খেলবে কই?', en: 'Every empty pitch became concrete—where will kids play?' },
    ],
    id_poet: [
      { bn: 'একটা নিখুঁত কাভার ড্রাইভও কোনো কবিতার চেয়ে কম না!', en: 'A crisp cover drive beats any poem ever written!' },
    ],
    id_news: [
      { bn: 'আমি তো কাগজ হাতে নিয়েই সোজা শেষ পাতার খেলার খবর দেখি!', en: 'I flip straight to the back-page sports section first!' },
    ],
  },

  rahim: {
    cr_squad: [
      { bn: 'আমাদের সময় ছেলেরা দেশের সম্মানের জন্য খেলত, এখন তো শুধু টাকা।', en: 'In our time boys played for pride; now it is all money.' },
    ],
    cr_umpire: [
      { bn: 'শৃঙ্খলা ছাড়া কিছুই চলে না—আম্পায়ারদেরও ট্রেনিং দরকার।', en: 'Nothing runs without discipline—umpires need proper training.' },
    ],
    cr_1997: [
      { bn: '৯৭-এর রাতে আমার স্কুলের ছাত্ররা রাস্তায় মিছিল করেছিল!', en: 'On that 97 night, my students paraded down the street!' },
    ],
    cr_spin: [
      { bn: 'ধীরস্থির মাথা আর হিসাবি বোলিং—এটাই আসল কারিগরি।', en: 'Steady nerves and calculated spin—that is true craft.' },
    ],
    cr_bpl: [
      { bn: 'এত ঝলমলে আলো আর চিৎকার আমাদের চোখে সয় না বাবা।', en: 'All those stadium strobe lights are too harsh on old eyes.' },
    ],
    cr_radio: [
      { bn: 'সকালবেলা বিবিসি আর খেলার ধারাভাষ্যেই আমাদের দিন কাটত।', en: 'Mornings went by with BBC news and cricket commentary.' },
    ],
    no_btv: [
      { bn: 'মঙ্গলবার রাত সাড়ে আটটার নাটক দেখতে পুরো বাড়ি একসাথে বসতাম!', en: 'Tuesday 8:30 BTV drama brought the entire household together!' },
      { bn: 'বাকের ভাইয়ের শেষ পর্বে রাস্তায় মানুষ কেঁদেছে, বিশ্বাস করবে?', en: 'People wept in the streets for Baker Bhai—can you believe it?' },
    ],
    no_band: [
      { bn: 'তোমাদের গিটার ভালো, তবে আমাদের রবীন্দ্রসংগীতের শান্তি আলাদা।', en: 'Your bands are fine, though Tagore songs carry deeper peace.' },
    ],
    no_load: [
      { bn: 'লোডশেডিংয়ে হাতপাখা হাতে বারান্দায় বসে গল্প হতো কত!', en: 'During blackouts we sat on the veranda with palm fans talking!' },
      { bn: 'হারিকেনের কাচ মুছতে মুছতেই তো সন্ধ্যা পেরিয়ে যেত।', en: 'Cleaning the hurricane-lamp glass was our evening ritual.' },
    ],
    no_exam: [
      { bn: 'আমাদের ম্যাট্রিক পরীক্ষায় এক লাইন নকলেরও সাহস ছিল না!', en: 'In our matric exams nobody dared whisper a single answer!' },
      { bn: 'খাতার মার্জিন টানা থেকেই আমরা শিক্ষকের মন বুঝতাম।', en: 'Even drawing neat margins taught us respect for the paper.' },
    ],
    no_cassette: [
      { bn: 'হেমন্ত আর মান্না দের ক্যাসেট এখনো আলমারিতে তুলে রেখেছি।', en: 'I still keep my Hemanta and Manna Dey cassettes locked safe.' },
    ],
    no_dd: [
      { bn: 'বিটিভির রবিবারের বাংলা সিনেমা ছিল সপ্তাহের সবচেয়ে বড় আনন্দ!', en: 'BTV Sunday afternoon cinema was the highlight of the week!' },
      { bn: 'বেলা তিনটার আগেই খাওয়া সেরে বসতাম সাদাকালো টিভির সামনে।', en: 'Lunch finished by three sharp before the black-and-white TV!' },
    ],
    fd_cha: [
      { bn: 'আগে আট আনায় এক কাপ মালাই চা পাওয়া যেত, ভাবা যায়?', en: 'Back then eight annas bought a rich cup of malai tea!' },
    ],
    fd_singara: [
      { bn: 'টিফিন পিরিয়ডে দুটো সিঙ্গারা খেলেই দুপুর পার হয়ে যেত।', en: 'Two singaras at school recess kept us going all afternoon.' },
    ],
    fd_ilish: [
      { bn: 'পদ্মার ইলিশের সেই স্বাদ এখনকার ফ্রিজে রাখা মাছে কই?', en: 'Where is that fresh Padma hilsa taste in frozen fish today?' },
    ],
    fd_biryani: [
      { bn: 'বেশি তেল-মসলার কাচ্চি খেলে আজকাল অ্যাসিডিটি হয়ে যায় বাবা।', en: 'Heavy oily kacchi gives me heartburn at this age, son.' },
    ],
    fd_bazar: [
      { bn: 'পেনশনের সামান্য টাকায় মাসের বিশ তারিখেই টান পড়ে যায়।', en: 'On a modest pension, the budget tightens by the twentieth.' },
    ],
    fd_biscuit: [
      { bn: 'সকালবেলা চিনি ছাড়া চায়ে একটা নোনতা বিস্কুটই আমার ভরসা।', en: 'One crisp biscuit in sugarless tea is my morning anchor.' },
    ],
    go_mama: [
      { bn: 'সৎপথে চললে কোনো মামা-খালুর সুপারিশ লাগে না, বুঝলে?', en: 'Walk the honest path and you need no uncle’s favour.' },
    ],
    go_bhabhi: [
      { bn: 'প্রতিবেশীদের খোঁজখবর নেওয়া ভালো, তবে পরচর্চা করা উচিত নয়।', en: 'Check on neighbours kindly, never indulge in idle gossip.' },
    ],
    go_biye: [
      { bn: 'আগের দিনে বিয়েতে পাড়ার সবাই মিলে গেট সাজাতাম, কী আন্তরিকতা!', en: 'Years ago the whole block decorated wedding gates together!' },
    ],
    go_rent: [
      { bn: 'সারা জীবন সরকারি কোয়ার্টারে ছিলাম, এখন এই ভাড়ার হিসাব মেলে না।', en: 'After decades in staff quarters, today’s rent makes no sense.' },
    ],
    go_jam: [
      { bn: 'আগে সাইকেল চালিয়েই মতিঝিল থেকে আজিমপুর যেতাম বিশ মিনিটে।', en: 'I cycled from Motijheel to Azimpur in twenty flat minutes!' },
    ],
    id_mag: [
      { bn: 'ছাত্রজীবনে আমিও হাতে লেখা দেয়াল-পত্রিকা বের করতাম।', en: 'In college I edited handwritten wall magazines myself.' },
    ],
    id_pension: [
      { bn: 'সাতাশ নম্বর কাউন্টার থেকে ফাইলটা এখনো ছাড়লো না কেরানি!', en: 'Counter twenty-seven still has not cleared my pension file!' },
      { bn: 'তিন মাস ধরে জুতার তলা ক্ষয়ে গেল পেনশন অফিসে দৌড়াতে দৌড়াতে!', en: 'Three months of running to the office wore out my shoes!' },
    ],
    id_city: [
      { bn: 'গাছপালা কেটে শহরটাকে একেবারে ইট-পাথরের খাঁচা বানিয়ে ফেলল।', en: 'They cut every shade tree and turned Dhaka into concrete.' },
    ],
    id_poet: [
      { bn: 'ছন্দ আর ব্যাকরণ ঠিক থাকলে তবেই না সেটা কবিতা হয়!', en: 'Only proper meter and grammar make a poem endure!' },
    ],
    id_news: [
      { bn: 'চশমাটা নাকের ডগায় নামিয়ে সকালের কাগজ না পড়লে দিন শুরু হয় না।', en: 'Mornings never start until I read the paper over my glasses.' },
    ],
  },

  dulal: {
    cr_squad: [
      { bn: 'আরে শোনেন, ক্যাপ্টেন আর কোচের নাকি কথা বন্ধ—ভেতরের খবর!', en: 'Listen, word is the captain and coach stopped speaking—insider scoop!' },
    ],
    cr_umpire: [
      { bn: 'ওই আম্পায়ারের শ্বশুরবাড়ি নাকি আমাদের মহল্লাতেই, জানো?', en: 'Did you know that umpire’s in-laws live right in our block?' },
    ],
    cr_1997: [
      { bn: '৯৭-এর দিন আমি দোকানের সব মিষ্টি বাকিতে বিলিয়ে দিয়েছিলাম!', en: 'Back in 97 I handed out sweets on credit to everyone!' },
    ],
    cr_spin: [
      { bn: 'বল এত ঘোরে কেমনে? পিচে নাকি গোপনে পানি দিয়েছে!', en: 'How does it spin like that? Bet they watered the pitch secretly!' },
    ],
    cr_bpl: [
      { bn: 'এক টিমের মালিক তো আমাদের বড় ভাইয়ের কাছ থেকে জমি কিনেছে!', en: 'One team owner just bought a plot from my cousin’s boss!' },
    ],
    cr_radio: [
      { bn: 'রেডিওতে খেলার চেয়ে পাশের বাড়ির ঝগড়া বেশি পরিষ্কার শোনা যায়!', en: 'I hear the neighbours arguing clearer than any radio broadcast!' },
    ],
    no_btv: [
      { bn: 'ওই নাটকের নায়িকার নাকি এখন গুলশানে তিনটা বুটিক আছে!', en: 'That drama actress now owns three boutiques in Gulshan!' },
    ],
    no_band: [
      { bn: 'আমাদের গলির এক ছেলে নাকি ব্যান্ডে ড্রাম বাজাত, এখন দুবাই থাকে।', en: 'A boy from our lane drummed in a band—now lives in Dubai.' },
    ],
    no_load: [
      { bn: 'কারেন্ট গেলেই বুঝবে মশার কী দাপট! কয়েলেও কাজ হয় না!', en: 'Blackout hits and mosquitoes take over—coils do nothing!' },
    ],
    no_exam: [
      { bn: 'প্রশ্ন ফাঁসের গুজব শুনে আমার ভাগ্নে তো রাতে ঘুমাইতেই পারে নাই!', en: 'My nephew could not sleep hearing rumours of leaked papers!' },
    ],
    no_cassette: [
      { bn: 'স্টেডিয়াম মার্কেটে পুরনো ক্যাসেট বেচে একজন লাখপতি হয়ে গেছে!', en: 'Someone made lakhs selling vintage cassettes at Stadium Market!' },
    ],
    no_dd: [
      { bn: 'রবিবারের দুপুর মানেই খাওয়া-দাওয়া শেষ করে নাক ডেকে ঘুম!', en: 'Sunday afternoon is strictly for a heavy meal and loud nap!' },
    ],
    fd_cha: [
      { bn: 'চিনির বস্তায় নাকি আগুন লাগছে—কাল থেকে চা দশ টাকা হবে!', en: 'Sugar prices exploded—tomorrow tea goes up to ten taka!' },
      { bn: 'কনডেন্সড মিল্কের টিনটাও এখন অর্ধেক খালি থাকে রে ভাই!', en: 'Even the condensed milk tins come half-empty these days!' },
    ],
    fd_singara: [
      { bn: 'তেল পাল্টায় নাকি সপ্তাহে একবার—তবু গরম সিঙ্গারা ছাড়া চলে না!', en: 'They reuse the frying oil all week, still I eat two!' },
      { bn: 'সিঙ্গারার ভেতর কলিজা না পেলে আমি তো দামই দিতে চাই না!', en: 'No liver piece inside the singara? I refuse to pay full!' },
    ],
    fd_ilish: [
      { bn: 'কাওরান বাজারে ভোরবেলা একটা দেড় কেজির ইলিশ নিয়ে মারামারি লেগে গেছিল!', en: 'Two buyers nearly fought over a giant hilsa at Karwan Bazar!' },
      { bn: 'দাম শুনে মাছওয়ালার দিকে তাকিয়ে আমি খালি দীর্ঘশ্বাস ফেলছি!', en: 'I heard the hilsa price and just sighed at the fishmonger!' },
    ],
    fd_biryani: [
      { bn: 'নতুন দোকানটায় কাচ্চির আলু নাকি মাংসের চেয়ে বড় দেয়—চল দেখে আসি!', en: 'That new joint gives potatoes bigger than the mutton—let’s check!' },
      { bn: 'রাঁধুনি বদলাইছে শুনেছি, এখন আর আগের ঘিয়ের গন্ধ নাই!', en: 'Word is they changed the chef; no real ghee aroma left!' },
    ],
    fd_bazar: [
      { bn: 'কাঁচা মরিচের দাম শুনে বউ আজ বাজারের ব্যাগ ছুড়ে মারছে প্রায়!', en: 'My wife nearly threw the shopping bag hearing chili prices!' },
      { bn: 'আলু আর পেঁয়াজ মিলে এখন সোনার দামে বিক্রি হচ্ছে বাজারে!', en: 'Potatoes and onions practically trade at gold rates now!' },
    ],
    fd_biscuit: [
      { bn: 'জারের নিচের ভাঙা বিস্কুটগুলোই সবচেয়ে মচমচে, জানো নাকি?', en: 'The broken biscuit crumbs at the bottom are crispiest, you know?' },
      { bn: 'দোকানদার আজ টাটকা টিনের ঢাকনা খুলেছে—নাও একটা!', en: 'Shopkeeper cracked open a fresh biscuit tin today—grab one!' },
    ],
    go_mama: [
      { bn: 'আরে ওদের দূর সম্পর্কের এক মামা নাকি সচিবালয়ে বিশাল অফিসার!', en: 'Their distant uncle is supposedly some big shot at the Secretariat!' },
      { bn: 'কেউ কিছু বললেই বলে—"আমার মামাকে চিনো?" অসহ্য!', en: 'Every argument ends with "Do you know my uncle?"—unbearable!' },
    ],
    go_bhabhi: [
      { bn: 'চারতলার ভাবি নাকি রাত দুইটায় বেলকনিতে দাঁড়িয়ে ফিসফিস করে!', en: 'The 4th-floor neighbour whispers on her balcony at 2 a.m.!' },
      { bn: 'তাঁর বাসায় কাল নতুন ফ্রিজ ঢুকছে—তিনদিন ধরে এই গল্প!', en: 'A new fridge arrived at their flat—entire lane is buzzing!' },
    ],
    go_biye: [
      { bn: 'গতকালের বিয়েতে রোস্ট ঠান্ডা ছিল বলে বরপক্ষের মুখ ভার!', en: 'The groom’s side sulked because the roast chicken arrived cold!' },
      { bn: 'গায়ে হলুদের মঞ্চ বানাইতে গিয়ে গলি বন্ধ করে রাখছে তিনদিন!', en: 'They blocked the whole alley for three days for the holud stage!' },
    ],
    go_rent: [
      { bn: 'বাড়িওয়ালা এবার গ্যাস বিল ছাড়াই দুই হাজার বাড়াইছে, বলো তো!', en: 'Landlord hiked rent two thousand without even fixing the gas!' },
      { bn: 'ব্যাচেলর শুনলেই দরজা বন্ধ করে দেয়, যেন আমরা ভিনগ্রহের প্রাণী!', en: 'Mention bachelor tenants and landlords slam the door shut!' },
    ],
    go_jam: [
      { bn: 'ফার্মগেটের মোড়ে একটা বাস বিকল—দুই ঘণ্টা এক চুল নড়ে নাই!', en: 'One bus broke down at Farmgate—traffic froze for two hours!' },
      { bn: 'রিকশাওয়ালা আজ দ্বিগুণ ভাড়া চাইল জ্যাম দেখে!', en: 'Even rickshaws demanded double fare just seeing that jam!' },
    ],
    id_mag: [
      { bn: 'ওসব ছাপানো কাগজে চানাচুর মুড়ে খেলে বেশ ভালো কাজে লাগে!', en: 'Those little magazines make great paper cones for chanachur!' },
    ],
    id_pension: [
      { bn: 'অফিসের বড়বাবুকে মিষ্টি না খাওয়ালে নাকি ফাইল এক ইঞ্চিও নড়ে না!', en: 'Without sweets for the head clerk, files never budge an inch!' },
    ],
    id_city: [
      { bn: 'নতুন খোঁড়াখুঁড়ি শুরু হইছে গলির মুখে—বর্ষায় নৌকা লাগবে!', en: 'They dug up the alley entrance again—we’ll need boats soon!' },
    ],
    id_poet: [
      { bn: 'পাশের বাসার এক ছেলে সারা রাত ছাদে কবিতা চেঁচায়, ঘুমের বারোটা!', en: 'A boy next door shouts poetry on the roof all night—no sleep!' },
    ],
    id_news: [
      { bn: 'কাগজের খবর বিশ্বাস করলে চলে? আসল খবর তো চায়ের দোকানে!', en: 'Who trusts printed news? The real scoop lives at the tea stall!' },
    ],
  },
};
