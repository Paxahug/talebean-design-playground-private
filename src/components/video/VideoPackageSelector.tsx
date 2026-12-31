import { useState } from 'react';
import { Link } from '@/adapters/router';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  STORYMOTION_CANDIDATE_PACKAGES,
  getVideoCopy,
  type StoryMotionCandidatePackage,
} from '@/content/storymotion-content';
import s from './StoryMotionSections.module.css';

export function VideoPackageSelector() {
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<StoryMotionCandidatePackage['id']>('storymotion-plus');

  const selectedPkg =
    STORYMOTION_CANDIDATE_PACKAGES.find(p => p.id === selectedId) ??
    STORYMOTION_CANDIDATE_PACKAGES[1];

  return (
    <section
      id="video-packages"
      data-tb-component-id="VideoPackageSelector"
      className={s.darkBand}
      aria-labelledby="video-packages-heading"
    >
      <div className={s.wrap}>
        <div className={s.sectionHeader}>
          <p className={s.eyebrowDark} data-tb-content-id="video.packages.eyebrow">
            {getVideoCopy('video.packages.eyebrow', lang)}
          </p>
          <h2 id="video-packages-heading" className={s.sectionHeadingDark} data-tb-content-id="video.packages.title">
            {getVideoCopy('video.packages.title', lang)}
          </h2>
          <p className={s.sectionLeadDark} data-tb-content-id="video.packages.subtitle">
            {getVideoCopy('video.packages.subtitle', lang)}
          </p>
        </div>

        <div className={s.packagesGrid}>
          {STORYMOTION_CANDIDATE_PACKAGES.map(pkg => {
            const isSelected = selectedId === pkg.id;
            const features = lang === 'en' ? pkg.featuresEn : pkg.featuresVi;
            const badge = lang === 'en' ? pkg.badgeEn : pkg.badgeVi;

            return (
              <article
                key={pkg.id}
                className={`${s.packageCard} ${pkg.highlighted ? s.packageCardFeatured : ''} ${
                  isSelected ? s.packageCardSelected : ''
                }`}
              >
                <div className={s.packageHead}>
                  <div className={s.packageMetaLine}>
                    <h3 className={s.packageEditionName}>{pkg.name}</h3>
                    {badge && <span className={s.packageBadgeText}>{badge}</span>}
                  </div>

                  <div className={s.packagePriceRow}>
                    <span className={s.packagePrice}>
                      {lang === 'en' ? pkg.candidatePriceEn : pkg.candidatePriceVi}
                    </span>
                    <span className={s.packagePriceUnit}>
                      {t('giá ứng viên', 'candidate add-on')}
                    </span>
                  </div>

                  <p className={s.packageTagline}>
                    {lang === 'en' ? pkg.taglineEn : pkg.taglineVi}
                  </p>

                  <ul className={s.packageFeatures}>
                    {features.map(feat => (
                      <li key={feat}>
                        <svg
                          className={s.checkMark}
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedId(pkg.id)}
                  aria-pressed={isSelected}
                  className={`${s.packageActionBtn} ${
                    pkg.highlighted ? s.packageActionBtnFeatured : ''
                  }`}
                >
                  {isSelected
                    ? t('Đang xem cấu hình này', 'Currently viewing this edition')
                    : pkg.comingSoon
                      ? t('Xem chi tiết sắp ra mắt', 'Preview upcoming edition')
                      : t('Chọn để so sánh trải nghiệm', 'Select to compare')}
                </button>
              </article>
            );
          })}
        </div>

        <div className={s.selectionStatusBar} aria-live="polite">
          <p>
            <strong>{selectedPkg.name}</strong> ({lang === 'en' ? selectedPkg.candidatePriceEn : selectedPkg.candidatePriceVi}) —{' '}
            {selectedPkg.comingSoon
              ? t(
                  'Phiên bản đang phát triển thử nghiệm, chưa mở nhận thanh toán.',
                  'Edition is in prototype preview — checkout is not enabled.'
                )
              : t(
                  'Đang chọn ở chế độ xem trước thử nghiệm (chưa bật thanh toán). Bạn có thể tạo thử sách trước tại TaleBean.',
                  'Selected in prototype preview mode (checkout disabled). You can start designing your child’s book anytime.'
                )}
          </p>
          <Link href="/create" className={s.goldBtn}>
            {t('Tạo thử sách cho bé', 'Try creating a book')}
          </Link>
        </div>

        <p className={s.prototypeFooterNote} data-tb-content-id="video.packages.prototypeNote">
          {getVideoCopy('video.packages.prototypeNote', lang)}
        </p>
      </div>
    </section>
  );
}
