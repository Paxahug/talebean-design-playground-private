export const incrementalPaidApiCostUsd = 0;
export const appearanceOptions116 = {hair:['Tóc ngắn','Tóc dài','Tóc xoăn'],glasses:['Không kính','Kính tròn'],outfit:['Áo xanh','Áo vàng','Áo hồng'],companion:['','Mèo nhỏ','Chó nhỏ','Thỏ nhỏ']} as const;
export const previewDisclaimer116 = 'ẢNH MẪU ĐỊNH HƯỚNG — CHƯA PHẢI TRANH AI THÀNH PHẨM. Nhân vật mẫu không mô phỏng chính xác diện mạo của bé.';
export function coverName116(name: string) { return name.normalize('NFC').trim(); }
export const giftKeys116 = ['giverName','relationship','occasion','giftDate','dedicationNote','textSignature'] as const;
export function cleanGift116(value: Record<string,string>) { return Object.fromEntries(giftKeys116.filter(key=>value[key]?.trim()).map(key=>[key,value[key].normalize('NFC').trim()])); }
export const candidatePackages116 = [{name:'TaleBean Digital (PDF)',priceVnd:199000},{name:'TaleBean Storybook (1 sách in + PDF)',priceVnd:499000}] as const;
export const candidateCheckoutEnabled116 = false;
