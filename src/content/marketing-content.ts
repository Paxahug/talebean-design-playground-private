import rawContent from './marketing-content.vi.json';

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type MarketingContentSchema = typeof rawContent;
export type MarketingContentEntries = MarketingContentSchema['entries'];
export type MarketingContentId = keyof MarketingContentEntries;

export const marketingContent: MarketingContentSchema = rawContent;

export function getCopy<K extends Exclude<MarketingContentId, 'home.faq.items'>>(
  id: K
): string {
  return marketingContent.entries[id];
}

export function getFaqItems(): FaqItem[] {
  return marketingContent.entries['home.faq.items'];
}
