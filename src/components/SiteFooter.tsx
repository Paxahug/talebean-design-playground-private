import { Link, usePathname } from '@/adapters/router';
import s from './SiteFooter.module.css';
import { SITE_CONFIG } from '@/shared/siteConfig';

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname === '/') {
    return (
      <footer
        data-tb-component-id="SiteFooter"
        className={s.block1}
        aria-label="Thông tin TaleBean"
      >
        <div className={s.block2}>
          <Link href="/" aria-label="TaleBean · Trang chủ">
            <img
              src="/brand/logo-bw-transparent.png"
              width={120}
              height={65}
              alt="TaleBean"
              className="tb-footer-logo"
            />
          </Link>
          <strong>Trí tưởng tượng của con. Tình yêu của cả nhà.</strong>
          <nav aria-label="Liên kết cuối trang">
            <Link href="/create">Tạo sách cho bé</Link> ·{' '}
            <Link href="/about">Về TaleBean</Link> ·{' '}
            <Link href="/animation-playground">Animation Playground</Link>
          </nav>
          <small>
            {SITE_CONFIG.brandName} · {SITE_CONFIG.businessEntity} · Design Playground độc lập (dữ liệu mô phỏng, không thu tiền hay gọi API thật).
          </small>
        </div>
      </footer>
    );
  }

  return (
    <footer
      data-tb-component-id="SiteFooter"
      aria-label="Thông tin pháp nhân và liên hệ TaleBean"
      className={s.block1}
    >
      <div className={s.block2}>
        <div className={s.block3}>
          <strong className={s.block4}>
            {SITE_CONFIG.brandName} · {SITE_CONFIG.businessEntity}
          </strong>
          <span className={s.block5}>Địa chỉ: {SITE_CONFIG.address}</span>
          <span className={s.block6}>
            Design Playground — dữ liệu hư cấu, không kết nối thanh toán hay cơ sở dữ liệu sản xuất.
          </span>
        </div>
        <div className={s.block7}>
          <strong className={s.block8}>Điều hướng Playground</strong>
          <span>
            <Link href="/">Trang chủ</Link> · <Link href="/create">Tạo truyện</Link> ·{' '}
            <Link href="/about">Về TaleBean</Link> ·{' '}
            <Link href="/animation-playground">Animation Lab</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
