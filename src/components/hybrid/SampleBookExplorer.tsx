'use client';
import { useState } from 'react';
import { fantasyWorlds } from '@/lib/hybrid-catalog';
import { enterJourney } from '@/lib/customer-entry';
import { ExcerptReader } from '@/app/trial-v2/trial-book';
import { PhysicalBook } from './PhysicalBook';
import s from './hybrid.module.css';
export function SampleBookExplorer({ page: controlledPage, onPageChange, homepage = false }: { page?: number; onPageChange?: (page: number) => void; homepage?: boolean } = {}) {
  const [book, setBook] = useState('space'), [localPage, setLocalPage] = useState(0);
  const page = controlledPage ?? localPage, setPage = onPageChange ?? setLocalPage;
  const world = fantasyWorlds.find(w => w.id === book);
  return <div className={s.sampleExplorer}><div className={s.readerTabs} role="group" aria-label="Chọn sách để xem">{!homepage && <button aria-pressed={!world} onClick={() => setBook('be-bong')}>Bé Bông</button>}{fantasyWorlds.map(w => <button key={w.id} aria-pressed={book === w.id} onClick={() => setBook(w.id)}>Tina · {w.label}</button>)}</div>{world ? <div className={s.unavailableBook} data-testid="tina-unavailable"><PhysicalBook worldId={world.id} sample /><div><p className={s.kicker}>SÁCH MẪU TINA</p><h3>{world.title}</h3><p>{world.synopsis}</p><p>Những trang minh họa riêng sẽ được hoàn thiện khi tạo cuốn sách dành cho con. Hãy khám phá thế giới này hoặc ghé tủ sách để đọc thử.</p><button className={s.gold} onClick={() => enterJourney({ world: world.id }, { theme: true })}>Tạo câu chuyện ở thế giới này →</button><a href="/kham-pha#sample">Xem tủ sách mẫu →</a></div></div> : <><ExcerptReader page={page} setPage={setPage} name="Bông" /></>}</div>;
}
