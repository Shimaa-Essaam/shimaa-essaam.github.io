import { filmOf, zeroToOne, type Agency, type Publication } from './agencies';

export type Language = 'en' | 'ar';
export type Bilingual = { en: string; ar: string };
export const pair = (en: string, ar: string): Bilingual => ({ en, ar });
export const contact = {
 email: 'shimaaesaam72@gmail.com', phone: '+20 114 737 2924',
 linkedin: 'https://www.linkedin.com/in/shimaaesaam196014253/',
 whatsapp: (lang: Language) => `https://wa.me/201147372924?text=${encodeURIComponent(lang === 'en' ? 'Hi Shimaa! I would like to discuss a content project or work opportunity with you.' : 'أهلًا شيماء! حابب أتكلم معاكي عن مشروع محتوى أو فرصة عمل.')}`,
};
export type Category = 'video' | 'design' | 'strategy';
export type Testimonial = { quote: Bilingual; name: string; role: Bilingual };
/**
 * One published design. `id` names the files in public/images (full size), images/thumbs and
 * images/large (see docs/adding-work.md). `source` is the exact post the design was published in;
 * leave it out when the post is unknown rather than guessing. A carousel lists its other slides in `slides`.
 */
export type Design = { id: string; caption: Bilingual; source?: string; slides?: string[] };
export type Project = ({ agency: Agency } | { agency?: never; audience: Bilingual; approach: Bilingual }) & {
 slug: string; brand: string; category: Category; title: Bilingual; subtitle: Bilingual; summary: Bilingual; role: Bilingual; cover: string;
 designs?: Design[]; videos?: string[]; documents?: { file: string; label: Bilingual; preview: string }[]; color: string;
 /**
  * PLACEHOLDER — case-study outcome. Leave undefined until there is a real, attributable
  * result (e.g. reach, engagement, enrolments, client feedback). The "Outcome" section
  * only renders when this is set, so nothing invented ever appears on the site.
  */
 outcome?: Bilingual;
 /** PLACEHOLDER — a real client quote with the person's name and role. Renders only when set. */
 testimonial?: Testimonial;
};
export const categories = {
 all: pair('All work', 'كل الأعمال'), video: pair('Videos & scripts', 'الفيديوهات والسكريبتات'),
 design: pair('Social copy', 'كتابة المنشورات'), strategy: pair('Content planning', 'تخطيط المحتوى'),
};
export const videoTitles: Record<string, Bilingual> = {
 'video-14': pair('Starting a language from scratch', 'تعلّم لغة من الصفر'),
 'video-13': pair('A familiar phrase, a Spanish twist', 'جملة مألوفة بلمسة إسباني'),
 'video-12': pair('German articles, made simple', 'أدوات التعريف في الألماني ببساطة'),
 'video-01': pair('A question worth answering', 'سؤال يستحق الإجابة'),
 'video-02': pair('A space to get things done', 'مساحة تساعدك تنجز'),
 'video-03': pair('A moment of Spanish', 'دقيقة إسباني'),
 'video-04': pair('Spanish, made approachable', 'الإسباني بطريقة قريبة'),
 'video-05': pair('Spanish courses, closer to home', 'كورس الإسباني أقرب ليك'),
 'video-06': pair('A familiar face. A new context.', 'مشهد مألوف في سياق جديد'),
 'video-07': pair('A little German inspiration', 'خطوة نحو الألماني'),
 'video-08': pair('Language learning meets pop culture', 'تعلّم اللغات بروح خفيفة'),
 'video-09': pair('A conversation with Creativo', 'حوار مع كرياتيفو'),
 'video-10': pair('The relatable side of learning', 'الجانب الخفيف من التعلّم'),
 'video-11': pair('Everyday Spanish expressions', 'تعبيرات إسبانية للحياة اليومية'),
};
export const videoDetails: Record<string, {label:Bilingual;description:Bilingual}> = {
 'video-14': {
  label:pair('LANGUAGE LEARNING','تعلّم اللغات'),
  description:pair('A Creativo presenter discusses language learning and starting from scratch, with Arabic captions and supporting footage.', 'فيديو من كرياتيفو يناقش تعلّم اللغات والبدء من الصفر، مع نصوص عربية ولقطات توضيحية.'),
 },
};
export const durations: Record<string, string> = { 'video-14':'0:57', 'video-13':'0:12', 'video-12':'0:42', 'video-01':'0:33','video-02':'0:24','video-03':'0:16','video-04':'0:40','video-05':'0:29','video-06':'0:27','video-07':'0:38','video-08':'0:17','video-09':'0:18','video-10':'0:15','video-11':'0:33' };
export const projects: Project[] = [
 { slug:'zero-to-one', brand:'Zero to One', category:'design', color:'rose', agency:zeroToOne,
  title:pair('Zero to One', 'Zero to One'),
  subtitle:pair('Content Creator · November 2026 – present', 'صانعة محتوى · نوفمبر ٢٠٢٦ حتى الآن'),
  summary:pair('Captions and original scripts I wrote for brands at Zero to One, from food and healthcare to fitness.', 'كابشن وسكريبتات أصلية كتبتها لبراندات في وكالة Zero to One، من المطاعم والرعاية الصحية للّياقة البدنية.'),
  role:pair('Content Creator · November 2026 – present', 'صانعة محتوى · نوفمبر ٢٠٢٦ حتى الآن'), cover:'/images/zero-to-one/agency.webp' },
 { slug:'creativo-reels', brand:'Creativo Languages Institute', category:'video', color:'peach',
  title:pair('Making languages feel closer.', 'اللغات أقرب مما تتخيّل.'),
  subtitle:pair('Language lessons & course promotion', 'شرح اللغات والتعريف بالكورسات'),
  summary:pair('Short-form content that puts the people and language-learning experience at Creativo in focus. Clear subtitles and carefully timed edits keep the message easy to follow.', 'محتوى قصير يسلّط الضوء على الأشخاص وتجربة تعلّم اللغات في كرياتيفو، مع نصوص واضحة على الشاشة ومونتاج يساعد على متابعة الرسالة.'),
  audience:pair('People exploring language courses and practical ways to improve their skills.', 'الأشخاص المهتمون بكورسات اللغات وتطوير مهاراتهم بشكل عملي.'),
  approach:pair('Build each reel around one message. Shape the script, edit the footage, and use on-screen text to support the spoken content.', 'تركيز كل فيديو على رسالة واحدة، مع كتابة السكريبت ومونتاج اللقطات وإضافة النصوص الداعمة للكلام.'),
  role:pair('Scriptwriting · Video editing', 'كتابة السكريبت · مونتاج الفيديو'), cover:'/images/video-04.jpg', videos:['video-14','video-12','video-04','video-01','video-03','video-07','video-09','video-05','video-11'] },
 { slug:'spanish-social-content', brand:'Creativo Languages Institute', category:'design',color:'cream',
  title:pair('A new language. A familiar voice.', 'لغة جديدة بصوت قريب.'),
  subtitle:pair('Spanish course social content', 'محتوى السوشيال لكورسات الإسباني'),
  summary:pair('A collection of Arabic social posts for Spanish learning. Everyday expressions, local references, and playful ideas bring the subject closer to the audience.', 'مجموعة منشورات عربية لتعلّم الإسباني، بتعبيرات يومية وإشارات محلية وأفكار خفيفة تقرّب الموضوع للجمهور.'),
  audience:pair('Arabic-speaking learners exploring Spanish courses, particularly in Tanta.', 'المهتمون بتعلّم الإسباني من الناطقين بالعربية، خصوصًا في طنطا.'),
  approach:pair('Pair a recognizable hook with a clear message. Move between course promotion, useful vocabulary, and posts that invite a response.', 'ربط بداية لافتة برسالة واضحة، والتنويع بين التعريف بالكورس والمفردات المفيدة والمنشورات التي تشجّع التفاعل.'),
  role:pair('Content ideas · Copywriting', 'أفكار المحتوى · الكتابة'), cover:'/images/image-09.webp', designs:[
   { id:'image-09', caption:pair('Tanta, the city of Spanish', 'طنطا بقت بلد الإسباني'), source:'https://www.facebook.com/photo/?fbid=1456985116457005&set=a.557295843092608' },
   { id:'image-02', caption:pair('Leave the bread to the baker', 'ادي العيش لخبازه') },
   { id:'image-01', caption:pair('We don’t rely on motivation', 'احنا مبنعتمدش على الحماس'), source:'https://www.facebook.com/photo.php?fbid=1526658582822991' },
   { id:'image-03', caption:pair('Everyday verbs in Spanish', 'أفعال يومية بالإسبانية'), source:'https://www.facebook.com/photo.php?fbid=1487433366745513' },
   { id:'image-04', caption:pair('Spanish, from start to finish', 'من طقطق لسلام عليكم بالإسباني') },
   { id:'image-05', caption:pair('Shorten the distance', 'اختصر المسافة'), source:'https://www.facebook.com/photo.php?fbid=1489223769899806' },
   { id:'image-10', caption:pair('Match prediction contest', 'مسابقة توقّع الماتش'), source:'https://www.facebook.com/photo.php?fbid=1450535063768677' },
   { id:'image-12', caption:pair('Start and stall? Not with us', 'بتبدأ وتكسل؟ معانا مش هتقف!'), source:'https://www.facebook.com/photo?fbid=1593915736097275' },
   { id:'image-14', caption:pair('A real upgrade, in Tanta', 'كورس إسباني يعملك Upgrade في طنطا') },
   { id:'image-15', slides:['image-16','image-17','image-18'], caption:pair('Common Spanish mistakes', 'أخطاء شائعة في تعلّم الإسباني'), source:'https://www.facebook.com/koraasarcasm/posts/pfbid02xA5bseJM4K9oX2vzsBSFnvQFKBsdfDUHbHS7cySXgNdBAiEzpbnvfi14B93pVWjwl' },
   { id:'image-21', caption:pair('Woman in red presenting a half-price Spanish course offer for February', 'عرض فبراير لكورس الإسباني بنصف السعر تقدّمه شابة ترتدي الأحمر') },
  ] },
 { slug:'espacio-space',brand:'Espacio',category:'video',color:'rose',
  title:pair('More than a place to work.', 'مساحة لأكثر من مجرد شغل.'),
  subtitle:pair('A short-form space introduction', 'فيديو قصير للتعريف بالمكان'),
  summary:pair('A quick introduction to the Espacio space, combining interior footage, concise text, and a steady rhythm to give viewers a feel for the place.', 'تعريف سريع بمساحة إسباسيو، يجمع لقطات المكان مع نصوص مختصرة وإيقاع متوازن لنقل إحساس التجربة.'),
  audience:pair('People looking for a place to work, study, or meet.', 'الباحثون عن مساحة للشغل أو المذاكرة أو الاجتماعات.'),
  approach:pair('Let the space lead the story. Connect the shots with short on-screen phrases and an edit that keeps the tour moving.', 'جعل المكان محور الحكاية، وربط اللقطات بعبارات قصيرة ومونتاج يحافظ على انسيابية الجولة.'),
  role:pair('Scriptwriting · Video editing', 'كتابة السكريبت · مونتاج الفيديو'),cover:'/images/video-02.jpg',videos:['video-02'] },
 { slug:'relatable-language-content',brand:'Creativo Languages Institute',category:'video',color:'lilac',
  title:pair('A little humor goes a long way.', 'فكرة خفيفة تفتح الكلام.'),
  subtitle:pair('Trend & meme-based language content', 'محتوى لغات بالترندات والمشاهد الساخرة'),
  summary:pair('Short edits that connect language learning with recognizable moments from popular culture. The captions add a new context and keep the message grounded in the audience’s everyday experience.', 'فيديوهات قصيرة تربط تعلّم اللغات بمواقف مألوفة من الثقافة الشعبية، مع نصوص تمنح اللقطات سياقًا جديدًا وقريبًا من تجربة الجمهور اليومية.'),
  audience:pair('Social media audiences who connect with humor and everyday learning situations.', 'جمهور السوشيال ميديا المتفاعل مع الفكاهة ومواقف التعلّم اليومية.'),
  approach:pair('Choose a relatable moment, write the framing message, and shape the timing through captions and editing.', 'اختيار موقف قريب من الجمهور، وكتابة الرسالة المناسبة، وضبط توقيتها بالنصوص والمونتاج.'),
  role:pair('Content adaptation · Scriptwriting · Video editing', 'توظيف المحتوى · كتابة السكريبت · المونتاج'),cover:'/images/video-06.jpg',videos:['video-13','video-06','video-08','video-10'] },
 { slug:'english-course-content',brand:'Creativo Languages Institute',category:'design',color:'peach',
  title:pair('English for everyday life.', 'إنجليزي للحياة اليومية.'),
  subtitle:pair('English course promotional content', 'محتوى تعريفي لكورسات الإنجليزي'),
  summary:pair('Social posts that frame English learning around practical situations and a more approachable learning experience.', 'منشورات تقدّم تعلّم الإنجليزي من خلال المواقف العملية وتجربة تعلّم أقرب للناس.'),
  audience:pair('Arabic-speaking learners looking for practical English courses.', 'المهتمون من الناطقين بالعربية بكورسات إنجليزي عملية.'),
  approach:pair('Start with a familiar situation and connect it to a reason to learn English.', 'البداية بموقف مألوف وربطه بسبب عملي لتعلّم الإنجليزي.'),
  role:pair('Copywriting', 'كتابة المحتوى'),cover:'/images/image-06.webp',designs:[
   { id:'image-06', caption:pair('English without the filler', 'الـEnglish بعيدًا عن الحشو') },
   { id:'image-07', caption:pair('English in Tanta, done differently', 'الـEnglish في طنطا بقى حاجة تانية') },
  ] },
 { slug:'espacio-accounting',brand:'Espacio',category:'design',color:'rose',
  title:pair('Skills beyond the certificate.', 'مهارة تتجاوز الشهادة.'),
  subtitle:pair('Accounting course copy', 'منشورات تعريفية لكورس المحاسبة'),
  summary:pair('Two promotional directions for an accounting course, highlighting hands-on learning and the connection between study and practical work.', 'فكرتان للتعريف بكورس محاسبة، يبرزان التطبيق العملي والربط بين الدراسة والشغل.'),
  audience:pair('People exploring accounting training and practical career skills.', 'المهتمون بالتدريب في المحاسبة واكتساب مهارات عملية للشغل.'),
  approach:pair('Open with the practical skills students can gain, then introduce the course.', 'تقديم المهارات العملية اللي هيكتسبها الطالب قبل تفاصيل الكورس.'),
  role:pair('Copywriting', 'كتابة المحتوى'),cover:'/images/image-11.webp',designs:[
   { id:'image-11', caption:pair('More than a certificate', 'مش مجرد شهادة في إيدك') },
   { id:'image-08', caption:pair('Accounting, the practical way', 'كورس المحاسبة بأسلوب عملي') },
  ] },
 { slug:'language-audience-research',brand:'Creativo Languages Institute',category:'strategy',color:'sage',
  title:pair('Good content starts with people.', 'المحتوى الجيد يبدأ من الجمهور.'),
  subtitle:pair('Buyer personas for language courses', 'شخصيات الجمهور لكورسات اللغات'),
  summary:pair('Audience-planning documents for English, German, and Spanish courses. These working profiles explore learner motivations, challenges, and possible messages to inform content planning.', 'ملفات تخطيط للجمهور المستهدف لكورسات الإنجليزي والألماني والإسباني، تستكشف دوافع المتعلّمين وتحدياتهم والرسائل الممكنة لتوجيه المحتوى.'),
  audience:pair('Prospective language learners with different study, career, and personal goals.', 'متعلّمون محتملون بأهداف دراسية ومهنية وشخصية مختلفة.'),
  approach:pair('Organize learner profiles around their goals and concerns, then connect those needs to relevant content angles. These are planning profiles, not measured campaign results.', 'تنظيم شرائح المتعلّمين حسب أهدافهم واهتماماتهم، وربط الاحتياجات بزوايا محتوى مناسبة. الملفات أدوات للتخطيط وليست نتائج حملات مقاسة.'),
  role:pair('Audience research · Content planning', 'دراسة الجمهور · تخطيط المحتوى'),cover:'/images/english-personas.png',documents:[
   {file:'english-buyer-personas.pdf',label:pair('English course personas','جمهور كورسات الإنجليزي'),preview:'english-personas.png'},
   {file:'german-buyer-personas.pdf',label:pair('German course personas','جمهور كورسات الألماني'),preview:'german-personas.png'},
   {file:'spanish-buyer-personas.pdf',label:pair('Spanish course personas','جمهور كورسات الإسباني'),preview:'spanish-personas.png'}] },
 { slug:'german-course-brighter-future',brand:'Creativo Languages Institute',category:'design',color:'peach',
  title:pair('German is not that complicated.', 'الألماني مش معقد.'),
  subtitle:pair('German course posts', 'منشورات لكورس اللغة الألمانية'),
  summary:pair('A promotional post for Creativo’s German course. The Arabic headline contrasts a friend who started German six months ago with a reader who still says “German is complicated”, followed by the course features and a contact number.', 'منشور ترويجي لكورس الألماني في كرياتيفو. العنوان العربي بيقارن بين صاحب بدأ ألماني من ٦ شهور وبين اللي لسه بيقول «الألماني معقد»، ومعاه مميزات الكورس ورقم للتواصل.'),
  audience:pair('Arabic-speaking learners interested in German who still see it as a difficult language.', 'الناطقون بالعربية المهتمون بالألماني واللي لسه شايفينه لغة صعبة.'),
  approach:pair('Use a comparison between two friends to question the idea that German is too hard to start.', 'مقارنة بين صاحبين بتخلّي القارئ يعيد التفكير في فكرة إن الألماني صعب.'),
  role:pair('Copywriting', 'كتابة المحتوى'),cover:'/images/image-13.webp',designs:[
   { id:'image-13', caption:pair('“German is complicated”?', '«الألماني معقد»؟'), source:'https://www.facebook.com/photo?fbid=1607239131431602' },
   { id:'image-22', caption:pair('Three German phrases for clarifying a job interview question, with Arabic translations', 'ثلاث عبارات ألمانية مع ترجمتها للعربية لاستيضاح سؤال في مقابلة عمل') },
   { id:'image-23', caption:pair('February German course offer with a large orange 50% discount sign', 'عرض فبراير لكورس الألماني مع علامة خصم برتقالية كبيرة بنسبة ٥٠٪') },
  ] },
];
/** `sample` links a service to one publication that shows it; the build checks that the publication exists. */
export const services: { number: string; title: Bilingual; name: Bilingual; text: Bilingual; sample?: { slug: string; post: string; label: Bilingual } }[] = [
 {number:'01',title:pair('Words with a purpose.', 'كلمات لها هدف.'),name:pair('Scriptwriting & content','كتابة السكريبتات والمحتوى'),text:pair('Short-form scripts with scenes, dialogue and voice-over, and social content shaped around your audience and your message.','سكريبتات قصيرة بمشاهد وحوار وتعليق صوتي، ومحتوى سوشيال مبني على جمهورك ورسالتك.'),
  sample:{slug:'zero-to-one',post:'procrastination-clinic',label:pair('Read one of my scripts','اقرأ سكريبت من كتابتي')}},
 {number:'02',title:pair('Stories in motion.', 'حكايات تتحرّك.'),name:pair('Video editing','مونتاج الفيديو'),text:pair('Reels with considered pacing, clear captions, and a story that is easy to follow.','ريلز بإيقاع متوازن ونصوص واضحة وحكاية سهلة المتابعة.')},
 {number:'03',title:pair('A voice for every brand.', 'لكل براند صوته.'),name:pair('Copywriting','كتابة الإعلانات'),text:pair('Headlines and captions that sound like your brand, from the opening line to the invitation to act.','عناوين وكابشن بصوت البراند، من أول جملة لحد الدعوة للتفاعل.')},
 {number:'04',title:pair('Ideas with direction.', 'أفكار لها اتجاه.'),name:pair('Content planning','تخطيط المحتوى'),text:pair('Audience profiles, content angles, and calendars that give each piece a place in the bigger picture.','دراسة للجمهور وزوايا للمحتوى وخطط تجعل كل قطعة جزءًا من صورة متكاملة.')},
];
/** Gallery samples in a project; a carousel counts once, however many slides it has. */
export const designCount = (project: Project) => project.designs?.length ?? 0;
const ofKind = (project: Project, kind: Publication['kind']) =>
 project.agency?.brands.flatMap((brand) => brand.posts).filter((post) => post.kind === kind).length ?? 0;
/** Portfolio samples only. Unmatched links, other accounts and extra slides never add to these totals. */
export const postCount = (project: Project) => designCount(project) + ofKind(project, 'post');
/** Videos that play on the site: a project's own reels, agency Reels, and the video beside a script. */
export const reelCount = (project: Project) =>
 (project.videos?.length ?? 0) + (project.agency?.brands.flatMap((brand) => brand.posts).filter(filmOf).length ?? 0);
/** Original scripts, and captions shown on their own. A script's own caption is part of the script. */
export const scriptCount = (project: Project) => ofKind(project, 'script');
export const captionCount = (project: Project) => ofKind(project, 'caption');
/** An agency project keeps its main category and is also found under videos and scripts once it has either. */
export const inCategory = (project: Project, category: Category) => project.category === category || (category === 'video' && reelCount(project) + scriptCount(project) > 0);
const total = (count: (project: Project) => number) => projects.reduce((sum, project) => sum + count(project), 0);
export const workTotals = {
 reels: total(reelCount),
 posts: total(postCount),
 scripts: total(scriptCount),
 captions: total(captionCount),
 documents: total((project) => project.documents?.length ?? 0),
};
/**
 * The public view counts of Shimaa's published pieces, added up on the day named here. Publish the total only.
 * Posts whose platform shows no count aren't in it, so the site calls it verified and never complete.
 */
export const contentViews = { total: 95438, counted: '2026-12-24' };
/** Earlier single-post project URLs, now designs inside a series. Their pages redirect to the design. */
export const legacyProjects: Record<string, { slug: string; design: string }> = {
 'spanish-course-keep-going': { slug: 'spanish-social-content', design: 'image-12' },
 'spanish-course-tanta': { slug: 'spanish-social-content', design: 'image-14' },
};
