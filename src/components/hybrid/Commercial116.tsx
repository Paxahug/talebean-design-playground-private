import { useEffect, useRef, useState } from 'react';
import { Link } from '@/adapters/router';
import { fantasyWorlds, hybridStyles } from '@/lib/hybrid-catalog';
import {
  appearanceOptions116,
  cleanGift116,
  coverName116,
  giftKeys116,
  previewDisclaimer116,
} from '@/shared/commercial116/preview116';
import { recordConversion116 } from '@/shared/commercial116/conversionEvents116';
import { getCopy } from '@/content/marketing-content';
import protectedBoundaries from '@/content/protected-boundaries.readonly.json';
import { journeyStorageKey } from '@/lib/customer-journey';
import { useLanguage } from '@/i18n/LanguageContext';
import { getStyleText, getWorldText } from '@/i18n/catalogTranslations';
import {
  CHARACTER_LOOK_MAP,
  STUDIO_DRAFT_KEY,
  loadHomeStudioHandoff,
  saveHomeStudioHandoff,
  type CharacterLookId,
} from './homeHandoff';
import {
  PricingShowcase,
  loadSelectedPackagePreference,
} from './PricingShowcase';
import {
  CharacterStep1,
  type CharacterDescriptionTraits,
  type CharacterMode,
  type CharacterPhotoSlots,
  type CompanionPerson,
} from './CharacterStep1';
import s from './Commercial116.module.css';

type WizardStep = 1 | 2 | 3 | 4;
type PackageId = 'hardcover-499' | 'pdf-199';
type StorySourceId = 'talebean' | 'parent-keep' | 'parent-polish' | 'family-memory';

const STORY_SOURCE_OPTIONS: Array<{
  id: StorySourceId;
  titleVi: string;
  titleEn: string;
  descVi: string;
  descEn: string;
}> = [
  {
    id: 'talebean',
    titleVi: 'TaleBean sáng tác cho con',
    titleEn: 'TaleBean writes for your child',
    descVi: 'Chọn thế giới & một gợi ý nhỏ — TaleBean dệt thành câu chuyện trọn vẹn.',
    descEn: 'Pick a world & a short spark — TaleBean weaves the complete story.',
  },
  {
    id: 'parent-keep',
    titleVi: 'Giữ nguyên câu chuyện của ba mẹ',
    titleEn: 'Keep parents’ own story as written',
    descVi: 'Ba mẹ tự viết sẵn lời kể và giữ nguyên mạch văn riêng của gia đình.',
    descEn: 'Paste or write your own story text and preserve your family’s exact words.',
  },
  {
    id: 'parent-polish',
    titleVi: 'Trau chuốt câu chuyện của ba mẹ',
    titleEn: 'Polish parents’ story gently',
    descVi: 'Dựa trên cốt truyện ba mẹ kể, trau chuốt lại nhịp câu êm ái cho bé nghe.',
    descEn: 'Keep your plot while refining the pacing and rhythm for bedtime reading.',
  },
  {
    id: 'family-memory',
    titleVi: 'Biến kỷ niệm gia đình thành truyện',
    titleEn: 'Turn a family memory into a story',
    descVi: 'Từ những mẩu chuyện nhỏ đời thường của cả nhà viết thành chuyến phiêu lưu.',
    descEn: 'Transform real everyday family moments into an illustrated adventure.',
  },
];

const DEFAULT_CHARACTER_TRAITS: CharacterDescriptionTraits = {
  hairStyle: 'Tóc ngắn gọn',
  hairColor: 'Đen tuyền',
  eyes: 'Mắt tròn long lanh',
  skinTone: 'Tự nhiên ấm',
  glasses: 'Không đeo kính',
  dimples: 'Má bầu bĩnh đáng yêu',
  outfit: 'Áo len cổ tròn ấm áp',
  accessory: 'Khăn choàng vàng ấm',
  freeNote: '',
};

type PersonalDetailKey = 'memory' | 'catchphrase' | 'placeOrThing' | 'favorite';

const QUICK_PRESETS = [
  {
    name: 'Bé Bông',
    age: '3-4',
    world: 'floating-forest',
    style: 'soft-watercolor',
    avatar: '/assets/customer-preview/cover-1.jpg',
  },
  {
    name: 'Minh Khôi',
    age: '5-6',
    world: 'space',
    style: 'paper-cut',
    avatar: '/v71/consistency-scene-01.webp',
  },
  {
    name: 'Tina',
    age: '5-6',
    world: 'dragon',
    style: 'classic-fairytale',
    avatar: '/assets/hybrid-covers/tina-dragon-480.webp',
  },
];

const DETAIL_PROMPTS: Array<{
  key: PersonalDetailKey;
  titleVi: string;
  titleEn: string;
  hintVi: string;
  hintEn: string;
  placeholderVi: string;
  placeholderEn: string;
}> = [
  {
    key: 'memory',
    titleVi: 'Một kỷ niệm đáng nhớ',
    titleEn: 'A favourite memory',
    hintVi: 'Ngày cả nhà vẫn hay nhắc lại',
    hintEn: 'A moment your family still smiles about',
    placeholderVi: 'Ví dụ: Buổi chiều thả diều ở công viên cùng ba...',
    placeholderEn: 'e.g. Flying kites at the park together on Sunday...',
  },
  {
    key: 'catchphrase',
    titleVi: 'Câu nói cửa miệng / Biệt danh',
    titleEn: 'Nickname or catchphrase',
    hintVi: 'Tên gọi ở nhà hoặc câu bé hay nói',
    hintEn: 'A pet name or something they always say',
    placeholderVi: 'Ví dụ: "Để con tự làm!" hoặc tên gọi ở nhà là Sóc...',
    placeholderEn: 'e.g. "I can do it myself!" or nickname Sunny...',
  },
  {
    key: 'placeOrThing',
    titleVi: 'Nơi chốn hay món đồ thân quen',
    titleEn: 'Beloved toy or cosy spot',
    hintVi: 'Góc phòng, chú gấu bông, chiếc xe nhỏ...',
    hintEn: 'A plush bunny, tricycle, or favourite corner',
    placeholderVi: 'Ví dụ: Chú thỏ bông màu xanh bé luôn ôm khi ngủ...',
    placeholderEn: 'e.g. The blue plush bunny they hug every bedtime...',
  },
  {
    key: 'favorite',
    titleVi: 'Điều bé yêu thích nhất',
    titleEn: 'What they love most',
    hintVi: 'Món ăn, con vật hay trò chơi con mê',
    hintEn: 'Favourite animal, snack, or game',
    placeholderVi: 'Ví dụ: Mê khủng long, kem dâu và thích ngắm trăng...',
    placeholderEn: 'e.g. Dinosaurs, strawberry ice cream, and stargazing...',
  },
];

const TONE_OPTIONS: Array<{ id: string; vi: string; en: string }> = [
  { id: 'Ấm áp gia đình', vi: 'Ấm áp gia đình', en: 'Warm & family' },
  { id: 'Phiêu lưu', vi: 'Phiêu lưu', en: 'Adventurous' },
  { id: 'Chúc ngủ ngon', vi: 'Chúc ngủ ngon', en: 'Gentle bedtime' },
  { id: 'Vui nhộn', vi: 'Vui nhộn', en: 'Playful' },
  { id: 'Kỳ diệu', vi: 'Kỳ diệu', en: 'Magical' },
  { id: 'Dũng cảm', vi: 'Dũng cảm', en: 'Brave' },
];

const TEXT_DENSITY_OPTIONS = [
  {
    id: 'little',
    labelVi: 'Ít chữ',
    labelEn: 'Light text',
    descVi: '1–2 câu ngắn mỗi trang, hợp bé 0–3 tuổi.',
    descEn: '1–2 short lines per spread for ages 0–3.',
  },
  {
    id: 'medium',
    labelVi: 'Vừa vặn',
    labelEn: 'Balanced',
    descVi: 'Đoạn ngắn dịu mắt, lý tưởng đọc cùng con.',
    descEn: 'Comfortable rhythm for shared reading.',
  },
  {
    id: 'rich',
    labelVi: 'Nhiều chữ',
    labelEn: 'Richer story',
    descVi: 'Lời kể đầy đặn hơn cho bé 6–9 tuổi.',
    descEn: 'Fuller storytelling for ages 6–9.',
  },
] as const;

const VOICE_OPTIONS = [
  {
    id: 'prose',
    labelVi: 'Văn xuôi ấm áp',
    labelEn: 'Warm prose',
    descVi: 'Giọng kể sách tranh kinh điển, tự nhiên và giàu cảm xúc.',
    descEn: 'Classic picture-book storytelling, natural and heartfelt.',
  },
  {
    id: 'rhyme',
    labelVi: 'Thơ vần vui tai',
    labelEn: 'Gentle rhyme',
    descVi: 'Gieo vần nhịp nhàng, rộn ràng khi đọc thành tiếng cùng bé.',
    descEn: 'Musical rhyming cadence that delights read-aloud time.',
  },
] as const;

const WIZARD_STEPS: Array<{
  step: WizardStep;
  shortVi: string;
  shortEn: string;
}> = [
  { step: 1, shortVi: 'Nhân vật', shortEn: 'Character' },
  { step: 2, shortVi: 'Thế giới', shortEn: 'World' },
  { step: 3, shortVi: 'Phong cách', shortEn: 'Art Style' },
  { step: 4, shortVi: 'Xem trước', shortEn: 'Preview' },
];

export function CommercialTrust116() {
  const { lang, t } = useLanguage();
  return (
    <section
      data-tb-component-id="CommercialTrust116"
      className={s.panel}
      aria-label={t('Quyền riêng tư và cam kết gia đình', 'Family privacy commitment')}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div style={{ flex: '1 1 560px', maxWidth: '88ch' }}>
          <h2 data-tb-content-id="home.trust.heading" style={{ marginTop: 0, marginBottom: 6 }}>
            {getCopy('home.trust.heading', lang)}
          </h2>
          <p
            data-tb-content-id="home.trust.description"
            style={{ margin: 0, maxWidth: 'none', color: '#454d66', lineHeight: 1.65 }}
          >
            {getCopy('home.trust.description', lang)}
          </p>
        </div>
        <Link
          href="/privacy-policy"
          style={{
            color: '#171b46',
            fontWeight: 600,
            fontSize: 14,
            textDecoration: 'underline',
            textUnderlineOffset: 4,
            whiteSpace: 'nowrap',
          }}
        >
          {t('Xem chính sách bảo mật', 'Read Privacy Policy')}
        </Link>
      </div>
    </section>
  );
}

const PKG_DISPLAY: Record<
  string,
  {
    tagVi: string;
    tagEn: string;
    nameVi: string;
    nameEn: string;
    summaryVi: string;
    summaryEn: string;
    featured?: boolean;
  }
> = {
  'pdf-199': {
    tagVi: 'Gói 01 · Bản đọc số',
    tagEn: 'Package 01 · Digital edition',
    nameVi: 'Bản Đọc Tối Nay (PDF)',
    nameEn: 'Tonight Reading Edition (PDF)',
    summaryVi:
      'Sách tranh 24 trang định dạng PDF 20 × 20 cm (bản dọc cho điện thoại & bản ngang cho iPad/máy tính).',
    summaryEn:
      '24-page 20 × 20 cm digital PDF storybook (portrait for phone & landscape spread for iPad/laptop).',
  },
  'hardcover-499': {
    tagVi: 'Gói 02 · Sách in & Bản số',
    tagEn: 'Package 02 · Print & Digital',
    nameVi: 'Bản Kỷ Vật (Sách in + PDF)',
    nameEn: 'Keepsake Edition (Print + PDF)',
    summaryVi:
      'Sách in màu 24 trang khổ vuông 20 × 20 cm dự kiến, tặng kèm trọn bộ PDF đọc ngay.',
    summaryEn:
      'Planned 24-page full-color 20 × 20 cm printed book, bundled with digital PDF.',
    featured: true,
  },
  'extra-copy-300': {
    tagVi: 'Tặng ông bà',
    tagEn: 'Family gift copy',
    nameVi: 'Bản in thêm cùng nội dung',
    nameEn: 'Extra Printed Copy',
    summaryVi:
      'Thêm 01 cuốn sách in khổ vuông 20 × 20 cm giống hệt bản chính để gửi tặng ông bà nội ngoại hoặc người thân.',
    summaryEn:
      'Add 01 matching 20 × 20 cm printed copy of the same story for grandparents or loved ones.',
  },
};

export function CandidatePackages116() {
  return <PricingShowcase showHeader id="pricing" />;
}

function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')}đ`;
}

export default function CommercialPreview116() {
  const { lang, t } = useLanguage();

  const [step, setStep] = useState<WizardStep>(1);
  const [characterMode, setCharacterMode] = useState<CharacterMode>('photo');
  const [handoffLookId, setHandoffLookId] = useState<CharacterLookId | null>(null);

  const [draft, setDraft] = useState({
    name: 'Minh Khôi',
    age: '5-6',
    world: fantasyWorlds[0].id as string,
    style: hybridStyles[0][0] as string,
    hair: appearanceOptions116.hair[0] as string,
    glasses: appearanceOptions116.glasses[0] as string,
    outfit: appearanceOptions116.outfit[0] as string,
    companion: appearanceOptions116.companion[0] as string,
    storyIdea: '',
    tone: 'Ấm áp gia đình',
    textDensity: 'medium' as 'little' | 'medium' | 'rich',
    voice: 'prose' as 'prose' | 'rhyme',
    customTitle: '',
  });

  // Photos remain strictly in-memory via URL.createObjectURL (never persisted or uploaded)
  const [photos, setPhotos] = useState<CharacterPhotoSlots>({
    primary: null,
    extra1: null,
    extra2: null,
  });
  const [photoConsent, setPhotoConsent] = useState(false);
  const [characterTraits, setCharacterTraits] = useState<CharacterDescriptionTraits>(
    DEFAULT_CHARACTER_TRAITS
  );
  const [companions, setCompanions] = useState<CompanionPerson[]>([]);

  const [detailsDrawerOpen, setDetailsDrawerOpen] = useState(false);
  const [personalDetails, setPersonalDetails] = useState<Record<PersonalDetailKey, string>>({
    memory: '',
    catchphrase: '',
    placeOrThing: '',
    favorite: '',
  });
  const [storySource, setStorySource] = useState<StorySourceId>('talebean');
  const [parentStoryText, setParentStoryText] = useState('');

  const [showAllStyles, setShowAllStyles] = useState(false);
  const [dedicationOpen, setDedicationOpen] = useState(false);
  const [titleSuggestionIdx, setTitleSuggestionIdx] = useState(0);

  const [gift, setGift] = useState<Record<string, string>>({
    giverName: getCopy('gift.defaultGiver', 'vi'),
    relationship: getCopy('gift.defaultRelation', 'vi'),
    occasion: getCopy('gift.defaultOccasion', 'vi'),
    giftDate: '2026-06-01',
    dedicationNote: getCopy('gift.dedication', 'vi'),
    textSignature: getCopy('gift.defaultSignature', 'vi'),
  });

  const [selectedPackage, setSelectedPackage] = useState<PackageId>('hardcover-499');
  const [extraCopy, setExtraCopy] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(false);

  const [page, setPage] = useState(0);
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const wizardTopRef = useRef<HTMLDivElement>(null);
  const objectUrlsRef = useRef<Set<string>>(new Set());

  // Clean up local object URLs on unmount
  useEffect(() => {
    const urls = objectUrlsRef.current;
    return () => {
      urls.forEach(url => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  // Close mobile preview sheet on Escape & lock scroll while open
  useEffect(() => {
    if (!mobilePreviewOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobilePreviewOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobilePreviewOpen]);

  // Hydrate draft from entry handoff (Home, /stories, /styles, Likeness, SampleBook)
  // without retaining stale customTitle or mismatched world
  useEffect(() => {
    try {
      const savedDraft = JSON.parse(sessionStorage.getItem(STUDIO_DRAFT_KEY) ?? 'null');
      const journeySaved = JSON.parse(sessionStorage.getItem(journeyStorageKey) ?? 'null');
      const journeyInput = journeySaved?.input ?? {};
      const handoff = loadHomeStudioHandoff();
      const lookId = handoff?.characterLook && CHARACTER_LOOK_MAP[handoff.characterLook]
        ? handoff.characterLook
        : null;
      const lookPreset = lookId ? CHARACTER_LOOK_MAP[lookId] : null;

      setDraft(prev => {
        const base = { ...prev, ...(savedDraft ?? {}) };

        const resolvedName =
          (typeof handoff?.preferredName === 'string' && handoff.preferredName.trim()) ||
          (typeof journeyInput.preferredName === 'string' && journeyInput.preferredName.trim()) ||
          base.name;

        const resolvedWorld =
          (typeof handoff?.world === 'string' &&
          fantasyWorlds.some(w => w.id === handoff.world)
            ? handoff.world
            : null) ||
          (typeof journeyInput.world === 'string' &&
          fantasyWorlds.some(w => w.id === journeyInput.world)
            ? journeyInput.world
            : null) ||
          base.world;

        const resolvedStyle =
          (typeof handoff?.illustrationStyle === 'string' &&
          hybridStyles.some(st => st[0] === handoff.illustrationStyle)
            ? handoff.illustrationStyle
            : null) ||
          (typeof journeyInput.illustrationStyle === 'string' &&
          hybridStyles.some(st => st[0] === journeyInput.illustrationStyle)
            ? journeyInput.illustrationStyle
            : null) ||
          base.style;

        const worldChanged = savedDraft?.world && savedDraft.world !== resolvedWorld;
        const resolvedIdea =
          typeof handoff?.customIdea === 'string'
            ? handoff.customIdea.trim()
            : base.storyIdea;

        const next = {
          ...base,
          name: resolvedName,
          world: resolvedWorld,
          style: resolvedStyle,
          storyIdea: resolvedIdea,
          customTitle: worldChanged ? '' : base.customTitle,
          ...(lookPreset?.hair ? { hair: lookPreset.hair } : {}),
          ...(lookPreset?.glasses ? { glasses: lookPreset.glasses } : {}),
        };

        try {
          sessionStorage.setItem(STUDIO_DRAFT_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage errors
        }

        // Auto-expand 15 styles if incoming style is outside top 6
        const styleIndex = hybridStyles.findIndex(st => st[0] === resolvedStyle);
        if (styleIndex >= 6) {
          setShowAllStyles(true);
        }

        return next;
      });

      if (typeof handoff?.customIdea === 'string' && handoff.customIdea.trim()) {
        const ideaPreview = handoff.customIdea.trim();
        const childLabel =
          (typeof handoff?.preferredName === 'string' && handoff.preferredName.trim()) ||
          'bé';
        setNotice(
          lang === 'en'
            ? `Carried "${ideaPreview}" for ${childLabel} from the homepage into your live storybook draft.`
            : `Đã đưa ý tưởng “${ideaPreview}” của ${childLabel} vào bản thảo — bạn có thể xem ngay bên khung xem trước hoặc chỉnh ở Bước 2.`
        );
      }

      if (lookId) {
        setHandoffLookId(lookId);
        if (lookPreset) {
          setCharacterTraits(prev => ({
            ...prev,
            ...(lookPreset.hair ? { hairStyle: lookPreset.hair } : {}),
            ...(lookPreset.glasses ? { glasses: lookPreset.glasses } : {}),
          }));
        }
      }

      const preferredPkg = loadSelectedPackagePreference();
      if (preferredPkg) {
        setSelectedPackage(preferredPkg.packageId);
        setExtraCopy(preferredPkg.packageId === 'hardcover-499' && Boolean(preferredPkg.extraCopy));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const world = fantasyWorlds.find(w => w.id === draft.world) ?? fantasyWorlds[0];
  const worldText = getWorldText(world, lang);
  const selectedStyleTuple = hybridStyles.find(st => st[0] === draft.style) ?? hybridStyles[0];
  const selectedStyleText = getStyleText(selectedStyleTuple, lang);
  const cleanName = coverName116(draft.name) || t('Bé', 'Your Child');
  const defaultTitle = worldText.title.replace('Tina', cleanName);
  const displayTitle = draft.customTitle.trim() || defaultTitle;

  const selectedToneObj = TONE_OPTIONS.find(opt => opt.id === draft.tone) ?? TONE_OPTIONS[0];
  const selectedToneLabel = lang === 'en' ? selectedToneObj.en : selectedToneObj.vi;

  const filledDetailsCount = Object.values(personalDetails).filter(v => v.trim().length > 0).length;
  const filledDetails = Object.values(personalDetails)
    .map(v => v.trim())
    .filter(Boolean);

  const companionNames = companions.map(c => c.name.trim()).filter(Boolean);

  const totalPriceVnd =
    selectedPackage === 'pdf-199'
      ? 199000
      : 499000 + (extraCopy ? 269000 : 0);

  function updateDraftPatch(patch: Partial<typeof draft>, eventKind?: 'world_selected' | 'personalization_started') {
    setDraft(prev => {
      const next = { ...prev, ...patch };
      try {
        sessionStorage.setItem(STUDIO_DRAFT_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      saveHomeStudioHandoff({
        preferredName: next.name,
        world: next.world,
        illustrationStyle: next.style,
        customIdea: next.storyIdea,
      });
      return next;
    });
    if (confirmedOrder) setConfirmedOrder(false);
    recordConversion116(eventKind ?? 'personalization_started', { surface: 'create' });
  }

  function change<K extends keyof typeof draft>(key: K, value: (typeof draft)[K]) {
    if (key === 'world') {
      // Refresh cover title automatically whenever parent switches world
      updateDraftPatch({ world: value as string, customTitle: '' }, 'world_selected');
      return;
    }
    updateDraftPatch({ [key]: value } as Partial<typeof draft>, 'personalization_started');
  }

  function goToStep(nextStep: WizardStep) {
    setStep(nextStep);
    if (nextStep === 4) {
      recordConversion116('preview_viewed', { surface: 'create' });
    }
    wizardTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const uploadedPhotoCount = [photos.primary, photos.extra1, photos.extra2].filter(Boolean).length;
  const activePreviewPhoto =
    characterMode === 'photo' ? (photos.primary ?? photos.extra1 ?? photos.extra2) : null;

  const conciseTraitsSummary = (() => {
    const parts = [
      characterTraits.hairStyle,
      characterTraits.glasses !== 'Không đeo kính' ? characterTraits.glasses : null,
      characterTraits.dimples === 'Có má lúm đồng tiền' ? characterTraits.dimples : null,
      characterTraits.accessory !== 'Không phụ kiện' ? characterTraits.accessory : characterTraits.outfit,
    ].filter((v): v is string => Boolean(v));
    return parts.slice(0, 3).join(' · ');
  })();

  function handleSelectPhoto(slot: keyof CharacterPhotoSlots, file: File) {
    const url = URL.createObjectURL(file);
    objectUrlsRef.current.add(url);
    setPhotos(prev => {
      const prevUrl = prev[slot];
      if (prevUrl) {
        URL.revokeObjectURL(prevUrl);
        objectUrlsRef.current.delete(prevUrl);
      }
      return { ...prev, [slot]: url };
    });
    setCharacterMode('photo');
    if (confirmedOrder) setConfirmedOrder(false);
    recordConversion116('personalization_started', { surface: 'create' });
  }

  function handleRemovePhoto(slot: keyof CharacterPhotoSlots) {
    setPhotos(prev => {
      const prevUrl = prev[slot];
      if (prevUrl) {
        URL.revokeObjectURL(prevUrl);
        objectUrlsRef.current.delete(prevUrl);
      }
      return { ...prev, [slot]: null };
    });
    if (confirmedOrder) setConfirmedOrder(false);
  }

  function handleChangeTrait<K extends keyof CharacterDescriptionTraits>(
    key: K,
    value: CharacterDescriptionTraits[K]
  ) {
    setCharacterTraits(prev => ({ ...prev, [key]: value }));
    if (key === 'hairStyle') {
      updateDraftPatch({ hair: value });
    } else if (key === 'glasses') {
      updateDraftPatch({ glasses: value });
    } else if (key === 'outfit') {
      updateDraftPatch({ outfit: value });
    } else {
      if (confirmedOrder) setConfirmedOrder(false);
      recordConversion116('personalization_started', { surface: 'create' });
    }
  }

  function addCompanion() {
    if (companions.length >= 2) return;
    setCompanions(prev => [
      ...prev,
      {
        id: `comp-${Date.now()}`,
        name: '',
        role:
          prev.length === 0
            ? t('Ba / Mẹ', 'Parent')
            : t('Bạn thú cưng', 'Pet friend'),
      },
    ]);
  }

  function updateCompanion(id: string, patch: Partial<CompanionPerson>) {
    setCompanions(prev => prev.map(c => (c.id === id ? { ...c, ...patch } : c)));
  }

  function removeCompanion(id: string) {
    setCompanions(prev => prev.filter(c => c.id !== id));
  }

  function handleSuggestTitle() {
    const candidates =
      lang === 'en'
        ? [
            worldText.title.replace('Tina', cleanName),
            `${cleanName}'s Wonderful Journey Through ${worldText.label}`,
            `${cleanName} and the Lantern of ${worldText.label}`,
            `A Starry Night Named ${cleanName}`,
          ]
        : [
            worldText.title.replace('Tina', cleanName),
            `Chuyến phiêu lưu kỳ diệu của ${cleanName} ở ${worldText.label.toLocaleLowerCase('vi')}`,
            `${cleanName} và chiếc đèn lồng mở lối ${worldText.label.toLocaleLowerCase('vi')}`,
            `Đêm sao mang tên ${cleanName}`,
          ];
    const nextIdx = titleSuggestionIdx % candidates.length;
    change('customTitle', candidates[nextIdx]);
    setTitleSuggestionIdx(nextIdx + 1);
  }

  const sampleProse = (() => {
    const trimmedParentStory = parentStoryText.trim();
    if ((storySource === 'parent-keep' || storySource === 'parent-polish') && trimmedParentStory) {
      return trimmedParentStory;
    }
    const customIdea = draft.storyIdea.trim();
    if (lang === 'en') {
      const companionLine = companionNames.length ? ` alongside ${companionNames.join(' and ')}` : '';
      const detailLine = filledDetails[0]
        ? ` Right beside them is a cherished reminder: "${filledDetails[0]}".`
        : '';
      if (draft.voice === 'rhyme') {
        return `${cleanName} opens the glowing door so wide,\nStepping into ${worldText.label.toLowerCase()} with wonder inside.\nSoft lantern light leads every gentle stride,\nA storybook made just for ${cleanName} to keep with pride.${detailLine}`;
      }
      return `${customIdea ? `${customIdea} ` : ''}${cleanName}${companionLine} gently pushed open the glowing door and stepped into ${worldText.label.toLowerCase()}, eyes sparkling with quiet wonder.${detailLine}`;
    }

    const companionLine = companionNames.length ? ` cùng ${companionNames.join(' và ')}` : '';
    const detailLine = filledDetails[0]
      ? ` Bên cạnh con là điều thân quen cả nhà vẫn nhớ: "${filledDetails[0]}".`
      : '';

    if (draft.voice === 'rhyme') {
      return `${cleanName} mở cửa nhỏ lung linh,\nBước vào ${worldText.label.toLocaleLowerCase('vi')} rộng mênh mông xanh.\nÁnh đèn soi sáng đường quanh,\nMột câu chuyện ấm dành riêng cho mình.${detailLine}`;
    }
    return `${customIdea ? `${customIdea} ` : ''}${cleanName}${companionLine} khẽ mở cánh cửa phát sáng, bước vào ${worldText.label.toLocaleLowerCase('vi')} với ánh mắt tò mò và trái tim ấm áp.${detailLine}`;
  })();

  const visibleStyles = showAllStyles ? hybridStyles : hybridStyles.slice(0, 6);

  function renderLiveBookPreview(compact = false, scopePrefix = 'desktop') {
    const previewTabs = [
      t('1. Bìa sách', '1. Cover'),
      t('2. Trang truyện', '2. Story page'),
      t('3. Lời đề tặng', '3. Dedication'),
    ];
    const panelId = `${scopePrefix}-preview-panel`;
    const activeTabId = `${scopePrefix}-preview-tab-${page}`;
    const trimmedIdea = draft.storyIdea.trim();

    function handlePreviewTabKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, idx: number) {
      let nextIdx: number | null = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextIdx = (idx + 1) % previewTabs.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        nextIdx = (idx - 1 + previewTabs.length) % previewTabs.length;
      } else if (e.key === 'Home') {
        nextIdx = 0;
      } else if (e.key === 'End') {
        nextIdx = previewTabs.length - 1;
      }
      if (nextIdx === null) return;
      e.preventDefault();
      setPage(nextIdx);
      recordConversion116('preview_viewed', { surface: 'create' });
      const targetBtn = document.getElementById(`${scopePrefix}-preview-tab-${nextIdx}`);
      targetBtn?.focus();
    }

    return (
      <div className={`${s.livePreviewCard} ${compact ? s.livePreviewCompact : ''}`} aria-live="polite" data-testid="sample-spread">
        <div className={s.livePreviewTop}>
          <div>
            <span className={s.livePreviewEyebrow}>
              {t('Xem trước trực tiếp · Khổ 20 × 20 cm', 'Live Preview · 20 × 20 cm Square')}
            </span>
            <h3 className={s.livePreviewHeading}>
              {t(`Cuốn sách của ${cleanName}`, `${cleanName}'s Storybook`)}
            </h3>
          </div>
          <span className={s.livePagePill}>{page + 1}/3</span>
        </div>

        <div className={s.previewPageTabs} role="tablist" aria-label={t('Chuyển trang xem trước', 'Switch preview page')}>
          {previewTabs.map((tabLabel, idx) => (
            <button
              key={tabLabel}
              id={`${scopePrefix}-preview-tab-${idx}`}
              type="button"
              role="tab"
              aria-selected={page === idx}
              aria-controls={panelId}
              tabIndex={page === idx ? 0 : -1}
              className={`${s.previewTabBtn} ${page === idx ? s.previewTabBtnActive : ''}`}
              onKeyDown={e => handlePreviewTabKeyDown(e, idx)}
              onClick={() => {
                setPage(idx);
                recordConversion116('preview_viewed', { surface: 'create' });
              }}
            >
              {tabLabel}
            </button>
          ))}
        </div>

        {/* Visual Book Spread Stage */}
        <div
          key={page}
          id={panelId}
          role="tabpanel"
          aria-labelledby={activeTabId}
          tabIndex={0}
          className={s.liveBookStage}
        >
          {page === 0 && (
            <div className={s.liveCoverFrame}>
              <img
                src={
                  trimmedIdea
                    ? '/hero-dobi-universe.webp'
                    : `/assets/hybrid-covers/${world.asset}-800.webp`
                }
                alt={displayTitle}
                className={s.liveCoverImg}
                style={trimmedIdea ? { objectPosition: '76% 42%' } : undefined}
                width={500}
                height={500}
                decoding="async"
                onError={e => {
                  const img = e.currentTarget;
                  if (img.dataset.fallbackApplied) return;
                  img.dataset.fallbackApplied = '1';
                  img.src = '/assets/hybrid-covers/forest-800.webp';
                }}
              />
              <div className={s.liveCoverScrim} aria-hidden="true" />
              <div className={s.liveCoverTitleOverlay}>
                <span className={s.liveCoverKicker}>
                  {trimmedIdea
                    ? `${t('Thế giới riêng của bé', "Your child's own world")} · ${selectedStyleText.label}`
                    : `${worldText.label} · ${selectedStyleText.label}`}
                </span>
                <strong className={s.liveCoverTitle}>{displayTitle}</strong>
                <span className={s.liveCoverAuthor}>
                  {t(`Dành riêng cho ${cleanName}`, `Created especially for ${cleanName}`)}
                </span>
                {trimmedIdea && (
                  <span className={s.liveCoverIdea}>
                    “{trimmedIdea}”
                  </span>
                )}
              </div>
              {activePreviewPhoto && (
                <div
                  className={s.previewPhotoBadge}
                  title={t('Ảnh xem trước của bé', "Child's preview photo")}
                >
                  <img src={activePreviewPhoto} alt="" />
                </div>
              )}
            </div>
          )}

          {page === 1 && (
            <div className={s.liveStorySpread}>
              <div className={s.liveStoryArt}>
                <img
                  src={`/style-previews/${draft.style}.webp`}
                  alt={selectedStyleText.label}
                  width={500}
                  height={410}
                  decoding="async"
                />
                {activePreviewPhoto && (
                  <div className={s.previewPhotoBadgeSmall}>
                    <img src={activePreviewPhoto} alt="" />
                  </div>
                )}
              </div>
              <div className={s.liveStoryText}>
                <span className={s.liveSpreadMeta}>
                  {selectedStyleText.label} · {selectedToneLabel} ·{' '}
                  {draft.voice === 'rhyme' ? t('Thơ vần', 'Rhyme') : t('Văn xuôi', 'Prose')}
                </span>
                <p style={{ whiteSpace: 'pre-line' }}>{sampleProse}</p>
              </div>
            </div>
          )}

          {page === 2 && (
            <div className={s.liveDedicationSheet}>
              <span className={s.liveSpreadMeta}>
                {t('Trang lời đề tặng & Bìa sau', 'Family dedication & Back cover')}
              </span>
              <h4>{displayTitle}</h4>
              <div className={s.liveDedicationBody}>
                {Object.entries(cleanGift116(gift)).map(([key, value]) => (
                  <p key={key}>{value}</p>
                ))}
              </div>
              <div className={s.backCoverColophon}>
                <img
                  src="/brand/logo-color-transparent.png"
                  alt="TaleBean"
                  width={76}
                  height={37}
                  decoding="async"
                />
                <span>{t('Một câu chuyện kể về con', 'A story told about your child')}</span>
              </div>
            </div>
          )}
        </div>

        {/* Live Metadata Strip */}
        <div className={s.liveMetaSummary}>
          <span>
            <strong>{t('Bé:', 'Child:')}</strong> {cleanName} ({draft.age} {t('tuổi', 'yrs')})
          </span>
          <span>
            <strong>{t('Nét vẽ:', 'Style:')}</strong> {selectedStyleText.label}
          </span>
          <span>
            <strong>{t('Nhân vật:', 'Likeness:')}</strong>{' '}
            {characterMode === 'photo'
              ? uploadedPhotoCount > 0
                ? t(
                    `Đã chọn ${uploadedPhotoCount} ảnh của bé`,
                    `${uploadedPhotoCount} child photo${uploadedPhotoCount > 1 ? 's' : ''} added`
                  )
                : t('Từ ảnh của bé', 'From photo')
              : conciseTraitsSummary || t('Theo mô tả ngoại hình', 'By description')}
          </span>
          {trimmedIdea && (
            <span className={s.liveMetaIdea}>
              <strong>{t('Ý tưởng:', 'Story idea:')}</strong> {trimmedIdea}
            </span>
          )}
        </div>

        <div className={s.previewControls}>
          <button
            type="button"
            className={s.previewNavBtn}
            disabled={page === 0}
            onClick={() => setPage(p => Math.max(0, p - 1))}
          >
            ← {t('Trước', 'Prev')}
          </button>
          <button
            type="button"
            className={s.previewNavBtn}
            disabled={page === 2}
            onClick={() => {
              setPage(p => Math.min(2, p + 1));
              recordConversion116('preview_viewed', { surface: 'create' });
            }}
          >
            {t('Tiếp', 'Next')} →
          </button>
        </div>

        <p className={s.previewDisclaimer}>{previewDisclaimer116}</p>
      </div>
    );
  }

  return (
    <div data-tb-component-id="CommercialPreview116" className={s.studio} ref={wizardTopRef}>
      <header className={s.studioHeader}>
        <h1 data-tb-content-id="create.heading">{getCopy('create.heading', lang)}</h1>
        <p data-tb-content-id="create.subtitle">{getCopy('create.subtitle', lang)}</p>
        {notice && (
          <p role="status" className={s.studioNotice}>
            {notice}
          </p>
        )}
      </header>

      {/* 4-STEP WIZARD STEPPER */}
      <nav
        className={s.wizardStepper}
        aria-label={t('Tiến trình tạo sách 4 bước', '4-step book creation progress')}
      >
        <ol className={s.stepperList}>
          {WIZARD_STEPS.map(item => {
            const isCurrent = step === item.step;
            const isDone = step > item.step;
            return (
              <li key={item.step} className={s.stepperItem}>
                <button
                  type="button"
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`${s.stepperBtn} ${isCurrent ? s.stepperBtnActive : ''} ${
                    isDone ? s.stepperBtnDone : ''
                  }`}
                  onClick={() => goToStep(item.step)}
                >
                  <span className={s.stepperNum} aria-hidden="true">
                    {isDone ? '✓' : item.step}
                  </span>
                  <span className={s.stepperText}>
                    <span className={s.stepperStepIndex}>
                      {t(`Bước ${item.step}`, `Step ${item.step}`)}
                    </span>
                    <strong>{lang === 'en' ? item.shortEn : item.shortVi}</strong>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* SPLIT-SCREEN LAYOUT: LEFT WIZARD STEP | RIGHT STICKY LIVE PREVIEW */}
      <div className={s.wizardSplitLayout}>
        <div className={s.wizardMainCol}>
          {/* ==================== STEP 1: CHARACTER ==================== */}
          {step === 1 && (
            <CharacterStep1
              name={draft.name}
              age={draft.age}
              ageLabel={getCopy('create.ageLabel', lang)}
              mode={characterMode}
              handoffLookId={handoffLookId}
              photos={photos}
              photoConsent={photoConsent}
              traits={characterTraits}
              companions={companions}
              presets={QUICK_PRESETS}
              onChangeMode={setCharacterMode}
              onChangeName={val => change('name', val)}
              onChangeAge={val => change('age', val)}
              onApplyPreset={preset => {
                updateDraftPatch({
                  name: preset.name,
                  age: preset.age,
                  world: preset.world,
                  style: preset.style,
                  customTitle: '',
                });
              }}
              onSelectPhoto={handleSelectPhoto}
              onRemovePhoto={handleRemovePhoto}
              onChangeConsent={setPhotoConsent}
              onChangeTrait={handleChangeTrait}
              onAddCompanion={addCompanion}
              onUpdateCompanion={updateCompanion}
              onRemoveCompanion={removeCompanion}
              onContinue={() => goToStep(2)}
            />
          )}

          {/* ==================== STEP 2: WORLD & STORY ==================== */}
          {step === 2 && (
            <section className={s.stepCard} aria-labelledby="step-2-heading">
              <div className={s.stepHead}>
                <div className={s.stepHeadLeft}>
                  <span className={s.stepBadge}>2</span>
                  <div className={s.stepHeadText}>
                    <h2 id="step-2-heading">
                      {t('Thế giới & Câu chuyện của con', 'World & Story')}
                    </h2>
                    <p>
                      {t(
                        'Chọn thế giới bé yêu thích và kể ngắn một điều bé thích — TaleBean sẽ dệt nên chuyến phiêu lưu riêng cho con.',
                        'Pick a world your child loves and share a quick spark—TaleBean weaves it into their own adventure.'
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className={s.fieldBlock}>
                <span className={s.fieldLabel} data-tb-content-id="create.worldLabel">
                  {getCopy('create.worldLabel', lang)}
                </span>
                <div
                  className={s.worldPickerGrid}
                  role="group"
                  aria-label={t('Chọn thế giới phiêu lưu', 'Choose an adventure world')}
                >
                  {fantasyWorlds.map(w => {
                    const active = w.id === draft.world;
                    const wt = getWorldText(w, lang);
                    return (
                      <button
                        key={w.id}
                        type="button"
                        aria-pressed={active}
                        className={`${s.worldChip} ${active ? s.worldChipActive : ''}`}
                        onClick={() => change('world', w.id)}
                      >
                        <img
                          src={`/assets/hybrid-covers/${w.asset}-480.webp`}
                          alt=""
                        />
                        <span>{wt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* GROUP B: STORY SOURCE — DISTINCT FROM STEP 1 CHARACTER CREATION */}
              <div className={s.fieldBlock}>
                <span className={s.fieldLabel}>
                  {t('Nguồn câu chuyện của con', 'How would you like to shape the story?')}
                </span>
                <div
                  className={s.storySourceGrid}
                  role="radiogroup"
                  aria-label={t('Chọn nguồn câu chuyện', 'Choose story source')}
                >
                  {STORY_SOURCE_OPTIONS.map(opt => {
                    const active = storySource === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`${s.storySourceCard} ${active ? s.storySourceCardActive : ''}`}
                        onClick={() => {
                          setStorySource(opt.id);
                          if (opt.id === 'family-memory') {
                            setDetailsDrawerOpen(true);
                          }
                          if (confirmedOrder) setConfirmedOrder(false);
                        }}
                      >
                        <div className={s.storySourceTop}>
                          <strong>{lang === 'en' ? opt.titleEn : opt.titleVi}</strong>
                          <span className={s.storySourceCheck} aria-hidden="true">
                            {active ? '✓' : ''}
                          </span>
                        </div>
                        <span>{lang === 'en' ? opt.descEn : opt.descVi}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {(storySource === 'parent-keep' || storySource === 'parent-polish') && (
                <div className={s.fieldBlock}>
                  <div className={s.fieldLabelRow}>
                    <label htmlFor="tb-parent-story" className={s.fieldLabel}>
                      {storySource === 'parent-keep'
                        ? t('Nhập câu chuyện của ba mẹ (giữ nguyên lời kể)', 'Write your story (kept as written)')
                        : t('Nhập cốt truyện của ba mẹ để TaleBean trau chuốt', 'Share your story draft for TaleBean to polish')}
                    </label>
                    <span className={s.optionalHint}>
                      {t('Bản nháp xem trước', 'Preview draft')}
                    </span>
                  </div>
                  <textarea
                    id="tb-parent-story"
                    className={s.studioTextarea}
                    maxLength={1800}
                    value={parentStoryText}
                    onChange={e => setParentStoryText(e.target.value)}
                    placeholder={t(
                      `Dán hoặc kể ngắn câu chuyện gia đình bạn muốn dành cho ${cleanName}...`,
                      `Paste or write the family story you’d love to dedicate to ${cleanName}...`
                    )}
                  />
                  <p className={s.storySourceHint}>
                    {t(
                      'Ở bản xem trước này, câu chuyện được hiển thị ngay trên trang sách mẫu của bạn để hình dung trước bố cục.',
                      'In this preview, your story appears live on the sample spread so you can picture the book layout.'
                    )}
                  </p>
                </div>
              )}

              <div className={s.fieldBlock}>
                <div className={s.fieldLabelRow}>
                  <label htmlFor="tb-story-idea" className={s.fieldLabel}>
                    {t(
                      'Điều bé thích hoặc điều gì sẽ diễn ra trong truyện?',
                      'What does your child love, or what happens in this story?'
                    )}
                  </label>
                  <span className={s.optionalHint}>{t('Tùy chọn', 'Optional')}</span>
                </div>
                <textarea
                  id="tb-story-idea"
                  className={s.studioTextarea}
                  maxLength={600}
                  value={draft.storyIdea}
                  onChange={e => change('storyIdea', e.target.value)}
                  placeholder={t(
                    `Ví dụ: Nhân dịp sinh nhật, ${cleanName} mở cánh cửa bí mật ở cuối khu vườn và bước vào ${worldText.label.toLocaleLowerCase('vi')} cùng người bạn nhỏ...`,
                    `e.g. On their birthday, ${cleanName} opens a glowing garden door into ${worldText.label.toLowerCase()} with a little friend...`
                  )}
                />
              </div>

              {/* COLLAPSED BY DEFAULT: 4 REAL-LIFE PERSONALIZATION DETAILS */}
              <div className={s.collapsibleWrap}>
                <button
                  type="button"
                  className={`${s.collapsibleTrigger} ${s.collapsibleTriggerWarm}`}
                  aria-expanded={detailsDrawerOpen}
                  onClick={() => setDetailsDrawerOpen(v => !v)}
                >
                  <span>
                    {t(
                      'Thêm chi tiết đời sống & tính cách của bé',
                      'Add real-life details & personality'
                    )}
                    {filledDetailsCount > 0 ? (
                      <em className={s.countPill}>{filledDetailsCount}/4</em>
                    ) : (
                      <em className={s.optionalTagInline}>{t('4 gợi ý ấm áp', '4 warm prompts')}</em>
                    )}
                  </span>
                  <span className={s.collapsibleIcon} aria-hidden="true">
                    {detailsDrawerOpen ? '−' : '+'}
                  </span>
                </button>

                {detailsDrawerOpen && (
                  <div className={s.collapsibleBody}>
                    <p className={s.collapsibleLead}>
                      {t(
                        'Một kỷ niệm, câu nói cửa miệng hay món đồ bé hay ôm khi ngủ — từng chi tiết nhỏ giúp bé nhận ra ngay đây là câu chuyện của riêng mình.',
                        'A family memory, catchphrase, or bedtime plushie—small true-to-life details make the book unmistakably theirs.'
                      )}
                    </p>
                    <div className={s.detailCardsGrid}>
                      {DETAIL_PROMPTS.map(item => (
                        <label key={item.key} className={s.detailInputCard}>
                          <strong>{lang === 'en' ? item.titleEn : item.titleVi}</strong>
                          <span>{lang === 'en' ? item.hintEn : item.hintVi}</span>
                          <input
                            type="text"
                            className={s.studioInput}
                            maxLength={180}
                            value={personalDetails[item.key]}
                            placeholder={lang === 'en' ? item.placeholderEn : item.placeholderVi}
                            onChange={e =>
                              setPersonalDetails(prev => ({
                                ...prev,
                                [item.key]: e.target.value,
                              }))
                            }
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className={s.wizardNavBar}>
                <button type="button" className={s.wizardBackBtn} onClick={() => goToStep(1)}>
                  ← {t('Quay lại', 'Back')}
                </button>
                <button type="button" className={s.wizardNextBtn} onClick={() => goToStep(3)}>
                  {t('Tiếp tục: Nét vẽ & Giọng kể →', 'Next: Style & Voice →')}
                </button>
              </div>
            </section>
          )}

          {/* ==================== STEP 3: ART STYLE & VOICE ==================== */}
          {step === 3 && (
            <section className={s.stepCard} aria-labelledby="step-3-heading">
              <div className={s.stepHead}>
                <div className={s.stepHeadLeft}>
                  <span className={s.stepBadge}>3</span>
                  <div className={s.stepHeadText}>
                    <h2 id="step-3-heading" data-tb-content-id="create.styleLabel">
                      {t('Phong cách vẽ & Giọng kể', 'Art Style & Voice')}
                    </h2>
                    <p>
                      {t(
                        'Chọn nét vẽ phù hợp nhất với cuốn sách của con và nhịp điệu câu chuyện khi cả nhà đọc cùng nhau.',
                        'Pick the illustration style and reading cadence that best fits your bedtime story.'
                      )}
                    </p>
                  </div>
                </div>
                <span className={s.selectedStyleTag}>{selectedStyleText.label}</span>
              </div>

              {/* Art Styles Picker (6 featured + expand all 15) */}
              <div className={s.fieldBlock}>
                <div className={s.fieldLabelRow}>
                  <span className={s.fieldLabel}>
                    {t('Phong cách minh họa', 'Illustration style')}
                  </span>
                  <Link href="/styles" className={s.inlineTextLink}>
                    {t('Xem bộ sưu tập 15 nét vẽ', 'Explore all 15 styles')}
                  </Link>
                </div>

                <div
                  className={s.artStyleGrid}
                  role="radiogroup"
                  aria-label={t('Chọn phong cách minh họa', 'Choose an illustration style')}
                >
                  {visibleStyles.map(tuple => {
                    const [id] = tuple;
                    const { label } = getStyleText(tuple, lang);
                    const active = draft.style === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`${s.artStyleCard} ${active ? s.artStyleCardActive : ''}`}
                        onClick={() => change('style', id)}
                      >
                        <div className={s.artStyleThumb}>
                          <img src={`/style-previews/${id}.webp`} alt={label} loading="lazy" />
                        </div>
                        <div className={s.artStyleMeta}>
                          <strong>{label}</strong>
                          {active && (
                            <span className={s.artCheck} aria-hidden="true">
                              ✓
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className={s.showAllStylesBtn}
                  onClick={() => setShowAllStyles(v => !v)}
                >
                  {showAllStyles
                    ? t('Thu gọn về 6 phong cách nổi bật', 'Show 6 featured styles')
                    : t(
                        `Xem toàn bộ ${hybridStyles.length} phong cách vẽ`,
                        `Show all ${hybridStyles.length} art styles`
                      )}
                </button>
              </div>

              {/* Story Tone */}
              <div className={s.fieldBlock}>
                <span className={s.fieldLabel}>{t('Sắc thái câu chuyện', 'Story tone')}</span>
                <div className={s.toneGrid} role="group" aria-label={t('Chọn sắc thái', 'Select story tone')}>
                  {TONE_OPTIONS.map(opt => {
                    const active = draft.tone === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        className={`${s.toneChip} ${active ? s.toneChipActive : ''}`}
                        onClick={() => change('tone', opt.id)}
                      >
                        {lang === 'en' ? opt.en : opt.vi}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Prose vs Rhyme */}
              <div className={s.fieldBlock}>
                <span className={s.fieldLabel}>
                  {t('Văn xuôi hay thơ vần?', 'Prose or rhyme?')}
                </span>
                <div
                  className={s.optionCardsTwo}
                  role="radiogroup"
                  aria-label={t('Hình thức kể chuyện', 'Prose or rhyme')}
                >
                  {VOICE_OPTIONS.map(opt => {
                    const active = draft.voice === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`${s.radioCard} ${active ? s.radioCardActive : ''}`}
                        onClick={() => change('voice', opt.id)}
                      >
                        <div>
                          <strong>{lang === 'en' ? opt.labelEn : opt.labelVi}</strong>
                          <span>{lang === 'en' ? opt.descEn : opt.descVi}</span>
                        </div>
                        <span className={s.radioDot} aria-hidden="true">
                          ✓
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Text Density */}
              <div className={s.fieldBlock}>
                <span className={s.fieldLabel}>
                  {t('Lượng chữ trên mỗi trang', 'Text per page')}
                </span>
                <div
                  className={s.optionCardsThree}
                  role="radiogroup"
                  aria-label={t('Lượng chữ mỗi trang', 'Text density')}
                >
                  {TEXT_DENSITY_OPTIONS.map(opt => {
                    const active = draft.textDensity === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`${s.radioCard} ${active ? s.radioCardActive : ''}`}
                        onClick={() => change('textDensity', opt.id)}
                      >
                        <div>
                          <strong>{lang === 'en' ? opt.labelEn : opt.labelVi}</strong>
                          <span>{lang === 'en' ? opt.descEn : opt.descVi}</span>
                        </div>
                        <span className={s.radioDot} aria-hidden="true">
                          ✓
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Cover Title */}
              <div className={s.fieldBlock}>
                <div className={s.fieldLabelRow}>
                  <label htmlFor="tb-custom-title" className={s.fieldLabel}>
                    {t('Tên bìa cuốn sách', 'Book cover title')}
                  </label>
                  <span className={s.optionalHint}>
                    {t('Để trống sẽ tự đặt theo tên bé', 'Leave blank to auto-title')}
                  </span>
                </div>
                <div className={s.titleRow}>
                  <input
                    id="tb-custom-title"
                    className={s.studioInput}
                    maxLength={120}
                    value={draft.customTitle}
                    placeholder={defaultTitle}
                    onChange={e => change('customTitle', e.target.value)}
                  />
                  <button type="button" className={s.suggestBtn} onClick={handleSuggestTitle}>
                    {t('Gợi ý tên hay', 'Suggest title')}
                  </button>
                </div>
              </div>

              {/* COLLAPSED BY DEFAULT: FAMILY DEDICATION */}
              <div className={s.collapsibleWrap} id="gift116">
                <button
                  type="button"
                  className={s.collapsibleTrigger}
                  aria-expanded={dedicationOpen}
                  data-tb-content-id="gift.heading"
                  onClick={() => setDedicationOpen(v => !v)}
                >
                  <span>
                    {t(
                      'Thêm lời đề tặng riêng của gia đình',
                      'Add a personal family dedication'
                    )}
                    <em className={s.optionalTagInline}>{t('Tùy chọn', 'Optional')}</em>
                  </span>
                  <span className={s.collapsibleIcon} aria-hidden="true">
                    {dedicationOpen ? '−' : '+'}
                  </span>
                </button>

                {dedicationOpen && (
                  <div className={s.collapsibleBody}>
                    <div className={s.giftFieldsGrid}>
                      {giftKeys116.map((key, i) => (
                        <label
                          key={key}
                          className={s.giftFieldLabel}
                          data-tb-content-id={key === 'dedicationNote' ? 'gift.dedication' : undefined}
                        >
                          {
                            (lang === 'en'
                              ? [
                                  'From',
                                  'Relationship',
                                  'Occasion',
                                  'Gift date',
                                  'Dedication message',
                                  'Signature',
                                ]
                              : [
                                  'Người tặng',
                                  'Mối quan hệ',
                                  'Dịp tặng',
                                  'Ngày tặng',
                                  'Lời đề tặng',
                                  'Chữ ký văn bản',
                                ])[i]
                          }
                          <input
                            className={s.studioInput}
                            type={key === 'giftDate' ? 'date' : 'text'}
                            maxLength={300}
                            value={gift[key] ?? ''}
                            onChange={e => setGift(g => ({ ...g, [key]: e.target.value }))}
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className={s.wizardNavBar}>
                <button type="button" className={s.wizardBackBtn} onClick={() => goToStep(2)}>
                  ← {t('Quay lại', 'Back')}
                </button>
                <button type="button" className={s.wizardNextBtn} onClick={() => goToStep(4)}>
                  {t('Tiếp tục: Xem trước & Chọn gói →', 'Next: Preview & Format →')}
                </button>
              </div>
            </section>
          )}

          {/* ==================== STEP 4: PREVIEW & PACKAGE SELECTION ==================== */}
          {step === 4 && (
            <section className={s.stepCard} aria-labelledby="step-4-heading">
              <div className={s.stepHead}>
                <div className={s.stepHeadLeft}>
                  <span className={s.stepBadge}>4</span>
                  <div className={s.stepHeadText}>
                    <h2 id="step-4-heading">
                      {t('Xem trước cuốn sách & Chọn gói sách', 'Preview your book & choose format')}
                    </h2>
                    <p>
                      {t(
                        'Kiểm tra lại thông tin cuốn sách của con và chọn phiên bản Ebook PDF hoặc Sách in bìa cứng 20 × 20 cm.',
                        'Review your story details and pick either the Digital PDF or 20 × 20 cm Hardcover edition.'
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* Mobile-only inline preview so phone users see full book right above package selector */}
              <div className={s.step4MobilePreviewOnly}>
                {renderLiveBookPreview(true, 'step4')}
              </div>

              {/* Editable Summary Checklist */}
              <div className={s.summaryReviewBox}>
                <div className={s.summaryReviewRow}>
                  <div>
                    <span className={s.summaryReviewLabel}>{t('Nhân vật', 'Character')}</span>
                    <strong>
                      {cleanName} · {draft.age} {t('tuổi', 'yrs')} ·{' '}
                      {characterMode === 'photo'
                        ? uploadedPhotoCount > 0
                          ? t(
                              `Dùng ${uploadedPhotoCount} ảnh của bé`,
                              `Using ${uploadedPhotoCount} child photo${uploadedPhotoCount > 1 ? 's' : ''}`
                            )
                          : t('Tạo từ ảnh của bé', 'From child photo')
                        : conciseTraitsSummary
                          ? `${t('Mô tả:', 'Described:')} ${conciseTraitsSummary}`
                          : t('Mô tả bằng từ ngữ', 'Described in words')}
                    </strong>
                  </div>
                  <button type="button" className={s.summaryEditBtn} onClick={() => goToStep(1)}>
                    {t('Sửa', 'Edit')}
                  </button>
                </div>

                <div className={s.summaryReviewRow}>
                  <div>
                    <span className={s.summaryReviewLabel}>{t('Thế giới & Tên bìa', 'World & Title')}</span>
                    <strong>
                      {worldText.label} — “{displayTitle}”
                      {draft.storyIdea.trim() ? ` · ${draft.storyIdea.trim()}` : ''}
                    </strong>
                  </div>
                  <button type="button" className={s.summaryEditBtn} onClick={() => goToStep(2)}>
                    {t('Sửa', 'Edit')}
                  </button>
                </div>

                <div className={s.summaryReviewRow}>
                  <div>
                    <span className={s.summaryReviewLabel}>{t('Nét vẽ & Giọng kể', 'Style & Voice')}</span>
                    <strong>
                      {selectedStyleText.label} · {selectedToneLabel} ·{' '}
                      {draft.voice === 'rhyme'
                        ? t('Thơ vần vui tai', 'Gentle rhyme')
                        : t('Văn xuôi ấm áp', 'Warm prose')}
                    </strong>
                  </div>
                  <button type="button" className={s.summaryEditBtn} onClick={() => goToStep(3)}>
                    {t('Sửa', 'Edit')}
                  </button>
                </div>
              </div>

              {/* PACKAGE SELECTION */}
              <div className={s.fieldBlock} style={{ marginTop: 22 }}>
                <span className={s.fieldLabel}>
                  {t('Chọn gói sách cho gia đình', 'Choose your book edition')}
                </span>

                <div
                  className={s.packageChoiceGrid}
                  role="radiogroup"
                  aria-label={t('Chọn gói sách TaleBean', 'Select TaleBean package')}
                >
                  {(['hardcover-499', 'pdf-199'] as PackageId[]).map(pkgId => {
                    const pkg = protectedBoundaries.simulatedDisplayPackages.find(
                      p => p.id === pkgId
                    );
                    const meta = PKG_DISPLAY[pkgId];
                    const active = selectedPackage === pkgId;
                    if (!pkg || !meta) return null;

                    return (
                      <button
                        key={pkgId}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`${s.packageChoiceCard} ${
                          active ? s.packageChoiceCardActive : ''
                        }`}
                        onClick={() => {
                          setSelectedPackage(pkgId);
                          if (pkgId === 'pdf-199') setExtraCopy(false);
                          setConfirmedOrder(false);
                        }}
                      >
                        <div className={s.packageChoiceTop}>
                          <span className={meta.featured ? s.pkgFeaturedBadge : s.pkgTagBadge}>
                            {lang === 'en' ? meta.tagEn : meta.tagVi}
                          </span>
                          <span className={s.radioDot} aria-hidden="true">
                            ✓
                          </span>
                        </div>
                        <strong className={s.packageChoiceTitle}>
                          {lang === 'en' ? meta.nameEn : meta.nameVi}
                        </strong>
                        <div className={s.packageChoicePriceRow}>
                          <span className={s.packageChoicePrice}>{pkg.displayPriceVnd}</span>
                          <span className={s.packageChoiceEstimate}>
                            {t('Giá dự kiến / Tham khảo', 'Estimated / Reference')}
                          </span>
                        </div>
                        <span className={s.packageChoiceDesc}>
                          {lang === 'en' ? meta.summaryEn : meta.summaryVi}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Optional Extra Printed Copy (+269.000đ) */}
                {selectedPackage === 'hardcover-499' && (
                  <label className={`${s.extraCopyRow} ${extraCopy ? s.extraCopyRowActive : ''}`}>
                    <input
                      type="checkbox"
                      checked={extraCopy}
                      onChange={e => {
                        setExtraCopy(e.target.checked);
                        setConfirmedOrder(false);
                      }}
                    />
                    <div className={s.extraCopyText}>
                      <strong>
                        {t(
                          'Thêm 01 bản in cùng nội dung tặng ông bà & người thân',
                          'Add 01 extra matching printed copy for grandparents & family'
                        )}
                      </strong>
                      <span>
                        {t(
                          'Khổ vuông 20 × 20 cm giống hệt bản chính, giao cùng một đơn hàng khi mở bán.',
                          'Identical 20 × 20 cm printed book shipped together once live ordering opens.'
                        )}
                      </span>
                    </div>
                    <span className={s.extraCopyPrice}>+269.000đ</span>
                  </label>
                )}
              </div>

              {/* DARK SIGNATURE CONFIRMATION BAR */}
              <div className={s.confirmBar}>
                <div className={s.confirmPriceRow}>
                  <div>
                    <span className={s.confirmPriceLabel}>
                      {t('Tổng ước tính tham khảo (chưa thanh toán)', 'Estimated reference total (no payment)')}
                    </span>
                    <strong className={s.confirmPriceValue}>{formatVnd(totalPriceVnd)}</strong>
                  </div>
                  <span className={s.confirmGuarantee}>
                    {t(
                      'Bản xem trước cục bộ — chưa tạo đơn hàng thật, chưa đặt in và chưa thu phí',
                      'Local browser preview — no real order, printing, or payment is created'
                    )}
                  </span>
                </div>

                <div className={s.submitBarActions}>
                  <button
                    type="button"
                    className={s.primarySubmitBtn}
                    onClick={() => {
                      recordConversion116('preview_viewed', { surface: 'create' });
                      setConfirmedOrder(true);
                    }}
                  >
                    <span>
                      {t(
                        'Lưu bản xem trước trên trình duyệt',
                        'Save local preview in browser'
                      )}
                    </span>
                    <span aria-hidden="true">→</span>
                  </button>

                  <button
                    type="button"
                    className={s.secondaryDraftBtn}
                    data-tb-content-id="create.saveDraftCta"
                    onClick={() => {
                      recordConversion116('draft_saved', { surface: 'create' });
                      setNotice(
                        t(
                          'Đã lưu bản nháp xem trước ngay trên trình duyệt của bạn (chưa gửi dữ liệu ra máy chủ).',
                          'Your preview draft has been saved locally in this browser (no data sent to a server).'
                        )
                      );
                    }}
                  >
                    {getCopy('create.saveDraftCta', lang)}
                  </button>
                </div>
              </div>

              {/* WARM CONFIRMATION CARD */}
              {confirmedOrder && (
                <div className={s.confirmationCard} role="status">
                  <div className={s.confirmationBadge} aria-hidden="true">
                    ✓
                  </div>
                  <div className={s.confirmationBody}>
                    <h3>
                      {t(
                        `Đã lưu bản xem trước cho ${cleanName} trên trình duyệt`,
                        `Local preview saved for ${cleanName} in this browser`
                      )}
                    </h3>
                    <p>
                      {t(
                        `Đây là bản xem trước thử nghiệm cục bộ — chưa tạo đơn hàng thật, chưa chuyển xuống xưởng in và chưa phát sinh thanh toán. Tên bìa: “${displayTitle}” · Phong cách ${selectedStyleText.label} · Gói tham khảo: ${
                          selectedPackage === 'pdf-199'
                            ? 'Gói Ebook PDF'
                            : extraCopy
                              ? 'Sách In Bìa Cứng + PDF + 1 bản tặng ông bà'
                              : 'Sách In Bìa Cứng + PDF'
                        } (${formatVnd(totalPriceVnd)}).`,
                        `This is a local preview only — no real order has been placed, no book is sent to print, and no payment is charged. Cover: “${displayTitle}” · ${selectedStyleText.label} · Reference edition: ${
                          selectedPackage === 'pdf-199'
                            ? 'Digital Ebook PDF'
                            : extraCopy
                              ? 'Hardcover Book + PDF + 1 extra copy'
                              : 'Hardcover Book + PDF'
                        } (${formatVnd(totalPriceVnd)}).`
                      )}
                    </p>
                    <div className={s.confirmationLinks}>
                      <Link href="/shipping" className={s.confirmationLinkPrimary}>
                        {t('Xem ước tính giao hàng tham khảo →', 'View reference shipping estimate →')}
                      </Link>
                      <Link href="/the-book" className={s.confirmationLinkSecondary}>
                        {t('Xem thông tin cuốn sách 20 × 20 cm', 'View 20 × 20 cm book overview')}
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              <div className={s.wizardNavBar}>
                <button type="button" className={s.wizardBackBtn} onClick={() => goToStep(3)}>
                  ← {t('Quay lại Bước 3', 'Back to Step 3')}
                </button>
                <span className={s.wizardStepCounter}>
                  {t('Bước 4 / 4 · Hoàn tất', 'Step 4 of 4 · Ready')}
                </span>
              </div>
            </section>
          )}
        </div>

        {/* DESKTOP STICKY LIVE PREVIEW COLUMN */}
        <aside
          className={s.stickyPreviewCol}
          aria-label={t('Xem trước trực tiếp cuốn sách', 'Live storybook preview')}
        >
          {renderLiveBookPreview(false, 'desktop')}
        </aside>
      </div>

      {/* MOBILE COMPACT BOTTOM ACTION BAR (< 980px) WITH SAFE-AREA CLEARANCE */}
      {!mobilePreviewOpen && (
        <div
          className={s.mobileActionBar}
          role="region"
          aria-label={t('Thao tác nhanh trên di động', 'Mobile quick actions')}
        >
          <button
            type="button"
            className={s.mobileBarPreviewBtn}
            onClick={() => {
              setMobilePreviewOpen(true);
              recordConversion116('preview_viewed', { surface: 'create' });
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
            <span>{t('Xem trước sách', 'Preview book')}</span>
          </button>

          {step < 4 ? (
            <button
              type="button"
              className={s.mobileBarNextBtn}
              onClick={() => {
                if (step === 1 && characterMode === 'photo' && uploadedPhotoCount > 0 && !photoConsent) {
                  setNotice(
                    t(
                      'Vui lòng tích xác nhận quyền sử dụng ảnh ở Bước 1 trước khi sang Bước 2.',
                      'Please tick the photo usage confirmation in Step 1 before continuing.'
                    )
                  );
                  return;
                }
                setNotice(null);
                goToStep((step + 1) as WizardStep);
              }}
            >
              <span>{t(`Tiếp tục (${step}/4) →`, `Next (${step}/4) →`)}</span>
            </button>
          ) : (
            <button
              type="button"
              className={s.mobileBarNextBtn}
              onClick={() => {
                recordConversion116('preview_viewed', { surface: 'create' });
                setConfirmedOrder(true);
              }}
            >
              <span>{t('Lưu bản xem trước ✓', 'Save local preview ✓')}</span>
            </button>
          )}
        </div>
      )}

      {/* MOBILE PREVIEW SHEET */}
      {mobilePreviewOpen && (
        <div
          className={s.mobilePreviewSheetBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={t('Xem trước cuốn sách', 'Storybook live preview')}
          onClick={e => {
            if (e.target === e.currentTarget) setMobilePreviewOpen(false);
          }}
        >
          <div className={s.mobilePreviewSheet}>
            <div className={s.mobileSheetHeader}>
              <strong>{t(`Xem trước sách của ${cleanName}`, `Previewing ${cleanName}'s book`)}</strong>
              <button
                type="button"
                className={s.mobileSheetCloseBtn}
                onClick={() => setMobilePreviewOpen(false)}
              >
                {t('Đóng ✕', 'Close ✕')}
              </button>
            </div>
            <div className={s.mobileSheetBody}>{renderLiveBookPreview(true, 'sheet')}</div>
          </div>
        </div>
      )}
    </div>
  );
}
