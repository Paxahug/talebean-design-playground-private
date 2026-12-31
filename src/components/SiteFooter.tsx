import { Link } from '@/adapters/router';
import { SITE_CONFIG } from '@/shared/siteConfig';
import { useLanguage } from '@/i18n/LanguageContext';
import s from './SiteFooter.module.css';

// Temporarily hidden per PO request; flip to true when ready to launch Gift occasion pages.
const SHOW_GIFTS_COLUMN = false;

export function SiteFooter() {
  const { t } = useLanguage();

  const giftLinks = [
    { href: '/create', label: t('Mọi dịp đặc biệt', 'Every occasion') },
    { href: '/create', label: t('Quà Ngày của Cha', "Father's Day") },
    { href: '/create', label: t('Quà Giáng sinh & Tết', 'Holiday gifts') },
    { href: '/social-stories', label: t('Đón em bé mới chào đời', 'New sibling') },
    { href: '/create', label: t('Quà sinh nhật bé', 'Birthday gifts') },
    { href: '/create', label: t('Thôi nôi · Sinh nhật 1 tuổi', 'First birthday') },
    { href: '/create', label: t('Quà Ngày của Mẹ', "Mother's Day") },
    { href: '/create', label: t('Gửi quà điện tử', 'Send an e-gift') },
  ];

  const bookLinks = [
    { href: '/how-it-works', label: t('Cách tạo sách', 'How it works') },
    { href: '/the-book', label: t('Cuốn sách in', 'The printed book') },
    { href: '/video', label: t('Video kể chuyện (StoryMotion)', 'StoryMotion Video') },
    { href: '/styles', label: t('Phong cách minh họa', 'Art styles') },
    { href: '/stories', label: t('Kho truyện mẫu', 'Sample stories') },
  ];

  const helpLinks = [
    { href: '/shipping', label: t('Vận chuyển & Tra cứu đơn', 'Shipping & order tracking') },
    { href: '/faq', label: t('Câu hỏi thường gặp', 'Questions & FAQ') },
    { href: '/contact', label: t('Liên hệ hỗ trợ', 'Contact us') },
    { href: '/privacy-policy', label: t('Chính sách bảo mật', 'Privacy') },
    { href: '/terms-of-service', label: t('Điều khoản dịch vụ', 'Terms') },
  ];

  const moreLinks = [
    { href: '/stories-for-education', label: t('Truyện cho giáo dục', 'For teachers & schools') },
    { href: '/bedtime-stories', label: t('Truyện chúc ngủ ngon', 'Bedtime stories') },
    { href: '/stories-for-all', label: t('Truyện cho mọi em nhỏ', 'Stories for every child') },
    { href: '/social-stories', label: t('Truyện kỹ năng xã hội', 'Social stories') },
    { href: '/about-us', label: t('Về TaleBean', 'About us') },
    { href: '/blog', label: t('Góc chia sẻ (Blog)', 'Blog') },
  ];

  return (
    <footer
      data-tb-component-id="SiteFooter"
      className={s.footer}
      aria-label={t('Chân trang TaleBean', 'TaleBean Footer')}
    >
      <div className={s.wrap}>
        <div className={`${s.topGrid} ${SHOW_GIFTS_COLUMN ? s.topGridWithGifts : ''}`}>
          <div className={s.brandCol}>
            <Link
              href="/"
              className={s.brandLink}
              aria-label={t('TaleBean · Một câu chuyện kể về con', 'TaleBean · A story told about your child')}
            >
              <img
                src="/brand/logo-color-transparent.png"
                width={118}
                height={57}
                decoding="async"
                alt="TaleBean"
              />
            </Link>
            <p className={s.brandTagline}>
              {t('Một câu chuyện kể về con', 'A story told about your child')}
            </p>
            <p className={s.brandDesc}>
              {t(
                'Sách tranh cá nhân hóa dành cho người bạn yêu thương: mang tên con, gương mặt thân quen và câu chuyện được viết, minh họa riêng cho gia đình. Mọi lứa tuổi, mọi kỷ niệm đáng nhớ.',
                'Storybooks starring the children you love: their names, their familiar faces, and a story written and illustrated just for them. Every age, every cherished milestone.'
              )}
            </p>
          </div>

          {SHOW_GIFTS_COLUMN && (
            <div className={s.col} data-tb-footer-section="gifts">
              <h3 className={s.colTitle}>{t('Quà tặng', 'Gifts')}</h3>
              <ul className={s.linkList}>
                {giftLinks.map(item => (
                  <li key={item.label}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={s.col}>
            <h3 className={s.colTitle}>{t('Cuốn sách', 'The book')}</h3>
            <ul className={s.linkList}>
              {bookLinks.map(item => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={s.col}>
            <h3 className={s.colTitle}>{t('Hỗ trợ', 'Help')}</h3>
            <ul className={s.linkList}>
              {helpLinks.map(item => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={s.col}>
            <h3 className={s.colTitle}>{t('Khám phá thêm', 'More')}</h3>
            <ul className={s.linkList}>
              {moreLinks.map(item => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={s.bottomBar}>
          <span>
            © 2026 {SITE_CONFIG.brandName}.{' '}
            {t(
              'Sách truyện cá nhân hóa dành cho trẻ em Việt Nam.',
              'Personalized storybooks crafted for Vietnamese families.'
            )}
          </span>
          <nav className={s.bottomLegal} aria-label={t('Liên kết pháp lý', 'Legal links')}>
            <Link href="/privacy-policy">{t('Chính sách bảo mật', 'Privacy Policy')}</Link>
            <Link href="/terms-of-service">{t('Điều khoản dịch vụ', 'Terms of Service')}</Link>
            <Link href="/contact">{t('Liên hệ', 'Contact us')}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
