import { Link } from '@/adapters/router';
import { CandidatePackages116, CommercialTrust116 } from '@/components/hybrid/Commercial116';
import { useLanguage } from '@/i18n/LanguageContext';
import e from './EditorialPages.module.css';
import s from './Subpages.module.css';

export default function TheBookPage() {
  const { t } = useLanguage();

  const specs = [
    {
      title: t('Khổ vuông 20 × 20 cm', '20 × 20 cm Square Format'),
      desc: t(
        'Tỷ lệ vuông cân đối, vừa vặn trên đùi bé khi đọc cùng ba mẹ và nổi bật khi trưng bày trên giá sách gia đình.',
        'Balanced square proportions that sit comfortably in little hands and look timeless on any family bookshelf.'
      ),
    },
    {
      title: t('Bìa cứng bồi dày cán mờ', 'Thick Matte Hardcover'),
      desc: t(
        'Bìa cứng chắc tay, cán màng mờ chống chói giúp hạn chế dấu vân tay và bền đẹp qua hàng trăm lần lật mở.',
        'Sturdy case-bound cover with a velvety matte finish that resists fingerprints and endures years of bedtime re-reads.'
      ),
    },
    {
      title: t('Giấy mỹ thuật chống lóa', 'Anti-Glare Art Paper'),
      desc: t(
        'Định lượng giấy dày mịn, lên màu minh họa trong trẻo và dịu mắt dưới ánh đèn ngủ ấm áp buổi tối.',
        'Heavyweight art stock that brings watercolor and gouache textures to life without harsh reflections under reading lamps.'
      ),
    },
    {
      title: t('Phông chữ tiếng Việt chuẩn dấu', 'Crisp Vietnamese Typography'),
      desc: t(
        'Cỡ chữ lớn, giãn dòng thoáng đãng và vùng đặt chữ riêng biệt giúp dấu thanh tiếng Việt luôn rõ ràng cho bé tập đọc.',
        'Generous line spacing and dedicated text zones ensure every Vietnamese diacritic and English word stays effortlessly readable.'
      ),
    },
    {
      title: t('Trang lời đề tặng gia đình', 'Personal Dedication Page'),
      desc: t(
        'Trang mở đầu dành riêng cho lời chúc, dịp kỷ niệm, ngày tặng và chữ ký của ba mẹ hoặc ông bà gửi con.',
        'An opening keepsake page reserved for your family’s personal message, occasion, date, and loving signature.'
      ),
    },
    {
      title: t('Kèm bản đọc số PDF lưu giữ', 'Digital PDF Keepsake'),
      desc: t(
        'Mọi gói sách bìa cứng đều đi kèm tệp PDF sắc nét để ba mẹ đọc cùng bé khi đi du lịch hoặc gửi tặng người thân ở xa.',
        'Every hardcover package includes a crisp digital PDF companion for trips or sharing with grandparents abroad.'
      ),
    },
  ];

  return (
    <main className={e.page} data-tb-component-id="TheBookPage">
      <section className={e.heroBanner}>
        <div className={e.wrap}>
          <div className={e.heroSplit}>
            <div className={e.heroCopy}>
              <p className={e.kicker}>{t('Cuốn sách in bìa cứng TaleBean', 'The Printed TaleBean Book')}</p>
              <h1 className={e.heroTitle}>
                {t('Một cuốn sách thật ', 'A real hardcover keepsake ')}
                <em>{t('được làm để con giữ mãi.', 'crafted to last a childhood.')}</em>
              </h1>
              <p className={e.heroLead}>
                {t(
                  'Từ cảm giác chạm tay lên lớp bìa cứng mịn lì đến sắc màu trong trẻo trên từng trang giấy dày — TaleBean chăm chút mỗi chi tiết để cuốn sách mang tên con trở thành kỷ vật gia đình.',
                  'From the tactile matte hardcover to luminous color on thick art paper, every physical detail is crafted so your child’s story feels like a treasured bookstore heirloom.'
                )}
              </p>
              <div className={e.heroActions}>
                <Link href="/create" className={e.goldBtn}>
                  {t('Tạo cuốn sách của bé', 'Create your book')}
                </Link>
                <a href="#pricing" className={e.ghostBtn}>
                  {t('Xem bảng gói sách', 'View book packages')}
                </a>
              </div>
            </div>

            <div className={e.heroVisualCol}>
              <div className={e.heroCraftCollage}>
                <figure className={e.heroCraftCard}>
                  <img
                    src="/v71/physical_hardcover_craft_1796797376302.jpg"
                    alt={t('Chi tiết bìa cứng cán mờ và gáy sách TaleBean', 'TaleBean matte hardcover and binding detail')}
                    width={600}
                    height={448}
                    loading="eager"
                    decoding="async"
                  />
                  <figcaption>{t('Bìa cứng cán mờ · 20 × 20 cm', 'Matte hardcover · 20 × 20 cm')}</figcaption>
                </figure>
                <figure className={e.heroCraftCard}>
                  <img
                    src="/v71/physical_heirloom_book_1796797901348.jpg"
                    alt={t('Cuốn sách kỷ vật mở phẳng trên bàn gỗ ấm', 'Heirloom storybook resting open on warm wood')}
                    width={600}
                    height={448}
                    loading="eager"
                    decoding="async"
                  />
                  <figcaption>{t('Giấy mỹ thuật dày mịn chống lóa', 'Heavyweight anti-glare art paper')}</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={e.section}>
        <div className={e.wrap}>
          <div className={e.sectionHead}>
            <p className={e.lightKicker}>{t('Chất liệu & Hoàn thiện', 'Craft & Materials')}</p>
            <h2>{t('Thiết kế dành riêng cho đôi tay trẻ nhỏ', 'Built for curious little hands')}</h2>
            <p>
              {t(
                'Sách tranh cá nhân hóa không chỉ để xem một lần — đó là cuốn sách bé sẽ ôm đi ngủ và đòi ba mẹ đọc lại mỗi tối.',
                'A personalized storybook isn’t read just once—it becomes the book your child pulls off the shelf night after night.'
              )}
            </p>
          </div>

          <div className={s.galleryTriad} style={{ marginBottom: 32 }}>
            <img
              src="/v71/physical_hardcover_craft_1796797376302.jpg"
              alt={t('Chi tiết bìa cứng và gáy sách TaleBean', 'TaleBean hardcover binding detail')}
              width={600}
              height={448}
              loading="eager"
              decoding="async"
            />
            <img
              src="/v71/physical_heirloom_book_1796797901348.jpg"
              alt={t('Cuốn sách kỷ niệm 20 x 20 cm trên bàn gỗ', '20 x 20 cm heirloom book')}
              width={600}
              height={448}
              loading="eager"
              decoding="async"
            />
            <img
              src="/assets/customer-preview/spread-15.jpg"
              alt={t('Trang đôi minh họa sắc nét trong sách TaleBean', 'Illustrated double-page spread')}
              width={600}
              height={448}
              loading="eager"
              decoding="async"
            />
          </div>

          <div className={s.specGrid}>
            {specs.map(spec => (
              <article key={spec.title} className={s.specBox}>
                <strong>{spec.title}</strong>
                <p>{spec.desc}</p>
              </article>
            ))}
          </div>

          <div className={s.backCoverShowcase}>
            <div className={s.backCoverMockup} aria-label={t('Mô phỏng bìa sau sách in TaleBean', 'TaleBean printed book back cover mockup')}>
              <span className={s.backCoverSpineEdge} aria-hidden="true" />
              <div className={s.backCoverCenter}>
                <img
                  src="/brand/logo-bw-transparent.png"
                  alt="TaleBean"
                  width={108}
                  height={52}
                />
                <span className={s.backCoverDivider} aria-hidden="true" />
                <p className={s.backCoverTagline}>
                  {t('Một câu chuyện kể về con', 'A story told about your child')}
                </p>
              </div>
              <span className={s.backCoverFooterMark}>
                {t('Khổ vuông 20 × 20 cm · Ấn bản cá nhân hóa', '20 × 20 cm Square · Personalized Edition')}
              </span>
            </div>

            <div className={s.backCoverInfo}>
              <p className={e.lightKicker}>{t('Bìa sau ấn bản bìa cứng', 'Hardcover Back-Cover Imprint')}</p>
              <h3>{t('Tuổi thơ con trong từng trang sách', "Your child's childhood in every page")}</h3>
              <p>
                {t(
                  'Bìa sau tối giản trên nền Midnight Navy cán mờ giữ vẹn nguyên vẻ sang trọng như một cuốn sách tranh sưu tầm, đi kèm dấu ấn thương hiệu TaleBean và dòng thông điệp tinh tế “Một câu chuyện kể về con”.',
                  'The matte Midnight Navy back cover stays calm and heirloom-worthy, finished with the TaleBean mark and its quiet signature tagline.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={e.sectionAlt}>
        <div className={e.wrap}>
          <CandidatePackages116 />
          <CommercialTrust116 />
        </div>
      </section>

      <section className={e.closingBanner}>
        <div className={e.wrap}>
          <h2>
            {t(
              'Để con là nhân vật chính trong câu chuyện của mình.',
              'Let your child be the hero of their own story.'
            )}
          </h2>
          <p>
            {t(
              'Mỗi cuốn sách được đóng gói chống sốc cẩn thận tại TP. Hồ Chí Minh và giao tận tay trên toàn quốc.',
              'Every printed copy is corner-protected in Ho Chi Minh City and shipped nationwide across Vietnam.'
            )}
          </p>
          <div className={e.heroActions} style={{ justifyContent: 'center' }}>
            <Link href="/create" className={e.goldBtn}>
              {t('Tạo thử sách cho bé', 'Try creating a book')}
            </Link>
            <Link href="/shipping" className={e.ghostBtn}>
              {t('Ước tính phí giao hàng', 'Estimate shipping fee')}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
