import { useEffect, useState } from 'react';
import { Link } from '@/adapters/router';
import { CommercialTrust116, CandidatePackages116 } from './Commercial116';
import { recordConversion116 } from '@/shared/commercial116/conversionEvents116';
import { fantasyWorlds } from '@/lib/hybrid-catalog';
import { enterJourney, saveJourneySelection } from '@/lib/customer-entry';
import { journeyStorageKey } from '@/lib/customer-journey';
import { PhysicalBook } from './PhysicalBook';
import { SampleBookExplorer } from './SampleBookExplorer';
import { StyleExplorer } from './StyleExplorer';
import { getCopy, getFaqItems } from '@/content/marketing-content';
import s from './hybrid.module.css';

export default function HybridHome() {
  useEffect(() => {
    recordConversion116('homepage_view', { surface: 'home' });
  }, []);

  const [name, setName] = useState('');
  const [world, setWorld] = useState<(typeof fantasyWorlds)[number]>(fantasyWorlds[0]);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(journeyStorageKey) ?? 'null');
      if (typeof saved?.input?.preferredName === 'string') setName(saved.input.preferredName);
      const selected = fantasyWorlds.find(w => w.id === saved?.input?.world);
      if (selected) setWorld(selected);
    } catch {
      // Ignore storage errors
    }
  }, []);

  function changeName(value: string) {
    setName(value);
    saveJourneySelection({ preferredName: value, world: world.id });
  }

  function changeWorld(value: (typeof fantasyWorlds)[number]) {
    setWorld(value);
    saveJourneySelection({ preferredName: name, world: value.id }, { theme: true });
  }

  const faqItems = getFaqItems();

  return (
    <main className={s.home} data-tb-component-id="HybridHome">
      <section className={s.hero} id="hero" data-tb-component-id="HeroSection">
        <picture className={s.heroArt}>
          <source media="(max-width:1079px)" srcSet="/hero-dobi-universe-mobile.webp" />
          <img
            src="/hero-dobi-universe.webp"
            alt="Cuốn sách phát sáng mở ra một vũ trụ kỳ diệu"
            fetchPriority="high"
          />
        </picture>
        <div className={s.heroFeather} />
        <div className={s.parchmentGlow} />
        <div className={s.heroCopy}>
          <p className={s.kicker} data-tb-content-id="home.hero.kicker">
            {getCopy('home.hero.kicker')}
          </p>
          <h1 data-tb-content-id="home.hero.title">
            <span>{getCopy('home.hero.titleLine1')}</span>
            <span>{getCopy('home.hero.titleLine2')}</span>
            <em>{getCopy('home.hero.titleAccent')}</em>
          </h1>
          <p className={s.heroLede} data-tb-content-id="home.hero.subtitle">
            {getCopy('home.hero.subtitle')}
          </p>
          <div className={s.heroActions}>
            <Link className={s.gold} href="/create" data-tb-content-id="home.hero.cta">
              {getCopy('home.hero.cta')}
            </Link>
            <a href="#sample-reader" data-tb-content-id="home.hero.secondaryCta">
              {getCopy('home.hero.secondaryCta')}
            </a>
          </div>
          <p className={s.trust} data-tb-content-id="home.hero.trustNote">
            {getCopy('home.hero.trustNote')}
          </p>
        </div>
      </section>

      <section
        id="worlds"
        data-tb-component-id="WorldConfigurator"
        className={`${s.worldSection} ${s[world.asset]}`}
      >
        <div className={s.worldAura} />
        <div className={`${s.wrap} ${s.configurator}`}>
          <div>
            <p className={s.kicker} data-tb-content-id="home.worlds.kicker">
              {getCopy('home.worlds.kicker')}
            </p>
            <h2 data-tb-content-id="home.worlds.title">{getCopy('home.worlds.title')}</h2>
            <p className={s.muted} data-tb-content-id="home.worlds.subtitle">
              {getCopy('home.worlds.subtitle')}
            </p>
            <label htmlFor="home-child-name" data-tb-content-id="home.worlds.nameLabel">
              {getCopy('home.worlds.nameLabel')}
            </label>
            <input
              id="home-child-name"
              maxLength={60}
              value={name}
              placeholder={getCopy('home.worlds.namePlaceholder')}
              onChange={e => changeName(e.target.value)}
              autoComplete="off"
            />
            <div className={s.worldPills} role="group" aria-label="Chọn thế giới phiêu lưu">
              {fantasyWorlds.map(w => (
                <button
                  key={w.id}
                  type="button"
                  data-world={w.id}
                  aria-pressed={w.id === world.id}
                  onClick={() => changeWorld(w)}
                >
                  <img src={`/assets/hybrid-covers/${w.asset}-480.webp`} alt="" />
                  <span>{w.label}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              className={s.gold}
              onClick={() =>
                enterJourney(
                  { preferredName: name.trim().normalize('NFC'), world: world.id },
                  { theme: true }
                )
              }
            >
              {getCopy('home.worlds.ctaPrefix')} {name.trim() || 'bé'} →
            </button>
            <p className={s.honesty} data-tb-content-id="home.worlds.honestyNote">
              {getCopy('home.worlds.honestyNote')}
            </p>
          </div>
          <div className={s.liveBook}>
            <PhysicalBook worldId={world.id} name={name} />
            <p>20 × 20 cm · Bìa minh họa mẫu.</p>
          </div>
        </div>
      </section>

      <section
        id="adventures"
        data-tb-component-id="AdventureShelf"
        className={`${s.pearl} ${s.shelfSection}`}
      >
        <div className={s.wrap}>
          <div className={s.heading}>
            <p className={s.kicker} data-tb-content-id="home.shelf.kicker">
              {getCopy('home.shelf.kicker')}
            </p>
            <h2 data-tb-content-id="home.shelf.title">{getCopy('home.shelf.title')}</h2>
            <p data-tb-content-id="home.shelf.subtitle">{getCopy('home.shelf.subtitle')}</p>
          </div>
          <div className={s.shelf}>
            {fantasyWorlds.map(w => (
              <article key={w.id}>
                <button
                  type="button"
                  className={s.bookButton}
                  onClick={() => enterJourney({ world: w.id }, { theme: true })}
                  aria-label={`Chọn sách mẫu ${w.title}`}
                >
                  <PhysicalBook worldId={w.id} sample />
                </button>
                <p className={s.sampleLabel}>Sách mẫu Tina</p>
                <h3>{w.title}</h3>
                <button
                  type="button"
                  onClick={() => enterJourney({ world: w.id }, { theme: true })}
                >
                  Khám phá thế giới này ↗
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="sample-reader"
        data-tb-component-id="SampleBookExplorer"
        className={s.readerSection}
      >
        <div className={s.wrap}>
          <div className={s.heading}>
            <p className={s.kicker} data-tb-content-id="home.samples.kicker">
              {getCopy('home.samples.kicker')}
            </p>
            <h2 data-tb-content-id="home.samples.heading">{getCopy('home.samples.heading')}</h2>
            <p data-tb-content-id="home.samples.subtitle">{getCopy('home.samples.subtitle')}</p>
          </div>
          <SampleBookExplorer />
        </div>
      </section>

      <section
        id="styles"
        data-tb-component-id="StyleExplorer"
        className={s.pearl}
      >
        <div className={s.wrap}>
          <div className={s.heading}>
            <p className={s.kicker} data-tb-content-id="home.styles.kicker">
              {getCopy('home.styles.kicker')}
            </p>
            <h2 data-tb-content-id="home.styles.heading">{getCopy('home.styles.heading')}</h2>
            <p data-tb-content-id="home.styles.subtitle">{getCopy('home.styles.subtitle')}</p>
          </div>
          <StyleExplorer />
        </div>
      </section>

      <div className={s.wrap} style={{ paddingBlock: 32 }}>
        <CommercialTrust116 />
        <CandidatePackages116 />

        <section
          id="faq"
          data-tb-component-id="FaqSection"
          data-tb-content-id="home.faq.items"
          style={{
            marginTop: 24,
            padding: 24,
            borderRadius: 16,
            background: '#fff',
            border: '1px solid #e5e7eb',
          }}
        >
          <h2 data-tb-content-id="home.faq.heading">{getCopy('home.faq.heading')}</h2>
          <div style={{ display: 'grid', gap: 12 }}>
            {faqItems.map(item => (
              <details
                key={item.id}
                style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: 10,
                  padding: '12px 16px',
                  background: '#faf8f4',
                }}
              >
                <summary style={{ fontWeight: 600, cursor: 'pointer' }}>{item.question}</summary>
                <p style={{ marginTop: 8, marginBottom: 0, color: '#475467' }}>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
