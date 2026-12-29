export function ExcerptReader({
  page,
  setPage,
  name = 'Bông',
}: {
  page: number;
  setPage: (p: number) => void;
  name?: string;
}) {
  const spreads = [
    {
      title: `Bìa mẫu · Hành trình của ${name}`,
      image: '/assets/customer-preview/cover-1.jpg',
      text: `${name} mở cuốn sách nhỏ trước giờ đi ngủ và nghe thấy tiếng gió thì thầm từ khu rừng sáng đèn.`,
    },
    {
      title: 'Trang đôi 1 · Bước chân đầu tiên',
      image: '/assets/customer-preview/spread-01.jpg',
      text: `Mỗi trang sách 20 × 20 cm giữ khoảng lặng dịu mắt cho chữ tiếng Việt có dấu rõ ràng.`,
    },
    {
      title: 'Trang đôi 2 · Gặp gỡ người bạn nhỏ',
      image: '/assets/customer-preview/spread-13.jpg',
      text: `${name} mỉm cười vẫy tay chào người bạn đồng hành và cùng nhau tìm đường về nhà.`,
    },
    {
      title: 'Trang đôi 3 · Lời chúc ngủ ngon',
      image: '/assets/customer-preview/spread-21.jpg',
      text: 'Một câu chuyện ấm áp khép lại để cả nhà cùng ôm nhau thật chặt.',
    },
  ];
  const idx = Math.max(0, Math.min(spreads.length - 1, page));
  const current = spreads[idx];

  return (
    <div
      style={{
        display: 'grid',
        gap: 16,
        padding: 18,
        borderRadius: 16,
        background: '#fffdf9',
        border: '1px solid #e2d8c5',
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, alignItems: 'center' }}>
        <img
          src={current.image}
          alt={current.title}
          style={{ width: '100%', borderRadius: 12, objectFit: 'cover', aspectRatio: '4 / 3' }}
        />
        <div>
          <p style={{ fontSize: 12, letterSpacing: '0.08em', color: '#7b6337', margin: 0 }}>
            TRANG MẪU {idx + 1} / {spreads.length}
          </p>
          <h3 style={{ margin: '6px 0 10px' }}>{current.title}</h3>
          <p style={{ lineHeight: 1.65, color: '#334155' }}>{current.text}</p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'center' }}>
        <button
          type="button"
          disabled={idx === 0}
          onClick={() => setPage(idx - 1)}
          style={{ padding: '8px 14px', borderRadius: 8, border: '1px solid #cbd5e1', cursor: 'pointer' }}
        >
          ← Trang trước
        </button>
        <span>
          {idx + 1} / {spreads.length}
        </span>
        <button
          type="button"
          disabled={idx === spreads.length - 1}
          onClick={() => setPage(idx + 1)}
          style={{ padding: '8px 14px', borderRadius: 8, border: '1px solid #cbd5e1', cursor: 'pointer' }}
        >
          Trang sau →
        </button>
      </div>
    </div>
  );
}
