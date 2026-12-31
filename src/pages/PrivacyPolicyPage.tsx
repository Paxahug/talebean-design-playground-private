import { Link } from '@/adapters/router';
import { SITE_CONFIG } from '@/shared/siteConfig';
import { useLanguage } from '@/i18n/LanguageContext';
import e from './EditorialPages.module.css';
import s from './Subpages.module.css';

export default function PrivacyPolicyPage() {
  const { lang, t } = useLanguage();

  const sections = [
    {
      id: 'scope',
      titleVi: '1. Phạm vi áp dụng & Cơ sở pháp lý tại Việt Nam',
      titleEn: '1. Scope & Vietnam Legal Framework',
      bodyVi: [
        `Chính sách bảo mật này mô tả cách ${SITE_CONFIG.brandName} (vận hành bởi ${SITE_CONFIG.businessEntity}, trụ sở tại ${SITE_CONFIG.address}) thu thập, sử dụng, lưu trữ và bảo vệ dữ liệu cá nhân của phụ huynh và trẻ em khi sử dụng website và dịch vụ sách truyện cá nhân hóa.`,
        'Mọi hoạt động xử lý dữ liệu cá nhân tại TaleBean được thiết kế để tuân thủ Nghị định số 13/2023/NĐ-CP của Chính phủ Việt Nam về Bảo vệ dữ liệu cá nhân, Luật Trẻ em 2016 và các quy định pháp luật liên quan về an toàn thông tin mạng.',
      ],
      bodyEn: [
        `This Privacy Policy explains how ${SITE_CONFIG.brandName} (operated by ${SITE_CONFIG.businessEntity}, based in ${SITE_CONFIG.address}) collects, uses, stores, and protects personal data of parents and children across our personalized storybook platform.`,
        'All personal data processing is designed in compliance with Vietnam Decree No. 13/2023/ND-CP on Personal Data Protection, the Law on Children, and applicable Vietnamese cybersecurity regulations.',
      ],
    },
    {
      id: 'children-photos',
      titleVi: '2. Nguyên tắc đặc biệt đối với dữ liệu & hình ảnh trẻ em',
      titleEn: '2. Strict Protections for Children’s Data & Photos',
      bodyVi: [
        'Tài khoản đặt sách và tải ảnh lên TaleBean chỉ dành cho phụ huynh hoặc người giám hộ hợp pháp từ đủ 18 tuổi trở lên. Đối với trẻ em từ đủ 7 tuổi trở lên, theo quy định của Nghị định 13/2023/NĐ-CP, việc xử lý dữ liệu cá nhân của trẻ cần có sự đồng ý của cả phụ huynh/người giám hộ và chính trẻ.',
      ],
      bodyEn: [
        'Book creation and photo uploads are restricted to parents or legal guardians aged 18 and above. In accordance with Vietnam Decree 13/2023/ND-CP, processing personal data of children aged 7 and older requires consent from both the parent/guardian and the child.',
      ],
      bulletsVi: [
        'Không cần tải ảnh thật để xem thử bìa mẫu và lật trang mẫu trên trình duyệt.',
        'Ảnh của bé chỉ được sử dụng cho mục đích dựng minh họa cho cuốn sách mà phụ huynh đặt hàng.',
        'Định hướng vận hành của TaleBean là không bán, cho thuê hoặc chia sẻ hình ảnh trẻ em cho bên quảng cáo thứ ba; mọi chính sách xử lý dữ liệu khi kết nối hệ thống thật sẽ được công bố chi tiết trước khi mở đặt hàng.',
        'Không đăng tải hình ảnh thật của khách hàng lên website hay mạng xã hội nếu chưa có sự đồng ý riêng biệt từ phụ huynh.',
      ],
      bulletsEn: [
        'No real child photo is required to browse sample covers or test the book preview.',
        'Uploaded photos are intended solely to generate illustrations for the specific book ordered by the parent.',
        'TaleBean’s operating principle is never to sell, rent, or share children’s photos with third-party advertisers; full production data-processing notices will be published before live ordering opens.',
        'Customer photos are never displayed in marketing materials without separate, explicit consent from parents.',
      ],
    },
    {
      id: 'data-collected',
      titleVi: '3. Các nhóm dữ liệu TaleBean có thể thu thập khi đặt sách thật',
      titleEn: '3. Information Collected for Live Book Orders',
      bulletsVi: [
        'Thông tin cá nhân hóa cuốn sách: tên thường gọi của bé, độ tuổi đọc, chi tiết gia đình tự chọn, lời đề tặng và ảnh chân dung tham chiếu (nếu phụ huynh chủ động tải lên).',
        'Thông tin giao nhận nội địa: họ tên người nhận, số điện thoại liên hệ, địa chỉ giao hàng tại Việt Nam và email nhận bản PDF / hóa đơn.',
        'Thông tin kỹ thuật cơ bản: ngôn ngữ hiển thị (VI/EN) và bản nháp lưu cục bộ trên trình duyệt để tránh mất nội dung khi bạn đang soạn truyện.',
      ],
      bulletsEn: [
        'Story personalization inputs: child’s preferred name, age group, optional family memories, dedication message, and reference portrait (if uploaded).',
        'Vietnam fulfillment details: recipient name, phone number, domestic shipping address, and email for PDF delivery and order updates.',
        'Basic technical preferences: chosen display language (VI/EN) and local browser drafts so your story progress is not lost.',
      ],
    },
    {
      id: 'retention',
      titleVi: '4. Định hướng lưu trữ & Xóa dữ liệu khi vận hành chính thức',
      titleEn: '4. Planned Data Retention & Deletion Policy',
      bodyVi: [
        'Trong phiên xem thử trên trình duyệt hiện tại, mọi tùy chỉnh và ảnh bạn chọn chỉ hiển thị tạm cục bộ trên thiết bị và không gửi ra máy chủ ngoài.',
        'Khi hệ thống đặt in chính thức đi vào hoạt động, TaleBean dự kiến áp dụng thời hạn lưu trữ tối giản (bản nháp tài khoản, ảnh tham chiếu và tệp PDF thành phẩm có thời hạn tự động dọn dẹp rõ ràng, đồng thời hỗ trợ xóa sớm theo yêu cầu của phụ huynh sau khi nhận sách).',
      ],
      bodyEn: [
        'During this local browser preview, all selections and any photos you preview stay temporarily on your device with no external uploads.',
        'When live ordering launches, TaleBean plans to apply minimal retention periods with scheduled cleanup for drafts, reference photos, and finished PDFs, alongside parent-requested early deletion after delivery.',
      ],
    },
    {
      id: 'rights',
      titleVi: '5. Quyền của phụ huynh & Chủ thể dữ liệu',
      titleEn: '5. Parental & Data Subject Rights',
      bodyVi: [
        'Theo Nghị định 13/2023/NĐ-CP, phụ huynh và người giám hộ có đầy đủ các quyền sau đối với dữ liệu của mình và của bé:',
      ],
      bodyEn: [
        'Under Vietnam Decree 13/2023/ND-CP, parents and legal guardians have the following rights regarding their and their child’s personal data:',
      ],
      bulletsVi: [
        'Quyền được biết, quyền đồng ý và quyền rút lại sự đồng ý bất kỳ lúc nào.',
        'Quyền truy cập, xem lại, chỉnh sửa hoặc yêu cầu cung cấp bản sao dữ liệu cá nhân.',
        'Quyền yêu cầu xóa vĩnh viễn ảnh tham chiếu và bản thảo sách ngay sau khi nhận hàng.',
        'Quyền hạn chế hoặc phản đối việc xử lý dữ liệu và gửi khiếu nại theo quy định pháp luật Việt Nam.',
      ],
      bulletsEn: [
        'Right to be informed, to grant consent, and to withdraw consent at any time.',
        'Right to access, review, correct, or request a copy of personal data.',
        'Right to request permanent deletion of reference photos and drafts immediately after delivery.',
        'Right to restrict or object to processing and seek remedies under Vietnamese law.',
      ],
    },
    {
      id: 'contact',
      titleVi: '6. Đầu mối tiếp nhận yêu cầu bảo mật',
      titleEn: '6. Privacy Contact Desk',
      bodyVi: [
        `Mọi yêu cầu tra cứu hoặc xóa dữ liệu cá nhân xin gửi về ${SITE_CONFIG.supportEmail} hoặc qua trang Liên hệ của TaleBean. Chúng tôi phản hồi và xử lý yêu cầu xóa dữ liệu trong vòng 72 giờ kể từ khi xác minh đúng chủ đơn hàng.`,
      ],
      bodyEn: [
        `To exercise any privacy right or request immediate photo deletion, email ${SITE_CONFIG.supportEmail} or reach out via our Contact page. Verified deletion requests are processed within 72 hours.`,
      ],
    },
  ];

  return (
    <main className={e.page} data-tb-component-id="PrivacyPolicyPage">
      <section className={e.heroBanner}>
        <div className={e.wrap}>
          <p className={e.kicker}>{t('Pháp lý & An toàn dữ liệu', 'Legal & Data Safety')}</p>
          <h1 className={e.heroTitle}>
            {t('Chính sách bảo mật ', 'Privacy Policy & ')}
            <em>{t('& Quyền riêng tư gia đình.', 'Child Photo Protection.')}</em>
          </h1>
          <p className={e.heroLead}>
            {t(
              'Cập nhật định hướng cho hoạt động của TaleBean tại Việt Nam (tham chiếu Nghị định 13/2023/NĐ-CP). Ảnh của bé luôn thuộc về gia đình bạn.',
              'Tailored for TaleBean operations in Vietnam (referencing Decree 13/2023/ND-CP). Your child’s photos always belong to your family.'
            )}
          </p>
        </div>
      </section>

      <section className={e.section}>
        <div className={e.wrap}>
          <div className={s.legalLayout}>
            <aside className={s.legalToc} aria-label={t('Mục lục chính sách', 'Policy contents')}>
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
                  'Chính sách bảo mật này được biên soạn theo định hướng vận hành tại Việt Nam của TaleBean để luôn bảo vệ quyền riêng tư của phụ huynh và trẻ nhỏ.',
                  'This policy is tailored for TaleBean’s operations in Vietnam to protect the privacy of parents and children at every step.'
                )}{' '}
                <Link href="/contact" style={{ fontWeight: 700, textDecoration: 'underline' }}>
                  {t('Liên hệ bộ phận hỗ trợ', 'Contact support')}
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
