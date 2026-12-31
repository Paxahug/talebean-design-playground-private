import { useEffect, useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import type { StoryLibraryBook } from './storiesCatalog';
import s from './StoryReaderModal.module.css';

function ZoomIcon({ zoomed }: { zoomed: boolean }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
      <path d="M8 11h6" />
      {!zoomed && <path d="M11 8v6" />}
    </svg>
  );
}

export function StoryReaderModal({
  book,
  onClose,
  onPersonalize,
}: {
  book: StoryLibraryBook | null;
  onClose: () => void;
  onPersonalize: (book: StoryLibraryBook) => void;
}) {
  const { lang, t } = useLanguage();
  const [page, setPage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  // Reset to page 1 whenever a new book is opened
  useEffect(() => {
    if (!book) return;
    setPage(0);
    setZoomed(false);
    setLoadedSrc(null);

    // Preload all 4 spreads for zero-lag page flips
    const preloaded = book.spreads.map(sp => {
      const img = new Image();
      img.decoding = 'async';
      img.src = sp.image;
      return img;
    });
    return () => {
      preloaded.length = 0;
    };
  }, [book]);

  // Lock body scroll & wire keyboard navigation while open
  useEffect(() => {
    if (!book) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        setPage(p => Math.min(book.spreads.length - 1, p + 1));
      } else if (e.key === 'ArrowLeft') {
        setPage(p => Math.max(0, p - 1));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [book, onClose]);

  if (!book) return null;

  const total = book.spreads.length;
  const idx = Math.max(0, Math.min(total - 1, page));
  const spread = book.spreads[idx];
  const bookTitle = lang === 'en' ? book.titleEn : book.titleVi;
  const spreadTitle = lang === 'en' ? spread.titleEn : spread.titleVi;
  const spreadBody = lang === 'en' ? spread.textEn : spread.textVi;
  const isLastPage = idx === total - 1;
  const isImageReady = loadedSrc === spread.image;

  return (
    <div
      className={s.backdrop}
      role="presentation"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={s.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="story-reader-title"
        data-zoomed={zoomed ? 'true' : 'false'}
      >
        <div className={s.topBar}>
          <div className={s.topMeta}>
            <p className={s.previewStatus}>
              {t(`${total} trang xem thử`, `${total}-page preview`)} · {lang === 'en' ? book.metaEn : book.metaVi}
            </p>
            <h2 id="story-reader-title" className={s.bookTitle}>
              {bookTitle}
            </h2>
          </div>

          <div className={s.topControls}>
            <button
              type="button"
              className={s.zoomBtn}
              aria-pressed={zoomed}
              onClick={() => setZoomed(z => !z)}
              aria-label={
                zoomed
                  ? t('Thu gọn khung đọc', 'Exit zoom reading mode')
                  : t('Phóng to chữ và tranh', 'Zoom artwork and text')
              }
            >
              <ZoomIcon zoomed={zoomed} />
              <span className={s.zoomBtnText}>
                {zoomed ? t('Thu gọn', 'Normal view') : t('Phóng to đọc rõ', 'Zoom to read')}
              </span>
            </button>
            <button
              type="button"
              className={s.closeBtn}
              onClick={onClose}
              aria-label={t('Đóng trình đọc sách', 'Close book reader')}
            >
              ×
            </button>
          </div>
        </div>

        <div className={s.body}>
          <div className={s.spreadGrid}>
            <div
              className={`${s.artFrame} ${spread.isCover ? s.artFrameCover : s.artFrameInner}`}
            >
              <img
                key={spread.image}
                src={spread.image}
                alt={spreadTitle}
                decoding="async"
                onLoad={() => setLoadedSrc(spread.image)}
                className={`${s.artImg} ${spread.isCover ? s.artImgCover : ''} ${isImageReady ? s.artImgReady : ''}`}
              />
            </div>

            <div className={s.textCol}>
              <p className={s.pageCounter}>
                {t(`Trang ${idx + 1} / ${total}`, `Page ${idx + 1} of ${total}`)}
              </p>
              <h3 className={s.spreadHeading}>{spreadTitle}</h3>
              <p className={s.spreadText}>{spreadBody}</p>

              {isLastPage && (
                <div className={s.finalInvite}>
                  <p className={s.finalInvitePrompt}>
                    {t(
                      'Bé nhà mình có muốn bước vào cuộc phiêu lưu này?',
                      'Would your child love to step inside this adventure?'
                    )}
                  </p>
                  <div className={s.finalInviteActions}>
                    <button
                      type="button"
                      className={s.primaryCta}
                      onClick={() => onPersonalize(book)}
                    >
                      {t('Tạo phiên bản mang tên bé', 'Create your child’s version')}
                    </button>
                    <button
                      type="button"
                      className={s.secondaryCta}
                      onClick={onClose}
                    >
                      {t('Khám phá truyện khác', 'Explore more stories')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={s.footerBar}>
          <button
            type="button"
            className={s.navBtn}
            disabled={idx === 0}
            onClick={() => setPage(idx - 1)}
          >
            {t('← Trang trước', '← Previous')}
          </button>

          <div className={s.pageDots} aria-label={t('Chọn trang xem thử', 'Choose preview page')}>
            {book.spreads.map((item, i) => (
              <button
                key={item.titleEn}
                type="button"
                className={s.pageNumBtn}
                aria-current={i === idx ? 'page' : undefined}
                onClick={() => setPage(i)}
              >
                {i + 1}
              </button>
            ))}
            <span className={s.pageFraction}>
              {idx + 1} / {total}
            </span>
          </div>

          <button
            type="button"
            className={`${s.navBtn} ${s.navBtnNext}`}
            disabled={isLastPage}
            onClick={() => setPage(idx + 1)}
          >
            {t('Trang sau →', 'Next →')}
          </button>
        </div>
      </div>
    </div>
  );
}
