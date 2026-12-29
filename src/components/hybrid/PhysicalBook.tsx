import { fantasyWorld, type fantasyWorlds } from '@/lib/hybrid-catalog';
import s from './hybrid.module.css';
export function PhysicalBook({ worldId, name, title, sample = false }: { worldId: typeof fantasyWorlds[number]['id']; name?: string; title?: string; sample?: boolean }) {
  const world = fantasyWorld(worldId)!;
  const file = `${sample ? 'tina-' : ''}${world.asset}`;
  return <figure className={s.physicalBook} data-book-kind={sample ? 'TINA_SAMPLE' : 'TEXT_FREE_PREVIEW'}><div className={s.spine}>{sample ? 'Tina · TaleBean' : `${name || 'Bé yêu'} · TaleBean`}</div><div className={s.pageBlock} /><div className={s.front}><img src={`/assets/hybrid-covers/${file}-800.webp`} srcSet={`/assets/hybrid-covers/${file}-480.webp 480w, /assets/hybrid-covers/${file}-800.webp 800w`} sizes="(max-width:650px) 260px, 340px" alt={sample ? `Sách mẫu ${world.title}` : `Tranh bìa định hướng ${world.label}, không có chữ in sẵn`} />{!sample && <div className={s.coverTitle}><small>TALEBEAN · CÂU CHUYỆN CỦA</small><strong>{name || 'Bé yêu'}</strong><span>{title || `Một chuyến đi giữa ${world.label.toLocaleLowerCase('vi')}`}</span></div>}</div></figure>;
}
