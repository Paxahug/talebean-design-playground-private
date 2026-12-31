import { Link } from '@/adapters/router';
import { SITE_CONFIG } from '@/shared/siteConfig';
import { useLanguage } from '@/i18n/LanguageContext';
import e from './EditorialPages.module.css';
import s from './Subpages.module.css';

export default function TermsOfServicePage() {
  const { lang, t } = useLanguage();

  const sections = [
    {
      id: 'intro',
      titleVi: '1. Giới thiệu & Chủ thể cung cấp dịch vụ',
      titleEn: '1. Overview & Service Provider',
      bodyVi: [
        `Các Điều khoản dịch vụ này điều chỉnh việc truy cập và sử dụng website ${SITE_CONFIG.brandName} do ${SITE_CONFIG.businessEntity} (${SITE_CONFIG.address}) vận hành tại Việt Nam.`,
        'Khi tạo bản xem trước hoặc đặt in sách truyện cá nhân hóa, bạn xác nhận mình là phụ huynh, người giám hộ hợp pháp hoặc người từ đủ 18 tuổi có đủ năng lực hành vi dân sự theo pháp luật Việt Nam.',
      ],
      bodyEn: [
        `These Terms of Service govern your use of ${SITE_CONFIG.brandName}, operated in Vietnam by ${SITE_CONFIG.businessEntity} (${SITE_CONFIG.address}).`,
        'By previewing or ordering a personalized storybook, you confirm that you are a parent, legal guardian, or adult aged 18+ with full legal capacity under Vietnamese law.',
      ],
    },
    {
      id: 'custom-goods',
      titleVi: '2. Đặc thù sản phẩm cá nhân hóa & Quy trình duyệt trước khi in',
      titleEn: '2. Custom Personalized Goods & Pre-Print Approval',
      bodyVi: [
        'Mỗi cuốn sách TaleBean được biên soạn và in ấn riêng theo tên bé, hình ảnh và lời đề tặng của từng gia đình. Do tính chất sản phẩm chế tác theo yêu cầu cá nhân:',
      ],
      bodyEn: [
        'Every TaleBean book is uniquely written and printed to order with your child’s name, illustrations, and dedication. Because each item is custom-made:',
      ],
      bulletsVi: [
        'Phụ huynh luôn được đọc, kiểm tra dấu tiếng Việt, chỉnh sửa chi tiết và bấm duyệt bản thảo trước khi đơn hàng chuyển sang công đoạn in ấn.',
        'Tranh mẫu định hướng trên website chỉ nhằm minh họa phong cách nghệ thuật, tách biệt với tranh thành phẩm cá nhân hóa của bé.',
        'Sau khi bản in đã được duyệt và gửi xuống xưởng in, đơn hàng không thể hủy ngang để hoàn tiền theo quy định ngoại lệ đối với hàng hóa sản xuất theo yêu cầu riêng.',
      ],
      bulletsEn: [
        'Parents always review spelling, diacritics, and illustrations and explicitly approve the draft before printing begins.',
        'Directional sample artwork on the site illustrates art styles and is separate from your child’s final custom book.',
        'Once approved and sent to press, custom printed books cannot be canceled for a change-of-mind refund.',
      ],
    },
    {
      id: 'shipping-returns',
      titleVi: '3. Giao hàng nội địa, Kiểm tra nhận hàng & Chính sách in lại miễn phí',
      titleEn: '3. Vietnam Delivery, Inspection & Free Replacement Guarantee',
      bodyVi: [
        'TaleBean tôn trọng đầy đủ quyền lợi người tiêu dùng theo Luật Bảo vệ quyền lợi người tiêu dùng 2023 của Việt Nam:',
      ],
      bodyEn: [
        'TaleBean upholds consumer protections under Vietnam’s Law on Protection of Consumer Rights:',
      ],
      bulletsVi: [
        'Phí vận chuyển nội địa và thời gian giao hàng dự kiến được hiển thị minh bạch trước khi xác nhận đơn.',
        'Nếu cuốn sách gặp lỗi in ấn (nhòe mực, thiếu trang, sai gáy), hư hại hoặc móp méo trong quá trình vận chuyển, phụ huynh chỉ cần chụp ảnh gửi về TaleBean trong vòng 7 ngày kể từ ngày nhận hàng.',
        'TaleBean cam kết in lại và gửi bù miễn phí 100% (bao gồm cả phí vận chuyển) hoặc hoàn tiền tương ứng theo thỏa thuận với khách hàng.',
      ],
      bulletsEn: [
        'Domestic shipping fees and estimated delivery dates are shown transparently prior to checkout.',
        'If a printed book arrives with printing defects, binding issues, or transit damage, share a photo with our support team within 7 days of delivery.',
        'TaleBean will reprint and ship a replacement at 100% zero cost (including shipping) or issue a mutually agreed refund.',
      ],
    },
    {
      id: 'user-content',
      titleVi: '4. Quyền sở hữu trí tuệ & Trách nhiệm nội dung người dùng',
      titleEn: '4. Intellectual Property & User Content',
      bulletsVi: [
        'Phụ huynh giữ toàn bộ quyền đối với ảnh chân dung, tên gọi và lời đề tặng cá nhân do gia đình cung cấp, đồng thời cam đoan có quyền hợp pháp sử dụng ảnh của trẻ trong cuốn sách.',
        'Bố cục thiết kế, thương hiệu TaleBean, khung thế giới truyện gốc và giao diện website thuộc quyền sở hữu của TaleBean.',
        'Cuốn sách in và tệp PDF thành phẩm được cấp phép cho mục đích đọc, lưu giữ kỷ niệm gia đình và làm quà tặng phi thương mại.',
      ],
      bulletsEn: [
        'Parents retain full ownership of all uploaded photos and personal dedications and confirm legal right to include the child’s likeness.',
        'TaleBean branding, layout systems, original story frameworks, and website design remain TaleBean intellectual property.',
        'Finished printed books and digital PDFs are licensed for personal family reading and non-commercial gifting.',
      ],
    },
    {
      id: 'pricing-preview',
      titleVi: '5. Hiển thị giá & Lưu ý về phiên bản xem trước',
      titleEn: '5. Pricing Display & Preview Notice',
      bodyVi: [
        'Tất cả mức giá hiển thị (VNĐ) sẽ bao gồm đầy đủ thông tin thuế và phí vận chuyển minh bạch khi mở bán chính thức. Ở phiên bản xem trước giao diện hiện tại, các gói sách và biểu mẫu hoạt động ở chế độ trải nghiệm trước và chưa kết nối thanh toán trực tuyến.',
      ],
      bodyEn: [
        'When live commerce opens, all VND prices will clearly display applicable taxes and domestic shipping prior to payment. In this interface preview, packages and forms are for preview experience only with no live payments connected.',
      ],
    },
    {
      id: 'law',
      titleVi: '6. Luật áp dụng & Giải quyết tranh chấp',
      titleEn: '6. Governing Law & Dispute Resolution',
      bodyVi: [
        'Điều khoản dịch vụ này được giải thích và điều chỉnh theo pháp luật nước Cộng hòa Xã hội Chủ nghĩa Việt Nam. Mọi phát sinh sẽ được ưu tiên trao đổi thiện chí, nhanh chóng và bảo vệ trải nghiệm tốt nhất cho gia đình trước khi áp dụng các thủ tục giải quyết tranh chấp theo luật định.',
      ],
      bodyEn: [
        'These Terms are governed by the laws of the Socialist Republic of Vietnam. Any concerns are first resolved amicably and promptly with our support team to ensure a warm experience for your family.',
      ],
    },
  ];

  return (
    <main className={e.page} data-tb-component-id="TermsOfServicePage">
      <section className={e.heroBanner}>
        <div className={e.wrap}>
          <p className={e.kicker}>{t('ĐIỀU KHOẢN & CAM KẾT DỊCH VỤ', 'TERMS & CONSUMER COMMITMENT')}</p>
          <h1 className={e.heroTitle}>
            {t('Điều khoản dịch vụ ', 'Terms of Service ')}
            <em>{t('minh bạch cho gia đình Việt.', 'built on clarity & trust.')}</em>
          </h1>
          <p className={e.heroLead}>
            {t(
              'Biên soạn rõ ràng, dễ hiểu cho hoạt động của TaleBean tại Việt Nam — đề cao quyền duyệt bản thảo trước khi in và cam kết đổi in miễn phí khi có lỗi vận chuyển.',
              'Plain-language terms tailored for TaleBean in Vietnam—centered on pre-print parent approval and a free replacement guarantee for any print or transit defect.'
            )}
          </p>
        </div>
      </section>

      <section className={e.section}>
        <div className={e.wrap}>
          <div className={s.legalLayout}>
            <aside className={s.legalToc} aria-label={t('Mục lục điều khoản', 'Terms contents')}>
              <strong>{t('Nội dung chính', 'On this page')}</strong>
              <ul>
                {sections.map(sec => (
                  <li key={sec.id}>
                    <a href={`#${sec.id}`}>{lang === 'en' ? sec.titleEn : sec.titleVi}</a>
                  </li>
                ))}
              </ul>
            </aside>

            <article className={s.legalBody}>
              {sections.map(sec => (
                <section key={sec.id} id={sec.id} className={s.legalSection}>
                  <h2>{lang === 'en' ? sec.titleEn : sec.titleVi}</h2>
                  {(lang === 'en' ? sec.bodyEn : sec.bodyVi)?.map(p => (
                    <p key={p}>{p}</p>
                  ))}
                  {(lang === 'en' ? sec.bulletsEn : sec.bulletsVi) && (
                    <ul>
                      {(lang === 'en' ? sec.bulletsEn : sec.bulletsVi)!.map(item => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className={s.statusNote}>
                {t(
                  'Xem thêm ',
                  'Also read our '
                )}
                <Link href="/privacy-policy" style={{ fontWeight: 700, textDecoration: 'underline' }}>
                  {t('Chính sách bảo mật', 'Privacy Policy')}
                </Link>
                {' · '}
                <Link href="/shipping" style={{ fontWeight: 700, textDecoration: 'underline' }}>
                  {t('Vận chuyển & Tra cứu đơn', 'Shipping & Tracking')}
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
