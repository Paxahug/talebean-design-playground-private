import { useMemo, useState } from 'react';
import { Link } from '@/adapters/router';
import { useLanguage } from '@/i18n/LanguageContext';
import e from './EditorialPages.module.css';
import s from './Subpages.module.css';

type ShippingZone = 'hcm_inner' | 'hn_inner' | 'provinces' | 'remote';
type ShippingSpeed = 'standard' | 'express';
type FormatType = 'hardcover' | 'ebook';

type DemoOrder = {
  code: string;
  recipient: string;
  destinationVi: string;
  destinationEn: string;
  bookTitleVi: string;
  bookTitleEn: string;
  carrier: string;
  etaVi: string;
  etaEn: string;
  currentStep: number; // 0..4
};

const ZONE_RATES: Record<
  ShippingZone,
  {
    labelVi: string;
    labelEn: string;
    stdFee: number;
    expFee: number;
    stdDays: [number, number];
    expDays: [number, number];
  }
> = {
  hcm_inner: {
    labelVi: 'Nội thành TP. Hồ Chí Minh',
    labelEn: 'Ho Chi Minh City (Inner districts)',
    stdFee: 25000,
    expFee: 45000,
    stdDays: [1, 2],
    expDays: [1, 1],
  },
  hn_inner: {
    labelVi: 'Nội thành Hà Nội & Đà Nẵng',
    labelEn: 'Hanoi & Da Nang (Inner districts)',
    stdFee: 32000,
    expFee: 58000,
    stdDays: [2, 3],
    expDays: [1, 2],
  },
  provinces: {
    labelVi: 'Các tỉnh thành khác trên toàn quốc',
    labelEn: 'Other provinces across Vietnam',
    stdFee: 38000,
    expFee: 68000,
    stdDays: [3, 4],
    expDays: [2, 3],
  },
  remote: {
    labelVi: 'Tuyến huyện xa & Hải đảo',
    labelEn: 'Remote districts & islands',
    stdFee: 49000,
    expFee: 85000,
    stdDays: [4, 6],
    expDays: [3, 4],
  },
};

const DEMO_ORDERS: DemoOrder[] = [
  {
    code: 'TB-2026-0188',
    recipient: 'Chị Nguyễn Minh Anh',
    destinationVi: 'Quận 7, TP. Hồ Chí Minh',
    destinationEn: 'District 7, Ho Chi Minh City',
    bookTitleVi: 'Bé Bông và Khu Rừng Đảo Bay (Bìa cứng 20×20 cm)',
    bookTitleEn: 'Be Bong and the Floating Forest (Hardcover 20×20 cm)',
    carrier: 'Giao Hàng Nhanh (GHN)',
    etaVi: 'Dự kiến giao trong 24 giờ tới',
    etaEn: 'Estimated delivery within 24 hours',
    currentStep: 3,
  },
  {
    code: 'TB-2026-0245',
    recipient: 'Anh Trần Quốc Bảo',
    destinationVi: 'Quận Cầu Giấy, Hà Nội',
    destinationEn: 'Cau Giay District, Hanoi',
    bookTitleVi: 'Minh Khôi và Tên Lửa Bắt Sao (Bìa cứng + PDF)',
    bookTitleEn: 'Minh Khoi and the Star-Catching Rocket (Hardcover + PDF)',
    carrier: 'Viettel Post',
    etaVi: 'Đang in & đóng gáy bìa cứng tại xưởng TP.HCM',
    etaEn: 'Printing & hardcover binding at HCMC press',
    currentStep: 1,
  },
  {
    code: 'TB-2026-0312',
    recipient: 'Chị Lê Thảo Vy',
    destinationVi: 'Quận Hải Châu, Đà Nẵng',
    destinationEn: 'Hai Chau District, Da Nang',
    bookTitleVi: 'Tina và Chú Rồng Canh Mây (2 cuốn bìa cứng)',
    bookTitleEn: 'Tina and the Cloud Dragon (2 Hardcover copies)',
    carrier: 'J&T Express',
    etaVi: 'Đã giao thành công',
    etaEn: 'Delivered successfully',
    currentStep: 4,
  },
];

function formatVnd(amount: number): string {
  if (amount === 0) return '0đ';
  return `${amount.toLocaleString('vi-VN')}đ`;
}

function addDaysLabel(minDays: number, maxDays: number, lang: 'vi' | 'en'): string {
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() + minDays);
  const end = new Date(now);
  end.setDate(now.getDate() + maxDays);
  const locale = lang === 'en' ? 'en-US' : 'vi-VN';
  const fmt = (d: Date) =>
    d.toLocaleDateString(locale, { day: '2-digit', month: '2-digit' });
  return `${fmt(start)} – ${fmt(end)}`;
}

export default function ShippingPage() {
  const { lang, t } = useLanguage();
  const [format, setFormat] = useState<FormatType>('hardcover');
  const [zone, setZone] = useState<ShippingZone>('hcm_inner');
  const [speed, setSpeed] = useState<ShippingSpeed>('standard');
  const [quantity, setQuantity] = useState<number>(1);

  const [trackingInput, setTrackingInput] = useState('TB-2026-0188');
  const [activeCode, setActiveCode] = useState('TB-2026-0188');

  const quote = useMemo(() => {
    if (format === 'ebook') {
      return {
        fee: 0,
        freeShip: true,
        productionDays: t('Hoàn thiện sau khi duyệt chữ', 'Ready after story approval'),
        transitDays: t('Gửi ngay qua email (0 ngày vận chuyển)', 'Instant email delivery (0 transit days)'),
        etaRange: t('Nhận ngay khi hoàn tất bản duyệt', 'Available right after approval'),
      };
    }
    const z = ZONE_RATES[zone];
    const baseFee = speed === 'express' ? z.expFee : z.stdFee;
    const extraBookFee = Math.max(0, quantity - 1) * 8000;
    const freeShip = quantity >= 2 && speed === 'standard';
    const totalFee = freeShip ? 0 : baseFee + extraBookFee;
    const transit = speed === 'express' ? z.expDays : z.stdDays;
    // Hardcover printing & QA takes ~3–4 business days
    const minTotal = 3 + transit[0];
    const maxTotal = 4 + transit[1];
    return {
      fee: totalFee,
      freeShip,
      productionDays: t('3 – 4 ngày làm việc (in ấn & kiểm tra bìa cứng)', '3–4 business days (hardcover print & QA)'),
      transitDays: t(
        `${transit[0]} – ${transit[1]} ngày vận chuyển nội địa`,
        `${transit[0]}–${transit[1]} domestic transit days`
      ),
      etaRange: addDaysLabel(minTotal, maxTotal, lang),
    };
  }, [format, zone, speed, quantity, lang, t]);

  const matchedOrder = DEMO_ORDERS.find(
    o => o.code.toUpperCase() === activeCode.trim().toUpperCase()
  );

  const trackingSteps = [
    {
      title: t('Tiếp nhận đơn & duyệt bản thảo', 'Order received & story approved'),
      desc: t('Phụ huynh đã xác nhận chữ tiếng Việt và bố cục trang in.', 'Parent confirmed text and print layout.'),
    },
    {
      title: t('In ấn & đóng gáy bìa cứng 20 × 20 cm', 'Printing & 20 × 20 cm hardcover binding'),
      desc: t('In giấy mỹ thuật dày, kiểm màu thủ công và đóng bìa cứng.', 'Printed on thick art stock, color-checked, and bound.'),
    },
    {
      title: t('Kiểm duyệt chất lượng & đóng hộp chống sốc', 'Quality check & protective packaging'),
      desc: t('Bọc màng bảo vệ góc sách và đặt vào hộp quà TaleBean.', 'Corner-protected and packed in TaleBean gift box.'),
    },
    {
      title: t('Bàn giao đối tác vận chuyển nội địa', 'Handed to domestic courier'),
      desc: t('Đơn hàng đang di chuyển đến địa chỉ nhận tại Việt Nam.', 'Parcel is in transit to your Vietnam address.'),
    },
    {
      title: t('Giao sách tận tay gia đình', 'Delivered to your doorstep'),
      desc: t('Chúc bé và cả nhà có những buổi tối đọc sách thật ấm áp.', 'Wishing your family warm story nights together.'),
    },
  ];

  return (
    <main className={e.page} data-tb-component-id="ShippingPage">
      <section className={e.heroBanner}>
        <div className={e.wrap}>
          <p className={e.kicker}>{t('VẬN CHUYỂN NỘI ĐỊA VIỆT NAM', 'VIETNAM DOMESTIC SHIPPING')}</p>
          <h1 className={e.heroTitle}>
            {t('Ước tính phí giao sách & ', 'Estimate Vietnam shipping & ')}
            <em>{t('tra cứu tiến độ đơn hàng.', 'track your storybook.')}</em>
          </h1>
          <p className={e.heroLead}>
            {t(
              'Mỗi cuốn sách bìa cứng 20 × 20 cm của TaleBean được in riêng theo tên bé tại TP. Hồ Chí Minh và giao tận nhà trên toàn bộ 63 tỉnh thành Việt Nam.',
              'Every 20 × 20 cm TaleBean hardcover is printed to order in Ho Chi Minh City and delivered safely across all provinces in Vietnam.'
            )}
          </p>
          <div className={e.heroActions}>
            <a href="#shipping-calculator" className={e.goldBtn}>
              {t('Tính phí giao hàng ngay', 'Estimate shipping fee')}
            </a>
            <a href="#order-tracking" className={e.ghostBtn}>
              {t('Tra cứu mã đơn hàng', 'Track an order')}
            </a>
          </div>
        </div>
      </section>

      {/* Shipping Fee Calculator */}
      <section id="shipping-calculator" className={e.section}>
        <div className={e.wrap}>
          <div className={e.sectionHead}>
            <p className={e.lightKicker}>{t('CÔNG CỤ TÍNH PHÍ NỘI ĐỊA', 'DOMESTIC FEE CALCULATOR')}</p>
            <h2>{t('Ước tính phí vận chuyển & ngày nhận sách', 'Estimate delivery fee & arrival dates')}</h2>
            <p>
              {t(
                'Chọn khu vực nhận hàng, định dạng sách và số lượng để xem mức phí giao hàng nội địa dự kiến cùng khung thời gian in ấn — giao nhận.',
                'Choose your delivery zone in Vietnam, book format, and quantity to preview estimated domestic shipping costs and arrival dates.'
              )}
            </p>
          </div>

          <div className={`${s.twoCol} ${s.formWrap}`}>
            <div className={s.card}>
              <div className={s.formGrid}>
                <div className={s.field}>
                  <span className={s.fieldLabel}>{t('Định dạng sách', 'Book format')}</span>
                  <div className={s.choiceRow}>
                    <button
                      type="button"
                      className={`${s.choiceBtn} ${format === 'hardcover' ? s.choiceBtnActive : ''}`}
                      onClick={() => setFormat('hardcover')}
                    >
                      <strong>{t('Sách in bìa cứng 20×20 cm', 'Hardcover 20×20 cm')}</strong>
                      <span>{t('In riêng & giao hộp chống sốc', 'Custom printed & gift boxed')}</span>
                    </button>
                    <button
                      type="button"
                      className={`${s.choiceBtn} ${format === 'ebook' ? s.choiceBtnActive : ''}`}
                      onClick={() => setFormat('ebook')}
                    >
                      <strong>{t('Bản đọc số Ebook PDF', 'Digital Ebook PDF')}</strong>
                      <span>{t('Giao qua email · Miễn phí ship', 'Email delivery · Zero shipping')}</span>
                    </button>
                  </div>
                </div>

                {format === 'hardcover' && (
                  <>
                    <div className={s.field}>
                      <label htmlFor="tb-ship-zone">{t('Khu vực giao hàng tại Việt Nam', 'Vietnam delivery region')}</label>
                      <select
                        id="tb-ship-zone"
                        className={s.select}
                        value={zone}
                        onChange={ev => setZone(ev.target.value as ShippingZone)}
                      >
                        {(Object.keys(ZONE_RATES) as ShippingZone[]).map(key => (
                          <option key={key} value={key}>
                            {lang === 'en' ? ZONE_RATES[key].labelEn : ZONE_RATES[key].labelVi}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className={s.formRowTwo}>
                      <div className={s.field}>
                        <label htmlFor="tb-ship-qty">{t('Số lượng cuốn in', 'Number of printed copies')}</label>
                        <select
                          id="tb-ship-qty"
                          className={s.select}
                          value={quantity}
                          onChange={ev => setQuantity(Number(ev.target.value))}
                        >
                          {[1, 2, 3, 4, 5, 10].map(n => (
                            <option key={n} value={n}>
                              {n} {t('cuốn', n === 1 ? 'copy' : 'copies')}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className={s.field}>
                        <label htmlFor="tb-ship-speed">{t('Gói vận chuyển', 'Delivery speed')}</label>
                        <select
                          id="tb-ship-speed"
                          className={s.select}
                          value={speed}
                          onChange={ev => setSpeed(ev.target.value as ShippingSpeed)}
                        >
                          <option value="standard">{t('Tiêu chuẩn (Tiết kiệm)', 'Standard domestic')}</option>
                          <option value="express">{t('Nhanh ưu tiên (Đường bay)', 'Express air priority')}</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}

                <p className={s.statusNote} style={{ margin: 0 }}>
                  {t(
                    'Mẹo tiết kiệm: Đặt từ 2 cuốn bìa cứng (tặng thêm ông bà hoặc người thân) được miễn phí giao hàng tiêu chuẩn toàn quốc (mô phỏng chính sách giao diện).',
                    'Tip: Orders of 2 or more hardcover copies qualify for complimentary standard domestic shipping across Vietnam (interface preview policy).'
                  )}
                </p>
              </div>
            </div>

            <aside className={s.cardDark} aria-live="polite">
              <p className={e.kicker} style={{ marginBottom: 8 }}>
                {t('PHÍ GIAO HÀNG DỰ KIẾN', 'ESTIMATED SHIPPING FEE')}
              </p>
              <div className={s.quotePrice}>
                {quote.freeShip ? t('Miễn phí (0đ)', 'Free (0đ)') : formatVnd(quote.fee)}
              </div>
              <p style={{ margin: 0, fontSize: 14 }}>
                {format === 'ebook'
                  ? t('Bản đọc số PDF gửi thẳng đến email của ba mẹ.', 'Digital PDF delivered straight to your email.')
                  : lang === 'en'
                    ? ZONE_RATES[zone].labelEn
                    : ZONE_RATES[zone].labelVi}
              </p>

              <ul className={s.quoteMetaList}>
                <li>
                  <span>{t('Thời gian in & kiểm duyệt', 'Printing & QA')}</span>
                  <strong>{quote.productionDays}</strong>
                </li>
                <li>
                  <span>{t('Thời gian giao hàng', 'Domestic transit')}</span>
                  <strong>{quote.transitDays}</strong>
                </li>
                <li>
                  <span>{t('Dự kiến nhận trên tay', 'Estimated arrival')}</span>
                  <strong>{quote.etaRange}</strong>
                </li>
                <li>
                  <span>{t('Đóng gói', 'Packaging')}</span>
                  <strong>
                    {format === 'ebook'
                      ? t('Tệp PDF chuẩn in 20 × 20 cm', 'Print-ready 20 × 20 cm PDF')
                      : t('Hộp chống sốc & bọc bảo vệ góc', 'Protective gift box & corner wrap')}
                  </strong>
                </li>
              </ul>

              <div style={{ marginTop: 22 }}>
                <Link href="/create" className={e.goldBtn} style={{ width: '100%' }}>
                  {t('Bắt đầu tạo cuốn sách của bé', 'Start creating your storybook')}
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Order Tracking */}
      <section id="order-tracking" className={e.sectionAlt}>
        <div className={e.wrap}>
          <div className={e.sectionHead}>
            <p className={e.lightKicker}>{t('THEO DÕI HÀNH TRÌNH CUỐN SÁCH', 'ORDER PROGRESS TRACKING')}</p>
            <h2>{t('Tra cứu tiến độ in ấn & giao hàng', 'Track printing & delivery status')}</h2>
            <p>
              {t(
                'Nhập mã đơn hàng TaleBean để xem cuốn sách của bé đang ở công đoạn nào. Bạn có thể chọn nhanh một trong 3 mã mẫu bên dưới để trải nghiệm.',
                'Enter your TaleBean order code to see every stage from story approval to delivery. Try one of the sample demo codes below.'
              )}
            </p>
          </div>

          <div className={`${s.card} ${s.formWrap}`}>
            <form
              className={s.trackSearchRow}
              onSubmit={ev => {
                ev.preventDefault();
                setActiveCode(trackingInput);
              }}
            >
              <input
                type="text"
                className={s.input}
                value={trackingInput}
                onChange={ev => setTrackingInput(ev.target.value)}
                aria-label={t('Mã đơn hàng TaleBean', 'TaleBean order code')}
                placeholder={t('Nhập mã đơn (ví dụ: TB-2026-0188)', 'Enter order code (e.g., TB-2026-0188)')}
              />
              <button type="submit" className={e.goldBtn}>
                {t('Tra cứu đơn hàng', 'Track order')}
              </button>
            </form>
            <p style={{ margin: '10px 0 14px', fontSize: 12.5, lineHeight: 1.55, color: '#5b637c' }}>
              {t(
                'Lưu ý: Tính năng tra cứu đang ở chế độ xem trước giao diện với dữ liệu mẫu cục bộ, chưa kết nối hệ thống đơn hàng thật.',
                'Note: Order tracking is currently in interface preview mode using local sample data and is not connected to live order servers.'
              )}
            </p>

            <div className={s.demoChips}>
              <span>{t('Mã mẫu dùng thử:', 'Sample demo codes:')}</span>
              {DEMO_ORDERS.map(order => (
                <button
                  key={order.code}
                  type="button"
                  className={s.demoChipBtn}
                  onClick={() => {
                    setTrackingInput(order.code);
                    setActiveCode(order.code);
                  }}
                >
                  {order.code}
                </button>
              ))}
            </div>

            {matchedOrder ? (
              <div className={s.twoCol}>
                <div className={s.cardWarm}>
                  <p className={e.lightKicker} style={{ marginBottom: 6 }}>
                    {t('THÔNG TIN ĐƠN MẪU', 'SAMPLE ORDER SUMMARY')} · {matchedOrder.code}
                  </p>
                  <h3 className={s.cardTitle}>
                    {lang === 'en' ? matchedOrder.bookTitleEn : matchedOrder.bookTitleVi}
                  </h3>
                  <p className={s.cardText} style={{ marginBottom: 10 }}>
                    <strong>{t('Người nhận:', 'Recipient:')}</strong> {matchedOrder.recipient}
                    <br />
                    <strong>{t('Khu vực:', 'Destination:')}</strong>{' '}
                    {lang === 'en' ? matchedOrder.destinationEn : matchedOrder.destinationVi}
                    <br />
                    <strong>{t('Đơn vị vận chuyển:', 'Carrier:')}</strong> {matchedOrder.carrier}
                    <br />
                    <strong>{t('Trạng thái:', 'Status:')}</strong>{' '}
                    {lang === 'en' ? matchedOrder.etaEn : matchedOrder.etaVi}
                  </p>
                  <p style={{ margin: 0, fontSize: 12.5, color: '#6e624c' }}>
                    {t(
                      'Lưu ý: Thông tin đơn hàng trên đây là dữ liệu mẫu minh họa tiến trình giao nhận dự kiến.',
                      'Note: The order record shown above is sample data illustrating our expected delivery timeline.'
                    )}
                  </p>
                </div>

                <div>
                  <ol className={s.timeline}>
                    {trackingSteps.map((step, idx) => {
                      const done = idx < matchedOrder.currentStep;
                      const current = idx === matchedOrder.currentStep;
                      return (
                        <li
                          key={step.title}
                          className={`${s.timelineItem} ${done ? s.timelineDone : ''} ${current ? s.timelineCurrent : ''}`}
                        >
                          <span className={s.timelineDot} aria-hidden="true" />
                          <strong>{step.title}</strong>
                          <span>{step.desc}</span>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>
            ) : (
              <p className={s.statusNote}>
                {t(
                  `Không tìm thấy mã "${activeCode}" trong danh sách mã mẫu. Bạn có thể thử TB-2026-0188, TB-2026-0245 hoặc TB-2026-0312 để xem giao diện theo dõi hành trình.`,
                  `No sample order found for "${activeCode}". Try TB-2026-0188, TB-2026-0245, or TB-2026-0312 to preview the tracking timeline.`
                )}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Domestic Rate Table */}
      <section className={e.section}>
        <div className={e.wrap}>
          <div className={e.sectionHead}>
            <p className={e.lightKicker}>{t('BẢNG THAM KHẢO TOÀN QUỐC', 'DOMESTIC REFERENCE TABLE')}</p>
            <h2>{t('Khung thời gian & biểu phí nội địa tham khảo', 'Reference domestic shipping rates')}</h2>
          </div>

          <div className={s.tableWrap}>
            <table className={s.dataTable}>
              <thead>
                <tr>
                  <th>{t('Khu vực giao hàng', 'Delivery zone')}</th>
                  <th>{t('Tiêu chuẩn', 'Standard')}</th>
                  <th>{t('Nhanh ưu tiên', 'Express')}</th>
                  <th>{t('Thời gian giao (sau khi in)', 'Transit time (post-print)')}</th>
                </tr>
              </thead>
              <tbody>
                {(Object.keys(ZONE_RATES) as ShippingZone[]).map(key => {
                  const z = ZONE_RATES[key];
                  return (
                    <tr key={key}>
                      <td><strong>{lang === 'en' ? z.labelEn : z.labelVi}</strong></td>
                      <td>{formatVnd(z.stdFee)}</td>
                      <td>{formatVnd(z.expFee)}</td>
                      <td>
                        {z.stdDays[0]}–{z.stdDays[1]} {t('ngày (tiêu chuẩn)', 'days (std)')} ·{' '}
                        {z.expDays[0]}–{z.expDays[1]} {t('ngày (nhanh)', 'days (exp)')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
