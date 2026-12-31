import { useEffect, useRef, useState } from 'react';
import { Link } from '@/adapters/router';
import { CommercialTrust116 } from './Commercial116';
import { recordConversion116 } from '@/shared/commercial116/conversionEvents116';
import { fantasyWorlds } from '@/lib/hybrid-catalog';
import { enterJourney, saveJourneySelection } from '@/lib/customer-entry';
import { journeyStorageKey } from '@/lib/customer-journey';
import { PhysicalBook } from './PhysicalBook';
import { OpenBookSpreadReader } from './OpenBookSpreadReader';
import {
  HomeEditionsSection,
  HomeGiftValueSection,
  HomeReadTogetherSection,
  HomeStepsSection,
} from './HomeKeepsakeBand';
import { StyleExplorer } from './StyleExplorer';
import { LikenessProof } from './LikenessShowcase';
import { getCopy, getFaqItems } from '@/content/marketing-content';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  loadHomeStudioHandoff,
  prepareCreateEntry,
  saveHomeStudioHandoff,
} from './homeHandoff';
import manifestoOpenBook from '@/assets/images/manifesto_open_book_1798623252971.jpg';
import closingNightValleyImg from '@/assets/images/closing_night_valley_1798698538874.jpg';
import s from './hybrid.module.css';
import wStyles from './HomeWorldStrip.module.css';

const STRIP_WORLDS: Array<{
  id: 'floating-forest' | 'ocean' | 'space' | 'dragon';
  labelVi: string;
  labelEn: string;
}> = [
  { id: 'floating-forest', labelVi: 'Rừng', labelEn: 'Forest' },
  { id: 'ocean', labelVi: 'Đại dương', labelEn: 'Ocean' },
  { id: 'space', labelVi: 'Vũ trụ', labelEn: 'Space' },
  { id: 'dragon', labelVi: 'Rồng', labelEn: 'Dragon' },
];

function WorldPillIcon({ id }: { id: 'floating-forest' | 'ocean' | 'space' | 'dragon' }) {
  if (id === 'floating-forest') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3 6 12h4l-3 6h10l-3-6h4L12 3Z" />
        <path d="M12 18v3" />
      </svg>
    );
  }
  if (id === 'ocean') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
        <path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
      </svg>
    );
  }
  if (id === 'space') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 16.5c-1.5 1.3-2 3.5-2 3.5s2.2-.5 3.5-2" />
        <path d="M12 15 9 12a22 22 0 0 1 2-3.9A12.8 12.8 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2Z" />
        <circle cx="15" cy="9" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l2.5 5.2L20 9.5l-4 4 .9 5.5L12 16.3 7.1 19l.9-5.5-4-4 5.5-1.3L12 3Z" />
    </svg>
  );
}

function GoldFlourish({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      width="42"
      height="16"
      viewBox="0 0 42 16"
      fill="none"
      aria-hidden="true"
      style={{ color: '#d4a13d', flexShrink: 0, ...(flip ? { transform: 'scaleX(-1)' } : {}) }}
    >
      <path
        d="M38 8c-7 0-12-5-19-2-4 2-6 5-12 4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M9 2l1.2 3.2L13.5 6.4 10.2 7.6 9 10.8 7.8 7.6 4.5 6.4 7.8 5.2 9 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function HybridHome() {
  const { lang, t } = useLanguage();
  const customInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    recordConversion116('homepage_view', { surface: 'home' });
  }, []);

  const defaultForestWorld =
    fantasyWorlds.find(w => w.id === 'floating-forest') ?? fantasyWorlds[0];
  const [name, setName] = useState('');
  const [world, setWorld] = useState<(typeof fantasyWorlds)[number]>(defaultForestWorld);
  const [customIdea, setCustomIdea] = useState('');
  const [customIdeaOpen, setCustomIdeaOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(journeyStorageKey) ?? 'null');
      const handoff = loadHomeStudioHandoff();
      if (typeof handoff?.preferredName === 'string' && handoff.preferredName) {
        setName(handoff.preferredName);
      } else if (typeof saved?.input?.preferredName === 'string') {
        setName(saved.input.preferredName);
      }
      const worldId = handoff?.world ?? saved?.input?.world;
      const selected = fantasyWorlds.find(w => w.id === worldId);
      if (selected) setWorld(selected);
      if (typeof handoff?.customIdea === 'string' && handoff.customIdea.trim()) {
        setCustomIdea(handoff.customIdea);
        setCustomIdeaOpen(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  function changeName(value: string) {
    setName(value);
    saveJourneySelection({ preferredName: value, world: world.id });
    saveHomeStudioHandoff({ preferredName: value, world: world.id, customIdea });
  }

  function selectStripWorld(worldId: (typeof STRIP_WORLDS)[number]['id']) {
    const nextWorld = fantasyWorlds.find(w => w.id === worldId) ?? defaultForestWorld;
    setWorld(nextWorld);
    setCustomIdeaOpen(false);
    setCustomIdea('');
    saveJourneySelection({ preferredName: name, world: nextWorld.id }, { theme: true });
    saveHomeStudioHandoff({ preferredName: name, world: nextWorld.id, customIdea: '' });
  }

  function handleOpenCustomIdea() {
    setCustomIdeaOpen(true);
    window.setTimeout(() => customInputRef.current?.focus(), 40);
  }

  function changeCustomIdea(value: string) {
    setCustomIdea(value);
    saveHomeStudioHandoff({ preferredName: name, world: world.id, customIdea: value });
  }

  function handleLaunchCreate() {
    const cleanName = name.trim().normalize('NFC');
    const cleanIdea = customIdea.trim().normalize('NFC');
    prepareCreateEntry(
      {
        preferredName: cleanName,
        world: world.id,
        customIdea: cleanIdea,
      },
      { resetCustomTitle: true }
    );
    enterJourney(
      { preferredName: cleanName, world: world.id },
      { theme: true }
    );
  }

  const faqItems = getFaqItems(lang);
  const trustNote = getCopy('home.hero.trustNote', lang).trim();
  const trimmedName = name.trim();
  const ctaLabel =
    !trimmedName || trimmedName.length > 16
      ? t('Tạo sách cho bé', 'Create child’s book')
      : t(`Tạo sách cho ${trimmedName}`, `Create book for ${trimmedName}`);
  const activeCustomIdea = customIdea.trim();
  const isCustomMode = customIdeaOpen || Boolean(activeCustomIdea);

  return (
    <main className={s.home} data-tb-component-id="HybridHome">
      {/* 1. HERO BANNER */}
      <section className={s.hero} id="hero" data-tb-component-id="HeroSection">
        <picture className={s.heroArt}>
          <source media="(max-width:767px)" srcSet="/hero-dobi-universe-mobile.webp" />
          <img
            src="/hero-dobi-universe.webp"
            alt={t(
              'Cuốn sách phát sáng mở ra một vũ trụ kỳ diệu',
              'A glowing open storybook revealing a magical starry universe'
            )}
            fetchPriority="high"
          />
        </picture>
        <div className={s.heroFeather} aria-hidden="true" />
        <div className={s.parchmentGlow} aria-hidden="true" />
        <div className={s.heroInner}>
          <div className={s.heroCopy}>
            <p className={s.kicker} data-tb-content-id="home.hero.kicker">
              {getCopy('home.hero.kicker', lang)}
            </p>
            <h1 data-tb-content-id="home.hero.title">
              <span>{getCopy('home.hero.titleLine1', lang)}</span>
              <span>{getCopy('home.hero.titleLine2', lang)}</span>
              <em>{getCopy('home.hero.titleAccent', lang)}</em>
            </h1>
            <p className={s.heroLede} data-tb-content-id="home.hero.subtitle">
              {getCopy('home.hero.subtitle', lang)}
            </p>
            <div className={s.heroActions}>
              <Link className={s.gold} href="/create" data-tb-content-id="home.hero.cta">
                {getCopy('home.hero.cta', lang)}
              </Link>
              <a
                href="#sample-reader"
                className={s.heroSecondaryLink}
                data-tb-content-id="home.hero.secondaryCta"
              >
                {getCopy('home.hero.secondaryCta', lang)}
              </a>
            </div>
            {trustNote && (
              <p className={s.heroPriceAnchor} data-tb-content-id="home.hero.trustNote">
                {trustNote}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. NHÂN VẬT GIỐNG CON */}
      <LikenessProof />

      {/* 3. LẬT THỬ VÀI TRANG SÁCH */}
      <section
        id="sample-reader"
        data-tb-component-id="SampleBookExplorer"
        className={wStyles.openBookBand}
        aria-labelledby="open-book-heading"
      >
        <div className={wStyles.wrap}>
          <div className={wStyles.openBookHeadingRow}>
            <GoldFlourish />
            <h2 id="open-book-heading">{t('Lật thử vài trang', 'Flip through sample pages')}</h2>
            <GoldFlourish flip />
          </div>
          <p className={wStyles.openBookLead}>
            {t(
              'Đọc thử một đoạn truyện để cảm nhận nét vẽ và cách kể chuyện tiếng Việt ấm áp.',
              'Flip through an open spread to feel the warm artwork and gentle storytelling cadence.'
            )}
          </p>
          <OpenBookSpreadReader childName={name} />
        </div>
      </section>

      {/* 4. CHỌN THẾ GIỚI CỦA CON */}
      <section
        id="worlds"
        data-tb-component-id="WorldConfigurator"
        className={wStyles.stripSection}
        aria-labelledby="world-strip-heading"
      >
        <svg
          className={wStyles.sparkleLayer}
          viewBox="0 0 1200 300"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <circle cx="95" cy="48" r="1.8" fill="#ffd16a" />
          <circle cx="430" cy="74" r="2.2" fill="#ffe7a6" />
          <circle cx="770" cy="56" r="1.6" fill="#ffd16a" />
          <circle cx="920" cy="224" r="2.1" fill="#ffe7a6" />
          <circle cx="1090" cy="86" r="1.8" fill="#ffd16a" />
          <path d="M465 92l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5 2.5-6Z" fill="#ffd16a" opacity="0.85" />
          <path d="M845 78l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#ffd16a" opacity="0.8" />
        </svg>

        <div className={wStyles.wrap}>
          <div className={wStyles.stripGrid}>
            {/* Cột trái: Tiêu đề + Ô nhập tên bé + Hàng pill chọn nhanh */}
            <div className={wStyles.leftCol}>
              <h2 id="world-strip-heading" className={wStyles.stripHeading}>
                {t('Câu chuyện của con bắt đầu từ đâu?', 'Where does your child’s story begin?')}
              </h2>

              <div className={wStyles.nameInputWrap}>
                <span className={wStyles.nameIcon} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 20c0-3.8 3.1-6.5 7-6.5s7 2.7 7 6.5" />
                  </svg>
                </span>
                <input
                  id="home-child-name"
                  type="text"
                  maxLength={60}
                  value={name}
                  onChange={e => changeName(e.target.value)}
                  placeholder={t('Nhập tên bé thường gọi...', 'Enter your child’s name...')}
                  aria-label={t('Tên bé thường gọi', 'Your child’s name')}
                  autoComplete="off"
                  className={wStyles.nameInput}
                />
              </div>

              <div
                className={wStyles.pillsRow}
                role="group"
                aria-label={t('Chọn bối cảnh hoặc tự nhập ý tưởng riêng', 'Choose a setting or custom idea')}
              >
                {STRIP_WORLDS.map(item => {
                  const active = !isCustomMode && world.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      className={`${wStyles.worldPill} ${active ? wStyles.worldPillActive : ''}`}
                      onClick={() => selectStripWorld(item.id)}
                    >
                      {active ? (
                        <span className={wStyles.pillCheck} aria-hidden="true">
                          ✓
                        </span>
                      ) : (
                        <WorldPillIcon id={item.id} />
                      )}
                      <span>{lang === 'en' ? item.labelEn : item.labelVi}</span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  aria-pressed={isCustomMode}
                  className={`${wStyles.worldPill} ${
                    isCustomMode ? wStyles.worldPillActive : wStyles.customIdeaPill
                  }`}
                  onClick={handleOpenCustomIdea}
                >
                  {isCustomMode && (
                    <span className={wStyles.pillCheck} aria-hidden="true">
                      ✓
                    </span>
                  )}
                  <span>{t('✨ Ý tưởng riêng', '✨ Custom idea')}</span>
                </button>
              </div>

              {isCustomMode && (
                <div className={wStyles.customIdeaDrawer}>
                  <input
                    ref={customInputRef}
                    id="home-custom-idea"
                    type="text"
                    maxLength={140}
                    value={customIdea}
                    onChange={e => changeCustomIdea(e.target.value)}
                    placeholder={t(
                      'Gõ bất kỳ chủ đề bé mê... vd: Khủng long xanh lái xe cứu hỏa',
                      'Type any theme they love... e.g., Dinosaur driving a fire truck'
                    )}
                    aria-label={t('Nhập ý tưởng câu chuyện riêng của bé', 'Enter your child’s custom story idea')}
                    className={wStyles.customIdeaInput}
                  />
                </div>
              )}
            </div>

            {/* Cột giữa: Cuốn sách bìa cứng 3D đứng thẳng nổi bật */}
            <div className={wStyles.centerBookCol}>
              <div className={wStyles.bookScaleBox}>
                <PhysicalBook
                  worldId={world.id}
                  name={name}
                  customIdea={activeCustomIdea || undefined}
                />
              </div>
            </div>

            {/* Cột phải: Nút CTA vàng cá nhân hóa + Xem thử miễn phí */}
            <div className={wStyles.rightCtaCol}>
              <button
                type="button"
                className={wStyles.ctaPillBtn}
                onClick={handleLaunchCreate}
                aria-label={
                  trimmedName
                    ? t(`Tạo sách cho ${trimmedName}`, `Create a book for ${trimmedName}`)
                    : t('Tạo sách cho bé', 'Create a book for your child')
                }
              >
                <span>{ctaLabel}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
              <p className={wStyles.ctaSubNote}>
                {t('Xem thử miễn phí', 'Free preview')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. QUY TRÌNH TẠO SÁCH (3 BƯỚC) */}
      <HomeStepsSection />

      {/* 6. PHONG CÁCH MINH HỌA */}
      <section
        id="styles"
        data-tb-component-id="StyleExplorer"
        className={s.stylesBandCompact}
      >
        <div className={s.wrap}>
          <div className={s.stylesCompactHeader}>
            <p className={s.kicker} data-tb-content-id="home.styles.kicker">
              {getCopy('home.styles.kicker', lang)}
            </p>
            <h2 data-tb-content-id="home.styles.heading">{getCopy('home.styles.heading', lang)}</h2>
            <p data-tb-content-id="home.styles.subtitle">{getCopy('home.styles.subtitle', lang)}</p>
          </div>
          <StyleExplorer childName={name} compact />
        </div>
      </section>

      {/* 7. ĐỌC CÙNG CON / AUDIO / VIDEO */}
      <HomeReadTogetherSection />

      {/* 8. MANIFESTO CẢM XÚC — ĐẶT NGAY TRƯỚC GIÁ TRỊ QUÀ TẶNG & BẢNG GIÁ */}
      <section
        id="manifesto"
        data-tb-component-id="HomeManifesto"
        className={s.manifestoSection}
        aria-labelledby="home-manifesto-heading"
      >
        <div className={s.wrap}>
          <div className={s.manifestoGrid}>
            <div className={s.manifestoCopyCol}>
              <p className={s.manifestoLabel}>
                {t('Món quà chỉ thuộc về con', 'A gift that belongs only to them')}
              </p>
              <h2 id="home-manifesto-heading" className={s.manifestoTitle}>
                {t(
                  'Tuổi thơ con trong từng trang sách.',
                  "Your child's childhood in every page."
                )}
              </h2>
              <p className={s.manifestoLead}>
                {t(
                  'Có những cuốn truyện con đọc rồi sẽ quên. Nhưng cũng có một cuốn truyện con sẽ muốn mở đi mở lại, chỉ để nhìn thấy chính mình trong đó.',
                  'Some storybooks are read once and forgotten. Then there is the one your child will reach for again and again—just to see themselves inside its pages.'
                )}
              </p>

              <ul className={s.manifestoList}>
                <li className={s.manifestoItem}>
                  <span className={s.manifestoIcon} aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
                    </svg>
                  </span>
                  <div className={s.manifestoItemText}>
                    <strong>
                      {t('Đúng là con từ từng chi tiết nhỏ:', 'Unmistakably your child in every detail:')}
                    </strong>{' '}
                    <span>
                      {t(
                        'Gương mặt, tên gọi, tính cách, món đồ chơi bé yêu và những kỷ niệm chỉ gia đình mới biết.',
                        'Their face, name, personality, favorite toy, and little memories only your family shares.'
                      )}
                    </span>
                  </div>
                </li>

                <li className={s.manifestoItem}>
                  <span className={s.manifestoIcon} aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 4h7a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z" />
                      <path d="M22 4h-7a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h8z" />
                    </svg>
                  </span>
                  <div className={s.manifestoItemText}>
                    <strong>
                      {t('Kỷ vật để cả nhà giữ mãi:', 'A family keepsake to treasure for years:')}
                    </strong>{' '}
                    <span>
                      {t(
                        'Tối nay ba mẹ đọc cùng con, ông bà mỉm cười thấy cháu thành nhân vật chính — để nhiều năm sau vẫn còn một phần tuổi thơ tìm về.',
                        'Tonight you read together at bedtime, grandparents smile seeing their grandchild as the hero—a piece of childhood kept forever.'
                      )}
                    </span>
                  </div>
                </li>

                <li className={s.manifestoItem}>
                  <span className={s.manifestoIcon} aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="5" width="15" height="14" rx="2" />
                      <polygon points="17 9 22 6 22 18 17 15 17 9" />
                    </svg>
                  </span>
                  <div className={s.manifestoItemText}>
                    <strong>
                      {t('Kèm video ngắn sống động:', 'Paired with a vivid keepsake video:')}
                    </strong>{' '}
                    <span>
                      {t(
                        'Món quà mở rộng lưu giữ câu chuyện của con qua chuyển động dịu dàng để cả nhà cùng xem lại.',
                        'An optional companion short film bringing your child’s storybook moments softly to life.'
                      )}
                    </span>{' '}
                    <Link href="/video" className={s.manifestoVideoLink}>
                      {t('Xem mẫu video kỷ niệm →', 'Preview StoryMotion →')}
                    </Link>
                  </div>
                </li>
              </ul>

              <p className={s.manifestoSignature}>
                {t('TaleBean — Một câu chuyện kể về con.', 'TaleBean — A story told about your child.')}
              </p>
            </div>

            <div className={s.manifestoVisualCol}>
              <figure className={s.manifestoFrame}>
                <img
                  src={manifestoOpenBook}
                  alt={t(
                    'Cuốn sách tranh TaleBean mở rộng dưới ánh đèn ngủ ấm áp bên bàn gỗ',
                    'An open TaleBean picture book glowing under warm evening bedside lamplight'
                  )}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <figcaption className={s.manifestoVideoBadge}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <polygon points="6 4 20 12 6 20 6 4" />
                  </svg>
                  <span>{t('Kèm video ngắn kỷ niệm', 'Includes keepsake short video')}</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 9. SÁCH IN & GIÁ TRỊ QUÀ TẶNG */}
      <HomeGiftValueSection childName={name} selectedWorldAsset={world.asset} />

      {/* 10. BẢNG GIÁ (CHỌN PHIÊN BẢN CHO CON) */}
      <HomeEditionsSection
        childName={name}
        worldId={world.id}
        customIdea={activeCustomIdea}
      />

      {/* 11 & 12. TRUST & PRIVACY + FAQ */}
      <section className={s.homeFaqBand}>
        <div className={s.wrap}>
          <CommercialTrust116 />

          <div
            id="faq"
            data-tb-component-id="FaqSection"
            data-tb-content-id="home.faq.items"
            className={s.homeFaqBox}
          >
            <div className={s.homeFaqHeader}>
              <div>
                <p className={s.homeFaqKicker}>{t('Giải đáp nhanh cho ba mẹ', 'Quick answers for parents')}</p>
                <h2 data-tb-content-id="home.faq.heading">{getCopy('home.faq.heading', lang)}</h2>
              </div>
              <Link href="/faq" className={s.homeFaqAllLink}>
                {t('Xem tất cả câu hỏi', 'View all questions')}
              </Link>
            </div>

            <div className={s.homeFaqList}>
              {faqItems.slice(0, 4).map(item => (
                <details key={item.id} className={s.homeFaqItem}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KHỐI KẾT ĐÊM TRĂNG CẦM ĐÈN LỒNG */}
      <section
        className={s.closingBrandBand}
        data-tb-component-id="ClosingBrandCta"
        aria-label={t('Bắt đầu tạo cuốn sách cho bé', 'Start creating your child’s book')}
      >
        <img
          src={closingNightValleyImg}
          alt=""
          aria-hidden="true"
          className={s.closingBrandBg}
          decoding="async"
          referrerPolicy="no-referrer"
        />
        <div className={s.closingBrandScrim} aria-hidden="true" />
        <div className={s.closingBrandInner}>
          <p className={s.closingBrandSlogan}>
            {t('Tuổi thơ con trong từng trang sách', "Your child's childhood in every page")}
          </p>
          <h2 className={s.closingBrandHeadline}>
            {t(
              'Để con là nhân vật chính trong câu chuyện của mình.',
              'Let your child be the hero of their own story.'
            )}
          </h2>
          <div className={s.closingBrandActions}>
            <Link href="/create" className={s.closingGoldCta}>
              {t('Tạo truyện cho bé', 'Create a storybook')}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
