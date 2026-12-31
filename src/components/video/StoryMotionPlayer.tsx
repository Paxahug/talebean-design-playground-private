import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import type { MotionMood } from '@/content/storymotion-content';
import { MotionCanvasStage } from './MotionCanvasStage';
import {
  setStoryAudioVolume,
  speakStoryLine,
  startLullabyBed,
  stopAllStoryAudio,
  stopStorySpeech,
} from './storymotionAudio';
import s from './StoryMotionPlayer.module.css';

export interface StoryMotionSampleScene {
  id: string;
  labelVi: string;
  labelEn: string;
  image: string;
  durationSec: number;
  subtitleVi: string;
  subtitleEn: string;
  panDirection: 'zoom-in' | 'pan-right' | 'pan-left' | 'drift-up';
}

export interface StoryMotionSample {
  id: string;
  worldId: 'ocean' | 'floating-forest' | 'space' | 'dragon';
  mood: MotionMood;
  themeVi: string;
  themeEn: string;
  titleVi: string;
  titleEn: string;
  ageVi: string;
  ageEn: string;
  durationLabel: string;
  poster: string;
  scenes: StoryMotionSampleScene[];
}

function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const r = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function StoryMotionPlayer({
  sample,
  autoPlaySignal,
  motionEnabled,
  onToggleMotion,
}: {
  sample: StoryMotionSample;
  autoPlaySignal: number;
  motionEnabled: boolean;
  onToggleMotion: () => void;
}) {
  const { lang, t } = useLanguage();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const lastSpokenSceneRef = useRef<string | null>(null);

  const sceneOffsets = useMemo(() => {
    let cursor = 0;
    return sample.scenes.map(sc => {
      const start = cursor;
      cursor += sc.durationSec;
      return { ...sc, start, end: cursor };
    });
  }, [sample.scenes]);

  const totalSec = sceneOffsets[sceneOffsets.length - 1]?.end ?? 36;

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [subtitlesOn, setSubtitlesOn] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Reset timeline when switching sample card
  useEffect(() => {
    setCurrentTime(0);
    lastSpokenSceneRef.current = null;
    stopAllStoryAudio();
    if (autoPlaySignal > 0) {
      setHasStarted(true);
      setIsPlaying(true);
    } else {
      setHasStarted(false);
      setIsPlaying(false);
    }
  }, [sample.id, autoPlaySignal]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      stopAllStoryAudio();
    };
  }, []);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setCurrentTime(prev => {
        const next = prev + 0.1;
        if (next >= totalSec) {
          setIsPlaying(false);
          stopAllStoryAudio();
          return totalSec;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [isPlaying, totalSec]);

  // Fullscreen change listener
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const activeSceneIndex = useMemo(() => {
    const idx = sceneOffsets.findIndex(sc => currentTime < sc.end);
    return idx === -1 ? sceneOffsets.length - 1 : idx;
  }, [currentTime, sceneOffsets]);

  const activeScene = sceneOffsets[activeSceneIndex] ?? sceneOffsets[0];

  // Sync lullaby music + narration voice with playing & soundOn state
  useEffect(() => {
    if (!isPlaying || !soundOn) {
      stopAllStoryAudio();
      lastSpokenSceneRef.current = null;
      return;
    }
    startLullabyBed(0.75);
    setStoryAudioVolume(0.75);
  }, [isPlaying, soundOn]);

  useEffect(() => {
    if (!isPlaying || !soundOn || !activeScene) return;
    const key = `${sample.id}:${activeScene.id}:${lang}`;
    if (lastSpokenSceneRef.current === key) return;
    lastSpokenSceneRef.current = key;
    const line = lang === 'en' ? activeScene.subtitleEn : activeScene.subtitleVi;
    speakStoryLine(line, lang, { rate: 0.9, pitch: 1.03, volume: 0.88 });
  }, [isPlaying, soundOn, activeScene, sample.id, lang]);

  function handlePlayPause() {
    if (!hasStarted) setHasStarted(true);
    if (currentTime >= totalSec - 0.2) {
      setCurrentTime(0);
      lastSpokenSceneRef.current = null;
      setIsPlaying(true);
      return;
    }
    setIsPlaying(p => !p);
  }

  function handlePosterStart() {
    setHasStarted(true);
    setSoundOn(true);
    if (currentTime >= totalSec - 0.2) {
      setCurrentTime(0);
    }
    lastSpokenSceneRef.current = null;
    setIsPlaying(true);
  }

  function handleReplay() {
    setHasStarted(true);
    setCurrentTime(0);
    lastSpokenSceneRef.current = null;
    setIsPlaying(true);
  }

  function handleToggleSound() {
    setSoundOn(prev => {
      const next = !prev;
      if (!next) {
        stopAllStoryAudio();
      } else if (!hasStarted) {
        setHasStarted(true);
        setIsPlaying(true);
      }
      return next;
    });
  }

  function handleFullscreen() {
    const el = stageRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement && el.requestFullscreen) {
        void el.requestFullscreen();
      } else if (document.fullscreenElement && document.exitFullscreen) {
        void document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen restriction inside sandboxed iframe
    }
  }

  const panClassFor = (dir: StoryMotionSampleScene['panDirection']) => {
    if (!motionEnabled) return '';
    if (dir === 'pan-right') return s.panRight;
    if (dir === 'pan-left') return s.panLeft;
    if (dir === 'drift-up') return s.panDriftUp;
    return s.panZoomIn;
  };

  return (
    <div className={s.playerShell} data-tb-component-id="StoryMotionPlayer">
      <div className={s.soundPromptBar}>
        <p className={s.soundPromptText}>
          <svg
            className={s.soundPromptIcon}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M19 5a9 9 0 0 1 0 14" />
          </svg>
          <span>
            {t(
              'Xem đoạn video mẫu · Bật âm thanh để nghe giọng kể và cảm nhận câu chuyện.',
              'Watch a sample story · Turn on sound to hear the gentle narration and bedtime music.'
            )}
          </span>
        </p>

        <button
          type="button"
          className={`${s.soundToggleChip} ${soundOn ? s.soundToggleChipOn : ''}`}
          aria-pressed={soundOn}
          onClick={handleToggleSound}
        >
          {soundOn ? t('Đang bật âm thanh', 'Sound on') : t('Bật âm thanh', 'Turn on sound')}
        </button>
      </div>

      <div ref={stageRef} className={s.stageFrame}>
        <div className={s.artworkLayer}>
          {sceneOffsets.map((scene, idx) => {
            const isActive = idx === activeSceneIndex;
            return (
              <img
                key={scene.id}
                src={scene.image}
                alt={lang === 'en' ? scene.labelEn : scene.labelVi}
                referrerPolicy="no-referrer"
                className={`${s.sceneImage} ${isActive ? s.sceneImageActive : ''} ${
                  isActive ? panClassFor(scene.panDirection) : ''
                } ${!isPlaying ? s.panPaused : ''}`}
              />
            );
          })}
          <MotionCanvasStage
            mood={sample.mood}
            active={isPlaying || !hasStarted}
            motionEnabled={motionEnabled}
            intensity="cinematic"
          />
        </div>

        <div className={s.vignette} aria-hidden="true" />

        <div className={s.topBar}>
          <div className={s.topMeta}>
            <span className={s.sampleLabel}>
              {t('Video mẫu TaleBean StoryMotion', 'TaleBean StoryMotion sample')}
            </span>
            <p className={s.filmTitle}>
              {lang === 'en' ? sample.titleEn : sample.titleVi}
            </p>
          </div>
          <span className={s.topRightMeta}>
            <span>{lang === 'en' ? sample.ageEn : sample.ageVi}</span>
            <span aria-hidden="true">·</span>
            <span>{sample.durationLabel}</span>
          </span>
        </div>

        {!hasStarted && (
          <button
            type="button"
            className={s.posterOverlay}
            onClick={handlePosterStart}
            aria-label={t('Phát đoạn video mẫu kèm âm thanh', 'Play sample story with sound')}
          >
            <span className={s.playCircle} aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="7 4 21 12 7 20 7 4" />
              </svg>
            </span>
            <span className={s.posterHint}>
              {t(
                'Nhấn để xem và nghe đoạn kể chuyện mẫu',
                'Tap to watch and listen to this story sample'
              )}
            </span>
          </button>
        )}

        {hasStarted && subtitlesOn && activeScene && (
          <div className={s.subtitleBox} aria-live="polite">
            <p className={s.subtitleText}>
              {lang === 'en' ? activeScene.subtitleEn : activeScene.subtitleVi}
            </p>
          </div>
        )}

        <div className={s.controlsBar}>
          <div className={s.scrubberWrap}>
            <input
              type="range"
              min={0}
              max={totalSec}
              step={0.1}
              value={Math.min(currentTime, totalSec)}
              onChange={e => {
                setHasStarted(true);
                stopStorySpeech();
                lastSpokenSceneRef.current = null;
                setCurrentTime(Number(e.target.value));
              }}
              aria-label={t('Thanh tiến trình video mẫu', 'Sample video timeline')}
              className={s.scrubber}
              style={{
                '--scrubber-pct': `${
                  totalSec > 0 ? Math.min(100, Math.max(0, (currentTime / totalSec) * 100)) : 0
                }%`,
              } as CSSProperties}
            />
            <span className={s.timeReadout}>
              {formatClock(currentTime)} / {formatClock(totalSec)}
            </span>
          </div>

          <div className={s.controlsRow}>
            <div className={s.controlsLeft}>
              <button
                type="button"
                className={s.ctrlBtn}
                onClick={handlePlayPause}
                aria-label={isPlaying ? t('Tạm dừng', 'Pause') : t('Phát', 'Play')}
              >
                {isPlaying ? (
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                  </svg>
                ) : (
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <polygon points="6 4 20 12 6 20 6 4" />
                  </svg>
                )}
                <span>{isPlaying ? t('Tạm dừng', 'Pause') : t('Phát', 'Play')}</span>
              </button>

              <button
                type="button"
                className={s.ctrlBtn}
                onClick={handleReplay}
                aria-label={t('Xem lại từ đầu', 'Replay from beginning')}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                <span className={s.ctrlLabelHideMobile}>{t('Xem lại', 'Replay')}</span>
              </button>

              <button
                type="button"
                className={`${s.ctrlBtn} ${soundOn ? s.ctrlBtnActive : ''}`}
                onClick={handleToggleSound}
                aria-pressed={soundOn}
                aria-label={soundOn ? t('Tắt âm thanh', 'Mute audio') : t('Bật âm thanh', 'Unmute audio')}
              >
                {soundOn ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                    <path d="M19 5a9 9 0 0 1 0 14" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </svg>
                )}
                <span>{soundOn ? t('Âm thanh: Bật', 'Sound on') : t('Bật tiếng', 'Unmute')}</span>
              </button>
            </div>

            <div className={s.controlsRight}>
              <button
                type="button"
                className={`${s.ctrlBtn} ${subtitlesOn ? s.ctrlBtnActive : ''}`}
                onClick={() => setSubtitlesOn(v => !v)}
                aria-pressed={subtitlesOn}
              >
                {t('Phụ đề', 'Captions')}
              </button>

              <button
                type="button"
                className={`${s.ctrlBtn} ${!motionEnabled ? s.ctrlBtnActive : ''}`}
                onClick={onToggleMotion}
                aria-pressed={!motionEnabled}
              >
                <span className={s.ctrlLabelHideMobile}>
                  {motionEnabled ? t('Giảm chuyển động', 'Reduce motion') : t('Bật chuyển động', 'Enable motion')}
                </span>
                {!motionEnabled && <span aria-hidden="true">✓</span>}
              </button>

              <button
                type="button"
                className={s.ctrlBtn}
                onClick={handleFullscreen}
                aria-label={isFullscreen ? t('Thoát toàn màn hình', 'Exit fullscreen') : t('Toàn màn hình', 'Fullscreen')}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
