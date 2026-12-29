// Lightweight client-only type & tier shim for TaleBean Design Playground
export type WorldKey =
  | 'forest'
  | 'ocean'
  | 'space'
  | 'dragon'
  | 'enchanted-forest'
  | 'ocean-voyage'
  | 'space-explorer'
  | 'dragon-kingdom'
  | string;

export type ProductTier = 'digital' | 'hardcover' | 'heirloom';
export type ProductTierId = ProductTier | string;
export type StoryInput = {
  preferredName?: string;
  age?: number;
  productLine?: string;
  world?: WorldKey;
  illustrationStyle?: string;
  [key: string]: unknown;
};

export const PRODUCT_TIERS = [
  {
    id: 'digital' as ProductTier,
    name: 'Ebook PDF (Mô phỏng)',
    priceVnd: 199000,
  },
  {
    id: 'hardcover' as ProductTier,
    name: 'Sách In Bìa Cứng + PDF (Mô phỏng)',
    priceVnd: 499000,
  },
] as const;
