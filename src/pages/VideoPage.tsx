import { useEffect, useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { STORYMOTION_ASSETS } from '@/content/storymotion-content';
import { enterJourney } from '@/lib/customer-entry';
import { prepareCreateEntry } from '@/components/hybrid/homeHandoff';
import { MotionCanvasStage } from '@/components/video/MotionCanvasStage';
import {
  StoryMotionPlayer,
  type StoryMotionSample,
} from '@/components/video/StoryMotionPlayer';
import {
  speakStoryLine,
  startLullabyBed,
  stopAllStoryAudio,
} from '@/components/video/storymotionAudio';
import s from './VideoPage.module.css';

const STORYMOTION_ADDON_KEY = 'tb_storymotion_addon_v1';

type StoryMotionPackageId = 'ky-niem-ngan' | 'ke-chuyen-tron-ven' | 'luu-giu-gia-dinh';
type VoicePreviewId = 'talebean' | 'parent-wish' | 'parent-full';

const FOUR_SAMPLES: StoryMotionSample[] = [
  {
    id: 'ocean-wonder',
    worldId: 'ocean',
    mood: 'ocean',
    themeVi: 'Đại dương kỳ diệu',
    themeEn: 'Wondrous Ocean',
    titleVi: 'Bé Mây và Đại Dương Kỳ Diệu',
    titleEn: 'Little May and the Wondrous Ocean',
    ageVi: '3 – 7 tuổi',
    ageEn: 'Ages 3 – 7',
    durationLabel: '00:36',
    poster: STORYMOTION_ASSETS.oceanHeroArt,
    scenes: [
      {
        id: 'ocean-1',
        labelVi: 'Cảnh 1 · Cánh cổng san hô',
        labelEn: 'Scene 1 · The Coral Gate',
        image: STORYMOTION_ASSETS.oceanHeroArt,
        durationSec: 12,
        subtitleVi:
          '“Giữa làn nước xanh biếc, bong bóng ánh vàng khẽ nâng bé Mây lướt đi cùng cô cá đuối hiền hòa...”',
        subtitleEn:
          '“Through tranquil blue waters, a warm golden bubble lifts Little May beside the gentle manta ray...”',
        panDirection: 'zoom-in',
      },
      {
        id: 'ocean-2',
        labelVi: 'Cảnh 2 · Vịnh sứa phát sáng',
        labelEn: 'Scene 2 · Lantern Jellyfish Bay',
        image: STORYMOTION_ASSETS.tinaOceanArt,
        durationSec: 12,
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
        durationSec: 12,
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
    worldId: 'floating-forest',
    mood: 'forest',
    themeVi: 'Khu rừng cổ tích',
    themeEn: 'Fairy Forest',
    titleVi: 'Ánh Đèn Đom Đóm Trong Rừng Mây',
    titleEn: 'Firefly Lanterns in the Cloud Forest',
    ageVi: '3 – 6 tuổi',
    ageEn: 'Ages 3 – 6',
    durationLabel: '00:36',
    poster: STORYMOTION_ASSETS.tinaForestArt,
    scenes: [
      {
        id: 'forest-1',
        labelVi: 'Cảnh 1 · Cây cầu trên tầng mây',
        labelEn: 'Scene 1 · Bridge Above the Clouds',
        image: STORYMOTION_ASSETS.tinaForestArt,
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
        image: STORYMOTION_ASSETS.forestArt,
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
        image: STORYMOTION_ASSETS.luminousNightStyle,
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
    worldId: 'space',
    mood: 'space',
    themeVi: 'Du hành vũ trụ',
    themeEn: 'Space Voyage',
    titleVi: 'Chuyến Tàu Sao Chạm Tới Dải Ngân Hà',
    titleEn: 'Starship Journey to the Milky Way',
    ageVi: '4 – 8 tuổi',
    ageEn: 'Ages 4 – 8',
    durationLabel: '00:36',
    poster: STORYMOTION_ASSETS.tinaSpaceArt,
    scenes: [
      {
        id: 'space-1',
        labelVi: 'Cảnh 1 · Khởi hành từ cửa sổ',
        labelEn: 'Scene 1 · Liftoff from the Window',
        image: STORYMOTION_ASSETS.spaceArt,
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
        image: STORYMOTION_ASSETS.tinaSpaceArt,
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
    worldId: 'dragon',
    mood: 'dino',
    themeVi: 'Thế giới khủng long',
    themeEn: 'Dinosaur World',
    titleVi: 'Thung Lũng Khủng Long Ánh Nắng',
    titleEn: 'Sunlit Valley of Gentle Dinosaurs',
    ageVi: '3 – 7 tuổi',
    ageEn: 'Ages 3 – 7',
    durationLabel: '00:36',
    poster: STORYMOTION_ASSETS.dinoWorldArt,
    scenes: [
      {
        id: 'dino-1',
        labelVi: 'Cảnh 1 · Cánh đồng dương xỉ',
        labelEn: 'Scene 1 · The Fern Meadow',
        image: STORYMOTION_ASSETS.dinoWorldArt,
        durationSec: 12,
        subtitleVi:
          '“Bên dòng suối ngập nắng sớm, chú khủng long cổ dài hiền lành cúi đầu chào người bạn nhỏ mới quen.”',
        subtitleEn:
          '“Beside a sunlit stream, a gentle long-necked dinosaur leans down to greet a new little friend.”',
        panDirection: 'zoom-in',
      },
      {
        id: 'dino-2',
        labelVi: 'Cảnh 2 · Chuyến dạo chơi qua đồi mây',
        labelEn: 'Scene 2 · Stroll Across the Cloud Hills',
        image: STORYMOTION_ASSETS.tinaDragonArt,
        durationSec: 12,
        subtitleVi:
          '“Cả hai cùng lắng nghe tiếng lá reo và khám phá dấu chân nhỏ trên con đường đất ấm.”',
        subtitleEn:
          '“Together they listen to rustling leaves and follow tiny footprints along the warm sunlit trail.”',
        panDirection: 'pan-left',
      },
      {
        id: 'dino-3',
        labelVi: 'Cảnh 3 · Hoàng hôn bình yên',
        labelEn: 'Scene 3 · Peaceful Sunset Valley',
        image: STORYMOTION_ASSETS.dragonArt,
        durationSec: 12,
        subtitleVi:
          '“Khi ánh chiều buông xuống thung lũng xanh, người bạn nhỏ vẫy tay hẹn con trong giấc mơ đêm nay.”',
        subtitleEn:
          '“As twilight settles over the green valley, the gentle friend waves goodnight until tonight’s dreams.”',
        panDirection: 'drift-up',
      },
    ],
  },
];

const VOICE_MODES: Array<{
  id: VoicePreviewId;
  num: string;
  titleVi: string;
  titleEn: string;
  descVi: string;
  descEn: string;
  sampleLineVi: string;
  sampleLineEn: string;
  rate: number;
  pitch: number;
}> = [
  {
    id: 'talebean',
    num: '01',
    titleVi: 'Giọng kể ấm áp của TaleBean',
    titleEn: 'TaleBean’s Warm Storyteller Voice',
    descVi: 'Giọng đọc tiếng Việt truyền cảm, nhẹ nhàng chuẩn giờ đi ngủ.',
    descEn: 'Warm, soothing bedtime storytelling paced gently for young listeners.',
    sampleLineVi:
      '“Ngày xửa ngày xưa, dưới ánh đèn ngủ dịu êm, có một hành trình diệu kỳ đang chờ con mở ra...”',
    sampleLineEn:
      '“Once upon an evening, beneath a gentle bedside lamp, a wondrous adventure awaited your child...”',
    rate: 0.9,
    pitch: 1.04,
  },
  {
    id: 'parent-wish',
    num: '02',
    titleVi: 'Thêm lời chúc bằng giọng thật của ba mẹ',
    titleEn: 'Add Mom & Dad’s Real Voice Dedication',
    descVi:
      'Ba mẹ thu âm trực tiếp trên điện thoại hoặc tải file lời chúc 30–60 giây để ghép vào đầu/cuối video.',
    descEn:
      'Record right on your phone or upload a 30–60 second blessing to weave into the opening and closing of the video.',
    sampleLineVi:
      '“Chúc con yêu của ba mẹ một buổi tối thật ngoan. Dù con lớn thế nào, ba mẹ vẫn luôn ở ngay cạnh con.”',
    sampleLineEn:
      '“Sweet dreams to our little love. No matter how tall you grow, mom and dad will always be right beside you.”',
    rate: 0.88,
    pitch: 1.0,
  },
  {
    id: 'parent-full',
    num: '03',
    titleVi: 'Ba mẹ tự thu âm kể trọn câu chuyện',
    titleEn: 'Parents Narrate the Complete Story',
    descVi:
      'Dùng chính bản thu âm giọng thật của ba mẹ/ông bà lồng trực tiếp vào từng trang chuyển động để lưu giữ làm kỷ vật nhiều năm sau.',
    descEn:
      'Your own full reading—or grandparents’ voice—synced gently to every illustrated page as a family keepsake for years ahead.',
    sampleLineVi:
      '“Mây ơi, nhìn kìa, chú cá đuối ánh vàng đang vẫy tay đón con vào vương quốc san hô đó...”',
    sampleLineEn:
      '“Look, little May—the glowing golden manta ray is waving to welcome you into the coral kingdom...”',
    rate: 0.86,
    pitch: 0.98,
  },
];

const PACKAGES: Array<{
  id: StoryMotionPackageId;
  nameVi: string;
  nameEn: string;
  priceVi: string;
  priceEn: string;
  unitVi: string;
  unitEn: string;
  featured?: boolean;
  featuresVi: string[];
  featuresEn: string[];
  ctaVi: string;
  ctaEn: string;
}> = [
  {
    id: 'ky-niem-ngan',
    nameVi: 'Gói Kỷ Niệm Ngắn',
    nameEn: 'Short Keepsake Video',
    priceVi: '+99.000đ',
    priceEn: '+99,000₫',
    unitVi: '/ kèm sách',
    unitEn: '/ with book',
    featuresVi: [
      'Video điểm nhấn ~1 phút từ những khoảnh khắc đẹp nhất của sách.',
      'Tranh chuyển động mượt nhẹ nhàng + nhạc nền ru ngủ.',
      'Giọng kể ấm áp của TaleBean.',
      'Nhận mã QR trong sách + link xem trực tuyến & file MP4 tải về.',
    ],
    featuresEn: [
      '~1-minute highlight video woven from your book’s loveliest moments.',
      'Gentle animated illustrations paired with a calming bedtime lullaby.',
      'TaleBean’s warm storyteller narration.',
      'Printed QR code inside the book + private viewing link & downloadable MP4.',
    ],
    ctaVi: 'Tạo sách kèm gói +99.000đ',
    ctaEn: 'Create book + 99,000₫ video',
  },
  {
    id: 'ke-chuyen-tron-ven',
    nameVi: 'Gói Kể Chuyện Trọn Vẹn',
    nameEn: 'Complete Story Edition',
    priceVi: '+199.000đ',
    priceEn: '+199,000₫',
    unitVi: '/ kèm sách',
    unitEn: '/ with book',
    featured: true,
    featuresVi: [
      'Video kể trọn câu chuyện ~3–4 phút với chuyển cảnh mềm mại.',
      'Giọng kể TaleBean + ghép lời chúc đầu/cuối bằng giọng thật của ba mẹ.',
      'Âm thanh thiên nhiên sống động theo từng bối cảnh truyện.',
      'Nhận mã QR trong sách + link xem riêng tư + file MP4 lưu giữ lâu dài.',
      'Ba mẹ xem trước bản nháp trước khi hoàn thiện.',
    ],
    featuresEn: [
      'Full ~3–4 minute story video with smooth page-to-page transitions.',
      'TaleBean narration + opening & closing dedication in parents’ real voice.',
      'Rich natural soundscapes matched to every scene in the story.',
      'Printed QR code in the book + private viewing link + archival MP4 file.',
      'Parents review and approve the preview draft before final delivery.',
    ],
    ctaVi: 'Tạo sách kèm gói +199.000đ',
    ctaEn: 'Create book + 199,000₫ video',
  },
  {
    id: 'luu-giu-gia-dinh',
    nameVi: 'Gói Lưu Giữ Gia Đình',
    nameEn: 'Family Heirloom Edition',
    priceVi: '+499.000đ',
    priceEn: '+499,000₫',
    unitVi: '/ kèm sách',
    unitEn: '/ with book',
    featuresVi: [
      'Video đầy đủ ~4–5 phút đầu tư hiệu ứng chuyển động chi tiết nhất.',
      'Lồng trọn bản thu âm giọng thật của ba mẹ / ông bà (kèm hướng dẫn thu dễ dàng tại nhà).',
      'Tặng kèm 1 video ngắn 30 giây bản dọc để ba mẹ dễ dàng chia sẻ kỷ niệm sinh nhật.',
      'Nhận mã QR trong sách + tủ lưu trữ riêng tư của gia đình + file MP4 chất lượng cao.',
      'Ưu tiên chỉnh sửa theo góp ý của ba mẹ trước khi bàn giao.',
    ],
    featuresEn: [
      'Full ~4–5 minute heirloom video with our most detailed animated scenes.',
      'Complete narration in mom, dad, or grandparents’ real voice (with an easy home-recording guide).',
      'Includes a bonus 30-second vertical keepsake clip for sharing birthday memories.',
      'Printed QR code in the book + private family library + high-quality MP4 download.',
      'Priority revisions based on parents’ feedback before final handover.',
    ],
    ctaVi: 'Tạo sách kèm gói +499.000đ',
    ctaEn: 'Create book + 499,000₫ video',
  },
];

const FAQ_ITEMS: Array<{
  id: string;
  qVi: string;
  qEn: string;
  aVi: string;
  aEn: string;
}> = [
  {
    id: 'need-book',
    qVi: 'Tôi có cần đặt sách TaleBean trước mới làm được StoryMotion không?',
    qEn: 'Do I need a TaleBean book to order StoryMotion?',
    aVi: 'StoryMotion được dựng trực tiếp từ bộ tranh và câu chuyện trong cuốn sách TaleBean của bé, nên tiện ích này được đặt kèm ngay trong lúc ba mẹ tạo sách. Nếu gia đình đã có sách TaleBean trước đó, đội ngũ vẫn có thể hỗ trợ làm thêm từ chính bộ tranh đã duyệt.',
    aEn: 'StoryMotion is crafted directly from the illustrations and story of your child’s TaleBean book, so it is ordered right alongside your book. If your family already ordered a TaleBean book earlier, our team can also create it from your approved pages.',
  },
  {
    id: 'record-voice',
    qVi: 'Ba mẹ thu âm lời chúc hoặc giọng kể bằng cách nào? Có khó không?',
    qEn: 'How do parents record a voice dedication or full narration? Is it difficult?',
    aVi: 'Rất đơn giản: ba mẹ chỉ cần dùng ứng dụng ghi âm sẵn có trên điện thoại trong phòng yên tĩnh và gửi file cho TaleBean theo hướng dẫn từng trang. Đội ngũ sẽ lọc tạp âm nhẹ, cân bằng âm lượng và lồng nhạc nền êm dịu để giọng ba mẹ nghe ấm áp tự nhiên nhất.',
    aEn: 'It is very simple: just record on your phone’s built-in voice memo app in a quiet room following our short page guide and send us the audio. Our team gently cleans background noise, balances volume, and blends soft music so your voice sounds warm and natural.',
  },
  {
    id: 'preview-before-finish',
    qVi: 'Tôi có được xem trước video trước khi hoàn thiện không?',
    qEn: 'Can I preview the video before it is finalized?',
    aVi: 'Có. Với Gói Kể Chuyện Trọn Vẹn và Gói Lưu Giữ Gia Đình, ba mẹ sẽ nhận link xem bản nháp để kiểm tra nhịp kể, tên gọi và phần lời chúc trước khi xuất bản hoàn chỉnh và gắn vào mã QR in trong sách.',
    aEn: 'Yes. With the Complete Story and Family Heirloom editions, you receive a private draft link to check the pacing, child’s name, and voice dedication before we finalize the video and link it to the printed QR code.',
  },
  {
    id: 'qr-privacy',
    qVi: 'Mã QR in trong sách ai có thể quét xem? Có đảm bảo riêng tư cho bé không?',
    qEn: 'Who can watch the video from the printed QR code? Is my child’s privacy protected?',
    aVi: 'Mỗi mã QR dẫn tới một đường dẫn riêng tư dành riêng cho gia đình bạn, hoàn toàn không công khai tìm kiếm trên mạng hay xuất hiện ở trang chủ TaleBean. Chỉ người cầm cuốn sách trên tay hoặc được ba mẹ gửi link mới có thể mở xem.',
    aEn: 'Each QR code opens an unlisted private space created solely for your family—never searchable online and never displayed publicly. Only someone holding your printed book or given your private link can watch it.',
  },
  {
    id: 'delivery-duration',
    qVi: 'Sau khi hoàn thiện, gia đình nhận video bằng hình thức nào và xem được bao lâu?',
    qEn: 'How does our family receive the finished video, and how long can we watch it?',
    aVi: 'Gia đình nhận đồng thời 3 hình thức: mã QR in ngay trang cuối sách, đường dẫn xem trực tuyến tiện mở trên điện thoại hoặc TV, và file MP4 tải về máy để ba mẹ lưu giữ vĩnh viễn không lo hết hạn.',
    aEn: 'You receive all three together: a printed QR code on the back page of the book, a private link ready to play on phone or TV, and a downloadable MP4 file to keep forever.',
  },
];

export default function VideoPage() {
  const { lang, t } = useLanguage();
  const [selectedSampleId, setSelectedSampleId] = useState<string>(FOUR_SAMPLES[0].id);
  const [autoPlaySignal, setAutoPlaySignal] = useState(0);
  const [playingVoiceId, setPlayingVoiceId] = useState<VoicePreviewId | null>(null);
  const [voiceProgress, setVoiceProgress] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [motionEnabled, setMotionEnabled] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    return () => {
      stopAllStoryAudio();
    };
  }, []);

  // Voice preview timer for Khối 3
  useEffect(() => {
    if (!playingVoiceId) {
      setVoiceProgress(0);
      return;
    }
    const durationMs = 8500;
    const start = Date.now();
    const id = window.setInterval(() => {
      const pct = Math.min(100, ((Date.now() - start) / durationMs) * 100);
      setVoiceProgress(pct);
      if (pct >= 100) {
        stopAllStoryAudio();
        setPlayingVoiceId(null);
      }
    }, 120);
    return () => window.clearInterval(id);
  }, [playingVoiceId]);

  const activeSample =
    FOUR_SAMPLES.find(item => item.id === selectedSampleId) ?? FOUR_SAMPLES[0];

  function handleSelectSample(sampleId: string) {
    setPlayingVoiceId(null);
    stopAllStoryAudio();
    setSelectedSampleId(sampleId);
    setAutoPlaySignal(n => n + 1);
  }

  function handleToggleVoicePreview(mode: (typeof VOICE_MODES)[number]) {
    if (playingVoiceId === mode.id) {
      stopAllStoryAudio();
      setPlayingVoiceId(null);
      return;
    }
    stopAllStoryAudio();
    setPlayingVoiceId(mode.id);
    setVoiceProgress(4);
    startLullabyBed(0.55);
    const line = lang === 'en' ? mode.sampleLineEn : mode.sampleLineVi;
    speakStoryLine(line, lang, {
      rate: mode.rate,
      pitch: mode.pitch,
      volume: 0.9,
      onEnd: () => {
        stopAllStoryAudio();
        setPlayingVoiceId(null);
      },
    });
  }

  function handleStartCreateWithStoryMotion(packageId: StoryMotionPackageId) {
    stopAllStoryAudio();
    const chosen = PACKAGES.find(p => p.id === packageId) ?? PACKAGES[1];
    try {
      sessionStorage.setItem(
        STORYMOTION_ADDON_KEY,
        JSON.stringify({
          packageId: chosen.id,
          nameVi: chosen.nameVi,
          nameEn: chosen.nameEn,
          priceVi: chosen.priceVi,
          selectedAt: Date.now(),
        })
      );
    } catch {
      // Ignore storage errors in restricted contexts
    }

    prepareCreateEntry(
      { world: activeSample.worldId },
      { clearCustomIdea: true, resetCustomTitle: true }
    );
    enterJourney(
      {
        world: activeSample.worldId,
        productLine: `storymotion:${chosen.id}`,
      },
      { theme: true }
    );
  }

  return (
    <main className={s.page} data-tb-component-id="VideoPage">
      {/* KHỐI 1 — HERO + TRÌNH PHÁT MẪU DUY NHẤT */}
      <section className={s.heroBand} aria-labelledby="storymotion-hero-heading">
        <div className={s.wrap}>
          <div className={s.heroHeader}>
            <p className={s.heroLabel}>
              {t(
                'StoryMotion · Video kể chuyện đi kèm sách TaleBean',
                'StoryMotion · Keepsake story video paired with your TaleBean book'
              )}
            </p>
            <h1 id="storymotion-hero-heading" className={s.heroTitle}>
              {t(
                'Cho câu chuyện của con bước ra khỏi trang sách.',
                'Let your child’s story step gently off the page.'
              )}
            </h1>
            <p className={s.heroLead}>
              {t(
                'Biến cuốn sách TaleBean của bé thành video kể chuyện có chuyển động nhẹ nhàng, giọng đọc ấm áp và âm thanh sống động — tặng kèm mã QR in ngay trong sách để cả nhà mở xem bất cứ lúc nào.',
                'Turn your child’s TaleBean book into a softly animated story video with warm narration and gentle soundscapes — paired with a printed QR code inside the book to watch together anytime.'
              )}
            </p>
            <div className={s.heroActions}>
              <button
                type="button"
                className={s.goldBtn}
                onClick={() => handleStartCreateWithStoryMotion('ke-chuyen-tron-ven')}
              >
                {t('Tạo sách kèm StoryMotion', 'Create book with StoryMotion')}
              </button>
              <a href="#goi-storymotion" className={s.lightOutlineBtn}>
                {t('Xem bảng gói đi kèm', 'Compare add-on packages')}
              </a>
            </div>
            <p className={s.priceAnchorLine}>
              {t(
                'Tiện ích mua kèm sách TaleBean · Chỉ từ +99.000đ · Nhận link xem QR & file tải về',
                'Add-on with any TaleBean book · From +99,000₫ · Includes QR viewing link & MP4 download'
              )}
            </p>
          </div>

          <div className={s.playerWrap}>
            <StoryMotionPlayer
              sample={activeSample}
              autoPlaySignal={autoPlaySignal}
              motionEnabled={motionEnabled}
              onToggleMotion={() => setMotionEnabled(v => !v)}
            />

            {/* ĐÚNG 4 THẺ CHỌN MẪU CHẴN HÀNG (4 cột Desktop / 2x2 Mobile) */}
            <div
              className={s.sampleGrid}
              role="group"
              aria-label={t('Chọn 1 trong 4 câu chuyện mẫu để phát', 'Choose one of 4 sample stories to play')}
            >
              {FOUR_SAMPLES.map(item => {
                const active = item.id === activeSample.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    className={`${s.sampleCard} ${active ? s.sampleCardActive : ''}`}
                    onClick={() => handleSelectSample(item.id)}
                  >
                    <span className={s.sampleThumbWrap}>
                      <img
                        src={item.poster}
                        alt={lang === 'en' ? item.titleEn : item.titleVi}
                        className={s.sampleThumb}
                        loading="eager"
                        referrerPolicy="no-referrer"
                      />
                    </span>
                    <span className={s.sampleCardMeta}>
                      <span className={s.sampleTheme}>
                        {lang === 'en' ? item.themeEn : item.themeVi}
                      </span>
                      <span className={s.sampleTitle}>
                        {lang === 'en' ? item.titleEn : item.titleVi}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* KHỐI 2 — TRẢI NGHIỆM ĐỜI THẬT: MỞ SÁCH → QUÉT MÃ QR → XEM CÙNG CẢ NHÀ */}
      <section className={s.creamBand} aria-labelledby="qr-experience-heading">
        <div className={s.wrap}>
          <div className={s.qrGrid}>
            <div className={s.qrPhotoFrame}>
              <img
                src={STORYMOTION_ASSETS.bookToScreenPhoto}
                alt={t(
                  'Cuốn sách tranh TaleBean mở rộng đặt cạnh chiếc điện thoại phát video dưới ánh đèn ngủ ấm áp',
                  'An open TaleBean storybook beside a smartphone playing the matching story video under a warm bedside lamp'
                )}
                className={s.qrPhotoImg}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className={s.qrCopyCol}>
              <div>
                <p className={s.eyebrowLight}>
                  {t('Từ trang giấy đến khoảnh khắc cả nhà quây quần', 'From printed page to shared bedtime moment')}
                </p>
                <h2 id="qr-experience-heading" className={s.headingLight}>
                  {t(
                    'Mở sách, quét mã QR và nghe lại hành trình của con.',
                    'Open the book, scan the QR code, and watch together.'
                  )}
                </h2>
              </div>

              <ol className={s.stepList}>
                <li className={s.stepItem}>
                  <span className={s.stepNum}>01</span>
                  <p className={s.stepText}>
                    {t('Mở trang sách giấy của con.', 'Open your child’s printed storybook.')}
                  </p>
                </li>
                <li className={s.stepItem}>
                  <span className={s.stepNum}>02</span>
                  <p className={s.stepText}>
                    {t(
                      'Quét mã QR riêng tư in tinh tế ở trang cuối sách.',
                      'Scan the private QR code printed gently on the back page.'
                    )}
                  </p>
                </li>
                <li className={s.stepItem}>
                  <span className={s.stepNum}>03</span>
                  <p className={s.stepText}>
                    {t(
                      'Cả nhà cùng xem và nghe lại hành trình của bé trên điện thoại hoặc TV.',
                      'Watch and listen to your child’s journey together on phone or TV.'
                    )}
                  </p>
                </li>
              </ol>

              <p className={s.privacyNote}>
                <svg
                  className={s.privacyIcon}
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                <span>
                  {t(
                    'Mã QR dẫn tới không gian riêng tư chỉ gia đình bạn mới có đường dẫn truy cập.',
                    'Your QR code opens a private space accessible only through your family’s link.'
                  )}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* KHỐI 3 — ĐIỂM KHÁC BIỆT ĐẮT GIÁ NHẤT: GIỌNG KỂ CỦA BA MẸ */}
      <section className={s.warmBand} aria-labelledby="parent-voice-heading">
        <div className={s.wrap}>
          <div className={s.sectionCenterHead}>
            <p className={s.eyebrowLight}>
              {t('Giọng kể giữ trọn cảm xúc gia đình', 'The voice that stays with them')}
            </p>
            <h2 id="parent-voice-heading" className={s.headingLight}>
              {t(
                'Và điều con nhớ nhất... có thể là giọng nói của ba mẹ.',
                'And what they remember most... may be your own voice.'
              )}
            </h2>
            <p className={s.leadLight}>
              {t(
                'Chọn cách kể chuyện phù hợp với gia đình bạn — từ giọng kể dịu êm của TaleBean đến chính giọng nói yêu thương của ba mẹ hoặc ông bà.',
                'Choose the storytelling style that feels right for your family—from TaleBean’s warm narrator to mom, dad, or grandparents’ own voice.'
              )}
            </p>
          </div>

          <div className={s.voiceGrid}>
            {VOICE_MODES.map(mode => {
              const isPlaying = playingVoiceId === mode.id;
              return (
                <article
                  key={mode.id}
                  className={`${s.voiceCard} ${isPlaying ? s.voiceCardPlaying : ''}`}
                >
                  <div className={s.voiceCardTop}>
                    <span className={s.voiceIndex}>{mode.num}</span>
                    <h3 className={s.voiceTitle}>
                      {lang === 'en' ? mode.titleEn : mode.titleVi}
                    </h3>
                    <p className={s.voiceDesc}>
                      {lang === 'en' ? mode.descEn : mode.descVi}
                    </p>
                    <p className={s.voiceQuote}>
                      {lang === 'en' ? mode.sampleLineEn : mode.sampleLineVi}
                    </p>
                  </div>

                  <div className={s.voiceFooter}>
                    <div className={s.voiceProgressTrack} aria-hidden="true">
                      <div
                        className={s.voiceProgressFill}
                        style={{ width: `${isPlaying ? voiceProgress : 0}%` }}
                      />
                    </div>
                    <button
                      type="button"
                      className={`${s.listenBtn} ${isPlaying ? s.listenBtnActive : ''}`}
                      aria-pressed={isPlaying}
                      onClick={() => handleToggleVoicePreview(mode)}
                    >
                      {isPlaying ? (
                        <>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <rect x="6" y="5" width="4" height="14" rx="1" />
                            <rect x="14" y="5" width="4" height="14" rx="1" />
                          </svg>
                          <span>{t('Đang nghe thử · Dừng', 'Playing sample · Stop')}</span>
                        </>
                      ) : (
                        <>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <polygon points="6 4 20 12 6 20 6 4" />
                          </svg>
                          <span>{t('Nghe thử đoạn ngắn', 'Listen to short sample')}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* KHỐI 4 — NHÂN VẬT NHẤT QUÁN TỪ CUỐN SÁCH CỦA CON */}
      <section className={s.creamBand} aria-labelledby="character-consistency-heading">
        <div className={s.wrap}>
          <div className={s.sectionCenterHead}>
            <p className={s.eyebrowLight}>
              {t('Đồng bộ từ từng trang sách đã duyệt', 'Faithful to every approved book spread')}
            </p>
            <h2 id="character-consistency-heading" className={s.headingLight}>
              {t(
                'Giữ trọn nét thân quen của bé trong từng khung hình.',
                'Keeping your child’s familiar likeness in every single frame.'
              )}
            </h2>
            <p className={s.leadLight}>
              {t(
                'Nhân vật trong video được dựng trực tiếp từ hình ảnh bé đã được ba mẹ duyệt trong cuốn sách TaleBean — giữ nguyên gương mặt, trang phục và những chi tiết đáng yêu nhất của con.',
                'The character in the video is built directly from the illustrated version of your child approved in their TaleBean book—preserving their face, outfit, and sweetest details.'
              )}
            </p>
          </div>

          <div className={s.consistencyStage}>
            <div className={s.consistencyPanel}>
              <div className={s.consistencyFrameBook}>
                <img
                  src={STORYMOTION_ASSETS.characterSketchArt}
                  alt={t(
                    'Nhân vật mẫu Bé Mây đã được duyệt trên trang sách TaleBean',
                    'Approved storybook character illustration of Little May'
                  )}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className={s.consistencyStepCaption}>
                {t('1. Nhân vật đã duyệt trên trang sách', '1. Approved character on the book page')}
              </p>
            </div>

            <div className={s.consistencyArrow} aria-hidden="true">
              →
            </div>

            <div className={s.consistencyPanel}>
              <div className={s.consistencyFrameVideo}>
                <img
                  src={STORYMOTION_ASSETS.oceanHeroArt}
                  alt={t(
                    'Nhân vật mẫu Bé Mây bước vào khung hình video đại dương ấm áp',
                    'Little May stepping smoothly into the warm animated ocean video frame'
                  )}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`${s.consistencyVideoImg} ${
                    motionEnabled ? s.consistencyVideoMotion : ''
                  }`}
                />
                <MotionCanvasStage
                  mood="ocean"
                  active={true}
                  motionEnabled={motionEnabled}
                  intensity="subtle"
                />
              </div>
              <p className={s.consistencyStepCaption}>
                {t('2. Xuất hiện sống động trong khung hình video', '2. Brought gently to life in the story video')}
              </p>
            </div>
          </div>

          <p className={s.sampleFootnote}>
            {t(
              'Hình minh họa mẫu của nhân vật Bé Mây — nhân vật trong video thật sẽ được dựng theo đúng cuốn sách riêng của bé nhà bạn.',
              'Sample illustration of fictional character Little May — your video will feature your child’s own approved storybook character.'
            )}
          </p>
        </div>
      </section>

      {/* KHỐI 5 — SO SÁNH 3 GÓI STORYMOTION ĐI KÈM SÁCH */}
      <section id="goi-storymotion" className={s.packagesBand} aria-labelledby="packages-heading">
        <div className={s.wrap}>
          <div className={s.sectionCenterHead}>
            <p className={s.eyebrowDark}>
              {t('Tiện ích đặt kèm sách TaleBean', 'StoryMotion add-ons with your book')}
            </p>
            <h2 id="packages-heading" className={s.headingDark}>
              {t(
                'Chọn gói StoryMotion đi kèm cuốn sách của bé',
                'Choose a StoryMotion package to pair with your child’s book'
              )}
            </h2>
            <p className={s.leadDark}>
              {t(
                'Cả 3 gói đều tặng kèm mã QR riêng tư in ở trang cuối sách và file MP4 để gia đình tải về lưu giữ lâu dài.',
                'All three options include a private QR code printed in your book and a downloadable MP4 file to keep forever.'
              )}
            </p>
          </div>

          <div className={s.packagesGrid}>
            {PACKAGES.map(pkg => {
              const features = lang === 'en' ? pkg.featuresEn : pkg.featuresVi;
              return (
                <article
                  key={pkg.id}
                  className={`${s.packageCard} ${pkg.featured ? s.packageCardFeatured : ''}`}
                >
                  <div className={s.packageTop}>
                    <h3 className={s.packageName}>
                      {lang === 'en' ? pkg.nameEn : pkg.nameVi}
                    </h3>
                    <div className={s.packagePriceRow}>
                      <span className={s.packagePrice}>
                        {lang === 'en' ? pkg.priceEn : pkg.priceVi}
                      </span>
                      <span className={s.packageUnit}>
                        {lang === 'en' ? pkg.unitEn : pkg.unitVi}
                      </span>
                    </div>

                    <ul className={s.packageFeatures}>
                      {features.map(feat => (
                        <li key={feat}>
                          <svg
                            className={s.checkIcon}
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    className={`${s.packageBtn} ${pkg.featured ? s.packageBtnFeatured : ''}`}
                    onClick={() => handleStartCreateWithStoryMotion(pkg.id)}
                  >
                    {lang === 'en' ? pkg.ctaEn : pkg.ctaVi}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* KHỐI 6 — FAQ CỐT LÕI (5 CÂU) + CTA CUỐI TRANG */}
      <section className={s.creamBand} aria-labelledby="storymotion-faq-heading">
        <div className={s.wrap}>
          <div className={s.sectionCenterHead}>
            <p className={s.eyebrowLight}>
              {t('Câu hỏi thường gặp', 'Common questions')}
            </p>
            <h2 id="storymotion-faq-heading" className={s.headingLight}>
              {t(
                'Những điều ba mẹ thường hỏi về StoryMotion',
                'What parents most often ask about StoryMotion'
              )}
            </h2>
          </div>

          <div className={s.faqList}>
            {FAQ_ITEMS.map(item => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className={s.faqItem}>
                  <button
                    type="button"
                    className={s.faqTrigger}
                    aria-expanded={isOpen}
                    aria-controls={`sm-faq-${item.id}`}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                  >
                    <span>{lang === 'en' ? item.qEn : item.qVi}</span>
                    <span className={s.faqIcon} aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div id={`sm-faq-${item.id}`} className={s.faqAnswer}>
                      {lang === 'en' ? item.aEn : item.aVi}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={s.closingBand} aria-labelledby="storymotion-closing-heading">
        <div className={s.wrap}>
          <div className={s.closingInner}>
            <p className={s.closingSlogan}>
              {t('Tuổi thơ con trong từng trang sách', 'Your child’s childhood in every page')}
            </p>
            <h2 id="storymotion-closing-heading" className={s.closingHeadline}>
              {t(
                'Để con là nhân vật chính trong câu chuyện của mình.',
                'Let your child be the hero of their own story.'
              )}
            </h2>
            <button
              type="button"
              className={s.goldBtn}
              onClick={() => handleStartCreateWithStoryMotion('ke-chuyen-tron-ven')}
            >
              {t('Tạo sách kèm StoryMotion', 'Create book with StoryMotion')}
            </button>
            <p className={s.closingTagline}>
              {t('Một câu chuyện kể về con', 'A story told about your child')}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
