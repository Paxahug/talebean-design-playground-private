import { useState } from 'react';
import { Link } from '@/adapters/router';
import { useLanguage } from '@/i18n/LanguageContext';
import e from './EditorialPages.module.css';

type FaqCategory = 'all' | 'likeness' | 'process' | 'print' | 'shipping' | 'privacy';

type FaqEntry = {
  id: string;
  cat: Exclude<FaqCategory, 'all'>;
  qVi: string;
  aVi: string;
  qEn: string;
  aEn: string;
};

const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'photo-needed',
    cat: 'likeness',
    qVi: 'Có cần tải ảnh thật của bé ngay khi mới xem thử không?',
    aVi: 'Không bắt buộc. Bạn có thể chọn tên bé, độ tuổi, thế giới phiêu lưu, mô tả nét nhân vật và lật xem trang mẫu ngay trên trình duyệt mà chưa cần tải ảnh thật.',
    qEn: 'Do I need to upload a real photo just to try the preview?',
    aEn: 'Not at all. You can enter your child’s name, age, world, and character traits to explore sample pages right away without uploading a photo.',
  },
  {
    id: 'photo-tips',
    cat: 'likeness',
    qVi: 'Nên chọn ảnh như thế nào để nhân vật minh họa giống bé nhất?',
    aVi: 'Chỉ cần một tấm ảnh chụp chính diện, đủ sáng tự nhiên, thấy rõ gương mặt và kiểu tóc của bé, không đeo kính râm hay bị che mặt. Bé cười tự nhiên sẽ cho biểu cảm sinh động nhất.',
    qEn: 'What kind of photo gives the best likeness?',
    aEn: 'A single front-facing photo in natural light showing your child’s full face and hair clearly—without sunglasses or shadows—works best.',
  },
  {
    id: 'multi-characters',
    cat: 'likeness',
    qVi: 'Có thể thêm ba mẹ, ông bà hoặc thú cưng vào truyện cùng bé không?',
    aVi: 'Có. Ở Bước 1 của trang Tạo truyện, bạn có thể nhấn "+ Thêm nhân vật" để đưa thêm thành viên gia đình hoặc bạn thú cưng thân thiết đồng hành cùng bé.',
    qEn: 'Can I include parents, grandparents, or a family pet?',
    aEn: 'Yes. In Step 1 of the story studio, click "+ Add another" to feature parents, siblings, grandparents, or a beloved pet alongside your child.',
  },
  {
    id: 'review-before-print',
    cat: 'process',
    qVi: 'Ba mẹ có được đọc và chỉnh sửa nội dung trước khi in không?',
    aVi: 'Luôn luôn có. Bạn sẽ đọc trọn phần chữ tiếng Việt, chỉnh lại cách xưng hô thân quen của gia đình và duyệt diện mạo nhân vật trước khi chuyển sang bước in ấn.',
    qEn: 'Can parents read and edit the story before printing?',
    aEn: 'Always. You review every line of the story, adjust family nicknames, and approve the final book before anything goes to print.',
  },
  {
    id: 'age-range',
    cat: 'process',
    qVi: 'Sách TaleBean phù hợp với trẻ từ mấy tuổi?',
    aVi: 'TaleBean biên soạn theo 5 nhóm tuổi: 0–1, 1–2, 3–4, 5–6 và 7–9 tuổi, tự động cân chỉnh lượng chữ và chiều sâu câu chuyện để bé nhỏ dễ nghe còn bé lớn thích tự đọc.',
    qEn: 'What ages are TaleBean books designed for?',
    aEn: 'Stories are tailored across 5 reading stages—0–1, 1–2, 3–4, 5–6, and 7–9 years—balancing word count and emotional depth for each age.',
  },
  {
    id: 'book-specs',
    cat: 'print',
    qVi: 'Quy cách cuốn sách in bìa cứng của TaleBean như thế nào?',
    aVi: 'Sách in khổ vuông 20 × 20 cm vừa tay trẻ nhỏ, bìa cứng bồi dày cán mờ sang trọng, ruột giấy mỹ thuật chống lóa giúp màu minh họa trong trẻo và dấu tiếng Việt luôn sắc nét.',
    qEn: 'What are the specifications of the printed hardcover book?',
    aEn: 'Each book is a sturdy 20 × 20 cm square hardcover with matte anti-glare art paper, vivid color reproduction, and crisp Vietnamese & English typography.',
  },
  {
    id: 'vn-shipping',
    cat: 'shipping',
    qVi: 'Thời gian in và giao hàng trong nước mất bao lâu?',
    aVi: 'Sách in riêng trong 3–4 ngày làm việc tại TP.HCM. Thời gian giao nội thành TP.HCM từ 1–2 ngày, Hà Nội & Đà Nẵng 2–3 ngày, các tỉnh thành khác 3–4 ngày. Bạn có thể ước tính chi tiết tại trang Vận chuyển.',
    qEn: 'How long do printing and domestic delivery in Vietnam take?',
    aEn: 'Custom hardcover printing takes 3–4 business days in Ho Chi Minh City, followed by 1–2 days within HCMC, 2–3 days to Hanoi & Da Nang, and 3–4 days to other provinces.',
  },
  {
    id: 'damaged-book',
    cat: 'shipping',
    qVi: 'Nếu sách bị móp góc hoặc lỗi in ấn khi giao đến thì sao?',
    aVi: 'Mỗi cuốn sách đều được bọc bảo vệ góc và đóng hộp chống sốc. Nếu có bất kỳ lỗi in ấn hay hư hại nào do vận chuyển, TaleBean cam kết in lại và gửi bù miễn phí cho gia đình.',
    qEn: 'What if my book arrives damaged or with a printing defect?',
    aEn: 'Every order ships in protective packaging. If a book arrives damaged or misprinted, TaleBean will reprint and ship a replacement at no charge.',
  },
  {
    id: 'child-privacy',
    cat: 'privacy',
    qVi: 'Ảnh của bé có bị dùng để huấn luyện AI hay chia sẻ cho bên thứ ba không?',
    aVi: 'Tuyệt đối không. TaleBean tuân thủ Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân: ảnh chỉ dùng để tạo minh họa cho đúng cuốn sách của gia đình, không dùng huấn luyện mô hình AI công khai và phụ huynh có quyền yêu cầu xóa bất cứ lúc nào.',
    qEn: 'Are my child’s photos ever used to train AI or shared with third parties?',
    aEn: 'Never. Under Vietnam Decree 13/2023/ND-CP on personal data protection, photos are strictly used to illustrate your family’s book—never for public AI training—and parents may request deletion anytime.',
  },
];

export default function FaqPage() {
  const { lang, t } = useLanguage();
  const [cat, setCat] = useState<FaqCategory>('all');

  const tabs: Array<{ id: FaqCategory; label: string }> = [
    { id: 'all', label: t('Tất cả câu hỏi', 'All questions') },
    { id: 'likeness', label: t('Ảnh & Nhân vật', 'Photos & Likeness') },
    { id: 'process', label: t('Quy trình tạo sách', 'Creation process') },
    { id: 'print', label: t('Chất lượng in ấn', 'Print craft') },
    { id: 'shipping', label: t('Giao hàng Việt Nam', 'Vietnam shipping') },
    { id: 'privacy', label: t('Bảo mật ảnh bé', 'Child privacy') },
  ];

  const items = FAQ_ENTRIES.filter(item => cat === 'all' || item.cat === cat);

  return (
    <main className={e.page} data-tb-component-id="FaqPage">
      <section className={e.heroBanner}>
        <div className={e.wrap}>
          <p className={e.kicker}>{t('TRUNG TÂM GIẢI ĐÁP', 'HELP & QUESTIONS')}</p>
          <h1 className={e.heroTitle}>
            {t('Mọi điều ba mẹ muốn biết ', 'Everything parents ask ')}
            <em>{t('trước khi tạo sách cho con.', 'before creating a book.')}</em>
          </h1>
          <p className={e.heroLead}>
            {t(
              'Từ cách chọn ảnh rõ mặt, duyệt bản thảo tiếng Việt, chất lượng bìa cứng 20 × 20 cm đến giao hàng nội địa và bảo vệ quyền riêng tư của trẻ nhỏ.',
              'From choosing the right photo and approving every page to hardcover craft, domestic Vietnam delivery, and child photo privacy.'
            )}
          </p>
        </div>
      </section>

      <section className={e.section}>
        <div className={e.wrap}>
          <div className={e.filterBar} role="group" aria-label={t('Lọc chủ đề câu hỏi', 'Filter FAQ topics')}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                type="button"
                className={`${e.filterBtn} ${cat === tab.id ? e.filterBtnActive : ''}`}
                aria-pressed={cat === tab.id}
                onClick={() => setCat(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className={e.faqList}>
            {items.map((item, idx) => (
              <details key={item.id} className={e.faqItem} open={idx === 0}>
                <summary>{lang === 'en' ? item.qEn : item.qVi}</summary>
                <p>{lang === 'en' ? item.aEn : item.aVi}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={e.closingBanner}>
        <div className={e.wrap}>
          <h2>{t('Vẫn còn điều cần TaleBean tư vấn thêm?', 'Still have a question for our team?')}</h2>
          <p>
            {t(
              'Đội ngũ TaleBean tại TP. Hồ Chí Minh luôn sẵn sàng hỗ trợ ba mẹ về cốt truyện, lời đề tặng và lịch giao sách kịp ngày sinh nhật của bé.',
              'Our team in Ho Chi Minh City is happy to help with story ideas, dedication pages, and birthday delivery timing.'
            )}
          </p>
          <div className={e.heroActions} style={{ justifyContent: 'center' }}>
            <Link href="/contact" className={e.goldBtn}>
              {t('Gửi tin nhắn cho TaleBean', 'Contact TaleBean')}
            </Link>
            <Link href="/shipping" className={e.ghostBtn}>
              {t('Xem phí ship & tra cứu đơn', 'Shipping & Tracking')}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
