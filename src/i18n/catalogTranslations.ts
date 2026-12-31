import type { AppLanguage } from './LanguageContext';

export const WORLD_SUBTITLE_MAP: Record<string, { vi: string; en: string }> = {
  space: {
    vi: 'Hành trình chạm tới những vì sao',
    en: 'A journey to touch the stars',
  },
  dragon: {
    vi: 'Chuyến phiêu lưu cùng chú rồng mây',
    en: 'An adventure with the cloud dragon',
  },
  'floating-forest': {
    vi: 'Bí mật khu rừng trên tầng mây',
    en: 'Secrets of the forest above the clouds',
  },
  ocean: {
    vi: 'Vương quốc san hô phát sáng',
    en: 'The glowing coral kingdom',
  },
};

export const WORLD_EN_MAP: Record<
  string,
  { label: string; title: string; synopsis: string }
> = {
  space: {
    label: 'Cosmic Space',
    title: 'Tina and the Star-Catching Rocket',
    synopsis: 'A gentle flight past glowing planets, stardust clouds, and friendly moon constellations.',
  },
  dragon: {
    label: 'Cloud Dragon Valley',
    title: 'Tina and the Gentle Cloud Dragon',
    synopsis: 'A warm skyward journey alongside a shy baby dragon learning to spread its emerald wings.',
  },
  'floating-forest': {
    label: 'Floating Forest',
    title: 'Tina and the Lanterns of the Floating Forest',
    synopsis: 'Glowing lantern pathways weave between sky-islands and whispering emerald trees.',
  },
  ocean: {
    label: 'Coral Ocean',
    title: 'Tina and the Glowing Coral Kingdom',
    synopsis: 'Dive gently into sparkling reefs, playful sea friends, and singing pearl shells.',
  },
};

export const STYLE_EN_MAP: Record<string, { label: string; desc: string }> = {
  'soft-watercolor': {
    label: 'Soft Watercolor',
    desc: 'Luminous washes and tender lines like a quiet morning.',
  },
  'cinematic-3d': {
    label: 'Cinematic 3D',
    desc: 'Soft sculptural depth and warm theatrical lighting.',
  },
  'classic-fairytale': {
    label: 'Classic Fairytale',
    desc: 'Timeless storybook warmth rich with poetic detail.',
  },
  'artistic-gouache': {
    label: 'Artistic Gouache',
    desc: 'Velvety matte brushstrokes with handcrafted gallery warmth.',
  },
  'clay-world': {
    label: 'Clay World',
    desc: 'Tactile, rounded stop-motion charm kids love to touch.',
  },
  'colored-pencil': {
    label: 'Colored Pencil',
    desc: 'Delicate paper grain and intimate hand-sketched lines.',
  },
  'comic-adventure': {
    label: 'Comic Adventure',
    desc: 'Crisp outlines and lively energy for curious explorers.',
  },
  'doodle-fun': {
    label: 'Playful Doodle',
    desc: 'Free-spirited, whimsical lines brimming with humor.',
  },
  'flat-naive-fun': {
    label: 'Bright & Naive',
    desc: 'Joyful shapes and clear, cheerful colors for little eyes.',
  },
  'green-forest': {
    label: 'Emerald Forest',
    desc: 'Sun-dappled leafy greens and serene woodland wonder.',
  },
  'morandi-micro': {
    label: 'Soft Morandi',
    desc: 'Calm, understated palettes with modern heirloom elegance.',
  },
  'nordic-minimal': {
    label: 'Nordic Minimal',
    desc: 'Airy breathing room and balanced composition for bedtime.',
  },
  'paper-cut': {
    label: 'Cut Paper',
    desc: 'Layered paper silhouettes casting gentle miniature shadows.',
  },
  'print-dream': {
    label: 'Printmaker Dream',
    desc: 'Fine artisanal print texture with nostalgic storybook depth.',
  },
  'rough-line-healing': {
    label: 'Gentle Ink & Wash',
    desc: 'Warm organic ink strokes that feel soothing and close.',
  },
};

export function getWorldText(
  world: { id: string; label: string; title: string; synopsis: string },
  lang: AppLanguage
) {
  const subtitle = WORLD_SUBTITLE_MAP[world.id]?.[lang] ?? world.synopsis;
  if (lang === 'en' && WORLD_EN_MAP[world.id]) {
    return { ...WORLD_EN_MAP[world.id], coverSubtitle: subtitle };
  }
  return {
    label: world.label,
    title: world.title,
    synopsis: world.synopsis,
    coverSubtitle: subtitle,
  };
}

export function getStyleText(
  tuple: readonly [string, string, string],
  lang: AppLanguage
) {
  const [id, label, desc] = tuple;
  if (lang === 'en' && STYLE_EN_MAP[id]) {
    return STYLE_EN_MAP[id];
  }
  return { label, desc };
}
