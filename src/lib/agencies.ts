import type { Bilingual, Language } from './content';

type Publication = {
  date: string;
  source: string;
  title: Bilingual;
  note: Bilingual;
  caption: string;
  language: Language;
  preview: string;
  alt: Bilingual;
};
type Account = { name: string; page: string; logo?: string };
export type Agency = {
  brands: (Account & { short: string; tint: string; logo: string; posts: Publication[] })[];
  otherAccounts: Account[];
};

export const zeroToOne: Agency = {
  brands: [
    { name: 'Craffle', short: 'Craffle', tint: '#d58d34', page: 'https://www.facebook.com/Crafflebanha', logo: '/images/zero-to-one/craffle.webp',
      posts: [
        {
          date: '2026-11-29', language: 'ar',
          source: 'https://www.facebook.com/story.php?story_fbid=1645064014085373&id=100057453707574',
          preview: '/images/zero-to-one/burger.webp',
          title: { en: 'A burger menu in three levels', ar: 'البرجر على تلات مستويات' },
          note: { en: 'Classic, double, mix. Each choice reads like the next level in a game.', ar: 'الكلاسيك والدبل والميكس اختيارات في المنيو، وكل واحد فيهم مرحلة في لعبة.' },
          alt: { en: 'A burger taking off like a rocket', ar: 'برجر بينطلق زي الصاروخ' },
          caption: "جاهز تطلع ليفل في البرجر؟ 🍔🔥\nابدأ بالكلاسيك، زوّدها دبل، جرّب الميكس…\nوفي كل درجة هتكتشف إن الطعم دخل حتة تانية.\nاختار درجتك وتعالى كرافل",
        },
      ],
    },
    { name: 'صيدلية دكتورة / نورهان حلمي', short: 'نورهان حلمي', tint: '#b8649c', page: 'https://www.facebook.com/profile.php?id=61584348549250', logo: '/images/zero-to-one/pharmacy.webp',
      posts: [
        {
          date: '2026-12-01', language: 'ar',
          source: 'https://www.facebook.com/permalink.php?story_fbid=pfbid0a886uvJ1rJogJF7WBdVKmtBZBndmi9iuoSN5a3WznkGRCgZ8hkjwbmdG2ivfYLiFl&id=61584348549250',
          preview: '/images/zero-to-one/file.webp',
          title: { en: 'The sealed envelope', ar: 'سرّ الظرف المقفول' },
          note: { en: 'The date on the envelope is the first clue. The last line asks readers to guess the rest.', ar: 'التاريخ على الظرف هو أول خيط، وآخر سؤال بيسيب الباقي لخيال القارئ.' },
          alt: { en: 'A sealed envelope marked 12/12', ar: 'ظرف مقفول بالشمع وموعد ١٢/١٢' },
          caption: "فيه ملف وصلنا النهارده.. ومكتوب عليه ممنوع يتفتح قبل 12/12! 👀\nبس واضح إن فيه حاجة جواه بدأت تظهر قبل معادها..\nتفتكروا إيه الحكاية؟ 🤔",
        },
        {
          date: '2026-12-02', language: 'ar',
          source: 'https://www.facebook.com/permalink.php?story_fbid=pfbid0KuUfMaHojPLZtzagKyjr1PJvpCLTsedYA3pyTJ9rkVmaziqkAyV8FaJg688dFGcvl&id=61584348549250',
          preview: '/images/zero-to-one/puzzle.webp',
          title: { en: 'The first piece of the puzzle', ar: 'أول قطعة في البازل' },
          note: { en: 'The first clue was a date. Now there’s a puzzle to solve together.', ar: 'الحكاية بدأت بتاريخ على ظرف، ودلوقتي فيه صورة هنركّبها سوا.' },
          alt: { en: 'The first puzzle piece beside the envelope', ar: 'أول قطعة بازل جنب الظرف' },
          caption: "واضح إن الملف مش فاضي.. 👀\nأول قطعة ظهرت، بس لسه مش قادرين نفهم الصورة كاملة!\nهنفضل نجمع القطع لحد ما الحكاية تكشف نفسها. 🧩",
        },
        {
          date: '2026-12-03', language: 'ar',
          source: 'https://www.facebook.com/permalink.php?story_fbid=pfbid02ADhXJbPrvh3dEJKMtfSGxNd8BXzz9WZybsLF8K5Y2semnZnwziyAx3JJsS2NJMgNl&id=61584348549250',
          preview: '/images/zero-to-one/pieces.webp',
          title: { en: 'The picture takes shape', ar: 'الصورة بتوضح' },
          note: { en: '“Piece by piece” sets the pace for a reveal that’s still just out of reach.', ar: '«قطعة ورا قطعة» بتدي الحكاية إيقاعها، وكل مرة بنشوف جزء أكتر من الصورة.' },
          alt: { en: 'Two puzzle pieces coming together', ar: 'قطعتين بازل بيكمّلوا بعض' },
          caption: "قطعة ورا قطعة.. الصورة بتبدأ توضح.\nبس لسه فيه أجزاء ناقصة، ولسه مش هتكتشفوا دلوقتى! 🤫\nخليك متابع عشان نشوف الحكاية هتوصل لفين.",
        },
        {
          date: '2026-12-15', language: 'ar',
          source: 'https://www.facebook.com/61584348549250/posts/122153733015144951/',
          preview: '/images/zero-to-one/expiry-date.webp',
          title: { en: 'The box from last summer', ar: 'علبة من الصيف اللي فات' },
          note: { en: 'An opened box and a strip with one pill left. Small things from home lead to a question for the pharmacy.', ar: 'علبة مفتوحة وشريط فاضل منه حباية. تفاصيل من كل بيت بتوصّل لسؤال الصيدلية.' },
          alt: { en: 'A woman checking the expiry date on a medicine bottle', ar: 'سيدة بتبص على تاريخ الصلاحية على إزازة دوا' },
          caption: "آخر مرة بصيتي على تاريخ الصلاحية كانت إمتى؟ 🤔\nعلبة فتحناها في الصيف وسبناها، وشريط فاضل منه حباية.\nوالشراب والقطرة مدة استخدامهم بتقل بعد ما تفتحيهم.\nاسألي صيدلية د.نورهان عن مدة كل واحد، وابعتيلنا صورة أي علبة مش متأكدة منها 📸\n📍 جمجرة الجديدة - شارع المدرسة الابتدائي\n01007769876\n0133886565",
        },
      ],
    },
    { name: 'Lumira Clinic', short: 'Lumira', tint: '#bd8654', page: 'https://www.facebook.com/lumiraclinic', logo: '/images/zero-to-one/lumira.webp',
      posts: [
        {
          date: '2026-11-30', language: 'ar',
          source: 'https://www.facebook.com/story.php?story_fbid=122184914450993831&id=61579814931252',
          preview: '/images/zero-to-one/winter.webp',
          title: { en: 'Eczema in winter', ar: 'الإكزيما في عزّ البرد' },
          note: { en: 'The caption opens with the itch of dry skin, well before it mentions the clinic.', ar: 'البداية من إحساس المريضة بالجفاف والحكّة، قبل ما ييجي ذكر العيادة.' },
          alt: { en: 'A woman touching her irritated cheek', ar: 'سيدة بتلمس خدها الملتهب' },
          caption: "برد الشتا بيزود الجفاف والحكة والإحمرار، وبيتعب أصحاب الإكزيما أكتر ❄️\nمتستنيش الأعراض تزيد أو تأثر على راحتك.\nفي لوميرا، هنساعدك تعرفي حالة بشرتك وتبدأي خطة العلاج المناسبة تحت إشراف دكاترة جلدية متخصصين. 💚\nاحجزى إستشارتك دلوقتي وخلي بشرتك مستعدة للشتا",
        },
      ],
    },
    { name: 'دكتورة اللحمة د.ورد عيسى', short: 'دكتورة اللحمة', tint: '#c34a38', page: 'https://www.facebook.com/Dr.La7ma', logo: '/images/zero-to-one/la7ma.webp',
      posts: [
        {
          date: '2026-11-23', language: 'ar',
          source: 'https://www.facebook.com/story.php?story_fbid=1489389869948617&id=100066328556596',
          preview: '/images/zero-to-one/opening.webp',
          title: { en: 'The doors open again', ar: 'الأبواب بتفتح من جديد' },
          note: { en: 'The welcome comes first, followed by a candid update on the work still underway.', ar: 'الترحيب بالزبائن بييجي الأول، وبعده توضيح إن التجديدات لسه مستمرة.' },
          alt: { en: 'Red curtains opening on the new storefront', ar: 'ستارة حمراء بتكشف عن واجهة المحل الجديدة' },
          caption: "Soft Opening – دكتورة اللحمة\nسعداء إننا نعلن عن بداية استقبال عملائنا من جديد!\nإحنا حاليًا في مرحلة الـ Soft Opening، ولسه شغالين على استكمال باقي التطوير والتحديثات علشان نقدم لكم تجربة تليق بثقتكم. ❤️\nاستنوا باقي المفاجآت… لسه الأحلى جاي!",
        },
      ],
    },
    { name: 'Fit & Lift - طوخ', short: 'Fit & Lift', tint: '#4b9958', page: 'https://www.facebook.com/profile.php?id=100094435568480', logo: '/images/zero-to-one/fit.webp',
      posts: [
        {
          date: '2026-12-07', language: 'ar',
          source: 'https://www.facebook.com/story.php?story_fbid=1024611367363373&id=100094435568480',
          preview: '/images/zero-to-one/kickboxing.webp',
          title: { en: 'The first kickboxing class', ar: 'أول تمرينة كيك بوكسينج' },
          note: { en: 'One question turns “I wish I could” into an invitation to try.', ar: 'سؤال بسيط بيحوّل «يا ريتني» لدعوة للتجربة.' },
          alt: { en: 'A kickboxer facing a figure made of paper', ar: 'لاعبة كيك بوكسينج أمام مجسّم من الورق' },
          caption: "أهو بدل ما تفضلي تقولي يا ريتني كنت أعرف أدافع عن نفسي.. إيه رأيك تتعلمي؟ 👀🥊\nمستنيينك في كلاس الكيك بوكسينج في Fit & Lift طوخ.\nابعتيلنا واعرفي مواعيد التمرين.",
        },
      ],
    },
    { name: 'I-Swim Academy', short: 'I-Swim', tint: '#3389cb', page: 'https://www.facebook.com/banhaswimacademy', logo: '/images/zero-to-one/i-swim.webp',
      posts: [
        {
          date: '2026-12-12', language: 'ar',
          source: 'https://www.facebook.com/100063707783155/posts/1840649521401956/',
          preview: '/images/zero-to-one/first-race.webp',
          title: { en: 'What a medal can’t measure', ar: 'مكاسب مش بتتقاس بميدالية' },
          note: { en: 'Five small wins give parents a different way to talk about a first race.', ar: 'خمس مكاسب بتفتح للأهل باب للكلام مع ابنهم بعد أول سباق.' },
          alt: { en: 'A coach comforts a young swimmer beside a pool where glowing steps lead to a trophy.', ar: 'مدرب يواسي سبّاحًا صغيرًا بجوار حمام السباحة، ودرجات مضيئة تنتهي بكأس البطولة.' },
          caption: "ابنك رجع من أول بطولة من غير ميدالية؟ 🏅\nقبل ما تحسسه إنه خسر، فكره إنه كسب حاجات كتير من التجربة دي:\n1️⃣ اكتسب خبرة في المنافسة.\n2️⃣ عرف مستواه الحقيقي.\n3️⃣ اكتشف نقاط محتاج يشتغل عليها.\n4️⃣ اتعلم يتعامل مع الضغط والتحدي.\n5️⃣ بقى عنده هدف جديد يسعى له\nوافتكر إن دورك مش إنك تخليه يكسب كل سباق، لكن تساعده يتعلم من كل تجربة.\nلأن البطل مش اللي عمره ما بيخسر… البطل اللي بيتعلم ويرجع أقوى💙\nفي i Swim… كل سباق بيعلّمنا حاجة جديدة👌",
        },
      ],
    },
  ],
  otherAccounts: [
    { name: 'كشري هند فرع فاقوس', page: 'https://www.facebook.com/koshry.hend', logo: '/images/zero-to-one/hend.webp' },
    { name: 'FIT & LIFT GYM Quwaysna', page: 'https://www.facebook.com/profile.php?id=100090471411581', logo: '/images/zero-to-one/fit.webp' },
  ],
};
