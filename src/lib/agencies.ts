import type { Bilingual, Language } from './content';

type Publication = {
  date: string;
  source: string;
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
          alt: { en: 'A sealed envelope marked 12/12', ar: 'ظرف مقفول بالشمع وموعد ١٢/١٢' },
          caption: "فيه ملف وصلنا النهارده.. ومكتوب عليه ممنوع يتفتح قبل 12/12! 👀\nبس واضح إن فيه حاجة جواه بدأت تظهر قبل معادها..\nتفتكروا إيه الحكاية؟ 🤔",
        },
        {
          date: '2026-12-02', language: 'ar',
          source: 'https://www.facebook.com/permalink.php?story_fbid=pfbid0KuUfMaHojPLZtzagKyjr1PJvpCLTsedYA3pyTJ9rkVmaziqkAyV8FaJg688dFGcvl&id=61584348549250',
          preview: '/images/zero-to-one/puzzle.webp',
          alt: { en: 'The first puzzle piece beside the envelope', ar: 'أول قطعة بازل جنب الظرف' },
          caption: "واضح إن الملف مش فاضي.. 👀\nأول قطعة ظهرت، بس لسه مش قادرين نفهم الصورة كاملة!\nهنفضل نجمع القطع لحد ما الحكاية تكشف نفسها. 🧩",
        },
        {
          date: '2026-12-03', language: 'ar',
          source: 'https://www.facebook.com/permalink.php?story_fbid=pfbid02ADhXJbPrvh3dEJKMtfSGxNd8BXzz9WZybsLF8K5Y2semnZnwziyAx3JJsS2NJMgNl&id=61584348549250',
          preview: '/images/zero-to-one/pieces.webp',
          alt: { en: 'Two puzzle pieces coming together', ar: 'قطعتين بازل بيكمّلوا بعض' },
          caption: "قطعة ورا قطعة.. الصورة بتبدأ توضح.\nبس لسه فيه أجزاء ناقصة، ولسه مش هتكتشفوا دلوقتى! 🤫\nخليك متابع عشان نشوف الحكاية هتوصل لفين.",
        },
      ],
    },
    { name: 'Lumira Clinic', short: 'Lumira', tint: '#bd8654', page: 'https://www.facebook.com/lumiraclinic', logo: '/images/zero-to-one/lumira.webp',
      posts: [
        {
          date: '2026-11-30', language: 'ar',
          source: 'https://www.facebook.com/story.php?story_fbid=122184914450993831&id=61579814931252',
          preview: '/images/zero-to-one/winter.webp',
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
