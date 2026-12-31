import React, { createContext, useContext, useEffect, useState } from 'react';

type RouterContextValue = {
  pathname: string;
  hash: string;
  navigate: (to: string) => void;
};

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  hash: '',
  navigate: () => {},
});

function parseLocation() {
  if (typeof window === 'undefined') return { pathname: '/', hash: '' };
  return {
    pathname: window.location.pathname || '/',
    hash: window.location.hash || '',
  };
}

export function PlaygroundRouterProvider({ children }: { children: React.ReactNode }) {
  const [loc, setLoc] = useState(parseLocation);

  useEffect(() => {
    const onPop = () => setLoc(parseLocation());
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
    };
  }, []);

  function navigate(to: string) {
    if (typeof window === 'undefined') return;
    if (to.startsWith('mailto:') || to.startsWith('tel:') || to.startsWith('http')) {
      window.location.href = to;
      return;
    }
    const url = new URL(to, window.location.origin);
    const nextPath = url.pathname || '/';
    const nextHash = url.hash || '';
    if (nextPath !== window.location.pathname || nextHash !== window.location.hash) {
      window.history.pushState({}, '', nextPath + nextHash);
      setLoc({ pathname: nextPath, hash: nextHash });
    }
    if (nextHash) {
      const id = nextHash.slice(1);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }

  return (
    <RouterContext.Provider value={{ pathname: loc.pathname, hash: loc.hash, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function usePathname(): string {
  return useContext(RouterContext).pathname;
}

export function useNavigate(): (to: string) => void {
  return useContext(RouterContext).navigate;
}

export function navigatePlayground(to: string) {
  if (typeof window === 'undefined') return;
  const url = new URL(to, window.location.origin);
  window.history.pushState({}, '', url.pathname + url.hash);
  window.dispatchEvent(new PopStateEvent('popstate'));
  if (!url.hash) {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }
}

export function Link({
  href,
  onClick,
  children,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const { navigate } = useContext(RouterContext);
  return (
    <a
      href={href}
      onClick={e => {
        onClick?.(e);
        if (
          e.defaultPrevented ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          href.startsWith('mailto:') ||
          href.startsWith('tel:') ||
          href.startsWith('http')
        ) {
          return;
        }
        e.preventDefault();
        navigate(href);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
