import { useState } from 'react';
import { Link, usePathname } from '@/adapters/router';
import styles from './JourneyHeader.module.css';

export function JourneyHeader() {
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const studio = path === '/create';
  const home = path === '/';

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      data-tb-component-id="JourneyHeader"
      className={`${styles.header} ${home ? styles.homeHeader : ''} ${studio ? styles.studio : ''}`}
    >
      <Link href="/" className={styles.brand} aria-label="TaleBean · Trang chủ" onClick={closeMenu}>
        <img
          src={home ? '/brand/logo-bw-transparent.png' : '/brand/logo-color-transparent.png'}
          alt="TaleBean"
          width={112}
          height={60}
        />
      </Link>

      {studio ? (
        <>
          <Link href="/" onClick={closeMenu}>← Trang chủ</Link>
          <Link href="/about" onClick={closeMenu}>Về TaleBean</Link>
          <Link href="/animation-playground" onClick={closeMenu}>Animation Lab</Link>
        </>
      ) : (
        <>
          <nav className={styles.nav} aria-label="Điều hướng TaleBean">
            <Link href="/#sample-reader">Sách mẫu</Link>
            <Link href="/#worlds">Thế giới</Link>
            <Link href="/about">Về TaleBean</Link>
            <Link href="/animation-playground">Animation Lab</Link>
          </nav>
          <Link href="/create" className={styles.cta} data-tb-content-id="home.hero.cta">
            Tạo truyện cho bé
          </Link>
          <details
            className={styles.menu}
            open={menuOpen}
            onToggle={e => setMenuOpen((e.currentTarget as HTMLDetailsElement).open)}
          >
            <summary aria-label="Mở menu điều hướng">Menu</summary>
            <nav aria-label="Điều hướng di động">
              <Link href="/" onClick={closeMenu}>Trang chủ</Link>
              <Link href="/create" onClick={closeMenu}>Tạo truyện cho bé</Link>
              <Link href="/#sample-reader" onClick={closeMenu}>Sách mẫu</Link>
              <Link href="/about" onClick={closeMenu}>Về TaleBean</Link>
              <Link href="/animation-playground" onClick={closeMenu}>Animation Lab</Link>
            </nav>
          </details>
        </>
      )}
    </header>
  );
}
