import { useState } from 'react';
import { Link } from '@/adapters/router';
import { useLanguage } from '@/i18n/LanguageContext';
import { enterJourney } from '@/lib/customer-entry';
import { prepareCreateEntry } from './homeHandoff';
import readTogetherPhoto from '@/assets/images/home_read_together_1798706607367.jpg';
import giftBoxBookPhoto from '@/assets/images/home_gift_box_book_1798706606335.jpg';
import dedicationPagePhoto from '@/assets/images/home_dedication_page_1798706608735.jpg';
import manifestoOpenBook from '@/assets/images/manifesto_open_book_1798623252971.jpg';
import s from './HomeKeepsakeBand.module.css';

type DetailTabId = 'cover' | 'interior' | 'dedication';

function SparkleFlourish({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      className={s.flourishSpark}
      width="42"
      height="16"
      viewBox="0 0 42 16"
      fill="none"
      aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path
        d="M38 8c-7 0-12-5-19-2-4 2-6 5-12 4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M9 2l1.2 3.2L13.5 6.4 10.2 7.6 9 10.8 7.8 7.6 4.5 6.4 7.8 5.2 9 2Z"
        fill="currentColor"
      />
      <circle cx="2" cy="11" r="1.2" fill="currentColor" opacity="0.65" />
    </svg>
  );
}

export function HomeReadTogetherSection() {
  const { t } = useLanguage();

  return (
    <section
      className={s.sectionCream}
      data-tb-component-id="HomeReadTogetherSection"
      aria-labelledby="home-read-together-heading"
    >
      <div className={s.wrap}>
        <div className={s.editorialRow}>
          <div className={s.mediaFrame}>
            <img
              src={readTogetherPhoto}
              alt={t(
                'Mẹ và bé đang cùng đọc cuốn sách tranh phát sáng trước giờ đi ngủ',
                'A mother and child reading a glowing illustrated storybook together before bedtime'
              )}
              className={s.mediaImg}
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className={s.copyCol}>
            <h2 id="home-read-together-heading" className={s.rowTitle}>
              {t('Đọc cùng con', 'Read together')}
            </h2>
            <p className={s.rowLead}>
              {t(
                'Những khoảnh khắc đọc sách gắn kết trước giờ ngủ — và ba mẹ có thể lưu giữ thêm bản kể chuyện kèm video chuyển động dịu dàng để cả nhà cùng xem lại.',
                'Warm, unhurried reading moments at bedtime—plus an optional gentle narrated video keepsake your family can replay anytime.'
              )}
            </p>

            <div className={s.occasionChips}>
              <span className={s.occasionChip}>
                <svg className={s.occasionIcon} width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
                </svg>
                <span>{t('Trước giờ ngủ', 'Bedtime')}</span>
              </span>

              <span className={s.occasionChip}>
                <svg className={s.occasionIcon} width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="8" width="18" height="4" rx="1" />
                  <path d="M12 8v13" />
                  <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
                  <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 4.8 0 0 1 12 8a4.8 4.8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
                </svg>
                <span>{t('Sinh nhật', 'Birthday')}</span>
              </span>

              <span className={s.occasionChip}>
                <svg className={s.occasionIcon} width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10Z" />
                  <path d="M9 6V4a3 3 0 0 1 6 0v2" />
                  <path d="M8 14h8" />
                </svg>
                <span>{t('Ngày đầu đi học', 'First day of school')}</span>
              </span>
            </div>

            <div className={s.audioVideoNote}>
              <Link href="/video" className={s.audioVideoLink}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                <span>
                  {t(
                    'Xem mẫu Video & Giọng đọc kể chuyện kèm sách (StoryMotion) →',
                    'Preview companion Audio & StoryMotion video →'
                  )}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeGiftValueSection({
  childName,
  selectedWorldAsset = 'forest',
}: {
  childName?: string;
  selectedWorldAsset?: string;
}) {
  const { t } = useLanguage();
  const [activeDetail, setActiveDetail] = useState<DetailTabId>('dedication');
  const displayChildName = childName?.trim() || t('Mây', 'May');

  return (
    <section
      className={s.sectionCream}
      data-tb-component-id="HomeGiftValueSection"
      aria-labelledby="home-gift-value-heading"
    >
      <div className={s.wrap}>
        <div className={s.editorialRow}>
          <div className={s.mediaFrame}>
            <img
              src={giftBoxBookPhoto}
              alt={t(
                'Cuốn sách bìa cứng TaleBean mở trang minh họa đặt cạnh hộp quà xanh navy thắt nơ vàng champagne',
                'An open hardcover TaleBean picture book placed beside a midnight-navy gift box tied with a champagne-gold ribbon'
              )}
              className={s.mediaImg}
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <span className={s.honestOverlayTag}>
              {t('Ảnh minh họa', 'Illustrative preview')}
            </span>
          </div>

          <div className={s.copyCol}>
            <h2 id="home-gift-value-heading" className={s.rowTitle}>
              {t('Từ trang giấy đến món quà', 'From printed page to keepsake gift')}
            </h2>
            <p className={s.rowLead}>
              {t(
                'Giữ lại câu chuyện của bé dưới hình thức một cuốn sách kỷ vật — kèm lời đề tặng riêng của gia đình và video ngắn sống động.',
                'Preserve your child’s story as a hardcover keepsake—complete with your family’s personal dedication and an optional companion video.'
              )}
            </p>

            <div
              className={s.detailTabs}
              role="tablist"
              aria-label={t('Xem cận cảnh chi tiết cuốn sách', 'Inspect close-up book details')}
            >
              {(
                [
                  { id: 'cover', vi: 'Bìa sách', en: 'Book cover' },
                  { id: 'interior', vi: 'Trang ruột', en: 'Interior pages' },
                  { id: 'dedication', vi: 'Lời đề tặng', en: 'Dedication page' },
                ] as Array<{ id: DetailTabId; vi: string; en: string }>
              ).map(tab => {
                const selected = activeDetail === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`${s.detailTab} ${selected ? s.detailTabActive : ''}`}
                    onClick={() => setActiveDetail(tab.id)}
                  >
                    {t(tab.vi, tab.en)}
                  </button>
                );
              })}
            </div>

            <div className={s.closeupCard} role="tabpanel">
              {activeDetail === 'dedication' && (
                <>
                  <img
                    src={dedicationPagePhoto}
                    alt={t('Cận cảnh trang lời đề tặng in riêng cho bé', 'Close-up of the personal dedication page')}
                    className={s.closeupImg}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className={s.dedicationOverlay}>
                    <p className={s.dedicationLine}>
                      {t(
                        `Gửi ${displayChildName} yêu thương`,
                        `For our beloved ${displayChildName}`
                      )}
                    </p>
                    <span className={s.dedicationHeart} aria-hidden="true">
                      ♡
                    </span>
                  </div>
                </>
              )}

              {activeDetail === 'cover' && (
                <div className={s.closeupCoverStage}>
                  <img
                    src={`/assets/hybrid-covers/tina-${selectedWorldAsset}-800.webp`}
                    alt={t('Cận cảnh bìa cứng khổ vuông 20 × 20 cm', 'Close-up of the 20 × 20 cm hardcover book')}
                    className={s.closeupCoverImg}
                    loading="lazy"
                  />
                </div>
              )}

              {activeDetail === 'interior' && (
                <img
                  src={manifestoOpenBook}
                  alt={t('Cận cảnh trang ruột giấy C150 in màu ấm áp', 'Close-up of printed warm C150 interior spreads')}
                  className={s.closeupImg}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeKeepsakeShowcase({
  childName,
  selectedWorldAsset = 'forest',
}: {
  childName?: string;
  selectedWorldAsset?: string;
}) {
  return (
    <>
      <HomeReadTogetherSection />
      <HomeGiftValueSection childName={childName} selectedWorldAsset={selectedWorldAsset} />
    </>
  );
}

export function HomeStepsSection() {
  const { t } = useLanguage();

  return (
    <section
      className={s.sectionCreamCompact}
      data-tb-component-id="HomeStepsSection"
      aria-labelledby="how-to-create-heading"
    >
      <div className={s.wrap}>
        {/* CÁCH TẠO SÁCH — 1 hàng ngang 3 bước nối nhau bằng dấu > */}
        <div className={s.flourishHeading}>
          <SparkleFlourish />
          <h2 id="how-to-create-heading">{t('Cách tạo sách', 'How it works')}</h2>
          <SparkleFlourish flip />
        </div>

        <div className={s.stepsBar}>
          <div className={s.stepCard}>
            <span className={s.stepIcon} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M5 20c0-3.8 3.1-6.5 7-6.5s7 2.7 7 6.5" />
              </svg>
            </span>
            <div className={s.stepTextCol}>
              <h3 className={s.stepTitle}>{t('1. Kể về bé', '1. Tell us about your child')}</h3>
              <p className={s.stepDesc}>
                {t(
                  'Tải ảnh hoặc mô tả bé, nhập tên & ý tưởng.',
                  'Upload a photo or describe them, add their name & story idea.'
                )}
              </p>
            </div>
          </div>

          <span className={s.stepChevron} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </span>

          <div className={s.stepCard}>
            <span className={s.stepIcon} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            </span>
            <div className={s.stepTextCol}>
              <h3 className={s.stepTitle}>{t('2. Chọn nét vẽ', '2. Pick an art style')}</h3>
              <p className={s.stepDesc}>
                {t(
                  'Chọn phong cách minh họa hợp với con.',
                  'Select the illustration style that feels most like them.'
                )}
              </p>
            </div>
          </div>

          <span className={s.stepChevron} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </span>

          <div className={s.stepCard}>
            <span className={s.stepIcon} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 4h7a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z" />
                <path d="M22 4h-7a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h8z" />
              </svg>
            </span>
            <div className={s.stepTextCol}>
              <h3 className={s.stepTitle}>
                {t('3. Duyệt trước khi in', '3. Approve before print')}
              </h3>
              <p className={s.stepDesc}>
                {t(
                  'Xem bản nháp nội dung & trang mẫu trước khi đặt.',
                  'Review the story draft and sample pages before ordering.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeEditionsSection({
  childName,
  worldId,
  customIdea,
}: {
  childName?: string;
  worldId: string;
  customIdea?: string;
}) {
  const { t } = useLanguage();

  function handleSelectEdition(productLine: 'pdf' | 'hardcover') {
    const cleanName = childName?.trim() || '';
    const cleanIdea = customIdea?.trim() || '';
    prepareCreateEntry(
      {
        preferredName: cleanName || undefined,
        world: worldId,
        customIdea: cleanIdea || undefined,
      },
      { resetCustomTitle: true }
    );
    enterJourney(
      {
        preferredName: cleanName || undefined,
        world: worldId,
        productLine,
      },
      { theme: true }
    );
  }

  return (
    <section
      id="home-pricing"
      className={s.sectionCream}
      data-tb-component-id="HomeEditionsSection"
      aria-labelledby="home-editions-heading"
    >
      <div className={s.wrap}>
        {/* CHỌN PHIÊN BẢN CHO CON */}
        <div className={s.editionsBlockStandalone}>
          <div className={s.flourishHeading}>
            <SparkleFlourish />
            <h2 id="home-editions-heading">
              {t('Chọn phiên bản cho con', 'Choose your child’s edition')}
            </h2>
            <SparkleFlourish flip />
          </div>
          <p className={s.centerSub}>
            {t(
              'Lựa chọn hình thức phù hợp để đọc cùng bé tối nay hoặc lưu giữ làm kỷ vật lâu dài.',
              'Choose the edition made for tonight’s bedtime reading or a lasting family heirloom.'
            )}
          </p>

          <div className={s.editionsGrid}>
            {/* Card 1: Sách PDF — 199.000đ */}
            <article className={s.editionCard}>
              <div>
                <div className={s.editionHead}>
                  <span className={s.editionIconBox} aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="8" y1="13" x2="16" y2="13" />
                      <line x1="8" y1="17" x2="13" y2="17" />
                    </svg>
                  </span>
                  <div className={s.editionMeta}>
                    <span className={s.editionSubtitle}>
                      {t('Bản Đọc Tối Nay', 'Read Tonight Edition')}
                    </span>
                    <h3 className={s.editionTitle}>{t('Sách PDF', 'Digital PDF Book')}</h3>
                    <p className={s.editionPrice}>199.000đ</p>
                  </div>
                </div>
                <p className={s.editionDesc}>
                  {t(
                    'Đọc ngay trên điện thoại/iPad, tải file PDF 20×20 cm sắc nét cho cả gia đình cùng xem.',
                    'Read immediately on phone or iPad with a crisp 20×20 cm PDF file ready to save forever.'
                  )}
                </p>
              </div>

              <button
                type="button"
                className={s.editionBtn}
                onClick={() => handleSelectEdition('pdf')}
              >
                {t('Chọn bản PDF', 'Choose PDF Edition')}
              </button>
            </article>

            {/* Card 2: Sách in bìa cứng + PDF — 499.000đ */}
            <article className={`${s.editionCard} ${s.editionCardFeatured}`}>
              <div>
                <div className={s.editionHead}>
                  <span
                    className={`${s.editionIconBox} ${s.editionIconBoxFeatured}`}
                    aria-hidden="true"
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                      <polygon
                        points="12.5 7 13.8 9.6 16.6 10 14.5 12 15 14.8 12.5 13.4 10 14.8 10.5 12 8.4 10 11.2 9.6 12.5 7"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                  </span>
                  <div className={s.editionMeta}>
                    <span className={s.editionSubtitle}>
                      {t('Bản Kỷ Vật', 'Keepsake Heirloom Edition')}
                    </span>
                    <h3 className={s.editionTitle}>
                      {t('Sách in bìa cứng + PDF', 'Hardcover Print + PDF')}
                    </h3>
                    <p className={s.editionPrice}>499.000đ</p>
                  </div>
                </div>
                <p className={s.editionDesc}>
                  {t(
                    'Sách in 24 trang khổ 20×20 cm, tặng kèm bản PDF & lời đề tặng riêng của gia đình.',
                    '24-page 20×20 cm hardcover book paired with the digital PDF and your family’s personal dedication page.'
                  )}
                </p>
              </div>

              <button
                type="button"
                className={`${s.editionBtn} ${s.editionBtnGold}`}
                onClick={() => handleSelectEdition('hardcover')}
              >
                {t('Chọn bản bìa cứng', 'Choose Hardcover Edition')}
              </button>
            </article>
          </div>

          <p className={s.reassuranceLine}>
            {t(
              'Xem trước câu chuyện miễn phí · Chỉ thanh toán khi ba mẹ ưng ý.',
              'Preview your story for free · Only pay once you love every detail.'
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

export function HomeStepsAndEditions({
  childName,
  worldId,
  customIdea,
}: {
  childName?: string;
  worldId: string;
  customIdea?: string;
}) {
  return (
    <>
      <HomeStepsSection />
      <HomeEditionsSection childName={childName} worldId={worldId} customIdea={customIdea} />
    </>
  );
}
