import type { Bilingual, Language } from './content';

/** One line of a screenplay page: spoken by a character, a direction for the camera or actors, or read over the picture. */
export type ScriptLine =
  | { kind: 'dialogue'; speaker: string; text: string }
  | { kind: 'direction'; text: string }
  | { kind: 'voice-over'; text: string };
/** `at` is the second where the scene starts in the published video. Leave it out unless it was checked against the footage. */
export type ScriptScene = { heading: string; at?: number; lines: ScriptLine[] };
/** An original script, word for word. Never a transcript of the video, and never the caption. */
export type Script = { campaign: string; concept: string; language: Language; scenes: ScriptScene[] };

/**
 * One published piece. A static post has only its artwork in `preview`. A Reel adds `video`, and `preview` is its
 * poster. `script` is added only when the original script is available. The caption is always the published text.
 */
export type Publication = {
  date: string;
  source: string;
  title: Bilingual;
  note: Bilingual;
  caption: string;
  language: Language;
  preview: string;
  alt: Bilingual;
} & ({ video: { file: string; seconds: number }; script?: Script } | { video?: never; script?: never });
type Account = { name: string; page: string; logo?: string };
export type Agency = {
  /** `family` links neighbouring accounts of one brand, such as two branches, on the constellation. */
  brands: (Account & { short: string; tint: string; logo: string; family?: string; posts: Publication[] })[];
  otherAccounts: Account[];
};

/** Fit & Lift Toukh, Black Friday 2026. The scene times were checked against the published Reel. */
const theInvestigation: Script = {
  campaign: 'Black Friday – 20% Discount',
  concept: 'The Investigation',
  language: 'ar',
  scenes: [
    {
      heading: 'المشهد الأول – بداية التحقيق', at: 5.5,
      lines: [
        { kind: 'dialogue', speaker: 'المحقق', text: 'إنت متهم إنك عرفت بالعرض وسكت!' },
        { kind: 'dialogue', speaker: 'المتهم', text: 'عرض إيه يا باشا؟ أنا مش فاهم حاجة!' },
        { kind: 'dialogue', speaker: 'المحقق', text: 'متستعبطش.. إحنا عارفين كل حاجة!' },
      ],
    },
    {
      heading: 'المشهد الثاني – كشف الأدلة', at: 13.3,
      lines: [
        { kind: 'direction', text: 'المحقق بيطلع صورة أو موبايل عليه إعلان Fit & Lift.' },
        { kind: 'dialogue', speaker: 'المحقق', text: 'يوم الخميس الساعة 8، شفت إعلان إن Fit & Lift عاملين خصم 20% على الاشتراك بمناسبة Black Friday.' },
        { kind: 'dialogue', speaker: 'المتهم', text: 'أيوه.. بس أنا مكنتش متأكد!' },
        { kind: 'dialogue', speaker: 'المحقق', text: 'ومقولتش لصحابك ليه؟!' },
        { kind: 'dialogue', speaker: 'المتهم', text: 'يا باشا كنت عايز ألحق أشترك الأول!' },
      ],
    },
    {
      heading: 'المشهد الثالث – الحكم', at: 29.3,
      lines: [
        { kind: 'direction', text: 'المحقق يقوم من مكانه بعصبية:' },
        { kind: 'dialogue', speaker: 'المحقق', text: 'يعني قررت تحرم صحابك من خصم 20%؟!' },
        { kind: 'dialogue', speaker: 'المتهم', text: 'يا باشا أنا حر!' },
        { kind: 'dialogue', speaker: 'المحقق', text: 'حر؟! طب اسمع الحكم: كل أصحابك يعرفوا بالعرض.. وإنت تدفع تمن السكوت ده!' },
      ],
    },
    {
      heading: 'المشهد الأخير', at: 42.1,
      lines: [
        { kind: 'direction', text: 'Cut على لقطة للجيم وشخص بيقول:' },
        { kind: 'voice-over', text: '«متبقاش زي صاحبنا.. الحق خصم 20% على اشتراكك في Fit & Lift بمناسبة Black Friday. وابعت لصاحبك اللي دايمًا بيخبي العروض!»' },
      ],
    },
  ],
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
    { name: 'Fit & Lift - طوخ', short: 'Fit & Lift طوخ', family: 'fit-and-lift', tint: '#4b9958', page: 'https://www.facebook.com/profile.php?id=100094435568480', logo: '/images/zero-to-one/fit.webp',
      posts: [
        {
          date: '2026-11-24', language: 'ar',
          source: 'https://www.facebook.com/reel/1662789924694385/',
          preview: '/images/zero-to-one/the-investigation.webp',
          video: { file: '/videos/zero-to-one/the-investigation.mp4', seconds: 48.8 },
          title: { en: 'The Investigation', ar: 'التحقيق' },
          note: { en: 'Keeping a discount to yourself becomes a crime. The sentence: everyone finds out.', ar: 'اللي خبّى الخصم عن صحابه بقى متهم، والحكم إن الكل يعرف.' },
          alt: { en: 'A man in a red hoodie covers his face while a man in a Fit & Lift T-shirt stands over him', ar: 'شاب بهودي أحمر مغطي وشه بإيده، ووراه واحد لابس تيشيرت Fit & Lift' },
          caption: "بلاش طمع و خلي الكل يستفاد معاك بعرض ال Black Friday من Fit and Lift ✅🔥",
          script: theInvestigation,
        },
        {
          date: '2026-12-07', language: 'ar',
          source: 'https://www.facebook.com/story.php?story_fbid=1024611367363373&id=100094435568480',
          preview: '/images/zero-to-one/kickboxing.webp',
          title: { en: 'The first kickboxing class', ar: 'أول تمرينة كيك بوكسينج' },
          note: { en: 'One question turns “I wish I could” into an invitation to try.', ar: 'سؤال بسيط بيحوّل «يا ريتني» لدعوة للتجربة.' },
          alt: { en: 'A kickboxer facing a figure made of paper', ar: 'لاعبة كيك بوكسينج أمام مجسّم من الورق' },
          caption: "أهو بدل ما تفضلي تقولي يا ريتني كنت أعرف أدافع عن نفسي.. إيه رأيك تتعلمي؟ 👀🥊\nمستنيينك في كلاس الكيك بوكسينج في Fit & Lift طوخ.\nابعتيلنا واعرفي مواعيد التمرين.",
        },
        {
          date: '2026-12-14', language: 'ar',
          source: 'https://www.facebook.com/reel/1149817074510438/',
          preview: '/images/zero-to-one/training-mistakes.webp',
          video: { file: '/videos/zero-to-one/training-mistakes.mp4', seconds: 62.9 },
          title: { en: 'Small mistakes, big difference', ar: 'غلطات صغيرة بتفرق' },
          note: { en: 'The caption promises a better session and leaves the mistakes for the Reel to show.', ar: 'الكابشن بيوعد بتمرينة أحسن، وبيسيب الغلطات نفسها للفيديو.' },
          alt: { en: 'A man squats with a loaded barbell while another man watches', ar: 'واحد بيلعب سكوات بالبار، وواحد تاني واقف جنبه بيتابعه' },
          caption: "غلطات لو خدت بالك منها هتنقل تمرينتك في حتة تانيه خالص 🔥✅",
        },
        {
          date: '2026-12-17', language: 'ar',
          source: 'https://www.facebook.com/reel/4593457870927685/',
          preview: '/images/zero-to-one/every-other-day.webp',
          video: { file: '/videos/zero-to-one/every-other-day.mp4', seconds: 20.7 },
          title: { en: 'The every-other-day friend', ar: 'صاحبك بتاع يوم آه ويوم لأ' },
          note: { en: 'One line describes a friend everyone has. The days of the week on screen finish the joke.', ar: 'جملة واحدة عن صاحب كلنا عارفينه، وأيام الأسبوع على الشاشة بتكمّل النكتة.' },
          alt: { en: 'Two men hold dumbbells under the on-screen words “POV: Saturday”', ar: 'اتنين ماسكين دمبلز في الجيم، ومكتوب على الشاشة «POV: السبت»' },
          caption: "صاحبك اللي بيتمرن يوم و سيبك يوم 😂😂✅",
        },
        {
          date: '2026-12-20', language: 'ar',
          source: 'https://www.facebook.com/reel/1894170534911914/',
          preview: '/images/zero-to-one/busy-machines.webp',
          video: { file: '/videos/zero-to-one/busy-machines.mp4', seconds: 41.1 },
          title: { en: 'Busy machines? Not here', ar: 'الأجهزة زحمة؟ مش هنا' },
          note: { en: 'The first line is a complaint every gym-goer knows. The second turns it around.', ar: 'أول سطر شكوى كل اللي بيتمرن عارفها، والسطر التاني بيقلبها.' },
          alt: { en: 'People stand around a chest press machine that is already in use', ar: 'ناس واقفة حوالين جهاز صدر عليه حد بيتمرن' },
          caption: "الأجهزه زحمه \nبس مش عندنا 😅✅",
        },
      ],
    },
    { name: 'FIT & LIFT GYM Quwaysna', short: 'Fit & Lift قويسنا', family: 'fit-and-lift', tint: '#7d9c2f', page: 'https://www.facebook.com/profile.php?id=100090471411581', logo: '/images/zero-to-one/fit.webp',
      posts: [
        {
          date: '2026-12-22', language: 'ar',
          source: 'https://www.facebook.com/reel/2151631385715292/',
          preview: '/images/zero-to-one/el-naddaha.webp',
          video: { file: '/videos/zero-to-one/el-naddaha.mp4', seconds: 38.1 },
          title: { en: 'El-Naddaha knows your name', ar: 'النداهة عارفة اسمك' },
          note: { en: 'The voice from Egyptian folk tales that calls people by name now has a New Year offer to announce.', ar: 'النداهة اللي في الحكايات بتنادي الناس بأساميهم، والمرة دي بتنادي على عروض رأس السنة.' },
          alt: { en: 'A man in a white cap and a Fit & Lift T-shirt sits facing two others in a dark, green-lit gym', ar: 'واحد بكاب أبيض وتيشيرت Fit & Lift قاعد قدام اتنين في جيم ضلمة بإضاءة خضرا' },
          caption: "واضح إن النداهة المرة دي مش بتنادي من فراغ! 😂👻\nلو سمعت اسمك بيتقال وإنت معدّي من قدام Fit & Lift، متخافش.. دي فرصتك تلحق عروض رأس السنه قبل ما النداهة تختفي تاني! 👀\nمستني إيه؟ تعالى اشترك قبل ما تنادي عليك بالاسم",
        },
      ],
    },
  ],
  otherAccounts: [
    { name: 'كشري هند فرع فاقوس', page: 'https://www.facebook.com/koshry.hend', logo: '/images/zero-to-one/hend.webp' },
  ],
};

/** The page fragment that opens a publication, taken from its artwork's file name: /work/zero-to-one/#the-investigation */
export const publicationId = (post: Publication) => post.preview.replace(/^.*\/|\.\w+$/g, '');
