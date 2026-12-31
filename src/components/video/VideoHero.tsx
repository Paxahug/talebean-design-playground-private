import { useState } from 'react';
import { Link } from '@/adapters/router';
import { useLanguage } from '@/i18n/LanguageContext';
import { STORYMOTION_THEMES, getVideoCopy } from '@/content/storymotion-content';
import { VideoPlayer } from './VideoPlayer';
import s from './StoryMotionSections.module.css';

interface VideoHeroProps {
  motionEnabled: boolean;
  onToggleMotion: () => void;
}

export function VideoHero({ motionEnabled, onToggleMotion }: VideoHeroProps) {
  const { lang, t } = useLanguage();
  const [autoStartToken, setAutoStartToken] = useState(0);

  const heroTheme = STORYMOTION_THEMES[0];

  function handleWatchSample() {
    setAutoStartToken(n => n + 1);
    const el = document.getElementById('hero-video-player');
    if (el) {
      el.scrollIntoView({ behavior: motionEnabled ? 'smooth' : 'auto', block: 'center' });
    }
  }

  return (
    <section
      id="hero-video"
      data-tb-component-id="VideoHero"
      className={s.heroSection}
      aria-labelledby="video-hero-heading"
    >
      <div className={s.wrap}>
        <div className={s.heroTopUtility}>
          <nav className={s.heroBreadcrumb} aria-label={t('Đường dẫn trang', 'Breadcrumb')}>
            <Link href="/">{t('Trang chủ', 'Home')}</Link>
            <span aria-hidden="true">/</span>
            <span>{getVideoCopy('video.hero.eyebrow', lang)}</span>
          </nav>

          <button
            type="button"
            className={s.motionSwitch}
            onClick={onToggleMotion}
            aria-pressed={!motionEnabled}
          >
            <span>
              {motionEnabled
                ? getVideoCopy('video.motion.on', lang)
                : getVideoCopy('video.motion.off', lang)}
            </span>
          </button>
        </div>

        <div className={s.heroGrid}>
          <div className={s.heroCopy}>
            <div>
              <p className={s.eyebrowDark} data-tb-content-id="video.hero.eyebrow">
                {getVideoCopy('video.hero.eyebrow', lang)}
              </p>
              <h1
                id="video-hero-heading"
                className={s.heroH1}
                data-tb-content-id="video.hero.title"
              >
                {lang === 'en' ? (
                  <>
                    The first film where your child is the{' '}
                    <em className={s.heroH1Accent}>hero</em>
                  </>
                ) : (
                  <>
                    Bộ phim đầu tiên mà con là{' '}
                    <em className={s.heroH1Accent}>nhân vật chính</em>
                  </>
                )}
              </h1>
            </div>

            <p className={s.sectionLeadDark} data-tb-content-id="video.hero.description">
              {getVideoCopy('video.hero.description', lang)}
            </p>

            <div className={s.heroActions}>
              <button
                type="button"
                className={s.goldBtn}
                onClick={handleWatchSample}
                data-tb-content-id="video.hero.cta"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                <span>{getVideoCopy('video.hero.cta', lang)}</span>
              </button>

              <a
                href="#photo-to-story"
                className={s.ghostDarkBtn}
                data-tb-content-id="video.hero.secondaryCta"
              >
                {getVideoCopy('video.hero.secondaryCta', lang)}
              </a>
            </div>

            <p className={s.heroQuietMeta}>
              <span>{getVideoCopy('video.hero.sampleTitle', lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{getVideoCopy('video.hero.sampleDuration', lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{getVideoCopy('video.hero.sampleMeta', lang)}</span>
            </p>
          </div>

          <div id="hero-video-player" className={s.heroPlayerCol}>
            <VideoPlayer
              theme={heroTheme}
              motionEnabled={motionEnabled}
              onToggleMotion={onToggleMotion}
              autoStartToken={autoStartToken}
              surface="dark"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
