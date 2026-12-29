import { PlaygroundRouterProvider, usePathname } from '@/adapters/router';
import { MotionProvider } from '@/motion/primitives';
import { JourneyHeader } from '@/components/sky/JourneyHeader';
import { SiteFooter } from '@/components/SiteFooter';
import HybridHome from '@/components/hybrid/HybridHome';
import CreatePage from '@/pages/CreatePage';
import AboutPage from '@/pages/AboutPage';
import AnimationPlaygroundPage from '@/pages/AnimationPlaygroundPage';
import layoutStyles from '@/styles/layout.module.css';

function PlaygroundRoutes() {
  const pathname = usePathname();
  if (pathname === '/create') return <CreatePage />;
  if (pathname === '/about') return <AboutPage />;
  if (pathname === '/animation-playground') return <AnimationPlaygroundPage />;
  return <HybridHome />;
}

export default function App() {
  return (
    <PlaygroundRouterProvider>
      <MotionProvider>
        <div className={`${layoutStyles.body} tb-playground-root`}>
          <div
            role="note"
            style={{
              background: '#13213c',
              color: '#f8fafc',
              fontSize: 12,
              padding: '6px 14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <span>
              TaleBean Design Playground · Standalone Frontend-Only (Dữ liệu mô phỏng · 0 Paid API)
            </span>
            <span>Source snapshot: 6dca6113 (Wave 116)</span>
          </div>
          <JourneyHeader />
          <div className={layoutStyles.content}>
            <PlaygroundRoutes />
          </div>
          <SiteFooter />
        </div>
      </MotionProvider>
    </PlaygroundRouterProvider>
  );
}
