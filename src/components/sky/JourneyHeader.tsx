import { useEffect, useState } from 'react';
import { Link, usePathname } from '@/adapters/router';
import { getCopy } from '@/content/marketing-content';
import { useLanguage } from '@/i18n/LanguageContext';
import styles from './JourneyHeader.module.css';

function GlobeIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.8 12h18.4" />
      <path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19Z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function JourneyHeader() {
  const path = usePathname();
  const { lang, setLang, toggleLang, t } = useLanguage();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginStatus, setLoginStatus] = useState<string | null>(null);
  const [showMobileStickyCta, setShowMobileStickyCta] = useState(false);

  const studio = path === '/create';
  const home = path === '/';
  const darkHeader = home || path === '/video' || path === '/stories';

  const closeDrawer = () => setDrawerOpen(false);

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [path]);

  // Escape closes drawer or login dialog
  useEffect(() => {
    if (!loginOpen && !drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLoginOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [loginOpen, drawerOpen]);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  // Sticky bottom CTA on mobile after scrolling past the hero on homepage
  useEffect(() => {
    if (!home) {
      setShowMobileStickyCta(false);
      return;
    }
    const handleScroll = () => {
      const heroEl = document.getElementById('hero');
      const threshold = heroEl ? Math.max(360, heroEl.offsetHeight - 100) : 520;
      setShowMobileStickyCta(window.scrollY > threshold);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [home]);

  function openLogin() {
    closeDrawer();
    setLoginStatus(null);
    setLoginOpen(true);
  }

  useEffect(() => {
    const onOpenLogin = () => {
      setDrawerOpen(false);
      setLoginStatus(null);
      setLoginOpen(true);
    };
    window.addEventListener('tb:open-login', onOpenLogin);
    return () => window.removeEventListener('tb:open-login', onOpenLogin);
  }, []);

  function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = loginEmail.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setLoginStatus(
        t(
          'Vui lòng nhập một địa chỉ email hợp lệ để xem thử trạng thái đăng nhập.',
          'Please enter a valid email address to preview the sign-in flow.'
        )
      );
      return;
    }
    setLoginStatus(
      t(
        `Đã ghi nhận trải nghiệm xem trước cho ${trimmed}. Hiện chưa kết nối tài khoản trực tuyến.`,
        `Preview sign-in noted for ${trimmed}. No live account is connected in this preview.`
      )
    );
  }

  const compactLangToggle = (
    <button
      type="button"
      className={styles.langCompactBtn}
      onClick={toggleLang}
      aria-label={
        lang === 'vi'
          ? 'Chuyển ngôn ngữ sang Tiếng Anh (EN)'
          : 'Switch language to Vietnamese (VI)'
      }
      title={lang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
    >
      <GlobeIcon />
      <span>{lang === 'vi' ? 'VI' : 'EN'}</span>
    </button>
  );

  return (
    <>
      <div
        className={`${styles.headerShell} ${darkHeader ? styles.homeShell : ''} ${studio ? styles.studioShell : ''}`}
      >
        <header
          data-tb-component-id="JourneyHeader"
          className={`${styles.header} ${studio ? styles.studio : ''}`}
        >
          <Link
            href="/"
            className={styles.brand}
            aria-label={t('TaleBean · Trang chủ', 'TaleBean · Home')}
            onClick={closeDrawer}
          >
            <img
              src={darkHeader ? '/brand/logo-bw-transparent.png' : '/brand/logo-color-transparent.png'}
              alt="TaleBean"
              width={110}
              height={52}
              decoding="async"
            />
          </Link>

          {studio ? (
            <div className={styles.studioNav}>
              <Link href="/" onClick={closeDrawer}>
                {t('← Trang chủ', '← Home')}
              </Link>
              <Link href="/stories" className={styles.studioNavHideMobile} onClick={closeDrawer}>
                {t('Kho truyện', 'Stories')}
              </Link>
              <Link href="/video" className={styles.studioNavHideMobile} onClick={closeDrawer}>
                {t('Video kể chuyện', 'Story Videos')}
              </Link>
              <Link href="/styles" className={styles.studioNavHideMobile} onClick={closeDrawer}>
                {t('Phong cách', 'Art styles')}
              </Link>
              <Link href="/how-it-works" className={styles.studioNavHideMobile} onClick={closeDrawer}>
                {t('Hướng dẫn', 'How it works')}
              </Link>
              {compactLangToggle}
            </div>
          ) : (
            <div className={styles.rightCluster}>
              <nav className={styles.nav} aria-label={t('Điều hướng TaleBean', 'TaleBean Navigation')}>
                <Link href="/stories" aria-current={path === '/stories' ? 'page' : undefined}>
                  {t('Kho truyện', 'Stories')}
                </Link>
                <Link href="/video" aria-current={path === '/video' ? 'page' : undefined}>
                  {t('Video kể chuyện', 'Story Videos')}
                </Link>
                <Link href="/styles" aria-current={path === '/styles' ? 'page' : undefined}>
                  {t('Phong cách', 'Art styles')}
                </Link>
                <Link href="/how-it-works" aria-current={path === '/how-it-works' ? 'page' : undefined}>
                  {t('Hướng dẫn', 'How it works')}
                </Link>
                <Link href="/the-book#pricing" aria-current={path === '/the-book' ? 'page' : undefined}>
                  {t('Giá', 'Pricing')}
                </Link>
              </nav>

              <span className={styles.divider} aria-hidden="true" />

              <div className={styles.actionGroup}>
                <button type="button" className={styles.loginBtn} onClick={openLogin}>
                  {t('Đăng nhập', 'Sign in')}
                </button>
                <Link href="/create" className={styles.cta} data-tb-content-id="home.hero.cta">
                  <span className={styles.ctaLong}>{getCopy('home.hero.cta', lang)}</span>
                  <span className={styles.ctaShort}>{t('Tạo truyện', 'Create')}</span>
                </Link>
                <span className={styles.desktopLangWrap}>{compactLangToggle}</span>
              </div>

              <button
                type="button"
                className={styles.hamburgerBtn}
                aria-label={t('Mở menu điều hướng', 'Open navigation menu')}
                aria-expanded={drawerOpen}
                aria-controls="tb-mobile-drawer"
                onClick={() => setDrawerOpen(true)}
              >
                <MenuIcon />
              </button>
            </div>
          )}
        </header>
      </div>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className={styles.drawerBackdrop}
          onClick={e => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <aside
            id="tb-mobile-drawer"
            className={styles.drawerPanel}
            role="dialog"
            aria-modal="true"
            aria-label={t('Menu điều hướng TaleBean', 'TaleBean navigation drawer')}
          >
            <div className={styles.drawerHeader}>
              <div className={styles.drawerBrandStack}>
                <img
                  src="/brand/logo-bw-transparent.png"
                  alt="TaleBean"
                  width={94}
                  height={44}
                  className={styles.drawerLogo}
                />
                <span className={styles.drawerTagline}>
                  {t('Một câu chuyện kể về con', 'A story told about your child')}
                </span>
              </div>
              <button
                type="button"
                className={styles.drawerClose}
                aria-label={t('Đóng menu', 'Close menu')}
                onClick={closeDrawer}
              >
                ×
              </button>
            </div>

            <nav className={styles.drawerNav} aria-label={t('Điều hướng di động', 'Mobile navigation')}>
              <Link href="/" onClick={closeDrawer}>
                {t('Trang chủ', 'Home')}
              </Link>
              <Link href="/stories" onClick={closeDrawer}>
                {t('Kho truyện mẫu', 'Sample stories')}
              </Link>
              <Link href="/video" onClick={closeDrawer}>
                {t('Video kể chuyện', 'Story Videos')}
              </Link>
              <Link href="/styles" onClick={closeDrawer}>
                {t('15 Phong cách minh họa', '15 Art styles')}
              </Link>
              <Link href="/how-it-works" onClick={closeDrawer}>
                {t('Hướng dẫn tạo sách', 'How it works')}
              </Link>
              <Link href="/the-book#pricing" onClick={closeDrawer}>
                {t('Chất lượng sách & Giá', 'The printed book & Pricing')}
              </Link>
              <Link href="/shipping" onClick={closeDrawer}>
                {t('Vận chuyển & Tra cứu', 'Shipping & Tracking')}
              </Link>
              <Link href="/faq" onClick={closeDrawer}>
                {t('Câu hỏi thường gặp', 'FAQ')}
              </Link>
            </nav>

            <div className={styles.drawerDivider} aria-hidden="true" />

            <div className={styles.drawerLangRow}>
              <span>{t('Ngôn ngữ hiển thị', 'Language')}</span>
              <div className={styles.drawerLangPills} role="group" aria-label={t('Chọn ngôn ngữ', 'Select language')}>
                <button
                  type="button"
                  aria-pressed={lang === 'vi'}
                  className={lang === 'vi' ? styles.drawerLangActive : ''}
                  onClick={() => setLang('vi')}
                >
                  Tiếng Việt
                </button>
                <button
                  type="button"
                  aria-pressed={lang === 'en'}
                  className={lang === 'en' ? styles.drawerLangActive : ''}
                  onClick={() => setLang('en')}
                >
                  English
                </button>
              </div>
            </div>

            <div className={styles.drawerFooter}>
              <button type="button" className={styles.drawerLoginBtn} onClick={openLogin}>
                {t('Đăng nhập phụ huynh', 'Parent sign in')}
              </button>
              <Link href="/create" className={styles.drawerCta} onClick={closeDrawer}>
                {getCopy('home.hero.cta', lang)}
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Lightweight Mobile Sticky Bottom CTA when scrolled past Hero */}
      {home && showMobileStickyCta && !drawerOpen && !loginOpen && (
        <div className={styles.mobileStickyBar} role="region" aria-label={t('Tạo truyện nhanh', 'Quick create')}>
          <div className={styles.mobileStickyInner}>
            <span className={styles.mobileStickyText}>
              {t('Biến bé thành nhân vật chính', 'Make your child the hero')}
            </span>
            <Link href="/create" className={styles.mobileStickyBtn}>
              {getCopy('home.hero.cta', lang)}
            </Link>
          </div>
        </div>
      )}

      {loginOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="tb-login-heading"
          onClick={e => {
            if (e.target === e.currentTarget) setLoginOpen(false);
          }}
        >
          <div className={styles.modalCard}>
            <div className={styles.modalHeader}>
              <h2 id="tb-login-heading">{t('Đăng nhập TaleBean', 'Sign in to TaleBean')}</h2>
              <button
                type="button"
                className={styles.modalClose}
                aria-label={t('Đóng cửa sổ đăng nhập', 'Close sign-in dialog')}
                onClick={() => setLoginOpen(false)}
              >
                ×
              </button>
            </div>
            <p className={styles.modalNote}>
              {t(
                'Theo dõi các bản nháp sách và đơn hàng của gia đình. Hiện bạn đang ở chế độ xem trước giao diện.',
                'Track your family story drafts and print orders. You are currently in frontend preview mode.'
              )}
            </p>
            <form className={styles.modalForm} onSubmit={handleLoginSubmit} noValidate>
              <label>
                {t('Email của phụ huynh', 'Parent email')}
                <input
                  type="email"
                  value={loginEmail}
                  onChange={e => setLoginEmail(e.target.value)}
                  placeholder={t('vi-du@giadinh.vn', 'name@family.example')}
                  autoComplete="email"
                />
              </label>
              <button type="submit" className={styles.modalSubmit}>
                {t('Tiếp tục với email', 'Continue with email')}
              </button>
              <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5, color: '#5b637c' }}>
                {t(
                  'Chế độ xem trước giao diện — chức năng đăng nhập chưa kết nối máy chủ và không gửi dữ liệu ra ngoài.',
                  'Interface preview mode — sign-in is not connected to a server and does not transmit your email.'
                )}
              </p>
            </form>
            {loginStatus && (
              <p className={styles.modalFeedback} role="status">
                {loginStatus}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
