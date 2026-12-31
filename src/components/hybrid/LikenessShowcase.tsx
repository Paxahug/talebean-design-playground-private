import { useState } from 'react';
import { getCopy } from '@/content/marketing-content';
import { enterJourney } from '@/lib/customer-entry';
import { useLanguage } from '@/i18n/LanguageContext';
import { prepareCreateEntry } from './homeHandoff';
import beBongPhoto from '@/assets/images/likeness_bebong_photo_1798623250863.jpg';
import minhKhoiPhoto from '@/assets/images/likeness_minhkhoi_photo_1798623251159.jpg';
import giaHanPhoto from '@/assets/images/likeness_giahan_photo_1798623254213.jpg';
import giaHanArt from '@/assets/images/likeness_giahan_art_1798623254694.jpg';
import s from './LikenessShowcase.module.css';

type LikenessSample = {
  id: string;
  labelVi: string;
  labelEn: string;
  styleId: string;
  styleLabelVi: string;
  styleLabelEn: string;
  illustrationSrc: string;
  illustrationAltVi: string;
  illustrationAltEn: string;
  illustrationPosition?: string;
  portraitSrc: string;
  portraitAltVi: string;
  portraitAltEn: string;
  portraitStyle: React.CSSProperties;
  thumbStyle: React.CSSProperties;
};

const SAMPLES: LikenessSample[] = [
  {
    id: 'be-bong',
    labelVi: 'Bé Bông, 4 tuổi',
    labelEn: 'Be Bong, 4',
    styleId: 'soft-watercolor',
    styleLabelVi: 'nét màu nước',
    styleLabelEn: 'in watercolor',
    illustrationSrc: '/assets/customer-preview/spread-01.jpg',
    illustrationAltVi: 'Minh họa mẫu Bé Bông đi dạo cùng cún nhỏ theo phong cách màu nước',
    illustrationAltEn: 'Sample watercolor illustration of Be Bong walking with a puppy',
    illustrationPosition: '28% 45%',
    portraitSrc: beBongPhoto,
    portraitAltVi: 'Ảnh chân dung mẫu của Bé Bông',
    portraitAltEn: 'Sample portrait photo of Be Bong',
    portraitStyle: { objectPosition: '50% 34%', transform: 'scale(1.06)' },
    thumbStyle: { objectPosition: '50% 30%', transform: 'scale(1.12)' },
  },
  {
    id: 'minh-khoi',
    labelVi: 'Minh Khôi, 5 tuổi',
    labelEn: 'Minh Khoi, 5',
    styleId: 'paper-cut',
    styleLabelVi: 'nét cắt giấy',
    styleLabelEn: 'in cut paper',
    illustrationSrc: '/style-previews/paper-cut.webp',
    illustrationAltVi: 'Minh họa mẫu Minh Khôi trong khu rừng đêm theo phong cách cắt giấy',
    illustrationAltEn: 'Sample cut-paper illustration of Minh Khoi in a forest',
    illustrationPosition: '50% 45%',
    portraitSrc: minhKhoiPhoto,
    portraitAltVi: 'Ảnh chân dung mẫu của Minh Khôi',
    portraitAltEn: 'Sample portrait photo of Minh Khoi',
    portraitStyle: { objectPosition: '52% 28%', transform: 'scale(1.08)' },
    thumbStyle: { objectPosition: '52% 26%', transform: 'scale(1.14)' },
  },
  {
    id: 'gia-han',
    labelVi: 'Gia Hân, 6 tuổi',
    labelEn: 'Gia Han, 6',
    styleId: 'artistic-gouache',
    styleLabelVi: 'nét màu bột nghệ thuật',
    styleLabelEn: 'in gouache',
    illustrationSrc: giaHanArt,
    illustrationAltVi: 'Minh họa mẫu Gia Hân đeo kính cầm cuốn sách phát sáng trên đồng cỏ nắng theo phong cách màu bột',
    illustrationAltEn: 'Sample gouache illustration of Gia Han in glasses holding a glowing book in a sunlit meadow',
    illustrationPosition: '50% 34%',
    portraitSrc: giaHanPhoto,
    portraitAltVi: 'Ảnh chân dung mẫu của Gia Hân',
    portraitAltEn: 'Sample portrait photo of Gia Han',
    portraitStyle: { objectPosition: '48% 30%', transform: 'scale(1.08)' },
    thumbStyle: { objectPosition: '48% 28%', transform: 'scale(1.14)' },
  },
];

export function EditorialSteps() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="how-it-works-steps"
      data-tb-component-id="EditorialSteps"
      className={s.editorialStepsSection}
      aria-label={t('Ba bước tạo và duyệt sách', 'Three steps to create and approve your book')}
    >
      <div className={s.wrap}>
        <div className={s.stepsHeaderEditorial}>
          <p className={s.kicker} data-tb-content-id="home.likeness.stepsKicker">
            {getCopy('home.likeness.stepsKicker', lang)}
          </p>
          <h2 data-tb-content-id="home.likeness.stepsTitle">
            {getCopy('home.likeness.stepsTitle', lang)}
          </h2>
          <p data-tb-content-id="home.likeness.stepsSubtitle">
            {getCopy('home.likeness.stepsSubtitle', lang)}
          </p>
        </div>

        <ol className={s.stepsEditorialGrid}>
          <li className={s.stepEditorialItem}>
            <span className={s.stepNum}>01</span>
            <h3 data-tb-content-id="home.likeness.step1Title">
              {getCopy('home.likeness.step1Title', lang)}
            </h3>
            <p data-tb-content-id="home.likeness.step1Body">
              {getCopy('home.likeness.step1Body', lang)}
            </p>
          </li>
          <li className={s.stepEditorialItem}>
            <span className={s.stepNum}>02</span>
            <h3 data-tb-content-id="home.likeness.step2Title">
              {getCopy('home.likeness.step2Title', lang)}
            </h3>
            <p data-tb-content-id="home.likeness.step2Body">
              {getCopy('home.likeness.step2Body', lang)}
            </p>
          </li>
          <li className={s.stepEditorialItem}>
            <span className={s.stepNum}>03</span>
            <h3 data-tb-content-id="home.likeness.step3Title">
              {getCopy('home.likeness.step3Title', lang)}
            </h3>
            <p data-tb-content-id="home.likeness.step3Body">
              {getCopy('home.likeness.step3Body', lang)}
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function LikenessProof() {
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(SAMPLES[0].id);
  const current = SAMPLES.find(item => item.id === selectedId) ?? SAMPLES[0];

  return (
    <section
      id="likeness-showcase"
      data-tb-component-id="LikenessShowcase"
      className={s.proofSection}
      aria-label={t('Từ ảnh thật của bé đến nhân vật minh họa', 'From your child photo to illustrated character')}
    >
      <div className={s.wrap}>
        <div className={s.showcase} aria-live="polite">
          <div className={s.stageOuter}>
            <div className={s.stagePlate}>
              <div key={`tag-${current.id}-${lang}`} className={s.floatingTag}>
                <span className={s.floatingTagName}>
                  {lang === 'en' ? current.labelEn : current.labelVi}
                </span>
                <span className={s.floatingTagStyle}>
                  {lang === 'en' ? current.styleLabelEn : current.styleLabelVi}
                </span>
              </div>

              <div className={s.artFrame}>
                <img
                  key={`art-${current.id}`}
                  src={current.illustrationSrc}
                  alt={lang === 'en' ? current.illustrationAltEn : current.illustrationAltVi}
                  className={s.artImage}
                  style={{ objectPosition: current.illustrationPosition ?? '50% 50%' }}
                />
              </div>

              <div key={`portrait-${current.id}`} className={s.portraitBubble}>
                <div className={s.portraitBubbleInner}>
                  <img
                    src={current.portraitSrc}
                    alt={lang === 'en' ? current.portraitAltEn : current.portraitAltVi}
                    className={s.portraitBubbleImg}
                    style={current.portraitStyle}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className={s.copyCol}>
            <p className={s.kicker}>
              {t('Từ ảnh bé → Nhân vật truyện', 'From photo → Illustrated hero')}
            </p>
            <h2 data-tb-content-id="home.likeness.title">
              {getCopy('home.likeness.title', lang)}
            </h2>
            <p className={s.copyDesc} data-tb-content-id="home.likeness.description">
              {getCopy('home.likeness.description', lang)}
            </p>

            <div
              className={s.switcher}
              role="group"
              aria-label={t('Chọn nhân vật minh họa mẫu', 'Choose a sample character')}
            >
              {SAMPLES.map(sample => {
                const active = sample.id === current.id;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    aria-pressed={active}
                    className={`${s.switchBtn} ${active ? s.switchBtnActive : ''}`}
                    onClick={() => setSelectedId(sample.id)}
                  >
                    <span className={s.switchThumb}>
                      <img src={sample.portraitSrc} alt="" style={sample.thumbStyle} />
                    </span>
                    <span>{lang === 'en' ? sample.labelEn : sample.labelVi}</span>
                  </button>
                );
              })}
            </div>

            <p className={s.disclaimer} data-tb-content-id="home.likeness.disclaimer">
              {getCopy('home.likeness.disclaimer', lang)}
            </p>

            <button
              type="button"
              className={s.ctaBtn}
              data-tb-content-id="home.likeness.cta"
              onClick={() => {
                prepareCreateEntry({ illustrationStyle: current.styleId });
                enterJourney({ illustrationStyle: current.styleId }, { style: true });
              }}
            >
              {getCopy('home.likeness.cta', lang)}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LikenessShowcase() {
  return (
    <>
      <LikenessProof />
      <EditorialSteps />
    </>
  );
}
