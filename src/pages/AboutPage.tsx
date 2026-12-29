import { useEffect } from 'react';
import { Link } from '@/adapters/router';
import { CommercialTrust116, CandidatePackages116 } from '@/components/hybrid/Commercial116';
import { recordConversion116 } from '@/shared/commercial116/conversionEvents116';
import { getCopy, getFaqItems } from '@/content/marketing-content';
import s from '@/components/hybrid/Commercial116.module.css';

export default function AboutPage() {
  useEffect(() => {
    recordConversion116('about_view', { surface: 'about' });
  }, []);

  const faqItems = getFaqItems();

  return (
    <main data-tb-component-id="AboutPage" style={{ maxWidth: 1080, margin: '0 auto', padding: '24px 16px 48px' }}>
      <nav className={s.panel} aria-label="Điều hướng trang Giới thiệu">
        <Link href="/">← Trang chủ TaleBean</Link> · <Link href="/create">Tạo sách cho bé</Link> ·{' '}
        <Link href="/animation-playground">Animation Playground</Link>
      </nav>

      <article className={s.panel}>
        <p data-tb-content-id="about.kicker" style={{ letterSpacing: '0.08em', fontSize: 12, fontWeight: 700, color: '#7b6337' }}>
          {getCopy('about.kicker')}
        </p>
        <h1 data-tb-content-id="about.title">{getCopy('about.title')}</h1>
        <p data-tb-content-id="about.story">{getCopy('about.story')}</p>

        <h2 data-tb-content-id="about.processHeading">{getCopy('about.processHeading')}</h2>
        <ol>
          <li>Chọn tên, độ tuổi, thế giới và phong cách.</li>
          <li>Đọc trọn phần chữ, sửa và duyệt đúng phiên bản.</li>
          <li>Minh họa thành phẩm sau duyệt chữ và đặt sách theo quy trình.</li>
          <li>Kiểm tra PDF và duyệt in trước bàn giao.</li>
        </ol>

        <h2 data-tb-content-id="about.editorialHeading">{getCopy('about.editorialHeading')}</h2>
        <p>
          Chuẩn thiết kế phân biệt năm nhóm tuổi 0–1, 1–2, 3–4, 5–6, 7–9; giữ dấu tiếng Việt, vùng
          chữ dễ đọc và dữ kiện gia đình. Đây là tiêu chuẩn thiết kế, chưa phải bằng chứng chất
          lượng sách thương mại đã giao.
        </p>

        <h2 data-tb-content-id="about.aiTransparencyHeading">{getCopy('about.aiTransparencyHeading')}</h2>
        <p>
          AI hỗ trợ biên soạn, định hướng tranh và kiểm tra tính nhất quán. Các vai trò AI chuyên
          biệt là chức năng phần mềm, không phải nhân sự con người. Quy trình kiểm soát thiết kế
          sẵn gồm phụ huynh duyệt chữ và bước con người duyệt bản in.
        </p>

        <h2 data-tb-content-id="about.privacyHeading">{getCopy('about.privacyHeading')}</h2>
        <p>
          Không cần ảnh thật để xem mẫu. Bản Playground này chạy hoàn toàn cục bộ trên trình duyệt,
          không lưu dữ liệu khách hàng hay kết nối cơ sở dữ liệu sản xuất.
        </p>

        <h2>Quy trình &amp; Câu hỏi thường gặp</h2>
        {faqItems.map(item => (
          <details key={item.id} style={{ marginBottom: 8 }}>
            <summary style={{ fontWeight: 600, cursor: 'pointer' }}>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </article>

      <CommercialTrust116 />
      <CandidatePackages116 />
    </main>
  );
}
