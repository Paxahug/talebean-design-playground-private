'use client';
import { useMemo, useRef, useState } from 'react';
import { hybridStyles } from '@/lib/hybrid-catalog';
import { enterJourney } from '@/lib/customer-entry';
import { useLanguage } from '@/i18n/LanguageContext';
import { getStyleText } from '@/i18n/catalogTranslations';
import { prepareCreateEntry } from './homeHandoff';
import s from './hybrid.module.css';

type MoodTab = 'featured' | 'warm' | 'modern' | 'craft';

const MOOD_TABS: Array<{ id: MoodTab; labelVi: string; labelEn: string; ids: string[] }> = [
  {
    id: 'featured',
    labelVi: 'Nổi bật',
    labelEn: 'Featured',
    ids: ['soft-watercolor', 'cinematic-3d', 'classic-fairytale', 'paper-cut'],
  },
  {
    id: 'warm',
    labelVi: 'Ấm áp & Cổ tích',
    labelEn: 'Warm & Fairytale',
    ids: [
      'soft-watercolor',
      'classic-fairytale',
      'colored-pencil',
      'green-forest',
      'rough-line-healing',
    ],
  },
  {
    id: 'modern',
    labelVi: 'Hiện đại 3D',
    labelEn: 'Modern & 3D',
    ids: ['cinematic-3d', 'clay-world', 'comic-adventure', 'doodle-fun', 'flat-naive-fun'],
  },
  {
    id: 'craft',
    labelVi: 'Thủ công',
    labelEn: 'Handcrafted',
    ids: ['artistic-gouache', 'paper-cut', 'print-dream', 'morandi-micro', 'nordic-minimal'],
  },
];

const TOTAL = hybridStyles.length;

function StyleThumbImg({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <span className={`${s.styleTileThumb} ${loaded ? s.styleTileThumbReady : ''}`}>
      <img
        src={src}
        alt={alt}
        width={320}
        height={240}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={loaded ? s.styleThumbLoaded : s.styleThumbLoading}
      />
    </span>
  );
}

export function StyleExplorer({
  childName,
  compact = false,
}: {
  childName?: string;
  compact?: boolean;
} = {}) {
  const { lang, t } = useLanguage();
  const [mood, setMood] = useState<MoodTab>('featured');
  const [selectedId, setSelectedId] = useState<string>(hybridStyles[0][0]);
  const [showAll, setShowAll] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectedIndex = Math.max(
    0,
    hybridStyles.findIndex(st => st[0] === selectedId)
  );
  const current = hybridStyles[selectedIndex] ?? hybridStyles[0];
  const currentText = getStyleText(current, lang);

  const visibleStyles = useMemo(() => {
    if (showAll) return [...hybridStyles];
    const tab = MOOD_TABS.find(m => m.id === mood) ?? MOOD_TABS[0];
    const list = tab.ids
      .map(id => hybridStyles.find(st => st[0] === id))
      .filter((x): x is (typeof hybridStyles)[number] => Boolean(x));
    return compact ? list.slice(0, 4) : list;
  }, [mood, showAll, compact]);

  function handleSelectMood(nextMood: MoodTab) {
    setMood(nextMood);
    setShowAll(false);
    const tab = MOOD_TABS.find(m => m.id === nextMood);
    if (tab && tab.ids.length > 0) {
      setSelectedId(tab.ids[0]);
    }
  }

  function handleMoodKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % MOOD_TABS.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + MOOD_TABS.length) % MOOD_TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = MOOD_TABS.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      handleSelectMood(MOOD_TABS[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  function stepStyle(delta: number) {
    const nextIdx = (selectedIndex + delta + TOTAL) % TOTAL;
    setSelectedId(hybridStyles[nextIdx][0]);
  }

  const cleanChildName = childName?.trim();
  const progressPct = ((selectedIndex + 1) / TOTAL) * 100;

  function handleStartWithStyle() {
    prepareCreateEntry({
      illustrationStyle: current[0],
      ...(cleanChildName ? { preferredName: cleanChildName } : {}),
    });
    enterJourney(
      {
        illustrationStyle: current[0],
        ...(cleanChildName ? { preferredName: cleanChildName } : {}),
      },
      { style: true }
    );
  }

  return (
    <div
      className={`${s.styleShowcaseWrap} ${compact ? s.styleShowcaseCompact : ''}`}
      role="region"
      aria-label={t('15 phong cách minh họa TaleBean', '15 TaleBean illustration styles')}
    >
      {/* Mood filter tabs + View all 11 more */}
      <div className={s.styleFilterRow}>
        <div
          className={s.styleMoodTabs}
          role="tablist"
          aria-label={t('Lọc phong cách theo cảm xúc', 'Filter illustration styles by mood')}
        >
          {MOOD_TABS.map((tab, idx) => {
            const active = !showAll && mood === tab.id;
            return (
              <button
                key={tab.id}
                ref={el => {
                  tabRefs.current[idx] = el;
                }}
                id={`style-mood-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="style-gallery-tabpanel"
                tabIndex={active || (showAll && idx === 0) ? 0 : -1}
                className={`${s.styleMoodBtn} ${active ? s.styleMoodBtnActive : ''}`}
                onClick={() => handleSelectMood(tab.id)}
                onKeyDown={e => handleMoodKeyDown(e, idx)}
              >
                {lang === 'en' ? tab.labelEn : tab.labelVi}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className={s.styleExpandBtn}
          aria-expanded={showAll}
          onClick={() => setShowAll(v => !v)}
        >
          {showAll
            ? t('Thu gọn về 4 nét nổi bật', 'Show 4 featured styles')
            : t(`Xem thêm ${TOTAL - 4} phong cách`, `View ${TOTAL - 4} more styles`)}
        </button>
      </div>

      {compact ? (
        <div
          id="style-gallery-tabpanel"
          role="tabpanel"
          aria-labelledby={`style-mood-tab-${mood}`}
          className={s.styleCompactPanel}
        >
          <div
            className={`${s.styleCompactGrid} ${showAll ? s.styleCompactGridAll : ''}`}
            role="listbox"
            aria-label={t('Danh sách phong cách minh họa', 'Illustration style gallery')}
          >
            {visibleStyles.map(tuple => {
              const [id] = tuple;
              const { label, desc } = getStyleText(tuple, lang);
              const active = id === current[0];
              return (
                <button
                  key={id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  data-style={id}
                  className={`${s.styleTile} ${active ? s.styleTileActive : ''}`}
                  onClick={() => setSelectedId(id)}
                >
                  <StyleThumbImg src={`/style-previews/${id}.webp`} alt={label} />
                  <span className={s.styleTileCopy}>
                    <strong>{label}</strong>
                    {!showAll && <span>{desc}</span>}
                  </span>
                </button>
              );
            })}
          </div>

          <div className={s.styleCompactBar}>
            <div className={s.styleCompactSelected}>
              <span className={s.styleCountBadge}>
                {String(selectedIndex + 1).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}
              </span>
              <strong data-testid="selected-style">{currentText.label}</strong>
              <span className={s.styleCompactDesc}>{currentText.desc}</span>
            </div>
            <button
              type="button"
              className={s.styleCompactCta}
              onClick={handleStartWithStyle}
            >
              {cleanChildName
                ? t(
                    `Chọn nét ${currentText.label} cho ${cleanChildName}`,
                    `Use ${currentText.label} for ${cleanChildName}`
                  )
                : t(
                    `Dùng phong cách ${currentText.label}`,
                    `Use ${currentText.label} style`
                  )}
            </button>
          </div>
        </div>
      ) : (
        <div
          id="style-gallery-tabpanel"
          role="tabpanel"
          aria-labelledby={`style-mood-tab-${mood}`}
          className={s.styleMainGrid}
        >
          <div className={s.styleSpotlightCard}>
            <div className={s.styleSpotlightMedia}>
              <img
                key={current[0]}
                src={`/style-previews/${current[0]}.webp`}
                alt={t(`Phong cách ${currentText.label}`, `${currentText.label} style`)}
                width={560}
                height={560}
                decoding="async"
              />
            </div>
            <div className={s.styleSpotlightInfo}>
              <div className={s.styleSpotlightTop}>
                <h3 data-testid="selected-style">{currentText.label}</h3>
                <span className={s.styleCountBadge}>
                  {String(selectedIndex + 1).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}
                </span>
              </div>
              <p>{currentText.desc}</p>
              <button
                type="button"
                className={`${s.gold} ${s.stylePrimaryCta}`}
                onClick={handleStartWithStyle}
              >
                {cleanChildName
                  ? t(
                      `Tạo sách cho ${cleanChildName} với nét ${currentText.label}`,
                      `Create ${cleanChildName}'s book in ${currentText.label}`
                    )
                  : t(
                      `Tạo sách với phong cách ${currentText.label}`,
                      `Create book in ${currentText.label}`
                    )}
              </button>
            </div>
          </div>

          <div className={s.styleGridPanel}>
            <div
              className={`${s.styleCardsGrid} ${showAll ? s.styleCardsGridAll : ''}`}
              role="listbox"
              aria-label={t('Danh sách phong cách minh họa', 'Illustration style gallery')}
            >
              {visibleStyles.map(tuple => {
                const [id] = tuple;
                const { label, desc } = getStyleText(tuple, lang);
                const active = id === current[0];
                return (
                  <button
                    key={id}
                    type="button"
                    role="option"
                    aria-selected={active}
                    data-style={id}
                    className={`${s.styleTile} ${active ? s.styleTileActive : ''}`}
                    onClick={() => setSelectedId(id)}
                  >
                    <StyleThumbImg src={`/style-previews/${id}.webp`} alt={label} />
                    <span className={s.styleTileCopy}>
                      <strong>{label}</strong>
                      {!showAll && <span>{desc}</span>}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className={s.styleNavBar}>
              <div className={s.styleProgressGroup}>
                <span className={s.styleCounterText}>
                  {String(selectedIndex + 1).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}
                </span>
                <div className={s.styleProgressTrack} aria-hidden="true">
                  <div
                    className={s.styleProgressFill}
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <span className={s.styleNavHint}>
                  {currentText.label}
                </span>
              </div>

              <div className={s.styleNavBtns}>
                <button
                  type="button"
                  className={s.styleStepBtn}
                  aria-label={t('Xem phong cách trước', 'Previous style')}
                  onClick={() => stepStyle(-1)}
                >
                  ‹
                </button>
                <button
                  type="button"
                  className={s.styleStepBtn}
                  aria-label={t('Xem phong cách tiếp theo', 'Next style')}
                  onClick={() => stepStyle(1)}
                >
                  ›
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
