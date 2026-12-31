import { useEffect, useMemo, useState } from 'react';
import { Link } from '@/adapters/router';
import { enterJourney } from '@/lib/customer-entry';
import { useLanguage } from '@/i18n/LanguageContext';
import { prepareCreateEntry } from '@/components/hybrid/homeHandoff';
import {
  STORY_LIBRARY_BOOKS,
  STORY_THEME_FILTERS,
  type StoryLibraryBook,
  type StoryThemeFilter,
} from '@/components/stories/storiesCatalog';
import { StoryReaderModal } from '@/components/stories/StoryReaderModal';
import s from './StoriesPage.module.css';

export default function StoriesPage() {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<StoryThemeFilter>('all');
  const [readingBook, setReadingBook] = useState<StoryLibraryBook | null>(null);

  // Preload all 5 book covers on mount for instant rendering and snappy modal opens
  useEffect(() => {
    const preloaded = STORY_LIBRARY_BOOKS.map(book => {
      const img = new Image();
      img.decoding = 'async';
      img.src = book.coverSrc;
      return img;
    });
    return () => {
      preloaded.length = 0;
    };
  }, []);

  const filteredBooks = useMemo(() => {
    if (activeFilter === 'all') return STORY_LIBRARY_BOOKS;
    return STORY_LIBRARY_BOOKS.filter(book => book.categories.includes(activeFilter));
  }, [activeFilter]);

  function handlePersonalizeBook(book: StoryLibraryBook) {
    setReadingBook(null);
    prepareCreateEntry(
      {
        world: book.worldId,
        ...(book.styleId ? { style: book.styleId } : {}),
      },
      { clearCustomIdea: true, resetCustomTitle: true }
    );
    enterJourney({ world: book.worldId }, { theme: true });
  }

  function handleStartCustomIdea() {
    prepareCreateEntry(
      { world: 'floating-forest' },
      { clearCustomIdea: true, resetCustomTitle: true }
    );
    enterJourney({}, { theme: false });
  }

  function handleOpenFreeLogin() {
    window.dispatchEvent(new CustomEvent('tb:open-login'));
  }

  const featuredBookA = STORY_LIBRARY_BOOKS[0];
  const featuredBookB = STORY_LIBRARY_BOOKS[1];

  return (
    <main className={s.page} data-tb-component-id="StoriesPage">
      {/* 1. HERO KHO TRUYỆN */}
      <section className={s.heroBanner}>
        <div className={s.wrap}>
          <div className={s.heroGrid}>
            <div className={s.heroCopy}>
              <p className={s.heroLabel}>
                {t('Kho truyện TaleBean', 'TaleBean Story Library')}
              </p>
              <h1 className={s.heroTitle}>
                {t(
                  'Mở một câu chuyện. Đánh thức thế giới trong con.',
                  'Open a story. Awaken the world inside your child.'
                )}
              </h1>
              <p className={s.heroLead}>
                {t(
                  'Cùng bé đọc những câu chuyện giàu trí tưởng tượng, cảm nhận nhịp kể tiếng Việt ấm áp và tìm cảm hứng cho cuốn sách mang tên riêng của con.',
                  'Read imaginative stories together, feel the warm storytelling rhythm, and discover inspiration for a personalized book starring your child.'
                )}
              </p>
              <div className={s.heroActions}>
                <a href="#tu-sach-doc-cung-con" className={s.goldBtn}>
                  {t('Khám phá & đọc truyện', 'Explore & read stories')}
                </a>
                <Link href="/create" className={s.lightOutlineBtn}>
                  {t('Tạo sách riêng cho bé', 'Create your child’s book')}
                </Link>
              </div>
            </div>

            <div className={s.heroVisual}>
              <div className={s.heroBookStack}>
                <button
                  type="button"
                  className={s.heroCoverSecondary}
                  onClick={() => setReadingBook(featuredBookB)}
                  aria-label={t(
                    `Đọc thử ${featuredBookB.titleVi}`,
                    `Preview ${featuredBookB.titleEn}`
                  )}
                >
                  <img
                    src={featuredBookB.coverSrc}
                    alt={lang === 'en' ? featuredBookB.titleEn : featuredBookB.titleVi}
                    className={s.heroCoverImg}
                  />
                </button>
                <button
                  type="button"
                  className={s.heroCoverPrimary}
                  onClick={() => setReadingBook(featuredBookA)}
                  aria-label={t(
                    `Đọc thử ${featuredBookA.titleVi}`,
                    `Preview ${featuredBookA.titleEn}`
                  )}
                >
                  <img
                    src={featuredBookA.coverSrc}
                    alt={lang === 'en' ? featuredBookA.titleEn : featuredBookA.titleVi}
                    className={s.heroCoverImg}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. UNIFIED 2-COLUMN BOOKSHELF GRID + WORKING THEME FILTER */}
      <section id="tu-sach-doc-cung-con" className={s.shelfSection}>
        <div className={s.wrap}>
          <div className={s.shelfHeader}>
            <div className={s.shelfHeadingGroup}>
              <p className={s.sectionEyebrow}>
                {t('Thư viện đọc cùng bé', 'Shared reading shelf')}
              </p>
              <h2 className={s.sectionTitle}>
                {t('Những câu chuyện để đọc cùng con', 'Stories to read together')}
              </h2>
              <p className={s.sectionSub}>
                {t(
                  'Chọn một cuốn sách để mở ngay 4 trang đọc thử cùng bé, hoặc biến bất kỳ cuộc phiêu lưu nào thành phiên bản mang tên riêng của con.',
                  'Pick any book to open 4 illustrated preview pages together, or turn any adventure into a personalized edition starring your child.'
                )}
              </p>
            </div>
          </div>

          <div
            className={s.filterBar}
            role="tablist"
            aria-label={t('Lọc truyện theo không khí đọc', 'Filter stories by theme')}
          >
            {STORY_THEME_FILTERS.map(filter => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`${s.filterBtn} ${isSelected ? s.filterBtnActive : ''}`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {lang === 'en' ? filter.labelEn : filter.labelVi}
                </button>
              );
            })}
          </div>

          <div className={s.booksGrid}>
            {filteredBooks.map(book => {
              const title = lang === 'en' ? book.titleEn : book.titleVi;
              const synopsis = lang === 'en' ? book.synopsisEn : book.synopsisVi;
              const meta = lang === 'en' ? book.metaEn : book.metaVi;

              return (
                <article key={book.id} className={s.bookCard}>
                  <button
                    type="button"
                    className={s.coverBtn}
                    onClick={() => setReadingBook(book)}
                    aria-label={t(`Mở đọc thử ${title}`, `Open preview of ${title}`)}
                  >
                    <img
                      src={book.coverSrc}
                      alt={title}
                      className={s.coverImg}
                      loading="eager"
                    />
                  </button>

                  <div className={s.cardBody}>
                    <div className={s.statusRow}>
                      <span className={s.previewTag}>
                        {t('Đọc thử 4 trang', '4-page preview')}
                      </span>
                    </div>

                    <button
                      type="button"
                      className={s.titleBtn}
                      onClick={() => setReadingBook(book)}
                    >
                      <h3 className={s.cardTitle}>{title}</h3>
                    </button>

                    <p className={s.cardSynopsis}>{synopsis}</p>
                    <p className={s.cardMeta}>{meta}</p>

                    <div className={s.cardActions}>
                      <button
                        type="button"
                        className={s.readBtn}
                        onClick={() => setReadingBook(book)}
                      >
                        {t('Đọc thử', 'Read preview')}
                      </button>
                      <button
                        type="button"
                        className={s.createVersionBtn}
                        onClick={() => handlePersonalizeBook(book)}
                      >
                        {t('Tạo phiên bản của bé', 'Make it your child’s')}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Special 6th Card — Always shown at end of shelf */}
            <article className={s.customIdeaCard}>
              <div className={s.customIdeaBody}>
                <p className={s.customIdeaEyebrow}>
                  {t('Sáng tác riêng theo sở thích của con', 'Tailored to your child’s imagination')}
                </p>
                <h3 className={s.customIdeaTitle}>
                  {t('✨ Chưa thấy thế giới bé mê?', '✨ Don’t see your child’s favorite world yet?')}
                </h3>
                <p className={s.customIdeaCopy}>
                  {t(
                    'Khủng long, xe cứu hỏa, chú cún ở nhà hay bất kỳ kỷ niệm nào của gia đình — TaleBean đều có thể viết và vẽ thành cuốn sách riêng cho con.',
                    'Dinosaurs, fire trucks, the family puppy, or any cherished memory — TaleBean can write and illustrate it into a one-of-a-kind book for your child.'
                  )}
                </p>
              </div>
              <div className={s.customIdeaActions}>
                <button
                  type="button"
                  className={s.customIdeaBtn}
                  onClick={handleStartCustomIdea}
                >
                  {t('Tự kể ý tưởng của bé', 'Share your child’s idea')}
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. ADDED-VALUE EDITORIAL BAND */}
      <section className={s.bedtimeBand} aria-labelledby="bedtime-library-heading">
        <div className={s.wrap}>
          <div className={s.bedtimeLayout}>
            <div className={s.bedtimeIntro}>
              <p className={s.sectionEyebrow}>
                {t('Thói quen dịu dàng cùng gia đình', 'A gentle evening ritual')}
              </p>
              <h2 id="bedtime-library-heading" className={s.bedtimeHeading}>
                {t('Tủ sách đọc cùng con mỗi tối', 'A bedtime shelf to grow with your child')}
              </h2>
              <p className={s.bedtimeLead}>
                {t(
                  'Dù ba mẹ mới ghé đọc thử vài trang hay đã lưu giữ cuốn sách in mang tên con, TaleBean luôn giữ sẵn một góc đọc yên tĩnh và riêng tư cho cả nhà.',
                  'Whether you are stopping by for a bedtime preview or keeping personalized editions starring your child, TaleBean holds a calm, private reading shelf for your family.'
                )}
              </p>
            </div>

            <div className={s.bedtimeColumns}>
              <div className={s.bedtimeItem}>
                <p className={s.bedtimeItemLabel}>
                  {t('Dành cho mọi gia đình', 'Open to every family')}
                </p>
                <h3 className={s.bedtimeItemTitle}>
                  {t('Tài khoản miễn phí', 'Free family account')}
                </h3>
                <p className={s.bedtimeItemText}>
                  {t(
                    'Lưu lại những câu chuyện bé thích, đánh dấu trang đang đọc dở và nhận thêm truyện đọc trước giờ ngủ mới mỗi tháng — nhẹ nhàng, không làm phiền.',
                    'Save your child’s favorite tales, bookmark where you left off, and receive fresh bedtime reads each month—calmly and at your own pace.'
                  )}
                </p>
                <button
                  type="button"
                  className={s.loginGentleBtn}
                  onClick={handleOpenFreeLogin}
                >
                  {t('Đăng nhập miễn phí', 'Sign in for free')}
                </button>
              </div>

              <div className={s.bedtimeItem}>
                <p className={s.bedtimeItemLabel}>
                  {t('Lưu giữ trọn vẹn kỷ niệm', 'Private keepsake archive')}
                </p>
                <h3 className={s.bedtimeItemTitle}>
                  {t(
                    'Tủ sách riêng tư cho gia đình đã mua sách',
                    'Private shelf for TaleBean book families'
                  )}
                </h3>
                <p className={s.bedtimeItemText}>
                  {t(
                    'Toàn bộ bản PDF cá nhân hóa và video ngắn kỷ niệm có tên, gương mặt của con được lưu giữ riêng tư cùng các tập truyện đọc thêm buổi tối, để ba mẹ mở lại bất cứ lúc nào.',
                    'Every personalized PDF and short keepsake video featuring your child’s name and likeness stays safely stored in private alongside bonus bedtime stories whenever you want to revisit them.'
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLOSING CTA BAND */}
      <section className={s.closingBanner}>
        <div className={s.wrap}>
          <div className={s.closingInner}>
            <h2 className={s.closingTitle}>
              {t(
                'Sẵn sàng mở trang đầu tiên mang tên con?',
                'Ready to open page one with your child’s name?'
              )}
            </h2>
            <p className={s.closingLead}>
              {t(
                'Để gương mặt, tên gọi và những điều bé yêu nhất bước vào cuốn sách riêng của con — xem trước miễn phí trước khi đặt in.',
                'Bring your child’s face, name, and favorite wonders into a book made just for them—preview for free before ordering print.'
              )}
            </p>
            <div className={s.closingAction}>
              <Link href="/create" className={s.goldBtn}>
                {t('Tạo truyện cho bé', 'Create a storybook')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTEGRATED BOOK READER MODAL */}
      <StoryReaderModal
        book={readingBook}
        onClose={() => setReadingBook(null)}
        onPersonalize={handlePersonalizeBook}
      />
    </main>
  );
}
