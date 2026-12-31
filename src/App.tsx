import { useEffect } from 'react';
import { PlaygroundRouterProvider, navigatePlayground, usePathname } from '@/adapters/router';
import { MotionProvider } from '@/motion/primitives';
import { LanguageProvider, useLanguage } from '@/i18n/LanguageContext';
import { JourneyHeader } from '@/components/sky/JourneyHeader';
import { SiteFooter } from '@/components/SiteFooter';
import HybridHome from '@/components/hybrid/HybridHome';
import CreatePage from '@/pages/CreatePage';
import AboutPage from '@/pages/AboutPage';
import StoriesPage from '@/pages/StoriesPage';
import StylesPage from '@/pages/StylesPage';
import HowItWorksPage from '@/pages/HowItWorksPage';
import ShippingPage from '@/pages/ShippingPage';
import FaqPage from '@/pages/FaqPage';
import ContactPage from '@/pages/ContactPage';
import PrivacyPolicyPage from '@/pages/PrivacyPolicyPage';
import TermsOfServicePage from '@/pages/TermsOfServicePage';
import TheBookPage from '@/pages/TheBookPage';
import BlogPage from '@/pages/BlogPage';
import VideoPage from '@/pages/VideoPage';
import {
  BedtimeStoriesPage,
  EducationStoriesPage,
  SocialStoriesPage,
  StoriesForAllPage,
} from '@/pages/ThemeStoryPages';
import layoutStyles from '@/styles/layout.module.css';

function normalizePath(raw: string): string {
  if (!raw || raw === '/') return '/';
  return raw.replace(/\/+$/, '') || '/';
}

function PlaygroundRoutes() {
  const pathname = normalizePath(usePathname());

  useEffect(() => {
    if (pathname === '/animation-playground') {
      navigatePlayground('/');
    }
  }, [pathname]);

  if (pathname === '/create') return <CreatePage />;
  if (pathname === '/stories') return <StoriesPage />;
  if (pathname === '/styles') return <StylesPage />;
  if (pathname === '/how-it-works') return <HowItWorksPage />;
  if (pathname === '/the-book') return <TheBookPage />;
  if (pathname === '/shipping') return <ShippingPage />;
  if (pathname === '/faq') return <FaqPage />;
  if (pathname === '/contact') return <ContactPage />;
  if (pathname === '/privacy-policy') return <PrivacyPolicyPage />;
  if (pathname === '/terms-of-service') return <TermsOfServicePage />;
  if (pathname === '/stories-for-education') return <EducationStoriesPage />;
  if (pathname === '/bedtime-stories') return <BedtimeStoriesPage />;
  if (pathname === '/stories-for-all') return <StoriesForAllPage />;
  if (pathname === '/social-stories') return <SocialStoriesPage />;
  if (pathname === '/about' || pathname === '/about-us') return <AboutPage />;
  if (pathname === '/blog') return <BlogPage />;
  if (pathname === '/video') return <VideoPage />;
  return <HybridHome />;
}

const SHOW_PLAYGROUND_BANNER = false;

function AppShell() {
  const { t } = useLanguage();
  return (
    <div className={`${layoutStyles.body} tb-playground-root`}>
      {SHOW_PLAYGROUND_BANNER && (
        <div
          role="note"
          style={{
            background: '#090e22',
            color: '#cbd5e1',
            fontSize: 12,
            padding: '6px 14px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 8,
            borderBottom: '1px solid rgba(244, 211, 138, 0.1)',
          }}
        >
          <span>
            {t(
              'TaleBean Design Playground · Standalone Frontend-Only (Dữ liệu mô phỏng · 0 Paid API)',
              'TaleBean Design Playground · Standalone Frontend-Only (Simulated Data · 0 Paid APIs)'
            )}
          </span>
          <span>Source snapshot: 6dca6113 (Wave 116)</span>
        </div>
      )}
      <JourneyHeader />
      <div className={layoutStyles.content}>
        <PlaygroundRoutes />
      </div>
      <SiteFooter />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PlaygroundRouterProvider>
        <MotionProvider>
          <AppShell />
        </MotionProvider>
      </PlaygroundRouterProvider>
    </LanguageProvider>
  );
}
