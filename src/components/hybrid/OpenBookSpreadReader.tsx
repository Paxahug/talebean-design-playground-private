import { useEffect, useRef, useState } from 'react';
import { Link } from '@/adapters/router';
import { useLanguage } from '@/i18n/LanguageContext';
import { enterJourney } from '@/lib/customer-entry';
import { STORY_LIBRARY_BOOKS } from '@/components/stories/storiesCatalog';
import { prepareCreateEntry } from './homeHandoff';
import s from './OpenBookSpreadReader.module.css';

// Panoramic 1600x800 double-page illustrations (Bé Bông + Milo) that must use object-fit: contain
// so neither Bé Bông on the left nor puppy Milo on the right is ever cropped.
function isPanoramicSpread(src: string): boolean {
  return src.includes('/assets/customer-preview/spread-');
}

function CornerFiligree({ className }: { className: string }) {
  return (
    <svg
      className={`${s.corner} ${className}`}
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M2 16V4a2 2 0 0 1 2-2h12" />
      <path d="M6 12c0-3.5 2.5-6 6-6" />
      <circle cx="8.5" cy="8.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function OpenBookSpreadReader({ childName }: { childName?: string }) {
  const { lang, t } = useLanguage();
  const [bookId, setBookId] = useState<string>(STORY_LIBRARY_BOOKS[0].id);
  const [pageIdx, setPageIdx] = useState(0);
  const [largeText, setLargeText] = useState(false);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const activeBook =
    STORY_LIBRARY_BOOKS.find(b => b.id === bookId) ?? STORY_LIBRARY_BOOKS[0];
  const totalPages = activeBook.spreads.length;
  const safeIdx = Math.max(0, Math.min(totalPages - 1, pageIdx));
  const spread = activeBook.spreads[safeIdx];

  // Preload all spreads for the active book so flipping pages is instant
  useEffect(() => {
    const imgs = activeBook.spreads.map(sp => {
      const img = new Image();
      img.decoding = 'async';
      img.src = sp.image;
      return img;
    });
    return () => {
      imgs.length = 0;
    };
  }, [activeBook]);

  function selectBook(nextId: string) {
    setBookId(nextId);
    setPageIdx(0);
  }

  function handlePrev() {
    setPageIdx(p => Math.max(0, p - 1));
  }

  function handleNext() {
    setPageIdx(p => Math.min(totalPages - 1, p + 1));
  }

  function handleTouchStart(e: React.TouchEvent<HTMLDivElement>) {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(e: React.TouchEvent<HTMLDivElement>) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  }

  const cleanChildName = childName?.trim();
  const spreadTitle = lang === 'en' ? spread.titleEn : spread.titleVi;
  const spreadText = lang === 'en' ? spread.textEn : spread.textVi;
  const useContain = Boolean(spread.isCover) || isPanoramicSpread(spread.image);
  const isReady = loadedSrc === spread.image;

  function handleCreateLikeThis() {
    prepareCreateEntry(
      {
        world: activeBook.worldId,
        ...(activeBook.styleId ? { illustrationStyle: activeBook.styleId } : {}),
        ...(cleanChildName ? { preferredName: cleanChildName } : {}),
      },
      { clearCustomIdea: true, resetCustomTitle: true }
    );
    enterJourney(
      {
        world: activeBook.worldId,
        ...(cleanChildName ? { preferredName: cleanChildName } : {}),
      },
      { theme: true }
    );
  }

  return (
    <div className={s.readerWrap} data-tb-component-id="OpenBookSpreadReader">
      <div
        className={s.bookTabs}
        role="tablist"
        aria-label={t('Chọn cuốn sách mẫu để lật xem', 'Choose a sample book to flip through')}
      >
        {STORY_LIBRARY_BOOKS.map(book => {
          const active = book.id === activeBook.id;
          const label =
            book.id === 'be-bong'
              ? t('Bé Bông & Milo', 'Be Bong & Milo')
              : book.id === 'space'
                ? t('Vũ trụ', 'Space')
                : book.id === 'dragon'
                  ? t('Rồng canh mây', 'Cloud Dragon')
                  : book.id === 'floating-forest'
                    ? t('Rừng đom đóm', 'Firefly Forest')
                    : t('Đại dương', 'Ocean');
          return (
            <button
              key={book.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`${s.bookTab} ${active ? s.bookTabActive : ''}`}
              onClick={() => selectBook(book.id)}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className={s.bookStageRow}>
        <button
          type="button"
          className={`${s.arrowBtn} ${s.desktopArrow}`}
          disabled={safeIdx === 0}
          onClick={handlePrev}
          aria-label={t('Lật trang trước', 'Previous page')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div
          className={s.hardcoverOuter}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className={s.pagesStack}>
            <div className={s.spineCrease} aria-hidden="true" />

            {/* Left Page: Illustration */}
            <div className={s.leftPage}>
              <div className={s.leftArtFrame}>
                <img
                  key={spread.image}
                  src={spread.image}
                  alt={spreadTitle}
                  decoding="async"
                  onLoad={() => setLoadedSrc(spread.image)}
                  className={`${s.leftArtImg} ${useContain ? s.leftArtImgContain : ''} ${
                    isReady ? s.leftArtImgReady : ''
                  }`}
                />
              </div>
            </div>

            {/* Right Page: Story text in delicate gold filigree frame */}
            <div className={s.rightPage}>
              <div className={s.filigreeFrame}>
                <CornerFiligree className={s.cornerTL} />
                <CornerFiligree className={s.cornerTR} />
                <CornerFiligree className={s.cornerBL} />
                <CornerFiligree className={s.cornerBR} />

                <p className={s.spreadKicker}>{spreadTitle}</p>
                <p
                  className={`${s.spreadStoryText} ${
                    largeText ? s.spreadStoryTextLarge : ''
                  }`}
                >
                  {spreadText}
                </p>

                <svg
                  className={s.leafOrnament}
                  width="28"
                  height="16"
                  viewBox="0 0 28 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14 14C14 8 9 4 3 5c1 5 5 9 11 9Z" />
                  <path d="M14 14c0-6 5-10 11-9-1 5-5 9-11 9Z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className={`${s.arrowBtn} ${s.desktopArrow}`}
          disabled={safeIdx === totalPages - 1}
          onClick={handleNext}
          aria-label={t('Lật trang tiếp theo', 'Next page')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Mobile arrows + Bottom Controls */}
      <div className={s.bottomControls}>
        <div className={s.mobileNavRow}>
          <button
            type="button"
            className={s.arrowBtn}
            disabled={safeIdx === 0}
            onClick={handlePrev}
            aria-label={t('Lật trang trước', 'Previous page')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        </div>

        <span className={s.pagePill} aria-live="polite">
          {t(`Trang ${safeIdx + 1} / ${totalPages}`, `Page ${safeIdx + 1} / ${totalPages}`)}
        </span>

        <button
          type="button"
          className={`${s.fontSizeBtn} ${largeText ? s.fontSizeBtnActive : ''}`}
          aria-pressed={largeText}
          onClick={() => setLargeText(v => !v)}
        >
          <span className={s.aaGlyph} aria-hidden="true">
            Aa
          </span>
          <span>
            {largeText
              ? t('Cỡ chữ tiêu chuẩn', 'Standard text size')
              : t('Cỡ chữ lớn', 'Larger text')}
          </span>
        </button>

        <div className={s.mobileNavRow}>
          <button
            type="button"
            className={s.arrowBtn}
            disabled={safeIdx === totalPages - 1}
            onClick={handleNext}
            aria-label={t('Lật trang tiếp theo', 'Next page')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      <div className={s.footerActions}>
        <button
          type="button"
          className={s.createFromBookBtn}
          onClick={handleCreateLikeThis}
        >
          {cleanChildName
            ? t(
                `Tạo câu chuyện này cho ${cleanChildName}`,
                `Create this story for ${cleanChildName}`
              )
            : t('Tạo câu chuyện như thế này', 'Create a story like this')}
        </button>
        <Link href="/stories" className={s.browseAllLink}>
          {t('Xem trọn kho truyện mẫu', 'Explore full story library')}
        </Link>
      </div>
    </div>
  );
}
