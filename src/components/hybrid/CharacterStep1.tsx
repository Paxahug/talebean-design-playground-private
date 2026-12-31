import { useState } from 'react';
import { Link } from '@/adapters/router';
import { useLanguage } from '@/i18n/LanguageContext';
import type { CharacterLookId } from './homeHandoff';
import { CHARACTER_LOOK_MAP } from './homeHandoff';
import s from './CharacterStep1.module.css';

export type CharacterMode = 'photo' | 'describe';

export interface CharacterDescriptionTraits {
  hairStyle: string;
  hairColor: string;
  eyes: string;
  skinTone: string;
  glasses: string;
  dimples: string;
  outfit: string;
  accessory: string;
  freeNote: string;
}

export interface CompanionPerson {
  id: string;
  name: string;
  role: string;
}

export interface CharacterPhotoSlots {
  primary: string | null;
  extra1: string | null;
  extra2: string | null;
}

interface QuickPreset {
  name: string;
  age: string;
  world: string;
  style: string;
  avatar: string;
}

interface CharacterStep1Props {
  name: string;
  age: string;
  ageLabel: string;
  mode: CharacterMode;
  handoffLookId: CharacterLookId | null;
  photos: CharacterPhotoSlots;
  photoConsent: boolean;
  traits: CharacterDescriptionTraits;
  companions: CompanionPerson[];
  presets: QuickPreset[];
  onChangeMode: (mode: CharacterMode) => void;
  onChangeName: (value: string) => void;
  onChangeAge: (value: string) => void;
  onApplyPreset: (preset: QuickPreset) => void;
  onSelectPhoto: (slot: keyof CharacterPhotoSlots, file: File) => void;
  onRemovePhoto: (slot: keyof CharacterPhotoSlots) => void;
  onChangeConsent: (checked: boolean) => void;
  onChangeTrait: <K extends keyof CharacterDescriptionTraits>(
    key: K,
    value: CharacterDescriptionTraits[K]
  ) => void;
  onAddCompanion: () => void;
  onUpdateCompanion: (id: string, patch: Partial<CompanionPerson>) => void;
  onRemoveCompanion: (id: string) => void;
  onContinue: () => void;
}

const SKIN_TONES = [
  { id: 'Sáng hồng', vi: 'Sáng hồng', en: 'Fair rosy', swatch: '#FBE3D3' },
  { id: 'Tự nhiên ấm', vi: 'Tự nhiên ấm', en: 'Warm light', swatch: '#F1CBA9' },
  { id: 'Mật ong dịu', vi: 'Mật ong dịu', en: 'Soft honey', swatch: '#DDA87A' },
  { id: 'Nâu khỏe khoắn', vi: 'Nâu khỏe khoắn', en: 'Warm tan', swatch: '#B97F52' },
];

const HAIR_STYLES = [
  { id: 'Tóc ngắn gọn', vi: 'Tóc ngắn gọn', en: 'Neat short' },
  { id: 'Tóc dài buộc gọn', vi: 'Tóc dài buộc gọn', en: 'Long tied back' },
  { id: 'Tóc xoăn nhẹ', vi: 'Tóc xoăn nhẹ', en: 'Soft curls' },
  { id: 'Tóc bob mái bằng', vi: 'Tóc bob mái bằng', en: 'Bob with bangs' },
  { id: 'Tóc tết hai bím', vi: 'Tóc tết hai bím', en: 'Two braids' },
  { id: 'Tóc xoăn bồng bềnh', vi: 'Tóc xoăn bồng bềnh', en: 'Fluffy curls' },
];

const HAIR_COLORS = [
  { id: 'Đen tuyền', vi: 'Đen tuyền', en: 'Jet black', swatch: '#1F1E26' },
  { id: 'Đen ánh nâu', vi: 'Đen ánh nâu', en: 'Soft espresso', swatch: '#3B2B24' },
  { id: 'Nâu hạt dẻ', vi: 'Nâu hạt dẻ', en: 'Chestnut brown', swatch: '#6B442A' },
  { id: 'Nâu sáng', vi: 'Nâu sáng', en: 'Warm amber', swatch: '#9A6B43' },
];

const EYE_OPTIONS = [
  { id: 'Mắt tròn long lanh', vi: 'Mắt tròn long lanh', en: 'Bright round eyes' },
  { id: 'Mắt cười hiền', vi: 'Mắt cười hiền', en: 'Gentle smiling eyes' },
  { id: 'Mắt to tò mò', vi: 'Mắt to tò mò', en: 'Wide curious eyes' },
  { id: 'Mắt hạnh nhân dịu dàng', vi: 'Mắt hạnh nhân dịu dàng', en: 'Soft almond eyes' },
];

const GLASSES_OPTIONS = [
  { id: 'Không đeo kính', vi: 'Không đeo kính', en: 'No glasses' },
  { id: 'Kính tròn nhỏ', vi: 'Kính tròn nhỏ', en: 'Small round glasses' },
  { id: 'Kính gọng vuông nhẹ', vi: 'Kính gọng vuông nhẹ', en: 'Light square frames' },
  { id: 'Kính gọng màu kem', vi: 'Kính gọng màu kem', en: 'Cream frames' },
];

const DIMPLE_OPTIONS = [
  { id: 'Má bầu bĩnh đáng yêu', vi: 'Má bầu bĩnh đáng yêu', en: 'Soft rosy cheeks' },
  { id: 'Có má lúm đồng tiền', vi: 'Có má lúm đồng tiền', en: 'Sweet dimples' },
  { id: 'Má ửng hồng nhẹ', vi: 'Má ửng hồng nhẹ', en: 'Gentle blush' },
  { id: 'Nốt ruồi duyên nhỏ', vi: 'Nốt ruồi duyên nhỏ', en: 'Tiny beauty mark' },
];

const OUTFIT_OPTIONS = [
  { id: 'Áo len cổ tròn ấm áp', vi: 'Áo len cổ tròn ấm áp', en: 'Cozy knit sweater' },
  { id: 'Áo choàng thám hiểm nhỏ', vi: 'Áo choàng thám hiểm nhỏ', en: 'Explorer cape' },
  { id: 'Váy yếm mềm mại', vi: 'Váy yếm mềm mại', en: 'Soft pinafore dress' },
  { id: 'Bộ đồ phi hành gia nhí', vi: 'Bộ đồ phi hành gia nhí', en: 'Little astronaut suit' },
  { id: 'Đồ ngủ sao đêm', vi: 'Đồ ngủ sao đêm', en: 'Starry pajamas' },
];

const ACCESSORY_OPTIONS = [
  { id: 'Không phụ kiện', vi: 'Không phụ kiện', en: 'No accessory' },
  { id: 'Khăn choàng vàng ấm', vi: 'Khăn choàng vàng ấm', en: 'Warm gold scarf' },
  { id: 'Nơ cài tóc nhỏ', vi: 'Nơ cài tóc nhỏ', en: 'Little hair ribbon' },
  { id: 'Balo thám hiểm', vi: 'Balo thám hiểm', en: 'Adventure backpack' },
  { id: 'Đèn lồng nhỏ', vi: 'Đèn lồng nhỏ', en: 'Tiny glowing lantern' },
  { id: 'Gấu bông thân thiết', vi: 'Gấu bông thân thiết', en: 'Beloved plush bear' },
];

/* Stylized storybook portrait illustrations (zero real child photos) */
function GuideIllustration({ variant }: { variant: 'front' | 'smile' | 'avoid' }) {
  if (variant === 'front') {
    return (
      <svg viewBox="0 0 120 100" className={s.guideSvg} aria-hidden="true">
        <defs>
          <radialGradient id="tbSunGlow" cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#FFF6DF" />
            <stop offset="100%" stopColor="#EFE4CE" />
          </radialGradient>
        </defs>
        <rect width="120" height="100" rx="10" fill="url(#tbSunGlow)" />
        {/* Warm daylight rays */}
        <circle cx="96" cy="20" r="10" fill="#FFD16A" opacity="0.65" />
        {/* Shoulders */}
        <path d="M32 100 C34 80 46 74 60 74 C74 74 86 80 88 100 Z" fill="#29245C" />
        <path d="M46 76 Q60 85 74 76" fill="none" stroke="#FFD16A" strokeWidth="4" strokeLinecap="round" />
        {/* Hair back */}
        <circle cx="60" cy="46" r="24" fill="#3B2B24" />
        {/* Face */}
        <circle cx="60" cy="50" r="19" fill="#F4CFAF" />
        {/* Bangs */}
        <path d="M41 44 C45 31 75 31 79 44 C73 39 67 42 60 39 C53 42 47 39 41 44 Z" fill="#3B2B24" />
        {/* Clear bright eyes & soft smile */}
        <circle cx="53" cy="51" r="2.2" fill="#171B46" />
        <circle cx="67" cy="51" r="2.2" fill="#171B46" />
        <circle cx="48" cy="56" r="3" fill="#E89D8B" opacity="0.45" />
        <circle cx="72" cy="56" r="3" fill="#E89D8B" opacity="0.45" />
        <path d="M54 58 Q60 63 66 58" fill="none" stroke="#7A4435" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'smile') {
    return (
      <svg viewBox="0 0 120 100" className={s.guideSvg} aria-hidden="true">
        <rect width="120" height="100" rx="10" fill="#F4EDE0" />
        {/* Soft storybook stars */}
        <circle cx="24" cy="24" r="3" fill="#FFD16A" />
        <circle cx="98" cy="30" r="2.5" fill="#FFD16A" />
        {/* Shoulders */}
        <path d="M30 100 C33 80 46 75 60 75 C74 75 87 80 90 100 Z" fill="#3D5A80" />
        {/* Curly hair puffs */}
        <circle cx="44" cy="40" r="12" fill="#4A3327" />
        <circle cx="76" cy="40" r="12" fill="#4A3327" />
        <circle cx="60" cy="32" r="14" fill="#4A3327" />
        <circle cx="42" cy="53" r="9" fill="#4A3327" />
        <circle cx="78" cy="53" r="9" fill="#4A3327" />
        {/* Face */}
        <circle cx="60" cy="51" r="19" fill="#ECC19B" />
        {/* Happy smiling eyes */}
        <path d="M50 50 Q53 47 56 50" fill="none" stroke="#171B46" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M64 50 Q67 47 70 50" fill="none" stroke="#171B46" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="48" cy="56" r="3" fill="#E89D8B" opacity="0.5" />
        <circle cx="72" cy="56" r="3" fill="#E89D8B" opacity="0.5" />
        <path d="M53 58 Q60 65 67 58" fill="none" stroke="#7A4435" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 100" className={s.guideSvg} aria-hidden="true">
      <rect width="120" height="100" rx="10" fill="#2A2F4F" />
      {/* Harsh backlight halo */}
      <circle cx="60" cy="42" r="32" fill="#50567D" opacity="0.45" />
      {/* Dark shadowed silhouette with sunglasses & wide hat */}
      <path d="M32 100 C35 80 46 74 60 74 C74 74 85 80 88 100 Z" fill="#171B36" />
      <circle cx="60" cy="52" r="18" fill="#4E4A63" />
      {/* Cap brim covering forehead */}
      <path d="M34 42 Q60 32 86 42 L82 47 Q60 40 38 47 Z" fill="#171B36" />
      <path d="M42 40 C44 26 76 26 78 40 Z" fill="#1F244A" />
      {/* Sunglasses obscuring eyes */}
      <rect x="44" y="48" width="14" height="9" rx="3" fill="#0B0E22" />
      <rect x="62" y="48" width="14" height="9" rx="3" fill="#0B0E22" />
      <line x1="58" y1="52" x2="62" y2="52" stroke="#0B0E22" strokeWidth="2" />
    </svg>
  );
}

export function CharacterStep1({
  name,
  age,
  ageLabel,
  mode,
  handoffLookId,
  photos,
  photoConsent,
  traits,
  companions,
  presets,
  onChangeMode,
  onChangeName,
  onChangeAge,
  onApplyPreset,
  onSelectPhoto,
  onRemovePhoto,
  onChangeConsent,
  onChangeTrait,
  onAddCompanion,
  onUpdateCompanion,
  onRemoveCompanion,
  onContinue,
}: CharacterStep1Props) {
  const { lang, t } = useLanguage();
  const [privacyExpanded, setPrivacyExpanded] = useState(false);
  const [companionsOpen, setCompanionsOpen] = useState(companions.length > 0);
  const [consentPrompt, setConsentPrompt] = useState(false);
  const [noPhotoPrompt, setNoPhotoPrompt] = useState(false);

  const hasAnyPhoto = Boolean(photos.primary || photos.extra1 || photos.extra2);
  const uploadedCount = [photos.primary, photos.extra1, photos.extra2].filter(Boolean).length;

  function handleFileInput(
    slot: keyof CharacterPhotoSlots,
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    setNoPhotoPrompt(false);
    onSelectPhoto(slot, file);
    e.target.value = '';
  }

  function handleStepContinue() {
    if (mode === 'photo' && !hasAnyPhoto && !noPhotoPrompt) {
      setNoPhotoPrompt(true);
      return;
    }
    if (mode === 'photo' && hasAnyPhoto && !photoConsent) {
      setConsentPrompt(true);
      return;
    }
    setConsentPrompt(false);
    setNoPhotoPrompt(false);
    onContinue();
  }

  return (
    <section className={s.stepCard} aria-labelledby="step-1-heading">
      <div className={s.stepHead}>
        <div className={s.stepHeadLeft}>
          <span className={s.stepBadge}>1</span>
          <div className={s.stepHeadText}>
            <h2 id="step-1-heading">
              {t('Tạo nhân vật của bé', "Create your child's character")}
            </h2>
            <p>
              {t(
                'Để nhân vật mang những nét thân quen của con — bắt đầu từ tên gọi thân thương và ảnh hoặc vài dòng mô tả về bé.',
                'So the character carries your child’s familiar warmth — start with their name and a photo or quick description.'
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Presets */}
      <div className={s.quickPeopleBar}>
        <span className={s.microLabel}>{t('Điền thử nhanh', 'Quick try')}</span>
        {presets.map(preset => (
          <button
            key={preset.name}
            type="button"
            className={s.quickPersonBtn}
            onClick={() => onApplyPreset(preset)}
          >
            <img src={preset.avatar} alt="" width={30} height={30} decoding="async" />
            <span>{preset.name}</span>
          </button>
        ))}
      </div>

      {/* Name & Age Row */}
      <div className={s.nameAgeGrid}>
        <label className={s.fieldBlockCompact}>
          <span className={s.fieldLabel}>{t('Tên thường gọi của bé', "Child's name")}</span>
          <input
            className={s.studioInput}
            value={name}
            maxLength={120}
            placeholder={t('Ví dụ: Minh Khôi, Bé Bông...', 'e.g. Minh Khôi, Tina...')}
            onChange={e => onChangeName(e.target.value)}
          />
        </label>

        <label className={s.fieldBlockCompact}>
          <span className={s.fieldLabel} data-tb-content-id="create.ageLabel">
            {ageLabel}
          </span>
          <select
            className={s.studioSelect}
            value={age}
            onChange={e => onChangeAge(e.target.value)}
          >
            {['0-1', '1-2', '3-4', '5-6', '7-9'].map(a => (
              <option key={a} value={a}>
                {t(`${a} tuổi`, `Ages ${a}`)}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* TWO CLEAR CHARACTER CREATION METHODS */}
      <div className={s.methodSection}>
        <span className={s.fieldLabel}>
          {t('Chọn cách tạo hình nhân vật', 'Choose how to shape their character')}
        </span>

        <div
          className={s.modeTabsGrid}
          role="radiogroup"
          aria-label={t('Phương án tạo nhân vật', 'Character creation method')}
        >
          {/* OPTION 1: PRIMARY HIGHLIGHTED — FROM PHOTO */}
          <button
            type="button"
            role="radio"
            aria-checked={mode === 'photo'}
            className={`${s.modeChoiceCard} ${s.modeChoicePrimary} ${
              mode === 'photo' ? s.modeChoiceActive : ''
            }`}
            onClick={() => {
              onChangeMode('photo');
              setNoPhotoPrompt(false);
            }}
          >
            <div className={s.modeChoiceTop}>
              <span className={s.recommendedBadge}>
                {t('TaleBean đề xuất', 'TaleBean recommended')}
              </span>
              <span className={s.radioIndicator} aria-hidden="true">
                ✓
              </span>
            </div>
            <strong className={s.modeChoiceTitle}>
              {t('Tải ảnh của bé', "Upload your child's photo")}
            </strong>
            <span className={s.modeChoiceSubtitle}>
              {t(
                'Giữ trọn ánh mắt, nụ cười và nét riêng quen thuộc của con qua từng trang tranh minh họa.',
                'Captures their familiar eyes, smile, and unique charm consistently across every spread.'
              )}
            </span>
          </button>

          {/* OPTION 2: ALTERNATIVE — BY DESCRIPTION */}
          <button
            type="button"
            role="radio"
            aria-checked={mode === 'describe'}
            className={`${s.modeChoiceCard} ${
              mode === 'describe' ? s.modeChoiceActive : ''
            }`}
            onClick={() => {
              onChangeMode('describe');
              setNoPhotoPrompt(false);
            }}
          >
            <div className={s.modeChoiceTop}>
              <span className={s.altBadge}>
                {handoffLookId
                  ? t(
                      `Không cần ảnh · Gợi ý: ${CHARACTER_LOOK_MAP[handoffLookId].labelVi}`,
                      `No photo needed · Preset: ${CHARACTER_LOOK_MAP[handoffLookId].labelEn}`
                    )
                  : t('Linh hoạt · Không cần ảnh', 'Flexible · No photo needed')}
              </span>
              <span className={s.radioIndicator} aria-hidden="true">
                ✓
              </span>
            </div>
            <strong className={s.modeChoiceTitle}>
              {t('Mô tả bé bằng từ ngữ', 'Describe your child in words')}
            </strong>
            <span className={s.modeChoiceSubtitle}>
              {t(
                'Chọn nhanh kiểu tóc, ánh mắt, màu da, trang phục và phụ kiện mà không cần tải ảnh lên.',
                'Select hair, eyes, skin tone, outfit, and accessories visually without uploading a photo.'
              )}
            </span>
          </button>
        </div>

        {/* ==================== OPTION 1 WORKSPACE: PHOTO UPLOAD ==================== */}
        {mode === 'photo' && (
          <div className={s.workspacePanel}>
            {/* Primary Photo Upload Area */}
            <div className={s.primaryUploadCard}>
              <div className={s.primaryUploadHeader}>
                <div>
                  <span className={s.slotEyebrow}>
                    {t('Ảnh chính của bé', 'Primary portrait')}
                  </span>
                  <h3>
                    {t(
                      'Một bức ảnh rõ mặt là đủ để bắt đầu',
                      'One clear front-facing photo is enough to begin'
                    )}
                  </h3>
                </div>
                {uploadedCount > 0 && (
                  <span className={s.uploadedCountBadge}>
                    {t(`Đã chọn ${uploadedCount}/3 ảnh`, `${uploadedCount}/3 selected`)}
                  </span>
                )}
              </div>

              <div className={s.primaryUploadStage}>
                {photos.primary ? (
                  <div className={s.primaryPreviewRow}>
                    <div className={s.primaryPhotoFrame}>
                      <img
                        src={photos.primary}
                        alt={t('Ảnh chính đã chọn của bé', 'Selected primary portrait')}
                      />
                    </div>
                    <div className={s.primaryPhotoActions}>
                      <p className={s.photoReadyText}>
                        {t(
                          'Ảnh chính đã sẵn sàng cho bước minh họa nhân vật.',
                          'Primary photo is ready for character illustration.'
                        )}
                      </p>
                      <div className={s.photoActionBtnGroup}>
                        <label className={s.replacePhotoBtn}>
                          <span>{t('Thay ảnh', 'Replace photo')}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={e => handleFileInput('primary', e)}
                          />
                        </label>
                        <button
                          type="button"
                          className={s.deletePhotoBtn}
                          onClick={() => onRemovePhoto('primary')}
                        >
                          {t('Xóa ảnh', 'Remove photo')}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={s.emptyPrimaryZone}>
                    <div className={s.emptyPortraitIcon} aria-hidden="true">
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                        <circle cx="12" cy="13" r="4" />
                      </svg>
                    </div>

                    <label className={s.primaryUploadBtn}>
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                      </svg>
                      <span>{t('Chọn ảnh chính của bé', 'Choose primary photo')}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={e => handleFileInput('primary', e)}
                      />
                    </label>
                  </div>
                )}

                {/* Short warm explanation line directly beneath photo button */}
                <p className={s.shortPrivacyLine}>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span>
                    {t(
                      'Ảnh của bé chỉ dùng để vẽ nhân vật cho cuốn sách của gia đình bạn. ',
                      "Your child's photo is only used to illustrate your family's book. "
                    )}
                    <Link href="/privacy-policy" className={s.privacyInlineLink}>
                      {t('Xem Chính sách riêng tư', 'Read Privacy Policy')}
                    </Link>
                  </span>
                </p>

                {/* Expandable Privacy Details */}
                <div className={s.privacyAccordion}>
                  <button
                    type="button"
                    className={s.privacyToggleBtn}
                    aria-expanded={privacyExpanded}
                    onClick={() => setPrivacyExpanded(v => !v)}
                  >
                    <span>
                      {t('Xem chi tiết quyền riêng tư', 'Read privacy details')}
                    </span>
                    <span className={s.chevron} aria-hidden="true">
                      {privacyExpanded ? '▴' : '▾'}
                    </span>
                  </button>

                  {privacyExpanded && (
                    <ul className={s.privacyDetailsList}>
                      <li>
                        {t(
                          'Chỉ phục vụ cuốn sách của riêng gia đình bạn — không bao giờ chia sẻ công khai hay dùng cho quảng cáo.',
                          'Used strictly for your family’s storybook—never published or shared for advertising.'
                        )}
                      </li>
                      <li>
                        {t(
                          'Ở bản xem trước này, ảnh chỉ hiển thị tạm trong phiên hiện tại, không lưu vào bộ nhớ trình duyệt và không gửi ra bên ngoài.',
                          'In this preview, photos stay temporarily in memory for this session only—never saved to browser storage or uploaded externally.'
                        )}
                      </li>
                      <li>
                        {t(
                          'Bạn có thể thay ảnh hoặc xóa ảnh bất cứ lúc nào chỉ với một chạm.',
                          'You can replace or remove any photo anytime with a single tap.'
                        )}
                      </li>
                    </ul>
                  )}
                </div>
              </div>
            </div>

            {/* Two Optional Supplemental Photo Slots */}
            <div className={s.extraPhotosBlock}>
              <div className={s.subBlockHead}>
                <strong>{t('Ảnh bổ sung', 'Supplemental photos')}</strong>
                <span>{t('Không bắt buộc · Giúp giữ trọn nét cười & mái tóc', 'Optional · Helps capture smiles & hair')}</span>
              </div>

              <div className={s.extraPhotosGrid}>
                {(
                  [
                    {
                      slot: 'extra1' as const,
                      titleVi: 'Ảnh bổ sung 1',
                      titleEn: 'Extra photo 1',
                      hintVi: 'Góc nghiêng hoặc nụ cười tự nhiên',
                      hintEn: 'Side angle or natural smile',
                    },
                    {
                      slot: 'extra2' as const,
                      titleVi: 'Ảnh bổ sung 2',
                      titleEn: 'Extra photo 2',
                      hintVi: 'Biểu cảm đời thường hoặc mái tóc',
                      hintEn: 'Everyday expression or hair detail',
                    },
                  ] as const
                ).map(item => {
                  const photoUrl = photos[item.slot];
                  return (
                    <div key={item.slot} className={s.extraSlotCard}>
                      {photoUrl ? (
                        <div className={s.extraSlotFilled}>
                          <img
                            src={photoUrl}
                            alt={lang === 'en' ? item.titleEn : item.titleVi}
                            className={s.extraThumb}
                          />
                          <div className={s.extraFilledMeta}>
                            <strong>{lang === 'en' ? item.titleEn : item.titleVi}</strong>
                            <div className={s.extraInlineActions}>
                              <label className={s.extraActionLink}>
                                <span>{t('Thay ảnh', 'Replace')}</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={e => handleFileInput(item.slot, e)}
                                />
                              </label>
                              <span aria-hidden="true">·</span>
                              <button
                                type="button"
                                className={s.extraDeleteLink}
                                onClick={() => onRemovePhoto(item.slot)}
                              >
                                {t('Xóa ảnh', 'Remove')}
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <label className={s.extraSlotEmpty}>
                          <span className={s.extraPlus} aria-hidden="true">
                            +
                          </span>
                          <span className={s.extraSlotCopy}>
                            <strong>{lang === 'en' ? item.titleEn : item.titleVi}</strong>
                            <small>{lang === 'en' ? item.hintEn : item.hintVi}</small>
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={e => handleFileInput(item.slot, e)}
                          />
                        </label>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Visual Examples of Suitable Photos (Stylized Storybook Illustrations) */}
            <div className={s.photoGuideBlock}>
              <div className={s.subBlockHead}>
                <strong>{t('Ví dụ ảnh phù hợp', 'Visual photo guide')}</strong>
                <span>{t('Minh họa hướng dẫn chọn góc ảnh đẹp', 'Illustrated tips for the best likeness')}</span>
              </div>

              <div className={s.guideCardsGrid}>
                <div className={s.guideCard}>
                  <GuideIllustration variant="front" />
                  <div className={s.guideCardCaption}>
                    <span className={s.guideGoodBadge}>✓ {t('Phù hợp', 'Great')}</span>
                    <strong>{t('Chính diện, đủ sáng', 'Front-facing & well-lit')}</strong>
                  </div>
                </div>

                <div className={s.guideCard}>
                  <GuideIllustration variant="smile" />
                  <div className={s.guideCardCaption}>
                    <span className={s.guideGoodBadge}>✓ {t('Phù hợp', 'Great')}</span>
                    <strong>{t('Rõ nét mặt & mái tóc', 'Clear face & hair')}</strong>
                  </div>
                </div>

                <div className={`${s.guideCard} ${s.guideCardAvoid}`}>
                  <GuideIllustration variant="avoid" />
                  <div className={s.guideCardCaption}>
                    <span className={s.guideAvoidBadge}>✕ {t('Nên tránh', 'Avoid')}</span>
                    <strong>{t('Ngược sáng, kính râm che mặt', 'Backlit or covered face')}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Photo Usage Permission Confirmation — UNCHECKED BY DEFAULT */}
            <div
              className={`${s.consentBox} ${
                consentPrompt && !photoConsent ? s.consentBoxHighlight : ''
              }`}
            >
              <label className={s.consentLabel}>
                <input
                  type="checkbox"
                  checked={photoConsent}
                  onChange={e => {
                    onChangeConsent(e.target.checked);
                    if (e.target.checked) setConsentPrompt(false);
                  }}
                />
                <span>
                  {t(
                    'Tôi là phụ huynh hoặc người giám hộ hợp pháp và xác nhận cho phép TaleBean sử dụng ảnh đã chọn chỉ để vẽ nhân vật cho cuốn sách của gia đình.',
                    'I am the parent or legal guardian and confirm TaleBean may use the selected photo(s) solely to illustrate our family’s storybook.'
                  )}
                </span>
              </label>
              {consentPrompt && !photoConsent && (
                <p className={s.consentReminder} role="alert">
                  {t(
                    'Vui lòng tích xác nhận quyền sử dụng ảnh phía trên trước khi sang Bước 2.',
                    'Please tick the photo usage confirmation above before continuing to Step 2.'
                  )}
                </p>
              )}
            </div>
          </div>
        )}

        {/* ==================== OPTION 2 WORKSPACE: VISUAL DESCRIPTION ==================== */}
        {mode === 'describe' && (
          <div className={s.workspacePanel}>
            <div className={s.describeHeader}>
              <div>
                <span className={s.slotEyebrow}>
                  {t('Tạo hình bằng mô tả trực quan', 'Visual character builder')}
                </span>
                <h3>
                  {t(
                    'Chọn từng nét thân quen của bé — không cần tải ảnh',
                    'Pick every familiar detail — no photo required'
                  )}
                </h3>
              </div>
            </div>

            {/* Skin Tone Swatches */}
            <div className={s.traitSection}>
              <span className={s.traitLabel}>{t('Màu da', 'Skin tone')}</span>
              <div className={s.swatchGrid} role="group" aria-label={t('Chọn màu da', 'Choose skin tone')}>
                {SKIN_TONES.map(tone => {
                  const active = traits.skinTone === tone.id;
                  return (
                    <button
                      key={tone.id}
                      type="button"
                      aria-pressed={active}
                      className={`${s.swatchBtn} ${active ? s.swatchBtnActive : ''}`}
                      onClick={() => onChangeTrait('skinTone', tone.id)}
                    >
                      <span
                        className={s.colorDot}
                        style={{ backgroundColor: tone.swatch }}
                        aria-hidden="true"
                      />
                      <span>{lang === 'en' ? tone.en : tone.vi}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hair Style + Hair Color */}
            <div className={s.traitSection}>
              <span className={s.traitLabel}>{t('Kiểu tóc & màu tóc', 'Hair style & color')}</span>
              <div className={s.chipGrid} role="group" aria-label={t('Chọn kiểu tóc', 'Choose hair style')}>
                {HAIR_STYLES.map(item => {
                  const active = traits.hairStyle === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      className={`${s.traitChip} ${active ? s.traitChipActive : ''}`}
                      onClick={() => onChangeTrait('hairStyle', item.id)}
                    >
                      {lang === 'en' ? item.en : item.vi}
                    </button>
                  );
                })}
              </div>
              <div className={s.swatchGrid} role="group" aria-label={t('Chọn màu tóc', 'Choose hair color')}>
                {HAIR_COLORS.map(color => {
                  const active = traits.hairColor === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      aria-pressed={active}
                      className={`${s.swatchBtn} ${active ? s.swatchBtnActive : ''}`}
                      onClick={() => onChangeTrait('hairColor', color.id)}
                    >
                      <span
                        className={s.colorDot}
                        style={{ backgroundColor: color.swatch }}
                        aria-hidden="true"
                      />
                      <span>{lang === 'en' ? color.en : color.vi}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Eyes */}
            <div className={s.traitSection}>
              <span className={s.traitLabel}>{t('Ánh mắt', 'Eyes')}</span>
              <div className={s.chipGrid} role="group" aria-label={t('Chọn ánh mắt', 'Choose eye expression')}>
                {EYE_OPTIONS.map(item => {
                  const active = traits.eyes === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      className={`${s.traitChip} ${active ? s.traitChipActive : ''}`}
                      onClick={() => onChangeTrait('eyes', item.id)}
                    >
                      {lang === 'en' ? item.en : item.vi}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Glasses */}
            <div className={s.traitSection}>
              <span className={s.traitLabel}>{t('Kính mắt', 'Glasses')}</span>
              <div className={s.chipGrid} role="group" aria-label={t('Chọn kính mắt', 'Choose glasses')}>
                {GLASSES_OPTIONS.map(item => {
                  const active = traits.glasses === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      className={`${s.traitChip} ${active ? s.traitChipActive : ''}`}
                      onClick={() => onChangeTrait('glasses', item.id)}
                    >
                      {lang === 'en' ? item.en : item.vi}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dimples & Cheeks */}
            <div className={s.traitSection}>
              <span className={s.traitLabel}>{t('Má lúm & nét duyên', 'Dimples & cheeks')}</span>
              <div className={s.chipGrid} role="group" aria-label={t('Chọn má lúm và nét duyên', 'Choose cheeks and dimples')}>
                {DIMPLE_OPTIONS.map(item => {
                  const active = traits.dimples === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      className={`${s.traitChip} ${active ? s.traitChipActive : ''}`}
                      onClick={() => onChangeTrait('dimples', item.id)}
                    >
                      {lang === 'en' ? item.en : item.vi}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Outfit */}
            <div className={s.traitSection}>
              <span className={s.traitLabel}>{t('Trang phục trong truyện', 'Storybook outfit')}</span>
              <div className={s.chipGrid} role="group" aria-label={t('Chọn trang phục', 'Choose outfit')}>
                {OUTFIT_OPTIONS.map(item => {
                  const active = traits.outfit === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      className={`${s.traitChip} ${active ? s.traitChipActive : ''}`}
                      onClick={() => onChangeTrait('outfit', item.id)}
                    >
                      {lang === 'en' ? item.en : item.vi}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Accessories */}
            <div className={s.traitSection}>
              <span className={s.traitLabel}>{t('Phụ kiện đi kèm', 'Accessories')}</span>
              <div className={s.chipGrid} role="group" aria-label={t('Chọn phụ kiện', 'Choose accessory')}>
                {ACCESSORY_OPTIONS.map(item => {
                  const active = traits.accessory === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      className={`${s.traitChip} ${active ? s.traitChipActive : ''}`}
                      onClick={() => onChangeTrait('accessory', item.id)}
                    >
                      {lang === 'en' ? item.en : item.vi}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Free-form description */}
            <div className={s.traitSection} style={{ marginBottom: 0 }}>
              <div className={s.freeNoteLabelRow}>
                <label htmlFor="tb-character-free-note" className={s.traitLabel}>
                  {t('Mô tả tự do thêm về bé', 'Additional free-form description')}
                </label>
                <span className={s.optionalMicro}>{t('Tùy chọn', 'Optional')}</span>
              </div>
              <textarea
                id="tb-character-free-note"
                className={s.studioTextarea}
                maxLength={320}
                value={traits.freeNote}
                onChange={e => onChangeTrait('freeNote', e.target.value)}
                placeholder={t(
                  'Ví dụ: Bé hay cười tít mắt, có má lúm bên trái, rất thích đi đôi giày màu vàng và ôm chú thỏ bông...',
                  'e.g. Always has a bright crinkled-eye smile, a dimple on the left cheek, and loves wearing yellow sneakers...'
                )}
              />
            </div>
          </div>
        )}
      </div>

      {/* Compact Collapsible Companion Adder */}
      <div className={s.collapsibleWrap}>
        <button
          type="button"
          className={s.collapsibleTrigger}
          aria-expanded={companionsOpen}
          onClick={() => setCompanionsOpen(v => !v)}
        >
          <span>
            {t(
              'Thêm nhân vật đồng hành (ba mẹ, ông bà, thú cưng)',
              'Add companion characters (parents, grandparents, pets)'
            )}
            {companions.length > 0 && (
              <em className={s.countPill}>{companions.length}/2</em>
            )}
          </span>
          <span className={s.collapsibleIcon} aria-hidden="true">
            {companionsOpen ? '−' : '+'}
          </span>
        </button>

        {companionsOpen && (
          <div className={s.collapsibleBody}>
            {companions.length === 0 ? (
              <div className={s.companionEmptyRow}>
                <p>
                  {t(
                    'Bạn có thể thêm tối đa 2 người thân hoặc thú cưng cùng đồng hành với bé.',
                    'Add up to 2 family members or pets to join your child in the story.'
                  )}
                </p>
                <button type="button" className={s.addInlineBtn} onClick={onAddCompanion}>
                  + {t('Thêm nhân vật đồng hành', 'Add companion')}
                </button>
              </div>
            ) : (
              <div className={s.companionList}>
                {companions.map(comp => (
                  <div key={comp.id} className={s.companionRow}>
                    <input
                      className={s.studioInput}
                      value={comp.name}
                      placeholder={t('Tên nhân vật (ví dụ: Cún Mỡ, Mẹ Linh...)', 'Name (e.g. Mom, Puppy...)')}
                      onChange={e => onUpdateCompanion(comp.id, { name: e.target.value })}
                    />
                    <input
                      className={s.studioInput}
                      value={comp.role}
                      placeholder={t('Vai trò (Ba, Mẹ, Ông, Thú cưng)', 'Role (Dad, Grandma, Pet)')}
                      onChange={e => onUpdateCompanion(comp.id, { role: e.target.value })}
                    />
                    <button
                      type="button"
                      className={s.removeCompanionBtn}
                      onClick={() => onRemoveCompanion(comp.id)}
                    >
                      {t('Bỏ', 'Remove')}
                    </button>
                  </div>
                ))}
                {companions.length < 2 && (
                  <button type="button" className={s.addInlineBtn} onClick={onAddCompanion}>
                    + {t('Thêm nhân vật thứ 2', 'Add second companion')}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Gentle non-blocking guidance when continuing without a photo */}
      {noPhotoPrompt && mode === 'photo' && !hasAnyPhoto && (
        <div className={s.noPhotoNotice} role="status">
          <p>
            {t(
              'Bạn chưa tải ảnh của bé lên — bạn có thể chuyển sang mô tả bé bằng từ ngữ hoặc tiếp tục xem trước Bước 2 ngay.',
              'You haven’t added a photo yet — you can switch to describing your child in words or continue previewing Step 2 right away.'
            )}
          </p>
          <div className={s.noPhotoActions}>
            <button
              type="button"
              className={s.noPhotoSwitchBtn}
              onClick={() => {
                setNoPhotoPrompt(false);
                onChangeMode('describe');
              }}
            >
              {t('Mô tả bé bằng từ ngữ', 'Describe in words')}
            </button>
            <button
              type="button"
              className={s.noPhotoContinueBtn}
              onClick={() => {
                setNoPhotoPrompt(false);
                onContinue();
              }}
            >
              {t('Vẫn tiếp tục sang Bước 2 →', 'Continue to Step 2 anyway →')}
            </button>
          </div>
        </div>
      )}

      {/* Step Navigation */}
      <div className={s.wizardNavBar}>
        <span className={s.wizardStepCounter}>{t('Bước 1 / 4', 'Step 1 of 4')}</span>
        <button type="button" className={s.wizardNextBtn} onClick={handleStepContinue}>
          {t('Tiếp tục: Thế giới & Câu chuyện →', 'Next: World & Story →')}
        </button>
      </div>
    </section>
  );
}
