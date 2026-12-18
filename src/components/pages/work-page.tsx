import type { Language } from '@/lib/content';
import { pick } from '@/lib/site';
import { PublishedWork } from '../published-work';
import { Words } from '../motion';
import { ContactBand } from '../sections';
import { WorkBrowser } from '../work-browser';

export function WorkPage({ lang }: { lang: Language }) {
  const t = (en: string, ar: string) => pick(lang, en, ar);
  return (
    <>
      <section className="page-heading container">
        <p className="eyebrow">{t('THE PORTFOLIO', 'معرض الأعمال')}</p>
        <h1><Words text={t('A collection of', 'مجموعة أفكار')} /><br /><em><Words text={t('ideas in action.', 'اتحوّلت لشغل.')} from={3} /></em></h1>
        <p>{t('Scripts, social copy, videos, and the thinking behind them.', 'سكريبتات ومنشورات وفيديوهات، والتفكير اللي وراهم.')}</p>
      </section>
      <WorkBrowser lang={lang} />
      <PublishedWork lang={lang} />
      <ContactBand lang={lang} />
    </>
  );
}
