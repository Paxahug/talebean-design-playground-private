import { Link } from '@/adapters/router';
import { getCopy } from '@/content/marketing-content';
import { useLanguage } from '@/i18n/LanguageContext';
import { prepareCreateEntry } from './homeHandoff';
import s from './PricingShowcase.module.css';

export const SELECTED_PACKAGE_STORAGE_KEY = 'tb_selected_package_v1';

export type StoredPackagePreference = {
  packageId: 'pdf-199' | 'hardcover-499';
  extraCopy?: boolean;
  bilingualPdf?: boolean;
};

export function saveSelectedPackagePreference(pref: StoredPackagePreference): void {
  try {
    sessionStorage.setItem(SELECTED_PACKAGE_STORAGE_KEY, JSON.stringify(pref));
  } catch {
    // Ignore storage errors
  }
}

export function loadSelectedPackagePreference(): StoredPackagePreference | null {
  try {
    const raw = sessionStorage.getItem(SELECTED_PACKAGE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      (parsed.packageId === 'pdf-199' || parsed.packageId === 'hardcover-499')
    ) {
      return {
        packageId: parsed.packageId,
        extraCopy: Boolean(parsed.extraCopy),
        bilingualPdf: Boolean(parsed.bilingualPdf),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function CheckIcon() {
  return (
    <svg
      className={s.checkIcon}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

interface PricingCardConfig {
  id: 'pdf-199' | 'hardcover-499';
  featured?: boolean;
  image: string;
  imageAltVi: string;
  imageAltEn: string;
  kickerVi: string;
  kickerEn: string;
  titleVi: string;
  titleEn: string;
  subtitleVi: string;
  subtitleEn: string;
  priceDisplay: string;
  unitVi: string;
  unitEn: string;
  descVi: string;
  descEn: string;
  featuresVi: string[];
  featuresEn: string[];
  footnoteVi: string;
  footnoteEn: string;
}

const PRICING_CARDS: PricingCardConfig[] = [
  {
    id: 'pdf-199',
    image: '/assets/customer-preview/cover-1.jpg',
    imageAltVi: 'Mẫu Sách PDF — Bản Đọc Tối Nay 20 × 20 cm của TaleBean',
    imageAltEn: 'Digital PDF Book — TaleBean Tonight Reading Edition',
    kickerVi: 'Gói 01',
    kickerEn: 'Package 01',
    titleVi: 'Sách PDF',
    titleEn: 'Digital PDF Book',
    subtitleVi: 'Bản Đọc Tối Nay',
    subtitleEn: 'Tonight Reading Edition',
    priceDisplay: '199.000đ',
    unitVi: '/ trọn gói',
    unitEn: '/ complete book',
    descVi: 'Đọc cùng con ngay tối nay trên điện thoại, iPad hoặc máy tính.',
    descEn: 'Read together tonight on phone, iPad, or computer.',
    featuresVi: [
      '24 trang sách tranh PDF khổ vuông 20 × 20 cm (bản dọc điện thoại & bản ngang iPad)',
      'Cá nhân hóa theo tên, gương mặt, tính cách & kỷ niệm riêng của bé',
      'Chọn 01 ngôn ngữ (Tiếng Việt chuẩn biên tập hoặc Tiếng Anh) + trang lời đề tặng',
      'Nâng cấp lên sách in bất cứ lúc nào chỉ cần bù thêm 300.000đ',
    ],
    featuresEn: [
      '24-page 20 × 20 cm PDF storybook (portrait for phone & landscape spread for iPad)',
      'Personalized around your child’s name, face, personality & family memories',
      'Choose 01 language (Vietnamese or English) + personal parent dedication page',
      'Upgrade to the printed hardcover anytime later for the 300,000đ difference',
    ],
    footnoteVi: 'Nhận ngay bản đọc số sau khi ba mẹ duyệt trọn câu chuyện.',
    footnoteEn: 'Delivered digitally right after parents approve the complete book.',
  },
  {
    id: 'hardcover-499',
    featured: true,
    image: '/v71/physical_heirloom_book_1796797901348.jpg',
    imageAltVi: 'Mẫu Sách in bìa cứng + PDF — Bản Kỷ Vật 20 × 20 cm TaleBean',
    imageAltEn: 'Hardcover Book + PDF — TaleBean Keepsake Edition',
    kickerVi: 'Gói 02',
    kickerEn: 'Package 02',
    titleVi: 'Sách in bìa cứng + PDF',
    titleEn: 'Hardcover Book + PDF',
    subtitleVi: 'Bản Kỷ Vật',
    subtitleEn: 'Keepsake Edition',
    priceDisplay: '499.000đ',
    unitVi: '/ trọn gói',
    unitEn: '/ complete set',
    descVi: 'Cuốn sách in màu ấm áp để con ôm đi ngủ và cả nhà lưu giữ nhiều năm.',
    descEn: 'A warm printed keepsake for bedtime hugs and years on the family shelf.',
    featuresVi: [
      '01 cuốn sách in màu 24 trang 20 × 20 cm (giấy C150 mịn, bìa C300 cán mờ)',
      'Tặng kèm trọn bộ Sách PDF (bản dọc + ngang) đọc ngay trên mọi thiết bị',
      'Cá nhân hóa sâu từ ảnh bé, kỷ niệm gia đình & trang lời nhắn ba mẹ gửi con',
      'Ba mẹ đọc và duyệt toàn bộ câu chuyện trước khi đưa đi in',
    ],
    featuresEn: [
      '01 full-color 24-page 20 × 20 cm printed book (smooth C150 pages, matte C300 cover)',
      'Includes the complete Digital PDF (portrait + landscape) for every device',
      'Deeply personalized from your child’s photo, family moments & dedication page',
      'Parents read and approve every single page before printing begins',
    ],
    footnoteVi: 'Có thể đặt thêm bản in tặng ông bà (+269.000đ) hoặc bản PDF song ngữ (+50.000đ).',
    footnoteEn: 'Optional extra grandparent print (+269,000đ) or bilingual PDF (+50,000đ).',
  },
];

export function PricingShowcase({
  showHeader = false,
  childName,
  id,
}: {
  showHeader?: boolean;
  childName?: string;
  id?: string;
}) {
  const { lang, t } = useLanguage();
  const cleanName = childName?.trim();

  function handleSelectPackage(
    packageId: 'pdf-199' | 'hardcover-499',
    options?: { extraCopy?: boolean; bilingualPdf?: boolean }
  ) {
    saveSelectedPackagePreference({
      packageId,
      extraCopy: Boolean(options?.extraCopy),
      bilingualPdf: Boolean(options?.bilingualPdf),
    });
    if (cleanName) {
      prepareCreateEntry({ preferredName: cleanName });
    }
  }

  return (
    <section
      id={id}
      data-tb-component-id="CandidatePackages116"
      className={s.pricingWrapper}
      aria-label={t('Bảng gói sách TaleBean', 'TaleBean storybook packages')}
    >
      {showHeader && (
        <div className={s.headerBlock}>
          <p className={s.headerKicker}>
            {t('Bảng giá minh bạch', 'Transparent pricing')}
          </p>
          <h2 data-tb-content-id="home.packages.heading">
            {getCopy('home.packages.heading', lang)}
          </h2>
          <p className={s.headerSubtitle} data-tb-content-id="home.packages.subtitle">
            {getCopy('home.packages.subtitle', lang)}
          </p>
        </div>
      )}

      {/* 2 Primary Pricing Columns */}
      <div className={s.cardsGrid}>
        {PRICING_CARDS.map(card => {
          const features = lang === 'en' ? card.featuresEn : card.featuresVi;

          return (
            <article
              key={card.id}
              className={`${s.priceCard} ${card.featured ? s.priceCardFeatured : ''}`}
            >
              {/* Top Visual Book Stage */}
              <div className={s.cardVisualStage}>
                <div className={s.bookPreviewFrame}>
                  <img
                    src={card.image}
                    alt={lang === 'en' ? card.imageAltEn : card.imageAltVi}
                    width={360}
                    height={360}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={e => {
                      const img = e.currentTarget;
                      if (!img.dataset.fallbackApplied) {
                        img.dataset.fallbackApplied = '1';
                        img.src = '/assets/hybrid-covers/space-480.webp';
                      }
                    }}
                  />
                </div>
              </div>

              {/* Card Content Body */}
              <div className={s.cardBody}>
                <span className={s.cardKicker}>
                  {lang === 'en' ? card.kickerEn : card.kickerVi}
                </span>

                <h3 className={s.cardTitle}>
                  {lang === 'en' ? card.titleEn : card.titleVi}
                </h3>

                <p className={s.cardSubtitle}>
                  {lang === 'en' ? card.subtitleEn : card.subtitleVi}
                </p>

                <div className={s.priceRow}>
                  <strong className={s.priceValue}>{card.priceDisplay}</strong>
                  <span className={s.priceUnit}>
                    {lang === 'en' ? card.unitEn : card.unitVi}
                  </span>
                </div>

                <p className={s.cardDesc}>
                  {lang === 'en' ? card.descEn : card.descVi}
                </p>

                <ul className={s.featureList}>
                  {features.map(feat => (
                    <li key={feat} className={s.featureItem}>
                      <CheckIcon />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className={s.cardFooter}>
                  <p className={s.cardFootnote}>
                    {lang === 'en' ? card.footnoteEn : card.footnoteVi}
                  </p>

                  <div className={s.cardActions}>
                    <Link
                      href="/create"
                      className={s.primaryCtaBtn}
                      onClick={() => handleSelectPackage(card.id)}
                    >
                      {t('Tạo thử sách cho bé ngay', 'Start creating your book now')}
                    </Link>
                    <Link href="/contact" className={s.secondaryCtaBtn}>
                      {t('Nhờ TaleBean làm mẫu qua Zalo', 'Ask TaleBean for a sample on Zalo')}
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* 2 Compact Horizontal Add-On Cards right below the 2 columns */}
      <div
        className={s.addonsGrid}
        aria-label={t('Tùy chọn mua thêm', 'Optional add-ons')}
      >
        <div className={s.addonCard}>
          <div className={s.addonCopy}>
            <span className={s.addonKicker}>
              {t('Tùy chọn song ngữ', 'Bilingual add-on')}
            </span>
            <h4 className={s.addonTitle}>
              {t('Thêm bản PDF ngôn ngữ thứ 2 (Việt ↔ Anh)', 'Add a 2nd language PDF (Vietnamese ↔ English)')}
            </h4>
            <p className={s.addonDesc}>
              {t(
                'Thêm 01 bản PDF hoàn chỉnh bằng ngôn ngữ còn lại trên cùng bộ tranh của bé.',
                'Add 01 complete PDF in the second language using the same illustrations.'
              )}
            </p>
          </div>
          <div className={s.addonPriceCol}>
            <strong className={s.addonPrice}>+50.000đ</strong>
            <span className={s.addonPriceUnit}>{t('/ bản thêm', '/ extra PDF')}</span>
          </div>
        </div>

        <div className={s.addonCard}>
          <div className={s.addonCopy}>
            <span className={s.addonKicker}>
              {t('Tặng ông bà & người thân', 'For grandparents & family')}
            </span>
            <h4 className={s.addonTitle}>
              {t('Bản in thêm cùng nội dung', 'Extra printed copy (same story)')}
            </h4>
            <p className={s.addonDesc}>
              {t(
                'Thêm 01 cuốn 20 × 20 cm (C150/C300) giống hệt bản chính để gửi tặng ông bà.',
                'Add 01 matching 20 × 20 cm printed book (C150/C300) to gift grandparents.'
              )}
            </p>
          </div>
          <div className={s.addonPriceCol}>
            <strong className={s.addonPrice}>+269.000đ</strong>
            <span className={s.addonPriceUnit}>{t('/ cuốn thêm', '/ extra copy')}</span>
          </div>
        </div>
      </div>

      {/* Transparent Reassurance Line */}
      <p className={s.transparencyNote}>
        {t(
          'Xem trước câu chuyện miễn phí · Chỉ thanh toán khi ba mẹ ưng ý. ',
          'Preview your story for free · Pay only when you love it. '
        )}
        <Link href="/the-book" className={s.transparencyLink}>
          {t('Xem chi tiết in ấn & giao hàng →', 'View print & delivery details →')}
        </Link>
      </p>
    </section>
  );
}
