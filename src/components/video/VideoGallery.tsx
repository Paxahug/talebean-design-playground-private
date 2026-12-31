import { useEffect, useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  STORYMOTION_THEMES,
  getVideoCopy,
  type StoryMotionTheme,
} from '@/content/storymotion-content';
import { VideoPlayer } from './VideoPlayer';
import s from './StoryMotionSections.module.css';

interface VideoGalleryProps {
  motionEnabled: boolean;
  onToggleMotion: () => void;
}

export function VideoGallery({ motionEnabled, onToggleMotion }: VideoGalleryProps) {
  const { lang, t } = useLanguage();
  const [activeFilm, setActiveFilm] = useState<StoryMotionTheme | null>(null);
  const [autoStartToken, setAutoStartToken] = useState(0);

  const featured = STORYMOTION_THEMES[0];
  const secondaryFilms = STORYMOTION_THEMES.slice(1);

  useEffect(() => {
    if (!activeFilm) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveFilm(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeFilm]);

  function openFilm(film: StoryMotionTheme) {
    setActiveFilm(film);
    setAutoStartToken(n => n + 1);
  }

  return (
    <section
      id="video-gallery"
      data-tb-component-id="VideoGallery"
      className={s.darkBand}
      aria-labelledby="video-gallery-heading"
    >
      <div className={s.wrap}>
        <div className={s.sectionHeader}>
          <p className={s.eyebrowDark} data-tb-content-id="video.gallery.eyebrow">
            {getVideoCopy('video.gallery.eyebrow', lang)}
          </p>
          <h2 id="video-gallery-heading" className={s.sectionHeadingDark} data-tb-content-id="video.gallery.title">
            {getVideoCopy('video.gallery.title', lang)}
          </h2>
          <p className={s.sectionLeadDark} data-tb-content-id="video.gallery.subtitle">
            {getVideoCopy('video.gallery.subtitle', lang)}
          </p>
        </div>

        {/* Featured Editorial Story */}
        <article className={s.galleryFeatured}>
          <button
            type="button"
            className={s.galleryPosterBtn}
            onClick={() => openFilm(featured)}
            aria-label={`${getVideoCopy('video.gallery.watchBtn', lang)}: ${
              lang === 'en' ? featured.titleEn : featured.titleVi
            }`}
          >
            <img
              src={featured.poster}
              alt={lang === 'en' ? featured.titleEn : featured.titleVi}
              referrerPolicy="no-referrer"
            />
            <div className={s.galleryPosterScrim} aria-hidden="true" />
            <span className={s.galleryPlayFloat} aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="7 4 21 12 7 20 7 4" />
              </svg>
            </span>
            <span className={s.galleryDurationStamp}>{featured.durationLabel}</span>
          </button>

          <div className={s.featuredMeta}>
            <div className={s.themeQuietLine}>
              <span>{lang === 'en' ? featured.themeEn : featured.themeVi}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'en' ? featured.ageEn : featured.ageVi}</span>
              <span aria-hidden="true">·</span>
              <span>{getVideoCopy('video.preview.badge', lang)}</span>
            </div>
            <h3 className={s.featuredTitle}>
              {lang === 'en' ? featured.titleEn : featured.titleVi}
            </h3>
            <p className={s.featuredSynopsis}>
              {lang === 'en' ? featured.synopsisEn : featured.synopsisVi}
            </p>
            <div>
              <button
                type="button"
                className={s.goldBtn}
                onClick={() => openFilm(featured)}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                <span>{getVideoCopy('video.gallery.watchBtn', lang)}</span>
              </button>
            </div>
          </div>
        </article>

        {/* Secondary 5 Themes Editorial Grid */}
        <div className={s.galleryGrid}>
          {secondaryFilms.map(film => (
            <article key={film.id} className={s.galleryItem}>
              <button
                type="button"
                className={s.galleryThumbBtn}
                onClick={() => openFilm(film)}
                aria-label={`${getVideoCopy('video.gallery.watchBtn', lang)}: ${
                  lang === 'en' ? film.titleEn : film.titleVi
                }`}
              >
                <img
                  src={film.poster}
                  alt={lang === 'en' ? film.titleEn : film.titleVi}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className={s.galleryPosterScrim} aria-hidden="true" />
                <span className={s.galleryDurationStamp}>{film.durationLabel}</span>
              </button>

              <div className={s.galleryItemMeta}>
                <span>{lang === 'en' ? film.themeEn : film.themeVi}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'en' ? film.ageEn : film.ageVi}</span>
              </div>

              <h3 className={s.galleryItemTitle}>
                {lang === 'en' ? film.titleEn : film.titleVi}
              </h3>

              <button
                type="button"
                className={s.galleryWatchLink}
                onClick={() => openFilm(film)}
              >
                <span>{getVideoCopy('video.gallery.watchBtn', lang)}</span>
                <span aria-hidden="true">→</span>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive StoryMotion Preview Lightbox */}
      {activeFilm && (
        <div
          className={s.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-heading"
          onClick={e => {
            if (e.target === e.currentTarget) setActiveFilm(null);
          }}
        >
          <div className={s.modalDialog}>
            <div className={s.modalHead}>
              <div>
                <h3 id="gallery-modal-heading">
                  {lang === 'en' ? activeFilm.titleEn : activeFilm.titleVi}
                </h3>
                <div className={s.galleryItemMeta}>
                  <span>{lang === 'en' ? activeFilm.themeEn : activeFilm.themeVi}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lang === 'en' ? activeFilm.ageEn : activeFilm.ageVi}</span>
                  <span aria-hidden="true">·</span>
                  <span>{getVideoCopy('video.preview.badge', lang)}</span>
                </div>
              </div>
              <button
                type="button"
                className={s.modalCloseBtn}
                aria-label={t('Đóng trình phát', 'Close preview')}
                onClick={() => setActiveFilm(null)}
              >
                ×
              </button>
            </div>

            <VideoPlayer
              theme={activeFilm}
              motionEnabled={motionEnabled}
              onToggleMotion={onToggleMotion}
              autoStartToken={autoStartToken}
              surface="dark"
            />
          </div>
        </div>
      )}
    </section>
  );
}
