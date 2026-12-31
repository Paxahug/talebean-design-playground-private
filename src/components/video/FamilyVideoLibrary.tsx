import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  STORYMOTION_ASSETS,
  STORYMOTION_THEMES,
  getVideoCopy,
} from '@/content/storymotion-content';
import { VideoPlayer } from './VideoPlayer';
import s from './StoryMotionSections.module.css';

interface FamilyVideoLibraryProps {
  motionEnabled: boolean;
  onToggleMotion: () => void;
}

type LibraryMode = 'watch-video' | 'watch-trailer' | 'read-book' | 'listen-audio' | 'pdf' | 'mp4';

const SAMPLE_SPREADS = [
  {
    page: '01 – 02',
    image: STORYMOTION_ASSETS.oceanHeroArt,
    titleVi: 'Cánh cổng rạn san hô',
    titleEn: 'The Coral Reef Gate',
    textVi:
      'Tối hôm ấy, khi đèn ngủ tỏa ánh sáng vàng êm, bé Mây khẽ chạm vào vỏ ốc nhỏ và thấy cả đại dương dịu dàng mở ra trước mắt.',
    textEn:
      'That evening, as the warm bedside lamp glowed, Little May touched the seashell and watched a tranquil ocean unfold.',
  },
  {
    page: '03 – 04',
    image: STORYMOTION_ASSETS.tinaOceanArt,
    titleVi: 'Những chú sứa mang đèn',
    titleEn: 'Lantern Jellyfish Bay',
    textVi:
      'Giữa làn nước trong xanh, những chú sứa nhỏ tỏa ánh vàng ấm áp dẫn lối bé Mây đi tìm khúc hát ru của biển cả.',
    textEn:
      'Through serene blue waters, glowing jellyfish floated like warm lanterns guiding Little May toward the ocean’s lullaby.',
  },
  {
    page: '05 – 06',
    image: STORYMOTION_ASSETS.oceanHeroArt,
    titleVi: 'Trở về vòng tay ba mẹ',
    titleEn: 'Home in Warm Arms',
    textVi:
      'Khi chuyến phiêu lưu khép lại, đại dương khẽ chúc bé Mây ngủ ngon — hẹn gặp lại con trong trang sách ngày mai.',
    textEn:
      'As the journey gently closed, the ocean whispered goodnight—ready to welcome Little May again tomorrow.',
  },
];

export function FamilyVideoLibrary({
  motionEnabled,
  onToggleMotion,
}: FamilyVideoLibraryProps) {
  const { lang, t } = useLanguage();
  const [activeMode, setActiveMode] = useState<LibraryMode>('watch-video');
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [audioPlaying, setAudioPlaying] = useState(false);

  const sampleFilm = STORYMOTION_THEMES[0];
  const currentSpread = SAMPLE_SPREADS[spreadIdx];

  const formatButtons: Array<{
    id: LibraryMode;
    labelVi: string;
    labelEn: string;
    stateVi: string;
    stateEn: string;
    available: boolean;
  }> = [
    {
      id: 'read-book',
      labelVi: 'Đọc sách',
      labelEn: 'Read book',
      stateVi: '3 trang mẫu',
      stateEn: '3 sample spreads',
      available: true,
    },
    {
      id: 'listen-audio',
      labelVi: 'Nghe kể chuyện',
      labelEn: 'Listen to narration',
      stateVi: 'Kịch bản đọc mẫu',
      stateEn: 'Narrated preview',
      available: true,
    },
    {
      id: 'watch-video',
      labelVi: 'Xem video',
      labelEn: 'Watch video',
      stateVi: 'Bản xem trước 16:9',
      stateEn: '16:9 preview',
      available: true,
    },
    {
      id: 'watch-trailer',
      labelVi: 'Xem trailer',
      labelEn: 'Watch trailer',
      stateVi: 'Bản rút gọn 16 giây',
      stateEn: '16s highlight',
      available: true,
    },
    {
      id: 'pdf',
      labelVi: 'Tải PDF',
      labelEn: 'Download PDF',
      stateVi: 'Mở khi có đơn thật',
      stateEn: 'Available with live order',
      available: false,
    },
    {
      id: 'mp4',
      labelVi: 'Tải MP4',
      labelEn: 'Download MP4',
      stateVi: 'Mở khi hoàn tất xuất phim',
      stateEn: 'Available after final export',
      available: false,
    },
  ];

  return (
    <section
      id="family-library"
      data-tb-component-id="FamilyVideoLibrary"
      className={s.warmPaperBand}
      aria-labelledby="family-library-heading"
    >
      <div className={s.wrap}>
        <div className={s.sectionHeader}>
          <p className={s.eyebrowLight} data-tb-content-id="video.library.eyebrow">
            {getVideoCopy('video.library.eyebrow', lang)}
          </p>
          <h2 id="family-library-heading" className={s.sectionHeadingLight} data-tb-content-id="video.library.title">
            {getVideoCopy('video.library.title', lang)}
          </h2>
          <p className={s.sectionLeadLight} data-tb-content-id="video.library.subtitle">
            {getVideoCopy('video.library.subtitle', lang)}
          </p>
        </div>

        <div className={s.libraryShell}>
          <aside className={s.librarySidebar}>
            <div className={s.libraryBookSummary}>
              <img
                src={STORYMOTION_ASSETS.characterSketchArt}
                alt={t('Nhân vật hư cấu bé Mây (tranh minh họa)', 'Fictional illustrated character Little May')}
                referrerPolicy="no-referrer"
                className={s.libraryChildAvatar}
              />
              <div>
                <h3 className={s.libraryBookTitle}>
                  {lang === 'en' ? sampleFilm.titleEn : sampleFilm.titleVi}
                </h3>
                <div className={s.libraryMetaLine}>
                  <span>{t('Ngày tạo mẫu: 18/05/2026', 'Sample date: May 18, 2026')}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t('Thư viện riêng tư (mẫu)', 'Private family preview')}</span>
                </div>
              </div>
            </div>

            <div className={s.progressBlock}>
              <div className={s.progressTop}>
                <span>{t('Tiến độ đọc & xem cùng con', 'Family reading & viewing progress')}</span>
                <span>68%</span>
              </div>
              <div className={s.progressTrack}>
                <div className={s.progressFill} style={{ width: '68%' }} />
              </div>
            </div>

            <div
              className={s.formatList}
              role="tablist"
              aria-label={t('Định dạng đi kèm cuốn sách', 'Companion book formats')}
            >
              {formatButtons.map((btn, idx) => {
                const active = activeMode === btn.id;
                return (
                  <button
                    key={btn.id}
                    id={`family-lib-tab-${btn.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="family-lib-tabpanel"
                    tabIndex={active ? 0 : -1}
                    onKeyDown={e => {
                      let nextIdx: number | null = null;
                      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                        nextIdx = (idx + 1) % formatButtons.length;
                      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                        nextIdx = (idx - 1 + formatButtons.length) % formatButtons.length;
                      } else if (e.key === 'Home') {
                        nextIdx = 0;
                      } else if (e.key === 'End') {
                        nextIdx = formatButtons.length - 1;
                      }
                      if (nextIdx === null) return;
                      e.preventDefault();
                      const nextBtn = formatButtons[nextIdx];
                      setActiveMode(nextBtn.id);
                      if (nextBtn.id !== 'listen-audio') setAudioPlaying(false);
                      document.getElementById(`family-lib-tab-${nextBtn.id}`)?.focus();
                    }}
                    onClick={() => {
                      setActiveMode(btn.id);
                      if (btn.id !== 'listen-audio') setAudioPlaying(false);
                    }}
                    className={`${s.formatBtn} ${active ? s.formatBtnActive : ''} ${
                      !btn.available && !active ? s.formatBtnMuted : ''
                    }`}
                  >
                    <span>{lang === 'en' ? btn.labelEn : btn.labelVi}</span>
                    <span className={s.formatStateText}>
                      {lang === 'en' ? btn.stateEn : btn.stateVi}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          <div
            id="family-lib-tabpanel"
            role="tabpanel"
            aria-labelledby={`family-lib-tab-${activeMode}`}
            tabIndex={0}
            className={s.libraryStage}
          >
            {activeMode === 'watch-video' && (
              <VideoPlayer
                theme={sampleFilm}
                motionEnabled={motionEnabled}
                onToggleMotion={onToggleMotion}
                surface="light"
              />
            )}

            {activeMode === 'watch-trailer' && (
              <VideoPlayer
                theme={sampleFilm}
                motionEnabled={motionEnabled}
                onToggleMotion={onToggleMotion}
                surface="light"
                trailerMode={true}
              />
            )}

            {activeMode === 'read-book' && (
              <div className={s.readerPreviewCard}>
                <div className={s.readerSpread}>
                  <img
                    src={currentSpread.image}
                    alt={lang === 'en' ? currentSpread.titleEn : currentSpread.titleVi}
                    referrerPolicy="no-referrer"
                  />
                  <div className={s.readerSpreadText}>
                    <span className={s.studioModeLabel}>
                      {t(`Trang ${currentSpread.page} · Bản đọc mẫu`, `Pages ${currentSpread.page} · Sample spread`)}
                    </span>
                    <h4>{lang === 'en' ? currentSpread.titleEn : currentSpread.titleVi}</h4>
                    <p>{lang === 'en' ? currentSpread.textEn : currentSpread.textVi}</p>
                  </div>
                </div>
                <div className={s.readerNavRow}>
                  <button
                    type="button"
                    className={s.ghostDarkBtn}
                    onClick={() =>
                      setSpreadIdx(i => (i - 1 + SAMPLE_SPREADS.length) % SAMPLE_SPREADS.length)
                    }
                  >
                    ← {t('Trang trước', 'Previous')}
                  </button>
                  <span className={s.studioDuration}>
                    {spreadIdx + 1} / {SAMPLE_SPREADS.length}
                  </span>
                  <button
                    type="button"
                    className={s.goldBtn}
                    onClick={() => setSpreadIdx(i => (i + 1) % SAMPLE_SPREADS.length)}
                  >
                    {t('Lật trang tiếp', 'Next spread')} →
                  </button>
                </div>
              </div>
            )}

            {activeMode === 'listen-audio' && (
              <div className={s.readerPreviewCard}>
                <div className={s.studioTopLine}>
                  <span className={s.studioModeLabel}>
                    {t('Chế độ nghe kể chuyện (mô phỏng giao diện)', 'Story narration mode (UI preview)')}
                  </span>
                  <span className={s.studioDuration}>02:15</span>
                </div>
                <p className={s.studioActiveLine}>
                  {lang === 'en' ? currentSpread.textEn : currentSpread.textVi}
                </p>
                <div className={s.studioControls}>
                  <button
                    type="button"
                    className={s.goldBtn}
                    onClick={() => setAudioPlaying(p => !p)}
                  >
                    {audioPlaying
                      ? t('Tạm dừng mô phỏng', 'Pause preview')
                      : t('Chạy tiến độ nghe mẫu', 'Preview narration progress')}
                  </button>
                  <button
                    type="button"
                    className={s.ghostDarkBtn}
                    onClick={() => setSpreadIdx(i => (i + 1) % SAMPLE_SPREADS.length)}
                  >
                    {t('Chuyển đoạn kể tiếp', 'Next narration beat')}
                  </button>
                </div>
                <p className={s.studioDisclaimer}>
                  {t(
                    'Không tự phát tiếng trong bản mẫu trình duyệt. Khi có tệp thu âm hoàn chỉnh, ba mẹ có thể phát trực tiếp trên điện thoại hoặc loa phòng ngủ.',
                    'Silent in browser preview. With a completed book order, parents can play narration directly on mobile or smart speakers.'
                  )}
                </p>
              </div>
            )}

            {(activeMode === 'pdf' || activeMode === 'mp4') && (
              <div className={s.readerPreviewCard}>
                <span className={s.studioModeLabel}>
                  {activeMode === 'pdf'
                    ? t('Tải PDF 20 × 20 cm', 'Download 20 × 20 cm PDF')
                    : t('Tải tệp MP4 Full HD', 'Download Full HD MP4')}
                </span>
                <h4 style={{ margin: 0, fontFamily: "'Lora Variable', Georgia, serif", fontSize: 22, fontWeight: 500 }}>
                  {t('Chưa khả dụng ở bản xem trước giao diện', 'Unavailable in interface preview')}
                </h4>
                <p className={s.sectionLeadDark}>
                  {activeMode === 'pdf'
                    ? t(
                        'Chức năng tải file PDF thật chỉ kích hoạt sau khi ba mẹ hoàn thiện câu chuyện riêng của bé. Bạn có thể chuyển sang mục "Đọc sách" hoặc "Xem video" để trải nghiệm ngay bản mẫu.',
                        'Real PDF downloads unlock once your child’s personalized book is finalized. Switch to "Read book" or "Watch video" to explore the live preview.'
                      )
                    : t(
                        'Chức năng tải file MP4 thật chỉ kích hoạt sau khi xuất phim chính thức cho đơn hàng gia đình. Bạn có thể bấm "Xem video" hoặc "Xem trailer" để trải nghiệm trình phát StoryMotion.',
                        'Real MP4 downloads unlock once your family film is rendered. Switch to "Watch video" or "Watch trailer" to test the StoryMotion player.'
                      )}
                </p>
                <div>
                  <button
                    type="button"
                    className={s.goldBtn}
                    onClick={() => setActiveMode('watch-video')}
                  >
                    {t('Quay lại trình phát video mẫu', 'Return to sample video player')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
