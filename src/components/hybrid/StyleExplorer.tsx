'use client';
import { useState } from 'react';
import { hybridStyles } from '@/lib/hybrid-catalog';
import { enterJourney } from '@/lib/customer-entry';
import s from './hybrid.module.css';
export function StyleExplorer() {
  const [selected, setSelected] = useState<string>('soft-watercolor'), [all, setAll] = useState(false);
  const current = hybridStyles.find(style => style[0] === selected)!;
  return <div className={s.styleExplorer}><div className={s.styleFeature}><img src={`/style-previews/${selected}.webp`} alt={`Nhân vật mẫu đèn lồng · ${current[1]}`} loading="lazy" /><div><h3 data-testid="selected-style">{current[1]}</h3><p>{current[2]}</p><p className={s.honesty}>Tranh mẫu minh họa phong cách.</p><button className={s.gold} onClick={() => enterJourney({ illustrationStyle: selected }, { style: true })}>Chọn nét vẽ này để tạo sách →</button></div></div><div className={s.quickStyles}>{hybridStyles.slice(0,5).map(([id,label]) => <button key={id} aria-pressed={selected === id} onClick={() => setSelected(id)}><img src={`/style-previews/${id}.webp`} alt="" /><span>{label}</span></button>)}</div><button className={s.allStylesToggle} aria-expanded={all} onClick={() => setAll(v => !v)}>{all ? 'Thu gọn bộ nét vẽ' : 'Xem toàn bộ 15 nét vẽ'} ↓</button><div className={s.styleGrid} hidden={!all} role="group" aria-label="15 phong cách minh họa">{hybridStyles.map(([id,label]) => <button key={id} data-style={id} aria-pressed={selected === id} onClick={() => setSelected(id)}><img src={`/style-previews/${id}.webp`} alt={label} loading="lazy" /><span>{label}</span></button>)}</div></div>;
}
