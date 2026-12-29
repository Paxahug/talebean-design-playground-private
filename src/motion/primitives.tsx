import React, { createContext, useContext, useEffect, useState } from 'react';
import './motion.css';

export type MotionEffectId =
  | 'softReveal'
  | 'fadeAndSlide'
  | 'subtleFloating'
  | 'ctaHover'
  | 'starTwinkle'
  | 'gentleParallax'
  | 'bookTilt'
  | 'personalizedTitleTransition'
  | 'worldSelectionTransition';

export type MotionConfig = {
  masterEnabled: boolean;
  reducedMotion: boolean;
  isMobileViewport: boolean;
  effects: Record<MotionEffectId, boolean>;
};

const defaultEffects: Record<MotionEffectId, boolean> = {
  softReveal: true,
  fadeAndSlide: true,
  subtleFloating: true,
  ctaHover: true,
  starTwinkle: true,
  gentleParallax: true,
  bookTilt: true,
  personalizedTitleTransition: true,
  worldSelectionTransition: true,
};

type MotionContextValue = {
  config: MotionConfig;
  setMasterEnabled: (enabled: boolean) => void;
  toggleEffect: (id: MotionEffectId) => void;
  isEffectActive: (id: MotionEffectId) => boolean;
};

const MotionContext = createContext<MotionContextValue>({
  config: {
    masterEnabled: true,
    reducedMotion: false,
    isMobileViewport: false,
    effects: defaultEffects,
  },
  setMasterEnabled: () => {},
  toggleEffect: () => {},
  isEffectActive: () => true,
});

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [masterEnabled, setMasterEnabled] = useState(true);
  const [effects, setEffects] = useState(defaultEffects);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqMobile = window.matchMedia('(max-width: 767px)');
    const sync = () => {
      setReducedMotion(mqReduced.matches);
      setIsMobileViewport(mqMobile.matches);
    };
    sync();
    mqReduced.addEventListener?.('change', sync);
    mqMobile.addEventListener?.('change', sync);
    return () => {
      mqReduced.removeEventListener?.('change', sync);
      mqMobile.removeEventListener?.('change', sync);
    };
  }, []);

  function toggleEffect(id: MotionEffectId) {
    setEffects(prev => ({ ...prev, [id]: !prev[id] }));
  }

  function isEffectActive(id: MotionEffectId) {
    if (!masterEnabled || reducedMotion) return false;
    if (isMobileViewport && (id === 'gentleParallax' || id === 'bookTilt')) return false;
    return effects[id];
  }

  return (
    <MotionContext.Provider
      value={{
        config: { masterEnabled, reducedMotion, isMobileViewport, effects },
        setMasterEnabled,
        toggleEffect,
        isEffectActive,
      }}
    >
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  return useContext(MotionContext);
}

export function SoftReveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { isEffectActive } = useMotion();
  return (
    <div className={`${isEffectActive('softReveal') ? 'tb-motion-soft-reveal' : ''} ${className}`.trim()}>
      {children}
    </div>
  );
}

export function FadeAndSlide({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { isEffectActive } = useMotion();
  return (
    <div className={`${isEffectActive('fadeAndSlide') ? 'tb-motion-fade-slide' : ''} ${className}`.trim()}>
      {children}
    </div>
  );
}

export function SubtleFloating({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { isEffectActive } = useMotion();
  return (
    <div className={`${isEffectActive('subtleFloating') ? 'tb-motion-subtle-float' : ''} ${className}`.trim()}>
      {children}
    </div>
  );
}

export function CtaHover({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { isEffectActive } = useMotion();
  return (
    <div className={`${isEffectActive('ctaHover') ? 'tb-motion-cta-hover' : ''} ${className}`.trim()}>
      {children}
    </div>
  );
}

export function StarTwinkle({
  symbol = '✦',
  className = '',
}: {
  symbol?: string;
  className?: string;
}) {
  const { isEffectActive } = useMotion();
  return (
    <span
      aria-hidden="true"
      className={`${isEffectActive('starTwinkle') ? 'tb-motion-star-twinkle' : ''} ${className}`.trim()}
    >
      {symbol}
    </span>
  );
}

export function GentleParallax({
  children,
  offsetY = 0,
  className = '',
}: {
  children: React.ReactNode;
  offsetY?: number;
  className?: string;
}) {
  const { isEffectActive } = useMotion();
  const active = isEffectActive('gentleParallax');
  return (
    <div
      className={`${active ? 'tb-motion-gentle-parallax' : ''} ${className}`.trim()}
      style={active ? { transform: `translateY(${Math.max(-16, Math.min(16, offsetY))}px)` } : undefined}
    >
      {children}
    </div>
  );
}

export function BookTilt({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { isEffectActive } = useMotion();
  return (
    <div className={`${isEffectActive('bookTilt') ? 'tb-motion-book-tilt' : ''} ${className}`.trim()}>
      {children}
    </div>
  );
}

export function PersonalizedTitleTransition({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const { isEffectActive } = useMotion();
  return (
    <span
      key={text}
      className={`${isEffectActive('personalizedTitleTransition') ? 'tb-motion-title-transition' : ''} ${className}`.trim()}
    >
      {text}
    </span>
  );
}

export function WorldSelectionTransition({
  worldKey,
  children,
  className = '',
}: {
  worldKey: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { isEffectActive } = useMotion();
  return (
    <div
      key={worldKey}
      className={`${isEffectActive('worldSelectionTransition') ? 'tb-motion-world-transition' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
