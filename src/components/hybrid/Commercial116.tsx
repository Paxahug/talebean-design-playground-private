import { useEffect, useState } from 'react';
import { fantasyWorlds, hybridStyles } from '@/lib/hybrid-catalog';
import {
  appearanceOptions116,
  cleanGift116,
  coverName116,
  giftKeys116,
  previewDisclaimer116,
} from '@/shared/commercial116/preview116';
import { recordConversion116 } from '@/shared/commercial116/conversionEvents116';
import { getCopy } from '@/content/marketing-content';
import protectedBoundaries from '@/content/protected-boundaries.readonly.json';
import s from './Commercial116.module.css';

const DRAFT_KEY = 'tb116_playground_draft_v1';

export function CommercialTrust116() {
  return (
    <section
      data-tb-component-id="CommercialTrust116"
      className={s.panel}
      aria-label="Minh bạch quy trình và quyền riêng tư"
    >
      <h2 data-tb-content-id="home.trust.heading">{getCopy('home.trust.heading')}</h2>
      <p data-tb-content-id="home.trust.description">{getCopy('home.trust.description')}</p>
      <p>{protectedBoundaries.legalAndPrivacy.privacyPolicyNote}</p>
    </section>
  );
}

export function CandidatePackages116() {
  return (
    <section
      id="pricing"
      data-tb-component-id="CandidatePackages116"
      className={s.panel}
      aria-label="So sánh gói sách mô phỏng"
    >
      <h2 data-tb-content-id="home.packages.heading">{getCopy('home.packages.heading')}</h2>
      <p data-tb-content-id="home.packages.subtitle">{getCopy('home.packages.subtitle')}</p>
      <div className={s.grid}>
        {protectedBoundaries.simulatedDisplayPackages.map(pkg => (
          <article
            key={pkg.id}
            style={{
              border: '1px solid #d7dee8',
              borderRadius: 12,
              padding: 16,
              background: '#fffdf9',
            }}
          >
            <p style={{ fontSize: 12, letterSpacing: '0.06em', color: '#7b6337', margin: 0 }}>
              {pkg.mode}
            </p>
            <h3 style={{ margin: '6px 0' }}>{pkg.name}</h3>
            <p style={{ fontSize: 22, fontWeight: 700, margin: '6px 0', color: '#13213c' }}>
              {pkg.displayPriceVnd}
            </p>
            <p style={{ margin: 0, color: '#475467', fontSize: 14 }}>{pkg.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function CommercialPreview116() {
  const [draft, setDraft] = useState({
    name: 'Minh Khôi',
    age: '5-6',
    world: fantasyWorlds[0].id,
    style: hybridStyles[0][0],
    hair: appearanceOptions116.hair[0],
    glasses: appearanceOptions116.glasses[0],
    outfit: appearanceOptions116.outfit[0],
    companion: appearanceOptions116.companion[0],
  });

  const [gift, setGift] = useState<Record<string, string>>({
    giverName: getCopy('gift.defaultGiver'),
    relationship: getCopy('gift.defaultRelation'),
    occasion: getCopy('gift.defaultOccasion'),
    giftDate: '2026-06-01',
    dedicationNote: getCopy('gift.dedication'),
    textSignature: getCopy('gift.defaultSignature'),
  });

  const [page, setPage] = useState(0);
  const [notice, setNotice] = useState(
    'Chế độ Design Playground: xem thử bìa và 3 trang mẫu bằng dữ liệu hư cấu, không gọi AI trả phí.'
  );

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? 'null');
      if (saved?.name) setDraft(d => ({ ...d, ...saved }));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const world = fantasyWorlds.find(w => w.id === draft.world) ?? fantasyWorlds[0];
  const name = coverName116(draft.name);
  const title = world.title.replace('Tina', name || 'Bé');

  function change(key: keyof typeof draft, value: string) {
    setDraft(d => {
      const next = { ...d, [key]: value };
      try {
        sessionStorage.setItem(DRAFT_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
    recordConversion116(key === 'world' ? 'world_selected' : 'personalization_started', {
      surface: 'create',
    });
  }

  return (
    <section data-tb-component-id="CommercialPreview116" className={s.panel}>
      <h1 data-tb-content-id="create.heading">{getCopy('create.heading')}</h1>
      <p data-tb-content-id="create.subtitle">{getCopy('create.subtitle')}</p>
      <p role="status" style={{ color: '#475467', fontSize: 14 }}>
        {notice}
      </p>

      <div className={s.grid}>
        <div style={{ display: 'grid', gap: 12 }}>
          <label>
            Tên thường gọi
            <input
              value={draft.name}
              maxLength={120}
              onChange={e => change('name', e.target.value)}
            />
          </label>

          <label data-tb-content-id="create.ageLabel">
            {getCopy('create.ageLabel')}
            <select value={draft.age} onChange={e => change('age', e.target.value)}>
              {['0-1', '1-2', '3-4', '5-6', '7-9'].map(a => (
                <option key={a} value={a}>
                  {a} tuổi
                </option>
              ))}
            </select>
          </label>

          <label data-tb-content-id="create.worldLabel">
            {getCopy('create.worldLabel')}
            <select value={draft.world} onChange={e => change('world', e.target.value)}>
              {fantasyWorlds.map(w => (
                <option key={w.id} value={w.id}>
                  {w.label}
                </option>
              ))}
            </select>
          </label>

          <label data-tb-content-id="create.styleLabel">
            {getCopy('create.styleLabel')}
            <select value={draft.style} onChange={e => change('style', e.target.value)}>
              {hybridStyles.map(([id, label]) => (
                <option key={id} value={id}>
                  {label} · Mẫu thiết kế
                </option>
              ))}
            </select>
          </label>

          {(['hair', 'glasses', 'outfit', 'companion'] as const).map((key, i) => (
            <label key={key}>
              {['Tóc', 'Kính', 'Trang phục', 'Bạn đồng hành (tùy chọn)'][i]}
              <span role="group" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                {appearanceOptions116[key].map(value => (
                  <button
                    type="button"
                    aria-pressed={draft[key] === value}
                    key={value || 'none'}
                    onClick={() => change(key, value)}
                    style={{
                      padding: '6px 10px',
                      borderRadius: 8,
                      border: draft[key] === value ? '2px solid #13213c' : '1px solid #cbd5e1',
                      background: draft[key] === value ? '#13213c' : '#fff',
                      color: draft[key] === value ? '#fff' : '#13213c',
                      cursor: 'pointer',
                    }}
                  >
                    {value || 'Không chọn'}
                  </button>
                ))}
              </span>
            </label>
          ))}
        </div>

        <div>
          <div key={page} className={s.book} aria-live="polite" data-testid="sample-spread">
            <div className={s.spread}>
              <div>
                <img
                  src={
                    page === 1
                      ? `/style-previews/${draft.style}.webp`
                      : `/assets/hybrid-covers/${world.asset}-800.webp`
                  }
                  alt="Tranh mẫu định hướng"
                />
              </div>
              <div>
                <h3>{title}</h3>
                <p aria-label="Nét nhân vật đã chọn">
                  {[draft.hair, draft.glasses, draft.outfit, draft.companion]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
                <p style={{ fontSize: 13, color: '#64748b' }}>
                  {page === 0
                    ? 'Trang 1/3 · Bìa mẫu cá nhân hóa'
                    : page === 1
                      ? 'Trang 2/3 · Trang mẫu phong cách minh họa'
                      : 'Trang 3/3 · Trang mẫu lời đề tặng'}
                </p>
                {page === 1 && (
                  <p>
                    {name || 'Bé'} mở cánh cửa nhỏ, nhìn ngắm{' '}
                    {world.label.toLocaleLowerCase('vi')} và tìm thấy một điều mới mẻ. Cùng nhau,
                    mình bước tiếp nhé! (Lời truyện mẫu mô phỏng).
                  </p>
                )}
                {page === 2 &&
                  Object.entries(cleanGift116(gift)).map(([key, value]) => (
                    <p key={key}>{value}</p>
                  ))}
              </div>
            </div>
          </div>

          <p style={{ marginTop: 10 }}>
            <strong>{previewDisclaimer116}</strong>
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <button type="button" disabled={page === 0} onClick={() => setPage(p => p - 1)}>
              Trang trước
            </button>
            <span>{page + 1}/3</span>
            <button
              type="button"
              disabled={page === 2}
              onClick={() => {
                setPage(p => p + 1);
                recordConversion116('preview_viewed', { surface: 'create' });
              }}
            >
              Trang sau
            </button>
            <button
              type="button"
              onClick={() => {
                setPage(2);
                document.getElementById('gift116')?.focus();
              }}
            >
              Xem trang lời tặng
            </button>
          </div>
        </div>
      </div>

      <h2 id="gift116" tabIndex={-1} data-tb-content-id="gift.heading" style={{ marginTop: 28 }}>
        {getCopy('gift.heading')}
      </h2>
      <div className={s.grid}>
        {giftKeys116.map((key, i) => (
          <label key={key} data-tb-content-id={key === 'dedicationNote' ? 'gift.dedication' : undefined}>
            {['Người tặng', 'Mối quan hệ', 'Dịp tặng', 'Ngày tặng', 'Lời đề tặng', 'Chữ ký văn bản'][i]}
            <input
              type={key === 'giftDate' ? 'date' : 'text'}
              maxLength={300}
              value={gift[key] ?? ''}
              onChange={e => setGift(g => ({ ...g, [key]: e.target.value }))}
            />
          </label>
        ))}
      </div>

      <aside
        aria-label="Xem lời đề tặng trực tiếp"
        style={{
          marginTop: 16,
          padding: 16,
          borderRadius: 12,
          background: '#faf6ef',
          border: '1px solid #e6dcc8',
        }}
      >
        <strong>Xem trước lời đề tặng (dữ liệu mô phỏng):</strong>
        {Object.entries(cleanGift116(gift)).map(([key, value]) => (
          <p key={key} style={{ margin: '6px 0' }}>
            {value}
          </p>
        ))}
      </aside>

      <div style={{ marginTop: 16 }}>
        <button
          type="button"
          data-tb-content-id="create.saveDraftCta"
          onClick={() => {
            recordConversion116('draft_saved', { surface: 'create' });
            setNotice('Đã lưu bản nháp mô phỏng trong phiên trình duyệt cục bộ.');
          }}
        >
          {getCopy('create.saveDraftCta')}
        </button>
      </div>
    </section>
  );
}
