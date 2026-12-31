import { useEffect, useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { STORYMOTION_ASSETS, getVideoCopy } from '@/content/storymotion-content';
import { MotionCanvasStage } from './MotionCanvasStage';
import s from './StoryMotionSections.module.css';

interface PhotoToStoryDemoProps {
  motionEnabled: boolean;
}

type StageId = 1 | 2 | 3;

export function PhotoToStoryDemo({ motionEnabled }: PhotoToStoryDemoProps) {
  const { lang, t } = useLanguage();
  const [stage, setStage] = useState<StageId>(1);
  const [comparePercent, setComparePercent] = useState(50);
  const [isReplaying, setIsReplaying] = useState(false);

  useEffect(() => {
    if (!isReplaying) return;
    const t1 = window.setTimeout(() => setStage(2), 1800);
    const t2 = window.setTimeout(() => setStage(3), 3800);
    const t3 = window.setTimeout(() => setIsReplaying(false), 6200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [isReplaying]);

  function handleReplay() {
    setStage(1);
    setComparePercent(50);
    setIsReplaying(true);
  }

  const stageMeta: Record<
    StageId,
    {
      num: string;
      tabVi: string;
      tabEn: string;
      titleVi: string;
      titleEn: string;
      descVi: string;
      descEn: string;
    }
  > = {
    1: {
      num: '01',
      tabVi: 'Ảnh tham chiếu hoặc mô tả',
      tabEn: 'Reference cues or description',
      titleVi: '01. Ghi nhận đường nét gợi ý của nhân vật hư cấu',
      titleEn: '01. Capturing the character’s key visual cues',
      descVi:
        'Ba mẹ có thể mô tả kiểu tóc, ánh mắt, nụ cười, trang phục yêu thích hoặc chọn ảnh tham chiếu khi tạo sách thật. Tại bản trình diễn này, TaleBean chỉ dùng bản phác thảo minh họa hư cấu — không dùng ảnh trẻ em thật và không tải tệp lên máy chủ.',
      descEn:
        'Parents may describe hair, smile, favorite scarf, or optionally share a reference when creating a real book. This showcase strictly uses a fictional hand-drawn sketch—zero real child photos and zero uploads.',
    },
    2: {
      num: '02',
      tabVi: 'Nhân vật trong tranh TaleBean',
      tabEn: 'TaleBean storybook illustration',
      titleVi: '02. Chuyển hóa thành tranh minh họa nhất quán',
      titleEn: '02. Illustrated consistently across book spreads',
      descVi:
        'Kéo thanh trượt trên khung hình để quan sát cách các đặc điểm quen thuộc (mái tóc gợn nhẹ, chiếc khăn len vàng, bảng màu xanh chàm ấm áp) được giữ hài hòa từ trang phác thảo sang khung tranh kể chuyện.',
      descEn:
        'Drag the slider to observe how familiar traits (soft wavy hair, golden knit scarf, warm indigo palette) stay harmonious from character study to full storybook spread.',
    },
    3: {
      num: '03',
      tabVi: 'Bước vào câu chuyện chuyển động',
      tabEn: 'Stepping into the moving story',
      titleVi: '03. Nhân vật bước vào thế giới StoryMotion',
      titleEn: '03. Stepping into the living StoryMotion world',
      descVi:
        'Từ chính khung tranh trong cuốn sách, ánh sáng vàng dịu, bong bóng nước và chuyển động máy quay chậm rãi mở ra câu chuyện — giữ nguyên nét vẽ và khuôn mặt nhân vật, không làm biến dạng hình ảnh.',
      descEn:
        'Directly from the book’s own artwork, warm golden sunbeams, gentle water bubbles, and subtle camera motion awaken the scene while keeping the illustrated face natural and undistorted.',
    },
  };

  const activeMeta = stageMeta[stage];

  return (
    <section
      id="photo-to-story"
      data-tb-component-id="PhotoToStoryDemo"
      className={s.creamBand}
      aria-labelledby="pipeline-heading"
    >
      <div className={s.wrap}>
        <div className={s.sectionHeader}>
          <p className={s.eyebrowLight} data-tb-content-id="video.pipeline.eyebrow">
            {getVideoCopy('video.pipeline.eyebrow', lang)}
          </p>
          <h2 id="pipeline-heading" className={s.sectionHeadingLight} data-tb-content-id="video.pipeline.title">
            {getVideoCopy('video.pipeline.title', lang)}
          </h2>
          <p className={s.sectionLeadLight} data-tb-content-id="video.pipeline.subtitle">
            {getVideoCopy('video.pipeline.subtitle', lang)}
          </p>
        </div>

        <div className={s.pipelineControls}>
          <div className={s.stageTabs} role="tablist" aria-label={t('Ba giai đoạn tạo video', 'Three StoryMotion stages')}>
            {([1, 2, 3] as StageId[]).map((id, idx, arr) => {
              const m = stageMeta[id];
              const active = stage === id;
              return (
                <button
                  key={id}
                  id={`pipeline-tab-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="pipeline-tabpanel"
                  tabIndex={active ? 0 : -1}
                  className={`${s.stageTabBtn} ${active ? s.stageTabBtnActive : ''}`}
                  onKeyDown={e => {
                    let nextIdx: number | null = null;
                    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                      nextIdx = (idx + 1) % arr.length;
                    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                      nextIdx = (idx - 1 + arr.length) % arr.length;
                    } else if (e.key === 'Home') {
                      nextIdx = 0;
                    } else if (e.key === 'End') {
                      nextIdx = arr.length - 1;
                    }
                    if (nextIdx === null) return;
                    e.preventDefault();
                    const nextId = arr[nextIdx];
                    setIsReplaying(false);
                    setStage(nextId);
                    document.getElementById(`pipeline-tab-${nextId}`)?.focus();
                  }}
                  onClick={() => {
                    setIsReplaying(false);
                    setStage(id);
                  }}
                >
                  <span className={s.stageNumber}>{m.num}</span>
                  <span>{lang === 'en' ? m.tabEn : m.tabVi}</span>
                </button>
              );
            })}
          </div>

          <button type="button" className={s.outlineNavyBtn} onClick={handleReplay}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span>
              {isReplaying
                ? t('Đang trình diễn 01 → 03...', 'Replaying 01 → 03...')
                : getVideoCopy('video.pipeline.replay', lang)}
            </span>
          </button>
        </div>

        <div
          id="pipeline-tabpanel"
          role="tabpanel"
          aria-labelledby={`pipeline-tab-${stage}`}
          tabIndex={0}
          className={s.pipelineLayout}
        >
          <div className={s.pipelineStageFrame}>
            {stage === 1 && (
              <img
                src={STORYMOTION_ASSETS.characterSketchArt}
                alt={t(
                  'Bản phác thảo nhân vật minh họa hư cấu của bé Mây trên giấy vẽ màu nước',
                  'Hand-drawn fictional character reference sketch of Little May on cream watercolor paper'
                )}
                referrerPolicy="no-referrer"
                className={s.pipelineSingleImg}
              />
            )}

            {stage === 2 && (
              <div className={s.compareContainer}>
                <img
                  src={STORYMOTION_ASSETS.oceanHeroArt}
                  alt={t('Tranh minh họa hoàn chỉnh TaleBean', 'Completed TaleBean storybook spread')}
                  referrerPolicy="no-referrer"
                  className={s.compareImgBase}
                />
                <div
                  className={s.compareOverlayWrap}
                  style={{ clipPath: `inset(0 ${100 - comparePercent}% 0 0)` }}
                >
                  <img
                    src={STORYMOTION_ASSETS.characterSketchArt}
                    alt={t('Bản phác thảo nhân vật tham chiếu', 'Character reference sketch')}
                    referrerPolicy="no-referrer"
                    className={s.compareImgOverlay}
                  />
                </div>
                <div className={s.compareDivider} style={{ left: `${comparePercent}%` }}>
                  <span className={s.compareHandle} aria-hidden="true">↔</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={90}
                  value={comparePercent}
                  onChange={e => setComparePercent(Number(e.target.value))}
                  aria-label={getVideoCopy('video.pipeline.compare', lang)}
                  className={s.compareRange}
                />
                <div className={s.compareLabels}>
                  <span className={s.compareTag}>{t('01 · Phác thảo gợi ý', '01 · Character sketch')}</span>
                  <span className={s.compareTag}>{t('02 · Tranh minh họa', '02 · Storybook art')}</span>
                </div>
              </div>
            )}

            {stage === 3 && (
              <>
                <img
                  src={STORYMOTION_ASSETS.oceanHeroArt}
                  alt={t(
                    'Nhân vật bé Mây bước vào khung cảnh đại dương chuyển động nhẹ nhàng',
                    'Little May stepping into the gently animated ocean storybook scene'
                  )}
                  referrerPolicy="no-referrer"
                  className={`${s.pipelineSingleImg} ${motionEnabled ? s.pipelineMotionImg : ''}`}
                />
                <MotionCanvasStage
                  mood="ocean"
                  active={true}
                  motionEnabled={motionEnabled}
                  intensity="cinematic"
                />
                <div className={s.compareLabels}>
                  <span className={s.compareTag}>{t('03 · Chuyển động StoryMotion', '03 · StoryMotion preview')}</span>
                  <span className={s.compareTag}>{t('Bản xem trước minh họa', 'Illustrated preview')}</span>
                </div>
              </>
            )}
          </div>

          <div className={s.pipelineDetails}>
            <h3 className={s.pipelineStepTitle}>
              {lang === 'en' ? activeMeta.titleEn : activeMeta.titleVi}
            </h3>
            <p className={s.pipelineStepDesc}>
              {lang === 'en' ? activeMeta.descEn : activeMeta.descVi}
            </p>

            <ul className={s.consistencyList}>
              <li>
                <strong>{t('Nhân vật minh họa', 'Fictional character')}</strong>
                <span>{t('Bé Mây (5 tuổi · Hư cấu)', 'Little May (Age 5 · Fictional)')}</span>
              </li>
              <li>
                <strong>{t('Đặc điểm nhất quán', 'Consistent visual cues')}</strong>
                <span>{t('Mái tóc gợn nhẹ, khăn len vàng, áo chàm', 'Soft wavy hair, golden scarf, indigo top')}</span>
              </li>
              <li>
                <strong>{t('Chất liệu hình ảnh', 'Art direction')}</strong>
                <span>{t('Màu bột & màu nước ấm áp, không méo mặt', 'Warm gouache & watercolor, undistorted face')}</span>
              </li>
            </ul>

            <p className={s.pipelineDisclaimer}>
              {t(
                'Không dùng ảnh trẻ em thật · Không tải tệp ra ngoài · Không cam kết độ giống tuyệt đối 100%.',
                'No real child photos used · No external API upload · No 100% likeness guarantee claimed.'
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
