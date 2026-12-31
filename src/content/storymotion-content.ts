import rawVi from './storymotion-content.vi.json';
import rawEn from './storymotion-content.en.json';
import type { AppLanguage } from '@/i18n/LanguageContext';

import oceanHeroArt from '@/assets/images/storymotion_ocean_hero_1798623848024.jpg';
import dinoWorldArt from '@/assets/images/storymotion_dino_world_1798623848717.jpg';
import birthdayMagicArt from '@/assets/images/storymotion_birthday_magic_1798623849562.jpg';
import characterSketchArt from '@/assets/images/storymotion_character_sketch_1798623852179.jpg';
import bookToScreenPhoto from '@/assets/images/storymotion_book_to_screen_1798623853715.jpg';

export type VideoContentId = keyof typeof rawVi.entries;

const contentByLang: Record<AppLanguage, typeof rawVi> = {
  vi: rawVi,
  en: rawEn,
};

export function getVideoCopy(id: VideoContentId, lang: AppLanguage = 'vi'): string {
  return contentByLang[lang].entries[id];
}

export const STORYMOTION_ASSETS = {
  oceanHeroArt,
  dinoWorldArt,
  birthdayMagicArt,
  characterSketchArt,
  bookToScreenPhoto,
  forestArt: '/assets/hybrid-covers/forest-800.webp',
  spaceArt: '/assets/hybrid-covers/space-800.webp',
  dragonArt: '/assets/hybrid-covers/dragon-800.webp',
  tinaOceanArt: '/assets/hybrid-covers/tina-ocean-800.webp',
  tinaForestArt: '/assets/hybrid-covers/tina-forest-800.webp',
  tinaSpaceArt: '/assets/hybrid-covers/tina-space-800.webp',
  tinaDragonArt: '/assets/hybrid-covers/tina-dragon-800.webp',
  scene01: '/v71/consistency-scene-01.webp',
  scene02: '/v71/consistency-scene-02.webp',
  scene03: '/v71/consistency-scene-03.webp',
  watercolorStyle: '/style-previews/soft-watercolor.webp',
  fairytaleStyle: '/style-previews/classic-fairytale.webp',
  luminousNightStyle: '/style-previews/luminous-night-forest.webp',
  dreamyFloralStyle: '/style-previews/dreamy-floral.webp',
} as const;

export type MotionMood = 'ocean' | 'forest' | 'space' | 'dino' | 'magic' | 'birthday';

export interface StoryMotionScene {
  id: string;
  labelVi: string;
  labelEn: string;
  image: string;
  durationSec: number;
  subtitleVi: string;
  subtitleEn: string;
  panDirection: 'zoom-in' | 'pan-right' | 'pan-left' | 'drift-up';
}

export interface StoryMotionTheme {
  id: string;
  mood: MotionMood;
  featured?: boolean;
  themeVi: string;
  themeEn: string;
  titleVi: string;
  titleEn: string;
  ageVi: string;
  ageEn: string;
  durationLabel: string;
  totalSec: number;
  poster: string;
  synopsisVi: string;
  synopsisEn: string;
  scenes: StoryMotionScene[];
}

export const STORYMOTION_THEMES: StoryMotionTheme[] = [
  {
    id: 'ocean-wonder',
    mood: 'ocean',
    featured: true,
    themeVi: 'Đại dương kỳ diệu',
    themeEn: 'Wondrous Ocean',
    titleVi: 'Bé Mây và Đại Dương Kỳ Diệu',
    titleEn: 'Little May and the Wondrous Ocean',
    ageVi: '3 – 7 tuổi',
    ageEn: 'Ages 3 – 7',
    durationLabel: '02:15',
    totalSec: 45,
    poster: oceanHeroArt,
    synopsisVi:
      'Trong quả cầu ánh sáng dịu êm, bé Mây cùng cô cá đuối phát sáng lướt qua rạn san hô hát ru và tìm thấy ngọn đèn biển dẫn đường về nhà.',
    synopsisEn:
      'Inside a warm glowing bubble, Little May glides beside a luminous manta ray through singing coral reefs to find the lantern leading home.',
    scenes: [
      {
        id: 'ocean-1',
        labelVi: 'Cảnh 1 · Cánh cổng san hô',
        labelEn: 'Scene 1 · The Coral Gate',
        image: oceanHeroArt,
        durationSec: 15,
        subtitleVi:
          '“Giữa làn nước xanh biếc, bong bóng ánh vàng khẽ nâng bé Mây lướt đi cùng cô cá đuối hiền hòa...”',
        subtitleEn:
          '“Through tranquil midnight-blue waters, a warm golden bubble lifts Little May beside the gentle manta ray...”',
        panDirection: 'zoom-in',
      },
      {
        id: 'ocean-2',
        labelVi: 'Cảnh 2 · Vịnh sứa phát sáng',
        labelEn: 'Scene 2 · Lantern Jellyfish Bay',
        image: '/assets/hybrid-covers/tina-ocean-800.webp',
        durationSec: 15,
        subtitleVi:
          '“Những chú sứa nhỏ tỏa ánh sáng ấm như đèn ngủ, thì thầm gọi tên bé Mây trên con đường khám phá.”',
        subtitleEn:
          '“Tiny glowing jellyfish shimmer like bedside lanterns, softly calling Little May forward.”',
        panDirection: 'pan-right',
      },
      {
        id: 'ocean-3',
        labelVi: 'Cảnh 3 · Bài hát chúc ngủ ngon',
        labelEn: 'Scene 3 · The Ocean Lullaby',
        image: '/assets/hybrid-covers/ocean-800.webp',
        durationSec: 15,
        subtitleVi:
          '“Đại dương khẽ ngân vang một khúc hát êm, đưa bé Mây trở về vòng tay ấm áp của ba mẹ.”',
        subtitleEn:
          '“The ocean hums a quiet lullaby, carrying Little May softly back to mom and dad’s warm embrace.”',
        panDirection: 'drift-up',
      },
    ],
  },
  {
    id: 'enchanted-forest',
    mood: 'forest',
    themeVi: 'Khu rừng cổ tích',
    themeEn: 'Fairy Forest',
    titleVi: 'Ánh Đèn Đom Đóm Trong Rừng Mây',
    titleEn: 'Firefly Lanterns in the Cloud Forest',
    ageVi: '3 – 6 tuổi',
    ageEn: 'Ages 3 – 6',
    durationLabel: '02:05',
    totalSec: 36,
    poster: '/assets/hybrid-covers/tina-forest-800.webp',
    synopsisVi:
      'Chiếc đèn lồng nhỏ dẫn lối bé băng qua cây cầu rêu xanh và lắng nghe câu chuyện dịu dàng của khu rừng đom đóm.',
    synopsisEn:
      'A tiny amber lantern guides your child across a mossy bridge to listen to the gentle whispers of the firefly woods.',
    scenes: [
      {
        id: 'forest-1',
        labelVi: 'Cảnh 1 · Cây cầu trên tầng mây',
        labelEn: 'Scene 1 · Bridge Above the Clouds',
        image: '/assets/hybrid-covers/tina-forest-800.webp',
        durationSec: 12,
        subtitleVi:
          '“Từng đốm sáng đom đóm nhẹ nhàng vây quanh bước chân nhỏ giữa khu rừng cổ tích.”',
        subtitleEn:
          '“Soft fireflies gather around gentle footsteps along the mossy bridge in the fairy forest.”',
        panDirection: 'zoom-in',
      },
      {
        id: 'forest-2',
        labelVi: 'Cảnh 2 · Người bạn nhỏ trong tán lá',
        labelEn: 'Scene 2 · Woodland Friends',
        image: '/assets/hybrid-covers/forest-800.webp',
        durationSec: 12,
        subtitleVi:
          '“Dưới vòm lá rì rào, những người bạn nhỏ mỉm cười chào đón nhân vật chính của tối nay.”',
        subtitleEn:
          '“Beneath whispering leaves, little woodland companions greet tonight’s hero with warm smiles.”',
        panDirection: 'pan-left',
      },
      {
        id: 'forest-3',
        labelVi: 'Cảnh 3 · Ngọn đèn kể chuyện',
        labelEn: 'Scene 3 · The Storytelling Lantern',
        image: '/style-previews/luminous-night-forest.webp',
        durationSec: 12,
        subtitleVi:
          '“Khi màn đêm dịu lại, ánh đèn vàng soi sáng một điều ước ngọt ngào dành riêng cho con.”',
        subtitleEn:
          '“As evening settles softly, golden lantern light illuminates a sweet wish made just for you.”',
        panDirection: 'drift-up',
      },
    ],
  },
  {
    id: 'space-voyage',
    mood: 'space',
    themeVi: 'Du hành vũ trụ',
    themeEn: 'Space Voyage',
    titleVi: 'Chuyến Tàu Sao Chạm Tới Dải Ngân Hà',
    titleEn: 'Starship Journey to the Milky Way',
    ageVi: '4 – 8 tuổi',
    ageEn: 'Ages 4 – 8',
    durationLabel: '02:30',
    totalSec: 36,
    poster: '/assets/hybrid-covers/space-800.webp',
    synopsisVi:
      'Con tàu giấy nhỏ hóa thành phi thuyền ánh sao, đưa phi hành gia nhí bay qua những hành tinh kẹo bông rực rỡ.',
    synopsisEn:
      'A folded paper rocket turns into a starlight ship, carrying a young astronaut across luminous constellations.',
    scenes: [
      {
        id: 'space-1',
        labelVi: 'Cảnh 1 · Khởi hành từ cửa sổ',
        labelEn: 'Scene 1 · Liftoff from the Window',
        image: '/assets/hybrid-covers/space-800.webp',
        durationSec: 12,
        subtitleVi:
          '“Ba, hai, một... con tàu ánh sao cất cánh, mang theo nụ cười háo hức của nhà du hành nhí.”',
        subtitleEn:
          '“Three, two, one... the starship lifts off, carrying our young explorer’s bright smile.”',
        panDirection: 'zoom-in',
      },
      {
        id: 'space-2',
        labelVi: 'Cảnh 2 · Khúc nhạc hành tinh',
        labelEn: 'Scene 2 · Melody of the Planets',
        image: '/assets/hybrid-covers/tina-space-800.webp',
        durationSec: 12,
        subtitleVi:
          '“Giữa dải ngân hà êm đềm, mỗi vì sao đều sáng lên khi nghe thấy tên của con.”',
        subtitleEn:
          '“Across the peaceful Milky Way, every constellation brightens at the sound of your name.”',
        panDirection: 'pan-right',
      },
      {
        id: 'space-3',
        labelVi: 'Cảnh 3 · Ngôi sao của riêng con',
        labelEn: 'Scene 3 · A Star of Your Own',
        image: '/hero-dobi-universe.webp',
        durationSec: 12,
        subtitleVi:
          '“Từ trên cao nhìn xuống, ngôi nhà nhỏ thân quen vẫn sáng ánh đèn chờ con trở về.”',
        subtitleEn:
          '“Looking softly down from the stars, home glows warmly waiting for your return.”',
        panDirection: 'drift-up',
      },
    ],
  },
  {
    id: 'dinosaur-valley',
    mood: 'dino',
    themeVi: 'Thế giới khủng long',
    themeEn: 'Dinosaur World',
    titleVi: 'Thung Lũng Khủng Long Ánh Nắng',
    titleEn: 'Sunlit Valley of Gentle Dinosaurs',
    ageVi: '3 – 7 tuổi',
    ageEn: 'Ages 3 – 7',
    durationLabel: '02:10',
    totalSec: 36,
    poster: dinoWorldArt,
    synopsisVi:
      'Một buổi chiều nắng vàng ở thung lũng dương xỉ, nơi bé làm quen với chú khủng long cổ dài hiền lành và bạn khủng long tí hon.',
    synopsisEn:
      'A golden afternoon in the fern valley where your child befriends a gentle long-necked dinosaur and a tiny hatchling.',
    scenes: [
      {
        id: 'dino-1',
        labelVi: 'Cảnh 1 · Lời chào thung lũng xanh',
        labelEn: 'Scene 1 · Greeting the Fern Valley',
        image: dinoWorldArt,
        durationSec: 12,
        subtitleVi:
          '“Nắng chiều nhẹ rơi qua tán lá dương xỉ, chú khủng long hiền lành cúi xuống mỉm cười chào bé.”',
        subtitleEn:
          '“Golden afternoon rays filter through ferns as the gentle dinosaur bows with a warm smile.”',
        panDirection: 'zoom-in',
      },
      {
        id: 'dino-2',
        labelVi: 'Cảnh 2 · Chú khủng long cầm đèn',
        labelEn: 'Scene 2 · The Tiny Lantern Keeper',
        image: '/style-previews/soft-watercolor.webp',
        durationSec: 12,
        subtitleVi:
          '“Người bạn khủng long tí hon chia sẻ quả đèn lồng ấm áp cho hành trình khám phá thung lũng.”',
        subtitleEn:
          '“The tiny baby dinosaur shares its glowing lantern berry along the woodland path.”',
        panDirection: 'pan-left',
      },
      {
        id: 'dino-3',
        labelVi: 'Cảnh 3 · Hoàng hôn bình yên',
        labelEn: 'Scene 3 · Peaceful Sunset',
        image: dinoWorldArt,
        durationSec: 12,
        subtitleVi:
          '“Tạm biệt thung lũng cổ xưa nhé, ngày mai chúng mình lại mở sách ra gặp nhau.”',
        subtitleEn:
          '“Goodbye sunlit valley—tomorrow we will open the book and meet again.”',
        panDirection: 'pan-right',
      },
    ],
  },
  {
    id: 'magic-kingdom',
    mood: 'magic',
    themeVi: 'Vương quốc phép thuật',
    themeEn: 'Magic Kingdom',
    titleVi: 'Lâu Đài Mây và Chú Rồng Nhỏ',
    titleEn: 'Cloud Castle and the Friendly Dragon',
    ageVi: '4 – 8 tuổi',
    ageEn: 'Ages 4 – 8',
    durationLabel: '02:20',
    totalSec: 36,
    poster: '/assets/hybrid-covers/dragon-800.webp',
    synopsisVi:
      'Trên bầu trời hoàng hôn tím nhạt, bé cùng chú rồng nhỏ đáng yêu thắp sáng những ngọn đèn ấm cho tòa lâu đài trên mây.',
    synopsisEn:
      'Across a soft twilight sky, your child and a friendly little dragon light warm lanterns for the castle in the clouds.',
    scenes: [
      {
        id: 'magic-1',
        labelVi: 'Cảnh 1 · Chú rồng trên tầng mây',
        labelEn: 'Scene 1 · The Cloud Dragon',
        image: '/assets/hybrid-covers/dragon-800.webp',
        durationSec: 12,
        subtitleVi:
          '“Giữa ráng chiều dịu ngọt, chú rồng nhỏ vỗ đôi cánh mềm đón bé ghé thăm lâu đài mây.”',
        subtitleEn:
          '“In soft pastel dusk, the friendly little dragon greets your child at the cloud castle.”',
        panDirection: 'zoom-in',
      },
      {
        id: 'magic-2',
        labelVi: 'Cảnh 2 · Phép màu của lòng tốt',
        labelEn: 'Scene 2 · Magic of Kindness',
        image: '/assets/hybrid-covers/tina-dragon-800.webp',
        durationSec: 12,
        subtitleVi:
          '“Phép màu lớn nhất không nằm ở cây đũa thần, mà ở trái tim dũng cảm và dịu dàng của con.”',
        subtitleEn:
          '“The greatest magic is not a wand—it is your own gentle, courageous heart.”',
        panDirection: 'pan-right',
      },
      {
        id: 'magic-3',
        labelVi: 'Cảnh 3 · Ánh sao trên tháp nhỏ',
        labelEn: 'Scene 3 · Starlight Over the Tower',
        image: '/style-previews/classic-fairytale.webp',
        durationSec: 12,
        subtitleVi:
          '“Cả vương quốc lung linh ánh đèn vàng chúc con một giấc mơ thật đẹp.”',
        subtitleEn:
          '“The whole kingdom glows in warm candlelight wishing you the sweetest dreams.”',
        panDirection: 'drift-up',
      },
    ],
  },
  {
    id: 'magical-birthday',
    mood: 'birthday',
    themeVi: 'Sinh nhật diệu kỳ',
    themeEn: 'Magical Birthday',
    titleVi: 'Đêm Đèn Lồng Chúc Mừng Sinh Nhật Con',
    titleEn: 'Lantern Night Birthday Celebration',
    ageVi: '2 – 8 tuổi',
    ageEn: 'Ages 2 – 8',
    durationLabel: '01:55',
    totalSec: 36,
    poster: birthdayMagicArt,
    synopsisVi:
      'Khu vườn nhỏ rực sáng hàng trăm chiếc đèn lồng ấm, nơi những người bạn rừng xanh cùng gửi lời chúc mừng tuổi mới tới bé.',
    synopsisEn:
      'A moonlit courtyard aglow with floating golden lanterns where woodland friends gather to celebrate your child’s birthday.',
    scenes: [
      {
        id: 'bday-1',
        labelVi: 'Cảnh 1 · Khu vườn đèn lồng',
        labelEn: 'Scene 1 · The Lantern Courtyard',
        image: birthdayMagicArt,
        durationSec: 12,
        subtitleVi:
          '“Tối nay cả khu vườn sáng lên bằng trăm ngọn đèn vàng để mừng ngày con thêm một tuổi mới.”',
        subtitleEn:
          '“Tonight the courtyard glows with floating golden lanterns to celebrate your new year of wonder.”',
        panDirection: 'zoom-in',
      },
      {
        id: 'bday-2',
        labelVi: 'Cảnh 2 · Điều ước ánh sao',
        labelEn: 'Scene 2 · Starlight Birthday Wish',
        image: '/style-previews/dreamy-floral.webp',
        durationSec: 12,
        subtitleVi:
          '“Nhắm mắt lại nào — tiếng chúc yêu thương của ông bà và ba mẹ đang ngân lên thật gần.”',
        subtitleEn:
          '“Close your eyes and make a wish—warm voices from mom, dad, and grandparents surround you.”',
        panDirection: 'pan-left',
      },
      {
        id: 'bday-3',
        labelVi: 'Cảnh 3 · Kỷ niệm lưu giữ mãi',
        labelEn: 'Scene 3 · A Keepsake Forever',
        image: birthdayMagicArt,
        durationSec: 12,
        subtitleVi:
          '“Chúc mừng sinh nhật con yêu — chúc tuổi thơ con luôn ngập tràn những trang sách dịu dàng.”',
        subtitleEn:
          '“Happy birthday, little one—may your childhood always be filled with tender stories.”',
        panDirection: 'drift-up',
      },
    ],
  },
];

/* ============================================================================
 * PROTOTYPE CANDIDATE PRICING — STRICTLY ISOLATED FROM CANONICAL BOOK PRICING
 * Do NOT connect to checkout or overwrite src/content/marketing-content.*.json
 * ============================================================================ */
export interface StoryMotionCandidatePackage {
  id: 'storymotion' | 'storymotion-plus' | 'storymotion-cinema';
  name: string;
  candidatePriceVi: string;
  candidatePriceEn: string;
  badgeVi?: string;
  badgeEn?: string;
  highlighted?: boolean;
  comingSoon?: boolean;
  taglineVi: string;
  taglineEn: string;
  featuresVi: string[];
  featuresEn: string[];
}

export const STORYMOTION_CANDIDATE_PACKAGES: StoryMotionCandidatePackage[] = [
  {
    id: 'storymotion',
    name: 'STORYMOTION',
    candidatePriceVi: '+99.000đ',
    candidatePriceEn: '+99,000 VND',
    taglineVi: 'Khởi đầu ấm áp cho buổi tối đọc truyện của cả nhà.',
    taglineEn: 'A warm keepsake video bringing the entire storybook to life.',
    featuresVi: [
      'Video kể chuyện Full HD',
      'Toàn bộ câu chuyện',
      'Giọng kể truyền cảm',
      'Hiệu ứng điện ảnh',
      'Âm thanh và nhạc nền',
      'Phụ đề',
      'File MP4',
    ],
    featuresEn: [
      'Full HD narrated story video',
      'Complete storybook chapters',
      'Warm expressive narration',
      'Gentle cinematic transitions',
      'Ambient soundscape & score',
      'Readable subtitles',
      'Downloadable MP4 file',
    ],
  },
  {
    id: 'storymotion-plus',
    name: 'STORYMOTION PLUS',
    candidatePriceVi: '+199.000đ',
    candidatePriceEn: '+199,000 VND',
    badgeVi: 'Trải nghiệm nâng cao',
    badgeEn: 'Enhanced experience',
    highlighted: true,
    taglineVi: 'Chiều sâu 2.5D cùng lời nhắn ấm áp bằng chính giọng ba mẹ.',
    taglineEn: 'Multi-layer 2.5D depth paired with parents’ own keepsake voice note.',
    featuresVi: [
      'Toàn bộ StoryMotion',
      'Chuyển động nhiều lớp 2.5D',
      'Hiệu ứng môi trường nâng cao',
      'Lời nhắn bằng giọng thật của ba mẹ',
      'Trailer dọc',
      'Poster cá nhân hóa',
    ],
    featuresEn: [
      'Everything in StoryMotion',
      'Multi-layer 2.5D parallax motion',
      'Enhanced environmental ambience',
      'Real parent voice dedication',
      'Vertical shareable trailer',
      'Personalized film poster',
    ],
  },
  {
    id: 'storymotion-cinema',
    name: 'STORYMOTION CINEMA',
    candidatePriceVi: '+499.000đ',
    candidatePriceEn: '+499,000 VND',
    badgeVi: 'Sắp ra mắt',
    badgeEn: 'Coming soon',
    comingSoon: true,
    taglineVi: 'Phiên bản tuyển chọn với các phân cảnh hoạt hình điện ảnh.',
    taglineEn: 'Signature edition with selective character animation and cinema mix.',
    featuresVi: [
      'Các phân cảnh hoạt hình cao cấp',
      'Chuyển động nhân vật tại các cảnh chọn lọc',
      'Âm thanh điện ảnh',
      'Trailer và poster',
      'Kiểm duyệt bổ sung',
    ],
    featuresEn: [
      'High-craft animated key scenes',
      'Expressive character movement on select beats',
      'Cinematic spatial sound design',
      'Trailer and keepsake poster',
      'Additional artisanal quality review',
    ],
  },
];

export interface StoryMotionOccasion {
  id: string;
  titleVi: string;
  titleEn: string;
  captionVi: string;
  captionEn: string;
  image: string;
}

export const STORYMOTION_OCCASIONS: StoryMotionOccasion[] = [
  {
    id: 'birthday-wish',
    titleVi: 'Video chúc mừng sinh nhật',
    titleEn: 'Birthday celebration video',
    captionVi: 'Món quà bất ngờ mở chiếu ngay giữa buổi tiệc ấm cúng.',
    captionEn: 'A heartwarming keepsake film screened right at the family party.',
    image: birthdayMagicArt,
  },
  {
    id: 'birthday-invite',
    titleVi: 'Video thiệp mời sinh nhật',
    titleEn: 'Animated birthday invitation',
    captionVi: 'Gửi lời mời đáng yêu mang chính nhân vật của bé tới bạn bè.',
    captionEn: 'A charming storybook invitation starring your child for loved ones.',
    image: '/style-previews/dreamy-floral.webp',
  },
  {
    id: 'family-blessing',
    titleVi: 'Video lời chúc từ gia đình',
    titleEn: 'Family keepsake blessings',
    captionVi: 'Lưu giữ giọng nói yêu thương của ông bà và ba mẹ theo năm tháng.',
    captionEn: 'Preserve grandparents’ and parents’ tender words across the years.',
    image: bookToScreenPhoto,
  },
  {
    id: 'bilingual-video',
    titleVi: 'Truyện video song ngữ',
    titleEn: 'Bilingual story video',
    captionVi: 'Nghe câu chuyện của riêng mình bằng cả tiếng Việt và tiếng Anh.',
    captionEn: 'Enjoy your child’s personalized story in both Vietnamese and English.',
    image: oceanHeroArt,
  },
];

export interface StoryMotionFaqItem {
  id: string;
  questionVi: string;
  questionEn: string;
  answerVi: string;
  answerEn: string;
  pendingPolicy?: boolean;
}

export const STORYMOTION_FAQ: StoryMotionFaqItem[] = [
  {
    id: 'same-art',
    questionVi: 'Video có sử dụng chính tranh trong sách không?',
    questionEn: 'Does the video use the exact illustrations from the book?',
    answerVi:
      'Có. StoryMotion được phát triển trực tiếp từ bộ tranh minh họa và mạch truyện của cuốn sách cá nhân hóa của bé, giúp con nhận ra ngay thế giới quen thuộc khi chuyển từ trang giấy sang màn hình.',
    answerEn:
      'Yes. StoryMotion builds directly from the illustrations and narrative of your child’s personalized book so the world feels unmistakably familiar from page to screen.',
  },
  {
    id: 'parent-voice',
    questionVi: 'Có thể thêm giọng nói của ba mẹ không?',
    questionEn: 'Can we include mom and dad’s own voice?',
    answerVi:
      'Có trong định hướng trải nghiệm nâng cao: ba mẹ có thể gửi lời nhắn mở đầu, lời chúc cuối phim hoặc đọc kể câu chuyện. Quy trình tải tệp âm thanh và thời lượng giới hạn chi tiết hiện đang chờ xác nhận nội bộ trước khi mở bán chính thức.',
    answerEn:
      'Yes, planned for enhanced editions: parents can add opening/closing dedications or narrate the story. Final audio submission steps and duration limits are currently pending internal confirmation.',
    pendingPolicy: true,
  },
  {
    id: 'watch-on-tv',
    questionVi: 'Có thể xem video trên TV không?',
    questionEn: 'Can we watch the video on our family TV?',
    answerVi:
      'Video định hướng xuất chuẩn khung hình 16:9 Full HD để gia đình dễ dàng phát qua Smart TV, AirPlay, Chromecast hoặc mở trực tiếp bằng mã QR từ điện thoại.',
    answerEn:
      'Videos are designed in 16:9 Full HD so families can easily cast to a Smart TV via AirPlay or Chromecast, or open directly via QR from a phone.',
  },
  {
    id: 'download-mp4',
    questionVi: 'Tôi có thể tải video về máy không?',
    questionEn: 'Can I download the video to keep offline?',
    answerVi:
      'Định hướng sản phẩm cho phép tải tệp MP4 lưu trữ riêng trong gia đình. Chính sách thời hạn lưu trữ đám mây và số lần tải lại hiện đang chờ xác nhận nội bộ.',
    answerEn:
      'The product is designed to provide a downloadable MP4 file for private family archiving. Cloud retention windows and re-download limits are pending internal confirmation.',
    pendingPolicy: true,
  },
  {
    id: 'existing-book-addon',
    questionVi: 'Tôi đã mua sách rồi có thể mua thêm video không?',
    questionEn: 'If I already bought a book, can I add a video later?',
    answerVi:
      'TaleBean đang xây dựng phương án nâng cấp StoryMotion cho các cuốn sách đã hoàn thiện trước đó. Điều kiện áp dụng và mức phí nâng cấp sau mua hiện đang chờ xác nhận nội bộ.',
    answerEn:
      'TaleBean is preparing an upgrade path to add StoryMotion to previously completed books. Exact eligibility and post-purchase upgrade pricing are pending internal confirmation.',
    pendingPolicy: true,
  },
  {
    id: 'privacy',
    questionVi: 'Video của con có được giữ riêng tư không?',
    questionEn: 'Will my child’s video be kept private?',
    answerVi:
      'Video được thiết kế dành riêng cho thư viện cá nhân của gia đình và không công khai trên thư viện mẫu nếu chưa có sự đồng ý rõ ràng từ phụ huynh. Chính sách lưu trữ & xóa tệp chi tiết cho dịch vụ video đang chờ xác nhận nội bộ để đồng bộ với Chính sách bảo mật TaleBean.',
    answerEn:
      'Videos are designed exclusively for your private family library and are never published publicly without explicit parental consent. Detailed video retention and deletion schedules are pending internal confirmation to align with TaleBean’s Privacy Policy.',
    pendingPolicy: true,
  },
  {
    id: 'no-photo-character',
    questionVi: 'Tôi có thể tạo nhân vật mà không cần ảnh thật không?',
    questionEn: 'Can I create the character without uploading a real photo?',
    answerVi:
      'Hoàn toàn được. Giống như khi tạo sách trên TaleBean, ba mẹ có thể chọn mô tả ngoại hình trực quan (kiểu tóc, ánh mắt, trang phục, phụ kiện) mà không cần tải ảnh của bé.',
    answerEn:
      'Absolutely. Just like creating a TaleBean book, parents can describe character traits visually (hair, eyes, outfit, accessories) without uploading any photo.',
  },
];
