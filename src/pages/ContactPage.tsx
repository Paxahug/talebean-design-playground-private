import { useState } from 'react';
import { Link } from '@/adapters/router';
import { SITE_CONFIG } from '@/shared/siteConfig';
import { useLanguage } from '@/i18n/LanguageContext';
import e from './EditorialPages.module.css';
import s from './Subpages.module.css';

export default function ContactPage() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [orderCode, setOrderCode] = useState('');
  const [topic, setTopic] = useState('story');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(
        t(
          'Vui lòng điền họ tên, email và nội dung cần hỗ trợ.',
          'Please fill in your name, email address, and message.'
        )
      );
      return;
    }
    setError(null);
    setSubmitted(true);
  }

  return (
    <main className={e.page} data-tb-component-id="ContactPage">
      <section className={e.heroBanner}>
        <div className={e.wrap}>
          <p className={e.kicker}>{t('LIÊN HỆ TALEBEAN', 'CONTACT TALEBEAN')}</p>
          <h1 className={e.heroTitle}>
            {t('Luôn có người thật ', 'Real people ready to help ')}
            <em>{t('đồng hành cùng gia đình bạn.', 'with your family’s book.')}</em>
          </h1>
          <p className={e.heroLead}>
            {t(
              'Cần chỉnh lại câu chữ tiếng Việt, hỏi lịch giao dự kiến cho dịp sinh nhật của bé hay đặt sách theo lớp học? Biểu mẫu bên dưới đang ở chế độ xem trước giao diện cho giai đoạn thử nghiệm.',
              'Need help polishing a dedication, checking planned birthday delivery timelines, or asking about classroom sets? The form below is currently in interface preview mode for pre-launch testing.'
            )}
          </p>
        </div>
      </section>

      <section className={e.section}>
        <div className={e.wrap}>
          <div className={`${s.twoCol} ${s.formWrap}`}>
            <div className={s.card}>
              <h2 className={s.cardTitle}>{t('Gửi lời nhắn hỗ trợ', 'Send us a message')}</h2>
              <p className={s.cardText} style={{ marginBottom: 20 }}>
                {t(
                  'Nếu bạn đã có mã đơn hàng, hãy đính kèm để đội ngũ biên tập & vận hành kiểm tra nhanh nhất.',
                  'If you already have an order code, include it below so our team can assist you faster.'
                )}
              </p>

              {submitted ? (
                <div className={s.statusNote} role="status">
                  <strong>
                    {t(
                      'Biểu mẫu xem trước — chưa kết nối hộp thư gửi thật',
                      'Preview form — not yet connected to live support inbox'
                    )}
                  </strong>
                  <p style={{ margin: '8px 0 12px' }}>
                    {t(
                      `Cảm ơn ${name}. Nội dung bạn vừa nhập chỉ hiển thị tạm trên trình duyệt ở bản xem trước này và chưa được gửi đi. Khi cần hỗ trợ trực tiếp, vui lòng liên hệ qua email ${SITE_CONFIG.supportEmail}.`,
                      `Thank you, ${name}. What you entered stays locally in your browser in this preview and has not been sent. For direct support, please email ${SITE_CONFIG.supportEmail}.`
                    )}
                  </p>
                  <button
                    type="button"
                    className={e.outlineBtn}
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                  >
                    {t('Quay lại biểu mẫu', 'Back to form')}
                  </button>
                </div>
              ) : (
                <form className={s.formGrid} onSubmit={handleSubmit} noValidate>
                  <div className={s.formRowTwo}>
                    <div className={s.field}>
                      <label htmlFor="tb-contact-name">{t('Họ và tên ba/mẹ', 'Your name')}</label>
                      <input
                        id="tb-contact-name"
                        className={s.input}
                        value={name}
                        onChange={ev => setName(ev.target.value)}
                        placeholder={t('Nguyễn Minh Anh', 'Minh Anh Nguyen')}
                      />
                    </div>
                    <div className={s.field}>
                      <label htmlFor="tb-contact-email">{t('Email nhận phản hồi', 'Email address')}</label>
                      <input
                        id="tb-contact-email"
                        type="email"
                        className={s.input}
                        value={email}
                        onChange={ev => setEmail(ev.target.value)}
                        placeholder="email@giadinh.vn"
                      />
                    </div>
                  </div>

                  <div className={s.formRowTwo}>
                    <div className={s.field}>
                      <label htmlFor="tb-contact-topic">{t('Chủ đề cần hỗ trợ', 'Topic')}</label>
                      <select
                        id="tb-contact-topic"
                        className={s.select}
                        value={topic}
                        onChange={ev => setTopic(ev.target.value)}
                      >
                        <option value="story">{t('Tư vấn cốt truyện & ảnh bé', 'Story & photo guidance')}</option>
                        <option value="shipping">{t('Vận chuyển & ngày giao nhận', 'Shipping & delivery dates')}</option>
                        <option value="print">{t('Chất lượng in ấn & đổi trả', 'Print craft & replacements')}</option>
                        <option value="school">{t('Đặt sách cho trường / lớp học', 'Schools & group orders')}</option>
                        <option value="privacy">{t('Quyền riêng tư & xóa dữ liệu', 'Privacy & data deletion')}</option>
                      </select>
                    </div>
                    <div className={s.field}>
                      <label htmlFor="tb-contact-order">
                        {t('Mã đơn hàng (nếu có)', 'Order code (optional)')}
                      </label>
                      <input
                        id="tb-contact-order"
                        className={s.input}
                        value={orderCode}
                        onChange={ev => setOrderCode(ev.target.value)}
                        placeholder="TB-2026-0188"
                      />
                    </div>
                  </div>

                  <div className={s.field}>
                    <label htmlFor="tb-contact-msg">{t('Nội dung chi tiết', 'How can we help?')}</label>
                    <textarea
                      id="tb-contact-msg"
                      className={s.textarea}
                      value={message}
                      onChange={ev => setMessage(ev.target.value)}
                      placeholder={t(
                        'Chia sẻ mong muốn của gia đình hoặc điều bạn cần hỗ trợ...',
                        'Tell us about your book, child’s milestone, or order question...'
                      )}
                    />
                  </div>

                  {error && (
                    <p role="alert" style={{ margin: 0, color: '#9a2f3f', fontSize: 13.5, fontWeight: 600 }}>
                      {error}
                    </p>
                  )}

                  <button type="submit" className={e.goldBtn}>
                    {t('Gửi tin nhắn cho TaleBean', 'Send message')}
                  </button>
                  <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.55, color: '#5b637c' }}>
                    {t(
                      'Lưu ý: Biểu mẫu đang ở chế độ xem trước giao diện — thông tin bạn nhập chỉ hiển thị cục bộ trên trình duyệt, chưa gửi dữ liệu ra máy chủ.',
                      'Note: This form is in interface preview mode — your message stays locally in your browser and is not sent to a server.'
                    )}
                  </p>
                </form>
              )}
            </div>

            <div className={s.formGrid}>
              <div className={s.cardWarm}>
                <p className={e.lightKicker} style={{ marginBottom: 8 }}>
                  {t('THÔNG TIN VẬN HÀNH TẠI VIỆT NAM', 'VIETNAM SUPPORT DESK')}
                </p>
                <h3 className={s.cardTitle}>{SITE_CONFIG.brandName}</h3>
                <p className={s.cardText}>
                  <strong>{t('Đơn vị chủ quản:', 'Operating entity:')}</strong> {SITE_CONFIG.businessEntity}
                  <br />
                  <strong>{t('Địa chỉ:', 'Location:')}</strong> {SITE_CONFIG.address}
                  <br />
                  <strong>Email:</strong> {SITE_CONFIG.supportEmail}{' '}
                  <em>{t('(kênh giữ chỗ thử nghiệm)', '(preview placeholder)')}</em>
                  <br />
                  <strong>{t('Hotline:', 'Phone:')}</strong> {SITE_CONFIG.phoneDisplay}
                </p>
              </div>

              <div className={s.card}>
                <h3 className={s.cardTitle}>{t('Lối tắt hỗ trợ nhanh', 'Quick self-service links')}</h3>
                <p className={s.cardText} style={{ marginBottom: 16 }}>
                  {t(
                    'Nhiều câu hỏi về phí giao hàng nội địa, mã vận đơn và bảo mật ảnh của bé đã có câu trả lời ngay tức thì:',
                    'Find instant answers on domestic Vietnam shipping fees, live tracking, and child photo privacy:'
                  )}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <Link href="/shipping" className={e.outlineBtn}>
                    {t('Tính phí ship & Tra cứu đơn', 'Shipping & Tracking')}
                  </Link>
                  <Link href="/faq" className={e.outlineBtn}>
                    {t('Xem câu hỏi thường gặp', 'Browse FAQ')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
