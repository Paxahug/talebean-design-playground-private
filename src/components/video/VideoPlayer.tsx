import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import type { StoryMotionTheme } from '@/content/storymotion-content';
import { getVideoCopy } from '@/content/storymotion-content';
import { useLanguage } from '@/i18n/LanguageContext';
import { MotionCanvasStage } from './MotionCanvasStage';
import s from './VideoPlayer.module.css';

interface VideoPlayerProps {
  theme: StoryMotionTheme;
  motionEnabled: boolean;
  onToggleMotion?: () => void;
  autoStartToken?: number;
  surface?: 'dark' | 'light';
  showSceneSelector?: boolean;
  trailerMode?: boolean;
}

const SPEEDS = [0.75, 1, 1.25] as const;

function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const r = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function VideoPlayer({
  theme,
  motionEnabled,
  onToggleMotion,
  autoStartToken,
  surface = 'dark',
  showSceneSelector = true,
  trailerMode = false,
}: VideoPlayerProps) {
  const { lang, t } = useLanguage();
  const stageRef = useRef<HTMLDivElement | null>(null);

  const scenes = useMemo(
    () => (trailerMode ? theme.scenes.slice(0, 2) : theme.scenes),
    [theme.scenes, trailerMode]
  );

  const sceneOffsets = useMemo(() => {
    let cursor = 0;
    return scenes.map(sc => {
      const dur = trailerMode ? Math.min(8, sc.durationSec) : sc.durationSec;
      const start = cursor;
      cursor += dur;
      return { ...sc, start, end: cursor, dur };
    });
  }, [scenes, trailerMode]);

  const totalSec = sceneOffsets[sceneOffsets.length - 1]?.end ?? 30;

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [subtitlesOn, setSubtitlesOn] = useState(true);
  const [speedIdx, setSpeedIdx] = useState<number>(1);
  // Strictly no autoplay sound: start muted until user explicitly adjusts volume
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.75);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const speed = SPEEDS[speedIdx];

  // Reset when story theme or trailerMode changes
  useEffect(() => {
    setCurrentTime(0);
    setIsPlaying(false);
    setHasStarted(false);
  }, [theme.id, trailerMode]);

  // Allow parent button ("Xem một câu chuyện mẫu") to begin preview on user click
  useEffect(() => {
    if (!autoStartToken) return;
    setHasStarted(true);
    setIsPlaying(true);
    if (currentTime >= totalSec - 0.5) {
      setCurrentTime(0);
    }
  }, [autoStartToken]);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentTime(prev => {
        const next = prev + 0.1 * speed;
        if (next >= totalSec) {
          setIsPlaying(false);
          return totalSec;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [isPlaying, speed, totalSec]);

  // Fullscreen listener
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const activeSceneIndex = useMemo(() => {
    const idx = sceneOffsets.findIndex(sc => currentTime < sc.end);
    return idx === -1 ? sceneOffsets.length - 1 : idx;
  }, [currentTime, sceneOffsets]);

  const activeScene = sceneOffsets[activeSceneIndex] ?? sceneOffsets[0];

  function handlePlayPause() {
    if (!hasStarted) setHasStarted(true);
    if (currentTime >= totalSec - 0.2) {
      setCurrentTime(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying(p => !p);
  }

  function handleReplay() {
    setHasStarted(true);
    setCurrentTime(0);
    setIsPlaying(true);
  }

  function handleSelectScene(index: number) {
    const target = sceneOffsets[index];
    if (!target) return;
    setHasStarted(true);
    setCurrentTime(target.start + 0.05);
    setIsPlaying(true);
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

  const panClassFor = (dir: string) => {
    if (!motionEnabled) return '';
    if (dir === 'pan-right') return s.panRight;
    if (dir === 'pan-left') return s.panLeft;
    if (dir === 'drift-up') return s.panDriftUp;
    return s.panZoomIn;
  };

  return (
    <div className={s.playerShell} data-tb-component-id="VideoPlayer">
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
            mood={theme.mood}
            active={isPlaying || !hasStarted}
            motionEnabled={motionEnabled}
            intensity="cinematic"
          />
        </div>

        <div className={s.vignette} aria-hidden="true" />

        <div className={s.topBar}>
          <div className={s.topMeta}>
            <span className={s.previewTag}>
              {trailerMode
                ? t('Trailer xem trước minh họa', 'Illustrated trailer preview')
                : getVideoCopy('video.preview.badge', lang)}
            </span>
            <p className={s.filmTitle}>{lang === 'en' ? theme.titleEn : theme.titleVi}</p>
          </div>
          <span className={s.topRightMeta}>
            <span>{lang === 'en' ? theme.ageEn : theme.ageVi}</span>
            <span aria-hidden="true">·</span>
            <span>{trailerMode ? '00:16' : theme.durationLabel}</span>
          </span>
        </div>

        {!hasStarted && (
          <button
            type="button"
            className={s.posterOverlay}
            onClick={handlePlayPause}
            aria-label={t('Phát bản xem trước câu chuyện', 'Play story motion preview')}
          >
            <span className={s.playCircle} aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="7 4 21 12 7 20 7 4" />
              </svg>
            </span>
            <span className={s.posterHint}>
              {t('Nhấn để xem chuyển động minh họa (không tự phát tiếng)', 'Tap to play motion preview (silent by default)')}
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
                setCurrentTime(Number(e.target.value));
              }}
              aria-label={t('Thanh tiến trình video', 'Video progress')}
              className={s.scrubber}
              style={{
                '--scrubber-pct': `${totalSec > 0 ? Math.min(100, Math.max(0, (currentTime / totalSec) * 100)) : 0}%`,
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
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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
                title={t('Xem lại', 'Replay')}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                <span>{t('Xem lại', 'Replay')}</span>
              </button>

              <div className={s.volumeGroup}>
                <button
                  type="button"
                  className={`${s.ctrlBtn} ${!muted ? s.ctrlBtnActive : ''}`}
                  onClick={() => setMuted(m => !m)}
                  aria-label={muted ? t('Bật âm lượng mô phỏng', 'Unmute audio preview') : t('Tắt tiếng', 'Mute')}
                  title={muted ? t('Đang tắt tiếng', 'Muted') : t('Âm lượng minh họa', 'Preview audio level')}
                >
                  {muted ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                      <path d="M19 5a9 9 0 0 1 0 14" />
                    </svg>
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  onChange={e => {
                    const v = Number(e.target.value);
                    setVolume(v);
                    setMuted(v === 0);
                  }}
                  aria-label={t('Mức âm lượng minh họa', 'Preview volume level')}
                  className={s.volumeSlider}
                  style={{
                    '--vol-pct': `${(muted ? 0 : volume) * 100}%`,
                  } as CSSProperties}
                />
              </div>
            </div>

            <div className={s.controlsRight}>
              <button
                type="button"
                className={`${s.ctrlBtn} ${subtitlesOn ? s.ctrlBtnActive : ''}`}
                onClick={() => setSubtitlesOn(v => !v)}
                aria-pressed={subtitlesOn}
              >
                {t('Phụ đề', 'CC')}
              </button>

              <button
                type="button"
                className={s.ctrlBtn}
                onClick={() => setSpeedIdx(i => (i + 1) % SPEEDS.length)}
                aria-label={t('Thay đổi tốc độ phát', 'Change playback speed')}
              >
                {speed}x
              </button>

              {onToggleMotion && (
                <button
                  type="button"
                  className={`${s.ctrlBtn} ${!motionEnabled ? s.ctrlBtnActive : ''}`}
                  onClick={onToggleMotion}
                  aria-pressed={!motionEnabled}
                >
                  {motionEnabled ? t('Tắt hiệu ứng', 'Reduce motion') : t('Bật hiệu ứng', 'Enable motion')}
                </button>
              )}

              <button
                type="button"
                className={s.ctrlBtn}
                onClick={handleFullscreen}
                aria-label={isFullscreen ? t('Thoát toàn màn hình', 'Exit fullscreen') : t('Toàn màn hình', 'Fullscreen')}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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

      {showSceneSelector && sceneOffsets.length > 1 && (
        <div
          className={s.sceneStrip}
          role="group"
          aria-label={t('Chọn phân cảnh minh họa', 'Choose story scene')}
        >
          {sceneOffsets.map((scene, idx) => {
            const active = idx === activeSceneIndex;
            return (
              <button
                key={scene.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectScene(idx)}
                className={`${s.sceneBtn} ${surface === 'light' ? s.sceneBtnLight : ''} ${
                  active ? s.sceneBtnActive : ''
                }`}
              >
                <img
                  src={scene.image}
                  alt=""
                  width={52}
                  height={36}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={s.sceneThumb}
                />
                <span className={s.sceneLabel}>
                  {lang === 'en' ? scene.labelEn : scene.labelVi}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
