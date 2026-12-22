import Link from 'next/link';
/* eslint-disable @next/next/no-img-element */
import { ArrowUpRight, Download } from 'lucide-react';
import { services, type Language } from '@/lib/content';
import { brandPages } from '@/lib/sources';
import { asset, cvFile, pick, route } from '@/lib/site';
import { Typed, Words } from '../motion';
import { ContactBand, SectionIntro } from '../sections';

export function AboutPage({ lang }: { lang: Language }) {
  const t = (en: string, ar: string) => pick(lang, en, ar);
  const facebookLink = (brand: string) => (
    <a className="text-link brand-page-link" href={brandPages[brand]} target="_blank" rel="noopener noreferrer">
      {t('View Facebook page', 'زيارة صفحة فيسبوك')}<ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
  return (
    <>
      <section className="container about-hero" aria-labelledby="about-title">
        <div className="about-photo">
          <img
            src={asset('/images/thumbs/shimaa-portrait.webp')}
            srcSet={`${asset('/images/thumbs/shimaa-portrait.webp')} 640w, ${asset('/images/shimaa-portrait.webp')} 1086w`}
            sizes="(max-width: 600px) 88vw, 480px"
            alt={t('Shimaa Essam', 'شيماء عصام')}
            width="640"
            height="853"
            fetchPriority="high"
          />
          <span className="photo-label" aria-hidden="true">{t('SHIMAA ESSAM / CONTENT CREATOR', 'شيماء عصام / صانعة محتوى')}</span>
        </div>
        <div>
          <p className="eyebrow">{t('A LITTLE ABOUT ME', 'نبذة عنّي')}</p>
          <h1 id="about-title"><Words text={t('Hi, I’m', 'أهلًا، أنا')} /><br /><Typed text={t('Shimaa.', 'شيماء.')} delay={380} /></h1>
          <p className="large-copy">{t('I find the story, shape the words, and bring the idea to life.', 'بلاقي الحكاية، وأصيغ الكلمات، وأحوّل الفكرة لمحتوى.')}</p>
          <p>{t('I’m a content creator and scriptwriter based in Banha, Egypt. My work brings together social copy, scripts, and video editing, with a focus on clear messages and relatable ideas.', 'أنا صانعة محتوى وكاتبة سكريبت من بنها، مصر. شغلي بيجمع بين كتابة محتوى السوشيال والسكريبتات والمونتاج، مع تركيز على الرسائل الواضحة والأفكار القريبة من الجمهور.')}</p>
          <p>{t('My work in education and training took me from writing course promotions to scripting and editing short videos. I now write for several brands at Zero to One. I’m open to full-time roles and freelance projects.', 'في مجال التعليم والتدريب، كتبت إعلانات للكورسات وسكريبتات لفيديوهات قصيرة واشتغلت على مونتاجها. دلوقتي بكتب لبراندات مختلفة في وكالة Zero to One. متاحة لشغل بدوام كامل ومشاريع فريلانس.')}</p>
          <a href={asset(cvFile)} download className="button primary">{t('Download my CV', 'تحميل السيرة الذاتية')}<Download size={18} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="section container experience-section" aria-labelledby="experience-title">
        <SectionIntro headingId="experience-title" eyebrow={t('EXPERIENCE', 'الخبرة')} title={t('Creating, learning, refining.', 'بكتب، وبنفّذ، وبتعلّم.')} />
        <ol className="experience-list">
          <li className="experience-entry">
            <div>
              <p className="experience-dates">{t('NOVEMBER 2026 — PRESENT', 'نوفمبر ٢٠٢٦ — حتى الآن')}</p>
              <h3>Zero to One</h3>
              <p>{t('Content Creator', 'صانعة محتوى')}</p>
              {facebookLink('Zero to One')}
            </div>
            <div>
              <p>{t('I write Facebook captions for brands in food, healthcare, fitness and sports, and I wrote the script for a Fit & Lift Reel. I adapt my writing to each brand’s voice and audience, choosing when to open with a question, tell a story or get straight to the offer.', 'بكتب منشورات فيسبوك لبراندات في مجالات المطاعم والرعاية الصحية واللياقة البدنية والرياضة، وكتبت سكريبت ريل لجيم Fit\u00a0&\u00a0Lift. لكل براند طريقته في الكلام، وبحسب الجمهور وهدف المنشور بختار إمتى أبدأ بسؤال، وإمتى أحكي حكاية أو أدخل في تفاصيل العرض على طول.')}</p>
              <Link className="text-link" href={route(lang, 'work/zero-to-one')}>{t('Read the captions and a script', 'اقرأ المنشورات وسكريبت')} <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </li>
          <li className="experience-entry">
            <div>
              <p className="experience-dates">{t('JANUARY 2025 — OCTOBER 2026', 'يناير ٢٠٢٥ — أكتوبر ٢٠٢٦')}</p>
              <h3>Creativo Languages Institute</h3>
              <p>{t('Content creation · Social media · Sales support', 'صناعة المحتوى · السوشيال ميديا · دعم المبيعات')}</p>
              {facebookLink('Creativo Languages Institute')}
            </div>
            <ul>
              <li>{t('Writing scripts for reels, posts, and marketing content.', 'كتابة سكريبتات الريلز والمنشورات والمحتوى التسويقي.')}</li>
              <li>{t('Planning content calendars and developing ideas with the team.', 'تخطيط جداول المحتوى وتطوير الأفكار مع الفريق.')}</li>
              <li>{t('Writing social copy and editing short-form video.', 'كتابة محتوى السوشيال ومونتاج الفيديوهات القصيرة.')}</li>
              <li>{t('Supporting lead follow-up and customer communication.', 'دعم متابعة العملاء المحتملين والتواصل معهم.')}</li>
            </ul>
          </li>
          <li className="experience-entry">
            <div>
              <p className="experience-dates">{t('JANUARY 2025 — OCTOBER 2026', 'يناير ٢٠٢٥ — أكتوبر ٢٠٢٦')}</p>
              <h3>Espacio</h3>
              <p>{t('Content Creator · Education & training', 'صانعة محتوى · التعليم والتدريب')}</p>
              {facebookLink('Espacio')}
            </div>
            <ul>
              <li>{t('Creating social content for practical education and training.', 'صناعة محتوى للسوشيال عن التعليم العملي والتدريب.')}</li>
              <li>{t('Writing scripts and editing short-form promotional videos.', 'كتابة السكريبتات ومونتاج الفيديوهات التعريفية القصيرة.')}</li>
              <li>{t('Writing promotional copy for courses.', 'كتابة نصوص تعريفية للكورسات.')}</li>
            </ul>
          </li>
        </ol>
      </section>

      <section className="section container" aria-labelledby="help-title">
        <SectionIntro headingId="help-title" eyebrow={t('HOW I CAN HELP', 'خدماتي')} title={t('One idea. Different ways to tell it.', 'فكرة واحدة. طرق كتير نحكيها.')} />
        <div className="service-cards">
          {services.map((service) => (
            <article key={service.number}>
              <p className="service-name">{service.name[lang]}</p>
              <h3>{service.title[lang]}</h3>
              <p>{service.text[lang]}</p>
            </article>
          ))}
        </div>
        <div className="tools-row">
          <span>{t('EVERYDAY TOOLS', 'أدوات شغلي')}</span>
          <ul lang="en">
            <li>Canva</li><li>CapCut</li><li>Google Sheets</li><li>Microsoft Office</li>
          </ul>
        </div>
      </section>
      <ContactBand lang={lang} />
    </>
  );
}
