import { useState } from 'react';
import {
  BookTilt,
  CtaHover,
  FadeAndSlide,
  GentleParallax,
  MotionEffectId,
  PersonalizedTitleTransition,
  SoftReveal,
  StarTwinkle,
  SubtleFloating,
  WorldSelectionTransition,
  useMotion,
} from '@/motion/primitives';
import { fantasyWorlds } from '@/lib/hybrid-catalog';
import { getCopy } from '@/content/marketing-content';

const EFFECT_LABELS: Array<{ id: MotionEffectId; label: string; desc: string }> = [
  { id: 'softReveal', label: '1. Soft reveal', desc: 'Hiện dịu nhẹ khi mở khối nội dung' },
  { id: 'fadeAndSlide', label: '2. Fade and slide', desc: 'Trượt nhẹ kết hợp mờ dần' },
  { id: 'subtleFloating', label: '3. Subtle floating', desc: 'Bồng bềnh nhẹ cho vật thể trang trí' },
  { id: 'ctaHover', label: '4. CTA hover', desc: 'Nâng nhẹ nút hành động khi di chuột' },
  { id: 'starTwinkle', label: '5. Star twinkle', desc: 'Nhấp nháy sao dịu mắt' },
  { id: 'gentleParallax', label: '6. Gentle parallax', desc: 'Dịch chuyển lớp sâu nhẹ (tự tắt trên mobile)' },
  { id: 'bookTilt', label: '7. Book tilt', desc: 'Nghiêng bìa sách 3D nhẹ khi hover (tự tắt trên mobile)' },
  { id: 'personalizedTitleTransition', label: '8. Personalized title transition', desc: 'Chuyển mượt khi đổi tên bé' },
  { id: 'worldSelectionTransition', label: '9. World selection transition', desc: 'Chuyển mượt khi đổi thế giới' },
];

export default function AnimationPlaygroundPage() {
  const { config, setMasterEnabled, toggleEffect } = useMotion();
  const [replayKey, setReplayKey] = useState(0);
  const [parallaxVal, setParallaxVal] = useState(0);
  const [demoName, setDemoName] = useState('Minh Khôi');
  const [worldIdx, setWorldIdx] = useState(0);
  const world = fantasyWorlds[worldIdx];

  return (
    <main
      data-tb-component-id="AnimationPlaygroundPage"
      style={{ maxWidth: 1120, margin: '0 auto', padding: '28px 16px 56px' }}
    >
      <header style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 12, letterSpacing: '0.08em', fontWeight: 700, color: '#7b6337', margin: 0 }}>
          ISOLATED MOTION LAB · DOES NOT ALTER HOMEPAGE
        </p>
        <h1 data-tb-content-id="animationPlayground.title" style={{ margin: '6px 0 8px' }}>
          {getCopy('animationPlayground.title')}
        </h1>
        <p data-tb-content-id="animationPlayground.subtitle" style={{ color: '#475467', margin: 0 }}>
          {getCopy('animationPlayground.subtitle')}
        </p>
      </header>

      <section
        aria-label="Điều khiển hiệu ứng"
        style={{
          padding: 18,
          borderRadius: 14,
          border: '1px solid #d7dee8',
          background: '#fffdf9',
          marginBottom: 24,
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 12 }}>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
            <input
              type="checkbox"
              checked={config.masterEnabled}
              onChange={e => setMasterEnabled(e.target.checked)}
            />
            Bật toàn bộ hiệu ứng (Master Toggle)
          </label>
          <button
            type="button"
            onClick={() => setReplayKey(k => k + 1)}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: '1px solid #13213c',
              background: '#13213c',
              color: '#fff',
              cursor: 'pointer',
            }}
          >
            Phát lại hiệu ứng vào trang
          </button>
          <span style={{ fontSize: 13, color: '#475467' }}>
            prefers-reduced-motion: <strong>{config.reducedMotion ? 'ON' : 'OFF'}</strong> · Mobile safeguard:{' '}
            <strong>{config.isMobileViewport ? 'ACTIVE' : 'DESKTOP'}</strong>
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {EFFECT_LABELS.map(item => (
            <label
              key={item.id}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 10px',
                borderRadius: 8,
                border: '1px solid #d7dee8',
                background: config.effects[item.id] ? '#f3efe6' : '#f8fafc',
                fontSize: 13,
              }}
            >
              <input
                type="checkbox"
                checked={config.effects[item.id]}
                onChange={() => toggleEffect(item.id)}
              />
              {item.label}
            </label>
          ))}
        </div>
      </section>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 16,
        }}
      >
        <article style={{ padding: 16, borderRadius: 14, border: '1px solid #e2e8f0', background: '#fff' }}>
          <h3>1. Soft reveal</h3>
          <SoftReveal key={`sr-${replayKey}`}>
            <div style={{ padding: 14, borderRadius: 10, background: '#faf6ef' }}>
              Khối giới thiệu mở ra êm dịu như trang sách tranh.
            </div>
          </SoftReveal>
        </article>

        <article style={{ padding: 16, borderRadius: 14, border: '1px solid #e2e8f0', background: '#fff' }}>
          <h3>2. Fade and slide</h3>
          <FadeAndSlide key={`fs-${replayKey}`}>
            <div style={{ padding: 14, borderRadius: 10, background: '#f1f5f9' }}>
              Tiêu đề và đoạn dẫn trượt nhẹ từ dưới lên.
            </div>
          </FadeAndSlide>
        </article>

        <article style={{ padding: 16, borderRadius: 14, border: '1px solid #e2e8f0', background: '#fff' }}>
          <h3>3. Subtle floating</h3>
          <SubtleFloating>
            <div style={{ padding: 14, borderRadius: 10, background: '#fef3c7', textAlign: 'center' }}>
              ☁️ Biểu tượng nổi nhẹ nhàng
            </div>
          </SubtleFloating>
        </article>

        <article style={{ padding: 16, borderRadius: 14, border: '1px solid #e2e8f0', background: '#fff' }}>
          <h3>4. CTA hover</h3>
          <CtaHover>
            <button
              type="button"
              style={{
                padding: '12px 18px',
                borderRadius: 999,
                border: 'none',
                background: '#c99a44',
                color: '#13213c',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Tạo truyện cho bé ↗
            </button>
          </CtaHover>
        </article>

        <article style={{ padding: 16, borderRadius: 14, border: '1px solid #e2e8f0', background: '#fff' }}>
          <h3>5. Star twinkle</h3>
          <div style={{ fontSize: 28, color: '#c99a44', display: 'flex', gap: 12 }}>
            <StarTwinkle symbol="✦" />
            <StarTwinkle symbol="★" />
            <StarTwinkle symbol="✧" />
          </div>
        </article>

        <article style={{ padding: 16, borderRadius: 14, border: '1px solid #e2e8f0', background: '#fff' }}>
          <h3>6. Gentle parallax</h3>
          <input
            type="range"
            min={-16}
            max={16}
            value={parallaxVal}
            onChange={e => setParallaxVal(Number(e.target.value))}
            aria-label="Điều chỉnh độ dịch chuyển parallax"
          />
          <GentleParallax offsetY={parallaxVal}>
            <div style={{ marginTop: 10, padding: 12, borderRadius: 10, background: '#e0f2fe' }}>
              Lớp nền dịch chuyển nhẹ ({parallaxVal}px)
            </div>
          </GentleParallax>
        </article>

        <article style={{ padding: 16, borderRadius: 14, border: '1px solid #e2e8f0', background: '#fff' }}>
          <h3>7. Book tilt</h3>
          <BookTilt>
            <img
              src="/assets/hybrid-covers/forest-480.webp"
              alt="Bìa sách mẫu thử hiệu ứng nghiêng"
              style={{ width: '100%', maxWidth: 200, borderRadius: 10, display: 'block' }}
            />
          </BookTilt>
        </article>

        <article style={{ padding: 16, borderRadius: 14, border: '1px solid #e2e8f0', background: '#fff' }}>
          <h3>8. Personalized title transition</h3>
          <input
            value={demoName}
            onChange={e => setDemoName(e.target.value)}
            aria-label="Đổi tên bé để xem hiệu ứng tiêu đề"
            style={{ width: '100%', padding: 8, marginBottom: 10 }}
          />
          <p style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>
            <PersonalizedTitleTransition text={`Hành trình diệu kỳ của ${demoName || 'Bé'}`} />
          </p>
        </article>

        <article style={{ padding: 16, borderRadius: 14, border: '1px solid #e2e8f0', background: '#fff' }}>
          <h3>9. World selection transition</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            {fantasyWorlds.map((w, idx) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setWorldIdx(idx)}
                style={{
                  padding: '4px 8px',
                  borderRadius: 6,
                  border: idx === worldIdx ? '2px solid #13213c' : '1px solid #cbd5e1',
                  background: idx === worldIdx ? '#13213c' : '#fff',
                  color: idx === worldIdx ? '#fff' : '#13213c',
                  cursor: 'pointer',
                  fontSize: 12,
                }}
              >
                {w.label}
              </button>
            ))}
          </div>
          <WorldSelectionTransition worldKey={world.id}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <img
                src={`/assets/hybrid-covers/${world.asset}-480.webp`}
                alt={world.label}
                style={{ width: 64, height: 64, borderRadius: 8, objectFit: 'cover' }}
              />
              <strong>{world.title}</strong>
            </div>
          </WorldSelectionTransition>
        </article>
      </div>
    </main>
  );
}
