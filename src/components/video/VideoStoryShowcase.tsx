import { useEffect, useState } from 'react';
import { Link } from '@/adapters/router';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  STORYMOTION_ASSETS,
  STORYMOTION_THEMES,
  getVideoCopy,
} from '@/content/storymotion-content';
import manifestoOpenBook from '@/assets/images/manifesto_open_book_1798623252971.jpg';
import { MotionCanvasStage } from './MotionCanvasStage';
import { VideoPlayer } from './VideoPlayer';
import s from './VideoStoryShowcase.module.css';

export function VideoStoryShowcase() {
  const { lang, t } = useLanguage();
  const [motionEnabled, setMotionEnabled] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [autoStartToken, setAutoStartToken] = useState(0);

  const featuredTheme = STORYMOTION_THEMES[0];

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  function openSamplePlayer() {
    setModalOpen(true);
    setAutoStartToken(n => n + 1);
  }

  return (
    <section
      id="storymotion"
      data-tb-component-id="VideoStoryShowcase"
      className={s.section}
      aria-labelledby="home-storymotion-heading"
    >
      <div className={s.wrap}>
        <div className={s.headerRow}>
          <div>
            <p className={s.eyebrow} data-tb-content-id="video.home.eyebrow">
              {getVideoCopy('video.home.eyebrow', lang)}
            </p>
            <h2
              id="home-storymotion-heading"
              className={s.headline}
              data-tb-content-id="video.home.title"
            >
              {getVideoCopy('video.home.title', lang)}
            </h2>
          </div>

          <div className={s.rightCopy}>
            <p className={s.body} data-tb-content-id="video.home.body">
              {getVideoCopy('video.home.body', lang)}
            </p>
            <div className={s.actions}>
              <button
                type="button"
                className={s.primaryCta}
                onClick={openSamplePlayer}
                data-tb-content-id="video.home.ctaPrimary"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                <span>{getVideoCopy('video.home.ctaPrimary', lang)}</span>
              </button>
              <Link
                href="/video"
                className={s.secondaryCta}
                data-tb-content-id="video.home.ctaSecondary"
              >
                {getVideoCopy('video.home.ctaSecondary', lang)}
              </Link>
            </div>
          </div>
        </div>

        {/* Wide Cinematic Open-Book to StoryMotion World Composition */}
        <div className={s.cinemaComposite}>
          <div className={s.cinemaFrame}>
            <img
              src={STORYMOTION_ASSETS.oceanHeroArt}
              alt={t(
                'Thế giới đại dương kỳ diệu mở rộng từ cuốn sách TaleBean với ánh sáng vàng dịu và sinh vật biển thân thiện',
                'Magical ocean storybook world expanding from an open TaleBean book with soft golden sunbeams and friendly sea creatures'
              )}
              referrerPolicy="no-referrer"
              className={`${s.backdropArt} ${motionEnabled ? s.backdropMotion : ''}`}
            />
            <MotionCanvasStage
              mood="ocean"
              active={true}
              motionEnabled={motionEnabled}
              intensity="cinematic"
            />
            <div className={s.cinemaScrim} aria-hidden="true" />

            <div className={s.topControls}>
              <span className={s.previewLabel}>
                {getVideoCopy('video.preview.badge', lang)}
              </span>
              <button
                type="button"
                className={s.motionToggleBtn}
                onClick={() => setMotionEnabled(v => !v)}
                aria-pressed={!motionEnabled}
              >
                {motionEnabled
                  ? t('Tắt hiệu ứng', 'Reduce motion')
                  : t('Bật hiệu ứng', 'Enable motion')}
              </button>
            </div>

            <div className={s.foregroundBookDock}>
              <div className={s.openBookPortal}>
                <img
                  src={manifestoOpenBook}
                  alt={t(
                    'Cuốn sách in TaleBean mở rộng ở tiền cảnh',
                    'Open printed TaleBean storybook in the foreground'
                  )}
                  referrerPolicy="no-referrer"
                  className={s.openBookThumb}
                />
                <div className={s.openBookMeta}>
                  <strong>{lang === 'en' ? featuredTheme.titleEn : featuredTheme.titleVi}</strong>
                  <span>{getVideoCopy('video.home.bookCaption', lang)}</span>
                </div>
              </div>

              <button
                type="button"
                className={s.centerPlayTrigger}
                onClick={openSamplePlayer}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                <span>{t('Mở trình phát mẫu (02:15)', 'Open sample preview (02:15)')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Cinema Lightbox Modal */}
      {modalOpen && (
        <div
          className={s.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="home-storymotion-modal-title"
          onClick={e => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className={s.modalDialog}>
            <div className={s.modalHeader}>
              <h3 id="home-storymotion-modal-title" className={s.modalTitle}>
                {lang === 'en' ? featuredTheme.titleEn : featuredTheme.titleVi}
              </h3>
              <button
                type="button"
                className={s.modalClose}
                aria-label={t('Đóng trình phát mẫu', 'Close sample player')}
                onClick={() => setModalOpen(false)}
              >
                ×
              </button>
            </div>

            <VideoPlayer
              theme={featuredTheme}
              motionEnabled={motionEnabled}
              onToggleMotion={() => setMotionEnabled(v => !v)}
              autoStartToken={autoStartToken}
              surface="dark"
            />

            <div className={s.modalFooter}>
              <p className={s.modalNote}>
                {t(
                  'Bản xem trước minh họa từ tranh nguyên bản TaleBean. Không tự phát âm thanh.',
                  'Illustrated motion preview built from original TaleBean artwork. Silent by default.'
                )}
              </p>
              <Link href="/video" className={s.secondaryCta} onClick={() => setModalOpen(false)}>
                {getVideoCopy('video.home.ctaSecondary', lang)} →
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
