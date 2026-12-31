import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

export interface ReaderSpread {
  titleVi: string;
  titleEn: string;
  image: string;
  textVi: string;
  textEn: string;
  isCover?: boolean;
  oceanCrop?: boolean;
}

const DEFAULT_BE_BONG_SPREADS = (name: string): ReaderSpread[] => [
  {
    titleVi: `Bìa sách · Hành trình của ${name}`,
    titleEn: `Cover · ${name}'s Evening Journey`,
    image: '/assets/customer-preview/cover-1.jpg',
    textVi: `${name} mở cuốn sách nhỏ trước giờ đi ngủ và nghe thấy tiếng gió thì thầm từ khu rừng sáng đèn.`,
    textEn: `${name} opens a tiny glowing storybook before bedtime and hears a gentle breeze whispering from the lantern forest.`,
    isCover: true,
  },
  {
    titleVi: 'Trang đôi 1 · Bước chân đầu tiên',
    titleEn: 'Spread 1 · The First Step',
    image: '/assets/customer-preview/spread-01.jpg',
    textVi: `Mỗi trang sách 20 × 20 cm giữ khoảng lặng dịu mắt để chữ tiếng Việt có dấu luôn rõ ràng và dễ đọc cùng bé.`,
    textEn: `Every 20 × 20 cm spread leaves calm visual breathing room so every word stays crisp under warm bedside light.`,
  },
  {
    titleVi: 'Trang đôi 2 · Gặp gỡ người bạn nhỏ',
    titleEn: 'Spread 2 · Meeting a Little Friend',
    image: '/assets/customer-preview/spread-13.jpg',
    textVi: `${name} mỉm cười vẫy tay chào người bạn đồng hành và cùng nhau tìm con đường ngập ánh sao về nhà.`,
    textEn: `${name} waves warmly to a new companion as they follow the starlit path together toward home.`,
  },
  {
    titleVi: 'Trang đôi 3 · Lời chúc ngủ ngon',
    titleEn: 'Spread 3 · Goodnight Whisper',
    image: '/assets/customer-preview/spread-21.jpg',
    textVi: 'Một câu chuyện ấm áp khép lại để cả nhà cùng ôm nhau thật chặt và chìm vào giấc mơ êm.',
    textEn: 'A gentle ending made for one last hug and peaceful dreams together.',
  },
];

export function ExcerptReader({
  page,
  setPage,
  name = 'Bông',
  spreads,
  footerAction,
}: {
  page: number;
  setPage: (p: number) => void;
  name?: string;
  spreads?: ReaderSpread[];
  footerAction?: React.ReactNode;
}) {
  const { lang, t } = useLanguage();
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const items = spreads ?? DEFAULT_BE_BONG_SPREADS(name);
  const idx = Math.max(0, Math.min(items.length - 1, page));
  const current = items[idx];
  const title = lang === 'en' ? current.titleEn : current.titleVi;
  const body = lang === 'en' ? current.textEn : current.textVi;
  const isImageReady = loadedSrc === current.image;

  return (
    <div
      style={{
        display: 'grid',
        gap: 20,
        padding: 'clamp(18px, 2.8vw, 28px)',
        borderRadius: 18,
        background: '#fffdf9',
        color: '#171b46',
        border: '1px solid rgba(244, 211, 138, 0.3)',
        boxShadow: '0 22px 48px rgba(4, 8, 22, 0.32)',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 'clamp(20px, 3vw, 36px)',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            aspectRatio: current.isCover ? '1 / 1' : '4 / 3',
            maxHeight: 380,
            borderRadius: 14,
            overflow: 'hidden',
            background: '#151b3d',
            border: '1px solid #e7decb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            key={current.image}
            src={current.image}
            alt={title}
            decoding="async"
            onLoad={() => setLoadedSrc(current.image)}
            style={{
              width: '100%',
              height: '100%',
              objectFit:
                current.isCover || current.image.includes('/assets/customer-preview/spread-')
                  ? 'contain'
                  : 'cover',
              background: current.image.includes('/assets/customer-preview/spread-')
                ? '#faf4e6'
                : undefined,
              objectPosition: 'center',
              display: 'block',
              opacity: isImageReady ? 1 : 0,
              transition: 'opacity 180ms ease',
            }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p
            style={{
              fontSize: 12.5,
              fontWeight: 600,
              letterSpacing: '0.03em',
              color: '#8b692e',
              margin: 0,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {t(`Trang mẫu ${idx + 1} / ${items.length}`, `Sample page ${idx + 1} of ${items.length}`)}
          </p>
          <h3
            style={{
              margin: 0,
              fontSize: 'clamp(22px, 2.4vw, 28px)',
              color: '#171b46',
              fontFamily: "'Lora Variable', Georgia, serif",
              lineHeight: 1.28,
            }}
          >
            {title}
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: 15.5,
              lineHeight: 1.78,
              color: '#3c445d',
            }}
          >
            {body}
          </p>
          {footerAction && <div style={{ marginTop: 8 }}>{footerAction}</div>}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 14,
          borderTop: '1px solid #ece4d5',
        }}
      >
        <button
          type="button"
          disabled={idx === 0}
          onClick={() => setPage(idx - 1)}
          style={{
            minHeight: 42,
            padding: '0 16px',
            borderRadius: 8,
            border: '1px solid #d5cab6',
            background: idx === 0 ? '#f6f2ea' : '#fff',
            color: idx === 0 ? '#979cb0' : '#171b46',
            fontWeight: 600,
            fontSize: 14,
            cursor: idx === 0 ? 'not-allowed' : 'pointer',
          }}
        >
          {t('← Trang trước', '← Previous')}
        </button>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 13.5,
            fontWeight: 600,
            color: '#4e5670',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {items.map((item, i) => (
            <button
              key={item.titleEn}
              type="button"
              onClick={() => setPage(i)}
              aria-current={i === idx ? 'page' : undefined}
              style={{
                minWidth: 34,
                minHeight: 34,
                padding: '0 10px',
                borderRadius: 7,
                border: i === idx ? '1px solid #171b46' : '1px solid #ddd3c0',
                background: i === idx ? '#171b46' : '#fff',
                color: i === idx ? '#f4d38a' : '#4a526c',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={idx === items.length - 1}
          onClick={() => setPage(idx + 1)}
          style={{
            minHeight: 42,
            padding: '0 16px',
            borderRadius: 8,
            border: '1px solid #171b46',
            background: idx === items.length - 1 ? '#f6f2ea' : '#171b46',
            color: idx === items.length - 1 ? '#979cb0' : '#fff9f0',
            borderColor: idx === items.length - 1 ? '#d5cab6' : '#171b46',
            fontWeight: 600,
            fontSize: 14,
            cursor: idx === items.length - 1 ? 'not-allowed' : 'pointer',
          }}
        >
          {t('Trang sau →', 'Next →')}
        </button>
      </div>
    </div>
  );
}
