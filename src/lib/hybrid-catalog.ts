import type { StoryInput } from './story-input';
export const fantasyWorlds = [
  { id: 'space', asset: 'space', label: 'Vũ trụ', title: 'Tina và hành tinh bị lãng quên', synopsis: 'Một hành tinh nhỏ đang đợi Tina tìm lại ánh sáng và những người bạn của mình.' },
  { id: 'dragon', asset: 'dragon', label: 'Rồng', title: 'Tina và chú rồng canh mây', synopsis: 'Giữa thung lũng mây, Tina gặp một chú rồng thân thiện và một điều cần cùng nhau gìn giữ.' },
  { id: 'floating-forest', asset: 'forest', label: 'Rừng đảo bay', title: 'Tina và khu rừng đảo bay', synopsis: 'Những hòn đảo xanh lơ lửng mở ra một chuyến khám phá dịu dàng giữa trời cao.' },
  { id: 'ocean', asset: 'ocean', label: 'Đại dương', title: 'Tina và vương quốc san hô phát sáng', synopsis: 'Theo những đốm sáng dưới làn nước, Tina khám phá một vương quốc san hô đầy sắc màu.' },
] as const;
export const hybridStyles = [
  ['soft-watercolor', 'Màu nước', 'Trong trẻo, mềm mại như một buổi sáng.'], ['cinematic-3d', 'Điện ảnh 3D', 'Ánh sáng và chiều sâu giàu tưởng tượng.'], ['classic-fairytale', 'Cổ tích kinh điển', 'Ấm áp như những trang cổ tích quen thuộc.'], ['artistic-gouache', 'Màu bột nghệ thuật', 'Mảng màu đằm và chất vẽ thủ công.'], ['clay-world', 'Thế giới đất nặn', 'Những hình khối tròn đầy, vui mắt.'], ['colored-pencil', 'Chì màu', 'Nét chì gần gũi và giàu cảm xúc.'], ['comic-adventure', 'Truyện tranh phiêu lưu', 'Sinh động, rõ nét và tràn năng lượng.'], ['doodle-fun', 'Nét vẽ vui', 'Tự nhiên như những ý tưởng bất chợt.'], ['flat-naive-fun', 'Hồn nhiên sắc màu', 'Đơn giản, tươi sáng và cởi mở.'], ['green-forest', 'Rừng xanh', 'Một bảng màu dịu mát của thiên nhiên.'], ['morandi-micro', 'Morandi dịu êm', 'Màu sắc trầm nhẹ, tinh tế.'], ['nordic-minimal', 'Bắc Âu tối giản', 'Thoáng đãng và êm mắt.'], ['paper-cut', 'Cắt giấy', 'Từng lớp hình mở ra chiều sâu mới.'], ['print-dream', 'Giấc mơ in màu', 'Chất in nhẹ nhàng, giàu dư vị.'], ['rough-line-healing', 'Nét mộc dịu dàng', 'Chút ngẫu hứng từ nét vẽ tự do.'],
] as const;
export function fantasyWorld(id?: string) { return fantasyWorlds.find(world => world.id === id); }
export function orientationCover(input: Partial<StoryInput>) {
  const world = fantasyWorld(input.world);
  return world && input.illustrationStyle === 'soft-watercolor' && input.productLine === 'kid' ? `/assets/hybrid-covers/${world.asset}-800.webp` : null;
}
