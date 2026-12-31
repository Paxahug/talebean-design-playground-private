import { useEffect, useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { getVideoCopy } from '@/content/storymotion-content';
import s from './StoryMotionSections.module.css';

type VoiceMode = 'talebean' | 'parent-message' | 'parent-full';

const BASE_BARS = [24, 42, 30, 58, 72, 46, 80, 62, 38, 68, 86, 54, 40, 76, 64, 48, 82, 58, 36, 70, 52, 44, 66, 34];

function formatSec(sec: number): string {
  const whole = Math.floor(sec);
  return `00:${String(whole).padStart(2, '0')}`;
}

export function NarrationPreview() {
  const { lang, t } = useLanguage();
  const [mode, setMode] = useState<VoiceMode>('parent-message');
  const [isSimRecording, setIsSimRecording] = useState(false);
  const [isSimPlaying, setIsSimPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [recordedSec, setRecordedSec] = useState(14);
  const [tick, setTick] = useState(0);
  const [openingNote, setOpeningNote] = useState(
    'Chúc Mây yêu của ba mẹ một buổi tối thật dịu dàng và nhiều điều kỳ diệu.'
  );
  const [closingNote, setClosingNote] = useState(
    'Dù con lớn lên thế nào, ba mẹ vẫn luôn ở ngay cạnh bên để nghe con kể chuyện.'
  );

  // Sync default sample notes when language switches (only if user hasn't customized)
  useEffect(() => {
    if (lang === 'en') {
      setOpeningNote(prev =>
        prev.startsWith('Chúc Mây')
          ? 'Sweet dreams to our little May — may tonight’s story fill your heart with wonder.'
          : prev
      );
      setClosingNote(prev =>
        prev.startsWith('Dù con lớn')
          ? 'No matter how tall you grow, mom and dad will always be right beside you.'
          : prev
      );
    } else {
      setOpeningNote(prev =>
        prev.startsWith('Sweet dreams')
          ? 'Chúc Mây yêu của ba mẹ một buổi tối thật dịu dàng và nhiều điều kỳ diệu.'
          : prev
      );
      setClosingNote(prev =>
        prev.startsWith('No matter')
          ? 'Dù con lớn lên thế nào, ba mẹ vẫn luôn ở ngay cạnh bên để nghe con kể chuyện.'
          : prev
      );
    }
  }, [lang]);

  // Simulated waveform timer — strictly client-side, ZERO microphone API
  useEffect(() => {
    if (!isSimRecording && !isSimPlaying) return;
    const id = window.setInterval(() => {
      setTick(c => c + 1);
      setElapsedSec(prev => {
        const limit = isSimRecording ? 30 : Math.max(8, recordedSec);
        if (prev + 0.25 >= limit) {
          if (isSimRecording) {
            setRecordedSec(Math.round(limit));
            setIsSimRecording(false);
          } else {
            setIsSimPlaying(false);
          }
          return 0;
        }
        return prev + 0.25;
      });
    }, 250);
    return () => window.clearInterval(id);
  }, [isSimRecording, isSimPlaying, recordedSec]);

  function handleRecordToggle() {
    if (isSimRecording) {
      setRecordedSec(Math.max(5, Math.round(elapsedSec)));
      setIsSimRecording(false);
      setElapsedSec(0);
    } else {
      setIsSimPlaying(false);
      setElapsedSec(0);
      setIsSimRecording(true);
    }
  }

  function handlePlaybackToggle() {
    if (isSimPlaying) {
      setIsSimPlaying(false);
    } else {
      setIsSimRecording(false);
      setElapsedSec(0);
      setIsSimPlaying(true);
    }
  }

  const modeOptions: Array<{
    id: VoiceMode;
    titleVi: string;
    titleEn: string;
    descVi: string;
    descEn: string;
    sampleDur: string;
  }> = [
    {
      id: 'talebean',
      titleVi: '1. Giọng kể TaleBean',
      titleEn: '1. TaleBean Storyteller Voice',
      descVi: 'Giọng đọc ấm áp, chậm rãi chuẩn nhịp kể chuyện trước giờ đi ngủ.',
      descEn: 'Gentle, calm bedtime narration crafted for young listeners.',
      sampleDur: '02:15',
    },
    {
      id: 'parent-message',
      titleVi: '2. Thêm lời nhắn của ba mẹ',
      titleEn: '2. Add Mom & Dad’s Voice Notes',
      descVi: 'Lời chúc mở đầu và lời yêu thương cuối phim bằng chính giọng gia đình, kết hợp giọng kể TaleBean.',
      descEn: 'Opening and closing dedications in your own voice paired with TaleBean narration.',
      sampleDur: '02:35',
    },
    {
      id: 'parent-full',
      titleVi: '3. Ba mẹ tự kể câu chuyện',
      titleEn: '3. Parents Narrate the Full Story',
      descVi: 'Cả bộ phim vang lên bằng giọng kể thân thuộc của ba mẹ hoặc ông bà để con lưu giữ mãi.',
      descEn: 'The entire film told in mom, dad, or grandparents’ familiar voice as a lasting heirloom.',
      sampleDur: '02:45',
    },
  ];

  const activeModeObj = modeOptions.find(m => m.id === mode) ?? modeOptions[1];
  const progressRatio = isSimPlaying ? elapsedSec / Math.max(8, recordedSec) : 0;
  const activePreviewText =
    mode === 'talebean'
      ? t(
          '“Giữa làn nước xanh biếc, bong bóng ánh vàng khẽ nâng bé Mây lướt đi cùng cô cá đuối hiền hòa...”',
          '“Through tranquil midnight-blue waters, a warm golden bubble lifts Little May beside the gentle manta ray...”'
        )
      : progressRatio > 0.55
        ? `“${closingNote}”`
        : `“${openingNote}”`;

  return (
    <section
      id="narration-preview"
      data-tb-component-id="NarrationPreview"
      className={s.creamBand}
      aria-labelledby="narration-heading"
    >
      <div className={s.wrap}>
        <div className={s.sectionHeader}>
          <p className={s.eyebrowLight} data-tb-content-id="video.narration.eyebrow">
            {getVideoCopy('video.narration.eyebrow', lang)}
          </p>
          <h2 id="narration-heading" className={s.sectionHeadingLight} data-tb-content-id="video.narration.title">
            {getVideoCopy('video.narration.title', lang)}
          </h2>
          <p className={s.sectionLeadLight} data-tb-content-id="video.narration.description">
            {getVideoCopy('video.narration.description', lang)}
          </p>
        </div>

        <div className={s.narrationGrid}>
          <div className={s.voiceModes} role="radiogroup" aria-label={t('Chọn phương án giọng kể', 'Select narration option')}>
            {modeOptions.map(opt => {
              const active = mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => {
                    setMode(opt.id);
                    setIsSimRecording(false);
                    setIsSimPlaying(false);
                    setElapsedSec(0);
                  }}
                  className={`${s.voiceModeBtn} ${active ? s.voiceModeBtnActive : ''}`}
                >
                  <span className={s.voiceModeTitle}>
                    {lang === 'en' ? opt.titleEn : opt.titleVi}
                  </span>
                  <span className={s.voiceModeDesc}>
                    {lang === 'en' ? opt.descEn : opt.descVi}
                  </span>
                </button>
              );
            })}
          </div>

          <div className={s.studioPanel}>
            <div className={s.studioTopLine}>
              <span className={s.studioModeLabel}>
                {lang === 'en' ? activeModeObj.titleEn : activeModeObj.titleVi}
              </span>
              <span className={s.studioDuration}>
                {isSimRecording
                  ? `${t('Đang mô phỏng thu', 'Simulated rec')} · ${formatSec(elapsedSec)}`
                  : isSimPlaying
                    ? `${formatSec(elapsedSec)} / ${formatSec(recordedSec)}`
                    : `${t('Thời lượng dự kiến', 'Estimated duration')}: ${activeModeObj.sampleDur}`}
              </span>
            </div>

            {/* Simulated Audio Waveform */}
            <div className={s.waveformBox} aria-hidden="true">
              {BASE_BARS.map((baseH, idx) => {
                const animated = isSimRecording || isSimPlaying;
                const offset = animated ? Math.sin(tick * 0.9 + idx * 0.6) * 26 : 0;
                const h = Math.max(14, Math.min(92, baseH + offset));
                const lit =
                  isSimRecording ||
                  (isSimPlaying && idx / BASE_BARS.length <= progressRatio);
                return (
                  <span
                    key={idx}
                    className={`${s.waveBar} ${lit ? s.waveBarActive : ''}`}
                    style={{ height: `${h}%` }}
                  />
                );
              })}
            </div>

            <div className={s.studioControls}>
              {mode !== 'talebean' && (
                <button
                  type="button"
                  className={s.goldBtn}
                  onClick={handleRecordToggle}
                >
                  {isSimRecording
                    ? t('Dừng mô phỏng thu âm', 'Stop simulated recording')
                    : t('Thử nút thu âm (mô phỏng)', 'Try record button (simulated)')}
                </button>
              )}

              <button
                type="button"
                className={mode === 'talebean' ? s.goldBtn : s.ghostDarkBtn}
                onClick={handlePlaybackToggle}
              >
                {isSimPlaying
                  ? t('Tạm dừng nghe lại', 'Pause preview')
                  : t('Nghe lại bản mô phỏng', 'Preview playback')}
              </button>
            </div>

            {mode !== 'talebean' && (
              <div className={s.messageFields}>
                <div className={s.messageField}>
                  <label htmlFor="sm-opening-note">
                    {t('Lời nhắn mở đầu (hiển thị đầu phim)', 'Opening message (shown at film start)')}
                  </label>
                  <input
                    id="sm-opening-note"
                    type="text"
                    maxLength={140}
                    value={openingNote}
                    onChange={e => setOpeningNote(e.target.value)}
                  />
                </div>
                <div className={s.messageField}>
                  <label htmlFor="sm-closing-note">
                    {t('Lời nhắn kết thúc (lời chúc cuối phim)', 'Closing message (end-of-film wish)')}
                  </label>
                  <input
                    id="sm-closing-note"
                    type="text"
                    maxLength={140}
                    value={closingNote}
                    onChange={e => setClosingNote(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div className={s.studioActiveLine} aria-live="polite">
              {activePreviewText}
            </div>

            <p className={s.studioDisclaimer} data-tb-content-id="video.narration.disclaimer">
              {getVideoCopy('video.narration.disclaimer', lang)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
