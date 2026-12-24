import type { Bilingual, Language } from './content';

/**
 * One line of a screenplay page: spoken, a direction, the writer's note to the actors, or read over the picture.
 * `at` lists the seconds where the line is heard or seen in the script's film. A line the film leaves out has none.
 */
export type ScriptLine = { at?: number[]; text: string } & ({ kind: 'dialogue'; speaker: string } | { kind: 'direction' | 'note' | 'voice-over' });
/** `still` is a frame of the scene from the script's film. A scene that is only in the script has none. */
export type ScriptScene = { heading: string; still?: string; lines: ScriptLine[] };
/** An original script, word for word. Never a transcript of a video, and never the caption. */
export type Script = { campaign: Bilingual; concept: string; language: Language; scenes: ScriptScene[] };

/** `id` is the page fragment that opens the piece: /work/zero-to-one/#the-investigation. `source` is the original publication. */
type Entry = { id: string; date: string; language: Language; source: string; title: Bilingual; note: Bilingual; caption: string };
type Artwork = { preview: string; alt: Bilingual };
/** A video that plays on the site. `preview` is its poster. */
export type Film = Artwork & { video: { file: string; seconds: number } };
/**
 * One piece of writing, shown according to its kind:
 * - `post`: a caption beside the artwork it was published with.
 * - `reel`: a caption beside a playable video.
 * - `caption`: the caption on its own.
 * - `script`: an original script to read, with its caption. `film` adds the published video, which plays beside the script.
 * This file is sent to the browser. A `caption`, or a `script` without a `film`, carries no image or video, so keep those out.
 */
export type Post = Entry & Artwork & { kind: 'post' };
export type Reel = Entry & Film & { kind: 'reel' };
export type CaptionSample = Entry & { kind: 'caption' };
export type ScriptProject = Entry & { kind: 'script'; script: Script; film?: Film };
export type Publication = Post | Reel | CaptionSample | ScriptProject;
/** The video that plays with a piece, if there is one. */
export const filmOf = (post: Publication): Film | undefined => (post.kind === 'reel' ? post : post.kind === 'script' ? post.film : undefined);
type Account = { name: string; page: string; logo?: string };
export type Agency = {
  /** `family` links neighbouring accounts of one brand, such as two branches, on the constellation. */
  brands: (Account & { short: string; tint: string; logo: string; family?: string; posts: Publication[] })[];
  otherAccounts: Account[];
};

/** Fit & Lift Toukh, Black Friday 2026. */
const theInvestigation: Script = {
  campaign: { en: 'Black Friday – 20% Discount', ar: 'Black Friday – 20% Discount' },
  concept: 'The Investigation',
  language: 'ar',
  scenes: [
    {
      heading: 'المشهد الأول – بداية التحقيق',
      lines: [
        { kind: 'dialogue', speaker: 'المحقق', text: 'إنت متهم إنك عرفت بالعرض وسكت!' },
        { kind: 'dialogue', speaker: 'المتهم', text: 'عرض إيه يا باشا؟ أنا مش فاهم حاجة!' },
        { kind: 'dialogue', speaker: 'المحقق', text: 'متستعبطش.. إحنا عارفين كل حاجة!' },
      ],
    },
    {
      heading: 'المشهد الثاني – كشف الأدلة',
      lines: [
        { kind: 'direction', text: 'المحقق بيطلع صورة أو موبايل عليه إعلان Fit & Lift.' },
        { kind: 'dialogue', speaker: 'المحقق', text: 'يوم الخميس الساعة 8، شفت إعلان إن Fit & Lift عاملين خصم 20% على الاشتراك بمناسبة Black Friday.' },
        { kind: 'dialogue', speaker: 'المتهم', text: 'أيوه.. بس أنا مكنتش متأكد!' },
        { kind: 'dialogue', speaker: 'المحقق', text: 'ومقولتش لصحابك ليه؟!' },
        { kind: 'dialogue', speaker: 'المتهم', text: 'يا باشا كنت عايز ألحق أشترك الأول!' },
      ],
    },
    {
      heading: 'المشهد الثالث – الحكم',
      lines: [
        { kind: 'direction', text: 'المحقق يقوم من مكانه بعصبية:' },
        { kind: 'dialogue', speaker: 'المحقق', text: 'يعني قررت تحرم صحابك من خصم 20%؟!' },
        { kind: 'dialogue', speaker: 'المتهم', text: 'يا باشا أنا حر!' },
        { kind: 'dialogue', speaker: 'المحقق', text: 'حر؟! طب اسمع الحكم: كل أصحابك يعرفوا بالعرض.. وإنت تدفع تمن السكوت ده!' },
      ],
    },
    {
      heading: 'المشهد الأخير',
      lines: [
        { kind: 'direction', text: 'Cut على لقطة للجيم وشخص بيقول:' },
        { kind: 'voice-over', text: '«متبقاش زي صاحبنا.. الحق خصم 20% على اشتراكك في Fit & Lift بمناسبة Black Friday. وابعت لصاحبك اللي دايمًا بيخبي العروض!»' },
      ],
    },
  ],
};

/** Fit & Lift Toukh, New Year offer. Copied from Shimaa's document, spelling and punctuation included. The times were checked against the published video. */
const procrastinationClinic: Script = {
  campaign: { en: 'New Year offer', ar: 'عرض السنة الجديدة' },
  concept: 'عيادة علاج التأجيل',
  language: 'ar',
  scenes: [
    {
      heading: 'في أول الفيديو:',
      still: '/images/zero-to-one/procrastination-clinic/opening.webp',
      lines: [
        { kind: 'direction', text: 'عيادة علاج التأجيل — على اليافطه قبل ما يخش المكتب', at: [0] },
        { kind: 'note', text: 'المريض بيتعامل انوا مدمن ومش طايق نفسوا' },
      ],
    },
    {
      heading: 'المشهد ١ —',
      still: '/images/zero-to-one/procrastination-clinic/scene-1.webp',
      lines: [
        { kind: 'direction', text: 'المريض بيخش بيجري، بيمسح عرقه، وبيقعد على طرف الكرسي ورجله بتخبط في الأرض.', at: [0.7] },
        { kind: 'dialogue', speaker: 'المريض', text: 'يا دكتور أنا مش ماشي. كل ما أقول هبدأ جيم، أرجع في كلامي.', at: [5.2] },
        { kind: 'dialogue', speaker: 'الدكتور', text: 'اهدى كده وقولى. آخر مرة نزلت الجيم إمتى؟', at: [10.4] },
        { kind: 'dialogue', speaker: 'المريض', text: '(بيسكت ويبص في الهوا) مش فاكر… بس فاكر إني كنت ناوي.', at: [12.9] },
        { kind: 'dialogue', speaker: 'الدكتور', text: 'يعني ولا مرة.', at: [16.6] },
        { kind: 'dialogue', speaker: 'المريض', text: 'كنت ناوي بجد يا دكتور.' },
      ],
    },
    {
      heading: 'المشهد ٢ —',
      still: '/images/zero-to-one/procrastination-clinic/scene-2.webp',
      lines: [
        { kind: 'dialogue', speaker: 'الدكتور', text: 'بتقول هبدأ السبت؟', at: [17.8] },
        { kind: 'dialogue', speaker: 'المريض', text: '(بيتنرفز) كل سبت يا دكتور! السبت بقى بيجيلي في الكابوس.', at: [19.6, 21.8] },
        { kind: 'dialogue', speaker: 'الدكتور', text: 'ليه بس؟', at: [21.2] },
        { kind: 'dialogue', speaker: 'المريض', text: 'لأن كل حاجة في الدنيا بتبدأ السبت… وأنا قاعد مستني السبت.' },
      ],
    },
    {
      heading: 'المشهد ٣ —',
      lines: [
        { kind: 'direction', text: 'الدكتور بيفتح ملف وبيقرا.' },
        { kind: 'dialogue', speaker: 'الدكتور', text: 'أمال إيه. دي أعراض «متلازمة السبت الجاي»، ومعاها نشاط رياضي خيالي من الدرجة التالتة.' },
        { kind: 'dialogue', speaker: 'المريض', text: 'يعني أنا في حتة وحشة؟' },
        { kind: 'dialogue', speaker: 'الدكتور', text: 'وحشة أوي. إنت وصلت إنك بتتمرن في أحلامك.' },
        { kind: 'dialogue', speaker: 'المريض', text: '(بيحط إيده على دماغه) حتى وأنا نايم؟!' },
        { kind: 'dialogue', speaker: 'الدكتور', text: 'وبتصحى تعبان كمان.' },
      ],
    },
    {
      heading: 'المشهد ٤ —',
      still: '/images/zero-to-one/procrastination-clinic/scene-4.webp',
      lines: [
        { kind: 'dialogue', speaker: 'الدكتور', text: 'بس أنا عندي الدوا.', at: [23.1] },
        { kind: 'dialogue', speaker: 'المريض', text: 'قول بسرعه انا تعبت.', at: [24.6] },
        { kind: 'dialogue', speaker: 'الدكتور', text: 'مش دوا. ده مكان.', at: [25.7] },
        { kind: 'dialogue', speaker: 'المريض', text: 'مكان إيه؟', at: [27] },
        { kind: 'dialogue', speaker: 'الدكتور', text: 'جيم اسمه فيت اند ليفت.', at: [27.8] },
        { kind: 'direction', text: '(السكرتيرة بتخبط وبتفتح الباب)' },
        { kind: 'dialogue', speaker: 'السكرتيرة', text: 'يا دكتور، عرض السنة الجديدة لسه شغال؟' },
        { kind: 'dialogue', speaker: 'الدكتور', text: 'أيوه، ٢٠٪. سيبيه معايا' },
        { kind: 'dialogue', speaker: 'السكرتيرة', text: 'تمام يا دكتور. (بتقفل الباب)' },
        { kind: 'dialogue', speaker: 'المريض', text: '(بيتعدل ويهدى فجأة) اكتبلي ده بسرعة قبل ما أقول «بعدين».', at: [31.8] },
        { kind: 'dialogue', speaker: 'الدكتور', text: 'أخيرًا… حالة فيها أمل.' },
      ],
    },
    {
      heading: 'المشهد ٥ —',
      still: '/images/zero-to-one/procrastination-clinic/scene-5.webp',
      lines: [
        { kind: 'direction', text: 'المريض بياخد الورقة وبيطلع، وعند الباب بيبصله.', at: [38.5] },
        { kind: 'dialogue', speaker: 'المريض', text: 'بقولك يا دكتور… حضرتك بتتمرن؟', at: [41.6] },
        { kind: 'dialogue', speaker: 'الدكتور', text: '(بيسكت شوية) … أنا كنت ناوي.', at: [44] },
      ],
    },
  ],
};

export const zeroToOne: Agency = {
  brands: [
    { name: 'Craffle', short: 'Craffle', tint: '#d58d34', page: 'https://www.facebook.com/Crafflebanha', logo: '/images/zero-to-one/craffle.webp',
      posts: [
        {
          id: 'burger', kind: 'post', date: '2026-11-29', language: 'ar',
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
          id: 'file', kind: 'post', date: '2026-12-01', language: 'ar',
          source: 'https://www.facebook.com/permalink.php?story_fbid=pfbid0a886uvJ1rJogJF7WBdVKmtBZBndmi9iuoSN5a3WznkGRCgZ8hkjwbmdG2ivfYLiFl&id=61584348549250',
          preview: '/images/zero-to-one/file.webp',
          title: { en: 'The sealed envelope', ar: 'سرّ الظرف المقفول' },
          note: { en: 'The date on the envelope is the first clue. The last line asks readers to guess the rest.', ar: 'التاريخ على الظرف هو أول خيط، وآخر سؤال بيسيب الباقي لخيال القارئ.' },
          alt: { en: 'A sealed envelope marked 12/12', ar: 'ظرف مقفول بالشمع وموعد ١٢/١٢' },
          caption: "فيه ملف وصلنا النهارده.. ومكتوب عليه ممنوع يتفتح قبل 12/12! 👀\nبس واضح إن فيه حاجة جواه بدأت تظهر قبل معادها..\nتفتكروا إيه الحكاية؟ 🤔",
        },
        {
          id: 'puzzle', kind: 'post', date: '2026-12-02', language: 'ar',
          source: 'https://www.facebook.com/permalink.php?story_fbid=pfbid0KuUfMaHojPLZtzagKyjr1PJvpCLTsedYA3pyTJ9rkVmaziqkAyV8FaJg688dFGcvl&id=61584348549250',
          preview: '/images/zero-to-one/puzzle.webp',
          title: { en: 'The first piece of the puzzle', ar: 'أول قطعة في البازل' },
          note: { en: 'The first clue was a date. Now there’s a puzzle to solve together.', ar: 'الحكاية بدأت بتاريخ على ظرف، ودلوقتي فيه صورة هنركّبها سوا.' },
          alt: { en: 'The first puzzle piece beside the envelope', ar: 'أول قطعة بازل جنب الظرف' },
          caption: "واضح إن الملف مش فاضي.. 👀\nأول قطعة ظهرت، بس لسه مش قادرين نفهم الصورة كاملة!\nهنفضل نجمع القطع لحد ما الحكاية تكشف نفسها. 🧩",
        },
        {
          id: 'pieces', kind: 'post', date: '2026-12-03', language: 'ar',
          source: 'https://www.facebook.com/permalink.php?story_fbid=pfbid02ADhXJbPrvh3dEJKMtfSGxNd8BXzz9WZybsLF8K5Y2semnZnwziyAx3JJsS2NJMgNl&id=61584348549250',
          preview: '/images/zero-to-one/pieces.webp',
          title: { en: 'The picture takes shape', ar: 'الصورة بتوضح' },
          note: { en: '“Piece by piece” sets the pace for a reveal that’s still just out of reach.', ar: '«قطعة ورا قطعة» بتدي الحكاية إيقاعها، وكل مرة بنشوف جزء أكتر من الصورة.' },
          alt: { en: 'Two puzzle pieces coming together', ar: 'قطعتين بازل بيكمّلوا بعض' },
          caption: "قطعة ورا قطعة.. الصورة بتبدأ توضح.\nبس لسه فيه أجزاء ناقصة، ولسه مش هتكتشفوا دلوقتى! 🤫\nخليك متابع عشان نشوف الحكاية هتوصل لفين.",
        },
        {
          id: 'expiry-date', kind: 'post', date: '2026-12-15', language: 'ar',
          source: 'https://www.facebook.com/61584348549250/posts/122153733015144951/',
          preview: '/images/zero-to-one/expiry-date.webp',
          title: { en: 'The box from last summer', ar: 'علبة من الصيف اللي فات' },
          note: { en: 'An opened box and a strip with one pill left. Small things from home lead to a question for the pharmacy.', ar: 'علبة مفتوحة وشريط فاضل منه حباية. تفاصيل من كل بيت بتوصّل لسؤال الصيدلية.' },
          alt: { en: 'A woman checking the expiry date on a medicine bottle', ar: 'سيدة بتبص على تاريخ الصلاحية على إزازة دوا' },
          caption: "آخر مرة بصيتي على تاريخ الصلاحية كانت إمتى؟ 🤔\nعلبة فتحناها في الصيف وسبناها، وشريط فاضل منه حباية.\nوالشراب والقطرة مدة استخدامهم بتقل بعد ما تفتحيهم.\nاسألي صيدلية د.نورهان عن مدة كل واحد، وابعتيلنا صورة أي علبة مش متأكدة منها 📸\n📍 جمجرة الجديدة - شارع المدرسة الابتدائي\n01007769876\n0133886565",
        },
        {
          id: 'kids-moisturizer', kind: 'post', date: '2026-12-19', language: 'ar',
          source: 'https://www.facebook.com/61584348549250/posts/122154178005144951/',
          preview: '/images/zero-to-one/kids-moisturizer.webp',
          title: { en: 'Before going out in the cold', ar: 'قبل ما ينزل في البرد' },
          note: { en: 'The advice comes in three steps: what to use, when to use it, and when to see a doctor.', ar: 'النصيحة في تلات خطوات: تستخدمي إيه، وإمتى، وإمتى تسألي الدكتور.' },
          alt: { en: 'A woman comforts a boy whose face is red and peeling', ar: 'سيدة بتطبطب على ولد وشه محمر وبيقشر' },
          caption: "البرد والهوا ممكن ينشفوا بشرة طفلك 🤍\nاستخدمي مرطب مناسب للأطفال زي Blankie Kids Daily Moisturizer، خصوصًا قبل الخروج.\nولو الاحمرار شديد أو فيه تشققات، استشيري دكتور أطفال.\nعندك سؤال؟ ابعتيلنا وإحنا هنرد عليكى🤍\nصيدلية د. نورهان\n📍 جمجرة الجديدة - شارع المدرسة الابتدائي\n01007769876\n0133886565",
        },
        {
          id: 'hand-cream', kind: 'post', date: '2026-12-22', language: 'ar',
          source: 'https://www.facebook.com/61584348549250/posts/122154501045144951/',
          preview: '/images/zero-to-one/hand-cream.webp',
          title: { en: 'Winter starts at your fingertips', ar: 'الشتا بيبان على الإيد' },
          note: { en: 'Tight, dry hands announce the season. The product comes in only after that feeling.', ar: 'الإيد الناشفة هي اللي بتعلن عن الشتا، والمنتج بييجي بعد الإحساس ده.' },
          alt: { en: 'A woman looks at the dry, red skin on her hands', ar: 'سيدة بتبص على إيديها الناشفة والمحمرّة' },
          caption: "لما إيدك تبدأ تشد وتجف، ده التنبيه الأول للشتا ❄️\nTelofill Hand Cream للبشرة الجافة والحساسة، بيرطّب ويغذّي ويحمي إيدك من الجفاف يوم بعد يوم.\nولو الجفاف زاد أو ظهر احمرار، اعرضيه على دكتور.\nاسأليى صيدلية دكتور نورهان عن الكريم المناسب لنوع بشرتك 🤍\n📍 جمجرة الجديدة - شارع المدرسة الابتدائي\n01007769876\n0133886565",
        },
      ],
    },
    { name: 'Lumira Clinic', short: 'Lumira', tint: '#bd8654', page: 'https://www.facebook.com/lumiraclinic', logo: '/images/zero-to-one/lumira.webp',
      posts: [
        {
          id: 'winter', kind: 'post', date: '2026-11-30', language: 'ar',
          source: 'https://www.facebook.com/story.php?story_fbid=122184914450993831&id=61579814931252',
          preview: '/images/zero-to-one/winter.webp',
          title: { en: 'Eczema in winter', ar: 'الإكزيما في عزّ البرد' },
          note: { en: 'The caption opens with the itch of dry skin, well before it mentions the clinic.', ar: 'البداية من إحساس المريضة بالجفاف والحكّة، قبل ما ييجي ذكر العيادة.' },
          alt: { en: 'A woman touching her irritated cheek', ar: 'سيدة بتلمس خدها الملتهب' },
          caption: "برد الشتا بيزود الجفاف والحكة والإحمرار، وبيتعب أصحاب الإكزيما أكتر ❄️\nمتستنيش الأعراض تزيد أو تأثر على راحتك.\nفي لوميرا، هنساعدك تعرفي حالة بشرتك وتبدأي خطة العلاج المناسبة تحت إشراف دكاترة جلدية متخصصين. 💚\nاحجزى إستشارتك دلوقتي وخلي بشرتك مستعدة للشتا",
        },
        {
          id: 'dandruff', kind: 'post', date: '2026-12-24', language: 'ar',
          source: 'https://www.facebook.com/61579814931252/posts/122187427730993831/',
          preview: '/images/zero-to-one/dandruff.webp',
          title: { en: 'Same flakes, different causes', ar: 'نفس القشرة، وأسباب مختلفة' },
          note: { en: '“It could be” comes back three times, so the question of why arrives before the check-up does.', ar: '«ممكن تكون» اتكررت تلات مرات، فالسؤال عن السبب بييجي قبل الكلام عن الكشف.' },
          alt: { en: 'A woman holds a mirror and touches the flakes in her hair', ar: 'سيدة ماسكة مراية وبتلمس القشرة في شعرها' },
          caption: "القشرة اللي على كتفك مش دايمًا ليها سبب واحد.\n\nممكن تكون جفاف في فروة الرأس، وممكن تكون التهاب، وممكن تكون حاجة تانية خالص.🙆‍♀️\n\nوعشان كده نفس العلاج مش بينفع للكل.❌\n\nفي لوميرا، الدكتور بيكشف على فروة رأسك باستخدام جهاز الديرموسكوب، عشان يفحص فروة الرأس ويحدد سبب القشرة بدقة، وبعدها يختار العلاج الأنسب لحالتك.👌\n\nلأن العلاج الصح بيبدأ من التشخيص الصح. ✨\n\nالعنوان: بنها - الاهرام - شارع فرغلي - بجوار حضانة بنجو - عمارة الرحمن الرحيم - الدور التانى.\nللحجز \n  :01034561005 - 01228226661",
        },
      ],
    },
    { name: 'دكتورة اللحمة د.ورد عيسى', short: 'دكتورة اللحمة', tint: '#c34a38', page: 'https://www.facebook.com/Dr.La7ma', logo: '/images/zero-to-one/la7ma.webp',
      posts: [
        {
          id: 'opening', kind: 'post', date: '2026-11-23', language: 'ar',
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
          id: 'first-race', kind: 'post', date: '2026-12-12', language: 'ar',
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
          id: 'the-investigation', kind: 'script', date: '2026-11-24', language: 'ar',
          source: 'https://www.facebook.com/reel/1662789924694385/',
          title: { en: 'The Investigation', ar: 'التحقيق' },
          note: { en: 'Keeping a discount to yourself becomes a crime. The sentence: everyone finds out.', ar: 'اللي خبّى الخصم عن صحابه بقى متهم، والحكم إن الكل يعرف.' },
          caption: "بلاش طمع و خلي الكل يستفاد معاك بعرض ال Black Friday من Fit and Lift ✅🔥",
          script: theInvestigation,
        },
        {
          id: 'kickboxing', kind: 'post', date: '2026-12-07', language: 'ar',
          source: 'https://www.facebook.com/story.php?story_fbid=1024611367363373&id=100094435568480',
          preview: '/images/zero-to-one/kickboxing.webp',
          title: { en: 'The first kickboxing class', ar: 'أول تمرينة كيك بوكسينج' },
          note: { en: 'One question turns “I wish I could” into an invitation to try.', ar: 'سؤال بسيط بيحوّل «يا ريتني» لدعوة للتجربة.' },
          alt: { en: 'A kickboxer facing a figure made of paper', ar: 'لاعبة كيك بوكسينج أمام مجسّم من الورق' },
          caption: "أهو بدل ما تفضلي تقولي يا ريتني كنت أعرف أدافع عن نفسي.. إيه رأيك تتعلمي؟ 👀🥊\nمستنيينك في كلاس الكيك بوكسينج في Fit & Lift طوخ.\nابعتيلنا واعرفي مواعيد التمرين.",
        },
        {
          id: 'training-mistakes', kind: 'caption', date: '2026-12-14', language: 'ar',
          source: 'https://www.facebook.com/reel/1149817074510438/',
          title: { en: 'Small mistakes, big difference', ar: 'غلطات صغيرة بتفرق' },
          note: { en: 'The caption promises a better session without naming the mistakes. Curiosity does the rest.', ar: 'الكابشن بيوعد بتمرينة أحسن ومابيقولش الغلطات إيه، والفضول بيكمّل الباقي.' },
          caption: "غلطات لو خدت بالك منها هتنقل تمرينتك في حتة تانيه خالص 🔥✅",
        },
        {
          id: 'every-other-day', kind: 'reel', date: '2026-12-17', language: 'ar',
          source: 'https://www.facebook.com/reel/4593457870927685/',
          preview: '/images/zero-to-one/every-other-day.webp',
          video: { file: '/videos/zero-to-one/every-other-day.mp4', seconds: 20.7 },
          title: { en: 'The every-other-day friend', ar: 'صاحبك بتاع يوم آه ويوم لأ' },
          note: { en: 'One line describes a friend everyone has. The days of the week on screen finish the joke.', ar: 'جملة واحدة عن صاحب كلنا عارفينه، وأيام الأسبوع على الشاشة بتكمّل النكتة.' },
          alt: { en: 'Two men hold dumbbells under the on-screen words “POV: Saturday”', ar: 'اتنين ماسكين دمبلز في الجيم، ومكتوب على الشاشة «POV: السبت»' },
          caption: "صاحبك اللي بيتمرن يوم و سيبك يوم 😂😂✅",
        },
        {
          id: 'busy-machines', kind: 'caption', date: '2026-12-20', language: 'ar',
          source: 'https://www.facebook.com/reel/1894170534911914/',
          title: { en: 'Busy machines? Not here', ar: 'الأجهزة زحمة؟ مش هنا' },
          note: { en: 'The first line is a complaint every gym-goer knows. The second turns it around.', ar: 'أول سطر شكوى كل اللي بيتمرن عارفها، والسطر التاني بيقلبها.' },
          caption: "الأجهزه زحمه \nبس مش عندنا 😅✅",
        },
        {
          id: 'procrastination-clinic', kind: 'script', date: '2026-12-22', language: 'ar',
          source: 'https://www.facebook.com/reel/2123694754936431/',
          title: { en: 'The Procrastination Clinic', ar: 'عيادة علاج التأجيل' },
          note: { en: 'Putting the gym off until Saturday gets a diagnosis, and the prescription is a place.', ar: 'تأجيل الجيم للسبت الجاي بقى مرض له تشخيص، والروشتة فيها مكان مش دوا.' },
          caption: "عروض رأس السنة وصلت من فيت اند ليفت الكشف مجانا والروشته عليها خصم💚\nهتشترك ولا هتأجل ؟ 🙄🤔",
          script: procrastinationClinic,
          film: {
            preview: '/images/zero-to-one/procrastination-clinic.webp',
            video: { file: '/videos/zero-to-one/procrastination-clinic.mp4', seconds: 47.2 },
            alt: { en: 'The patient reads a sheet of paper while the doctor smiles behind his desk', ar: 'المريض بيقرا ورقة في إيده، والدكتور ورا المكتب بيضحك' },
          },
        },
      ],
    },
    { name: 'FIT & LIFT GYM Quwaysna', short: 'Fit & Lift قويسنا', family: 'fit-and-lift', tint: '#7d9c2f', page: 'https://www.facebook.com/profile.php?id=100090471411581', logo: '/images/zero-to-one/fit.webp',
      posts: [
        {
          id: 'el-naddaha', kind: 'caption', date: '2026-12-22', language: 'ar',
          source: 'https://www.facebook.com/reel/2151631385715292/',
          title: { en: 'El-Naddaha knows your name', ar: 'النداهة عارفة اسمك' },
          note: { en: 'The voice from Egyptian folk tales that calls people by name now has a New Year offer to announce.', ar: 'النداهة اللي في الحكايات بتنادي الناس بأساميهم، والمرة دي بتنادي على عروض رأس السنة.' },
          caption: "واضح إن النداهة المرة دي مش بتنادي من فراغ! 😂👻\nلو سمعت اسمك بيتقال وإنت معدّي من قدام Fit & Lift، متخافش.. دي فرصتك تلحق عروض رأس السنه قبل ما النداهة تختفي تاني! 👀\nمستني إيه؟ تعالى اشترك قبل ما تنادي عليك بالاسم",
        },
      ],
    },
  ],
  otherAccounts: [
    { name: 'كشري هند فرع فاقوس', page: 'https://www.facebook.com/koshry.hend', logo: '/images/zero-to-one/hend.webp' },
  ],
};
