import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { STORYMOTION_ASSETS, getVideoCopy } from '@/content/storymotion-content';
import { MotionCanvasStage } from './MotionCanvasStage';
import s from './StoryMotionSections.module.css';

interface BookToVideoQRProps {
  motionEnabled: boolean;
}

function IllustrativeQrGraphic() {
  // Purely decorative geometric QR pattern — encodes no real link or personal data
  return (
    <svg
      viewBox="0 0 64 64"
      width="64"
      height="64"
      fill="#171B46"
      role="img"
      aria-label="Mã QR minh họa"
    >
      {/* Top-left finder */}
      <rect x="4" y="4" width="18" height="18" rx="2" fill="none" stroke="#171B46" strokeWidth="3.5" />
      <rect x="9.5" y="9.5" width="7" height="7" rx="1" />
      {/* Top-right finder */}
      <rect x="42" y="4" width="18" height="18" rx="2" fill="none" stroke="#171B46" strokeWidth="3.5" />
      <rect x="47.5" y="9.5" width="7" height="7" rx="1" />
      {/* Bottom-left finder */}
      <rect x="4" y="42" width="18" height="18" rx="2" fill="none" stroke="#171B46" strokeWidth="3.5" />
      <rect x="9.5" y="47.5" width="7" height="7" rx="1" />
      {/* Decorative storybook modules */}
      <rect x="28" y="6" width="4" height="4" />
      <rect x="34" y="10" width="4" height="4" />
      <rect x="28" y="16" width="4" height="4" />
      <rect x="6" y="28" width="4" height="4" />
      <rect x="14" y="28" width="6" height="4" />
      <rect x="26" y="26" width="12" height="12" rx="3" fill="#FFD16A" />
      <circle cx="32" cy="32" r="2.6" fill="#171B46" />
      <rect x="44" y="28" width="4" height="6" />
      <rect x="52" y="28" width="6" height="4" />
      <rect x="28" y="44" width="4" height="4" />
      <rect x="36" y="44" width="6" height="4" />
      <rect x="46" y="42" width="4" height="6" />
      <rect x="54" y="46" width="4" height="4" />
      <rect x="28" y="54" width="8" height="4" />
      <rect x="42" y="54" width="6" height="4" />
      <rect x="52" y="54" width="6" height="4" />
    </svg>
  );
}

export function BookToVideoQR({ motionEnabled }: BookToVideoQRProps) {
  const { lang, t } = useLanguage();
  const [scanned, setScanned] = useState(false);

  return (
    <section
      id="book-to-video-qr"
      data-tb-component-id="BookToVideoQR"
      className={s.warmPaperBand}
      aria-labelledby="qr-heading"
    >
      <div className={s.wrap}>
        <div className={s.qrGrid}>
          <div className={s.qrVisualStage}>
            <div className={s.qrPhotoFrame}>
              <img
                src={STORYMOTION_ASSETS.bookToScreenPhoto}
                alt={t(
                  'Cuốn sách tranh TaleBean mở rộng đặt cạnh điện thoại đang chiếu khung cảnh đại dương tương ứng',
                  'Open printed TaleBean storybook placed beside a smartphone playing the matching ocean scene'
                )}
                loading="lazy"
                referrerPolicy="no-referrer"
              />

              <div
                className={`${s.qrFloatingPhone} ${scanned ? s.qrFloatingPhoneActive : ''}`}
                aria-live="polite"
              >
                <div className={s.qrPhoneScreen}>
                  <img
                    src={STORYMOTION_ASSETS.oceanHeroArt}
                    alt={t('Khung hình video đang phát trên điện thoại', 'Matching video scene playing on mobile')}
                    referrerPolicy="no-referrer"
                    className={scanned && motionEnabled ? s.pipelineMotionImg : undefined}
                  />
                  {scanned && (
                    <MotionCanvasStage
                      mood="ocean"
                      active={true}
                      motionEnabled={motionEnabled}
                      intensity="subtle"
                    />
                  )}
                </div>
                <div className={s.qrPhoneCaption}>
                  {scanned
                    ? getVideoCopy('video.qr.scanActive', lang)
                    : t('Sẵn sàng phát trên điện thoại / TV', 'Ready on phone or TV')}
                </div>
              </div>
            </div>
          </div>

          <div className={s.pipelineDetails}>
            <div>
              <p className={s.eyebrowLight} data-tb-content-id="video.qr.eyebrow">
                {getVideoCopy('video.qr.eyebrow', lang)}
              </p>
              <h2 id="qr-heading" className={s.sectionHeadingLight} data-tb-content-id="video.qr.title">
                {getVideoCopy('video.qr.title', lang)}
              </h2>
            </div>

            <p className={s.sectionLeadLight} data-tb-content-id="video.qr.description">
              {getVideoCopy('video.qr.description', lang)}
            </p>

            {/* Illustrative Back-Page QR Card */}
            <div className={s.qrBackPageCard}>
              <div className={s.qrSvgBox}>
                <IllustrativeQrGraphic />
              </div>
              <div className={s.qrBackPageText}>
                <strong>{t('Trang cuối cuốn sách · Mã QR minh họa', 'Book back page · Illustrative QR')}</strong>
                <span>{getVideoCopy('video.qr.note', lang)}</span>
              </div>
            </div>

            <div>
              <button
                type="button"
                className={s.navyBtn}
                onClick={() => setScanned(v => !v)}
              >
                {scanned
                  ? t('Tạm dừng mô phỏng quét mã', 'Pause scan simulation')
                  : getVideoCopy('video.qr.scanBtn', lang)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
