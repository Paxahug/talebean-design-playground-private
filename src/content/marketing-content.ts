import rawContentVi from './marketing-content.vi.json';
import rawContentEn from './marketing-content.en.json';
import type { AppLanguage } from '@/i18n/LanguageContext';

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type MarketingContentSchema = typeof rawContentVi;
export type MarketingContentEntries = MarketingContentSchema['entries'];
export type MarketingContentId = keyof MarketingContentEntries;

export const marketingContent: MarketingContentSchema = rawContentVi;
export const marketingContentByLang: Record<AppLanguage, MarketingContentSchema> = {
  vi: rawContentVi,
  en: rawContentEn,
};

export function getCopy<K extends Exclude<MarketingContentId, 'home.faq.items'>>(
  id: K,
  lang: AppLanguage = 'vi'
): string {
  return marketingContentByLang[lang].entries[id];
}

export function getFaqItems(lang: AppLanguage = 'vi'): FaqItem[] {
  return marketingContentByLang[lang].entries['home.faq.items'];
}
