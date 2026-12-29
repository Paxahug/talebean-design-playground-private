import { hybridStyles } from './hybrid-catalog';
import type { StoryInput } from './story-input';
export const journeyStorageKey = 'talebean-customer-journey-v1';
export const ageSelections = [
  { label: '0–1', age: 0, productLine: 'baby' },
  { label: '1–2', age: 2, productLine: 'toddler' },
  { label: '3–4', age: 4, productLine: 'kid' },
  { label: '5–6', age: 6, productLine: 'kid' },
  { label: '7–9', age: 8, productLine: 'kid' },
] as const;
export function validChildName(name: string) {
  return /^[\p{L}\p{M}][\p{L}\p{M} ()'\u2019\u2013\u2014-]{0,59}$/u.test(name.trim().normalize('NFC'));
}
export const defaultJourneyInput: Partial<StoryInput> = { preferredName: '', productLine: 'kid', world: 'floating-forest', illustrationStyle: 'soft-watercolor', dedication: '' };
export const themeNames: Record<string, string> = { 'floating-forest': 'Rừng đảo bay', ocean: 'Đại dương dịu êm', space: 'Bầu trời và vì sao', dragon: 'Thung lũng rồng' };
export const styleNames: Record<string, string> = { ...Object.fromEntries(hybridStyles.map(([id, label]) => [id, label])), 'storybook-classic': 'Tranh kể chuyện cổ điển' };
export function titleSuggestions(name: string, theme: string, batch = 0): string[] {
  const child = name.trim().normalize('NFC') || 'Bé yêu';
  const pools: Record<string, string[]> = {
    'floating-forest': ['{n} và khu rừng đảo bay', 'Một ngày trên mây của {n}', '{n} tìm thấy hòn đảo xanh', 'Cây cầu mây của {n}', '{n} và những người bạn trên đảo', 'Gió kể chuyện cùng {n}'],
    ocean: ['{n} và lời chào của biển', 'Vỏ ốc nhỏ dành cho {n}', 'Một ngày xanh cùng {n}', '{n} nghe sóng kể chuyện', 'Kho báu dịu dàng của {n}', '{n} và chuyến đi dưới biển'],
    dragon: ['{n} và chú rồng canh mây', 'Một ngày cùng rồng nhỏ của {n}', '{n} và thung lũng mây', 'Lời chào từ rồng dành cho {n}', '{n} khám phá vườn mây', 'Rồng nhỏ kể chuyện cùng {n}'],
    space: ['{n} và chuyến tàu sao', 'Bầu trời nhỏ của {n}', '{n} gửi lời chào đến trăng', 'Một vì sao dành cho {n}', '{n} và đêm đầy ánh sáng', 'Trăng kể chuyện cùng {n}'],
  };
  const pool = pools[theme] ?? pools['floating-forest'];
  return Array.from({ length: 3 }, (_, i) => pool[((batch * 3 + i) % pool.length + pool.length) % pool.length].replaceAll('{n}', child));
}
export const excerptManifest = [
  { pages: [1, 2], src: '/assets/customer-preview/spread-01.jpg', label: 'Trang 1–2' },
  { pages: [13, 14], src: '/assets/customer-preview/spread-13.jpg', label: 'Trang 13–14' },
  { pages: [15, 16], src: '/assets/customer-preview/spread-15.jpg', label: 'Trang 15–16' },
  { pages: [21, 22], src: '/assets/customer-preview/spread-21.jpg', label: 'Trang 21–22' },
] as const;
export const excerptCaption = 'Trích đoạn minh họa mẫu (4 cặp trang đạt chuẩn / 8 trang khả dụng)';
export const temporaryKeys = [journeyStorageKey, 'tb-cover-layout'];
export function clearJourneyStorage(storage: Pick<Storage, 'length' | 'key' | 'removeItem'>) {
  const keys = Array.from({ length: storage.length }, (_, i) => storage.key(i)).filter((key): key is string => Boolean(key));
  for (const key of keys) if (temporaryKeys.includes(key) || key.startsWith('tb-trial-v2-')) storage.removeItem(key);
}
export function sampleMatches(input: Partial<StoryInput>) {
  return input.world === 'floating-forest' && input.illustrationStyle === 'soft-watercolor' && input.productLine === 'kid' && (input.age === 3 || input.age === 4);
}
export function sampleArt(pageNumber: number) {
  if (pageNumber <= 2) return '/assets/customer-preview/spread-01.jpg';
  if (pageNumber === 13 || pageNumber === 14) return '/assets/customer-preview/spread-13.jpg';
  if (pageNumber === 15 || pageNumber === 16) return '/assets/customer-preview/spread-15.jpg';
  if (pageNumber === 21 || pageNumber === 22) return '/assets/customer-preview/spread-21.jpg';
  return null;
}
