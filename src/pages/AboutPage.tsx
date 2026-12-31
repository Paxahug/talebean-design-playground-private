import { useEffect } from 'react';
import { Link } from '@/adapters/router';
import { CommercialTrust116 } from '@/components/hybrid/Commercial116';
import { recordConversion116 } from '@/shared/commercial116/conversionEvents116';
import { getCopy, getFaqItems } from '@/content/marketing-content';
import { useLanguage } from '@/i18n/LanguageContext';
import e from './EditorialPages.module.css';
import s from './Subpages.module.css';

export default function AboutPage() {
  const { lang, t } = useLanguage();

  useEffect(() => {
    recordConversion116('about_view', { surface: 'about' });
  }, []);

  const faqItems = getFaqItems(lang);

  return (
    <main className={e.page} data-tb-component-id="AboutPage">
      <section className={e.heroBanner}>
        <div className={e.wrap}>
          <p className={e.kicker} data-tb-content-id="about.kicker">
            {getCopy('about.kicker', lang)}
          </p>
          <h1 className={e.heroTitle} data-tb-content-id="about.title">
            {getCopy('about.title', lang)}
          </h1>
          <p className={e.heroLead} data-tb-content-id="about.story">
            {getCopy('about.story', lang)}
          </p>
          <div className={e.heroActions}>
            <Link href="/create" className={e.goldBtn}>
              {t('Tạo cuốn sách của bé', 'Create a storybook')}
            </Link>
            <Link href="/the-book" className={e.ghostBtn}>
              {t('Khám phá chất liệu sách in', 'Explore the printed book')}
            </Link>
          </div>
        </div>
      </section>

      <section
        className={e.manifestoLetterSection}
        aria-labelledby="about-manifesto-heading"
        data-tb-component-id="AboutBrandManifesto"
      >
        <div className={e.wrap}>
          <article className={e.manifestoLetter}>
            <p className={e.manifestoLetterLabel}>
              {t('Món quà chỉ thuộc về con', 'A gift that belongs only to them')}
            </p>
            <h2 id="about-manifesto-heading" className={e.manifestoLetterTitle}>
              {t(
                'Tuổi thơ con trong từng trang sách.',
                "Your child's childhood in every page."
              )}
            </h2>

            <div className={e.manifestoLetterBody}>
              <p className={e.manifestoOpeningVerse}>
                {lang === 'en' ? (
                  <>
                    Some storybooks are read once and forgotten.
                    <br />
                    Then there is the one your child will reach for again and again, just to see themselves inside its pages.
                  </>
                ) : (
                  <>
                    Có những cuốn truyện con đọc rồi sẽ quên.
                    <br />
                    Nhưng cũng có một cuốn truyện con sẽ muốn mở đi mở lại, chỉ để nhìn thấy chính mình trong đó.
                  </>
                )}
              </p>

              <p>
                {t(
                  'Tại TaleBean, bé không còn là khán giả của câu chuyện. Bé bước thẳng vào từng trang sách với gương mặt, tên gọi, tính cách và những điều thân thuộc nhất: món đồ chơi bé yêu, người bạn bé luôn nhắc, câu nói quen thuộc ở nhà, hay một kỷ niệm nhỏ chỉ gia đình mới biết.',
                  'At TaleBean, your child is no longer just a listener on the sidelines. They step straight into every spread with their face, name, personality, and all the little things they hold dear: their favorite toy, the friend they always talk about, a familiar catchphrase at home, or a tender memory only your family knows.'
                )}
              </p>

              <p>
                {t(
                  'Mỗi trang truyện là một khoảnh khắc con được sống trong thế giới của riêng mình. Ba mẹ đọc cùng con tối nay, ông bà mỉm cười khi nhìn thấy cháu mình thành nhân vật chính, và nhiều năm sau, cuốn sách ấy vẫn là nơi cả nhà tìm lại một phần tuổi thơ không thể quay về.',
                  'Every page is a moment where your child lives inside a world made just for them. Parents read along tonight, grandparents smile seeing their grandchild as the hero, and years from now, this very book remains the place where your whole family returns to a piece of childhood that never comes back.'
                )}
              </p>

              <p>
                {t(
                  'Khi câu chuyện khép lại trên trang giấy, gia đình còn có thể xem lại hành trình ấy qua một video ngắn sống động, như một món quà nhỏ đi kèm để khoảnh khắc của con được lưu giữ theo nhiều cách hơn.',
                  'When the story gently closes on paper, your family can still relive that journey through a vivid short video—a small companion gift so your child’s moment can be treasured in more ways than one.'
                )}
              </p>

              <p className={e.manifestoLetterSignoff}>
                {t('TaleBean — Một câu chuyện kể về con.', 'TaleBean — A story told about your child.')}
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className={e.section}>
        <div className={e.wrap}>
          <div className={s.twoCol}>
            <article className={s.card}>
              <h2 className={s.cardTitle} data-tb-content-id="about.processHeading">
                {getCopy('about.processHeading', lang)}
              </h2>
              <ol className={e.stepList}>
                <li>
                  {t(
                    'Chọn tên gọi thân quen, độ tuổi đọc, thế giới phiêu lưu và phong cách minh họa.',
                    'Choose your child’s preferred name, reading age, adventure world, and illustration style.'
                  )}
                </li>
                <li>
                  {t(
                    'Đọc trọn phần chữ tiếng Việt, chỉnh sửa câu từ theo cách xưng hô của gia đình và bấm duyệt.',
                    'Read every line of the story, tailor family nicknames, and approve the exact text.'
                  )}
                </li>
                <li>
                  {t(
                    'Hoàn thiện bộ tranh nhất quán theo nhân vật và kiểm tra cẩn thận bố cục trước bản in.',
                    'Render consistent character illustrations and carefully verify layout before printing.'
                  )}
                </li>
                <li>
                  {t(
                    'In màu khổ vuông 20 × 20 cm (ruột giấy C150, bìa C300 cán mờ), đóng gói bảo vệ và giao tận tay gia đình tại Việt Nam.',
                    'Print the 20 × 20 cm square book (C150 pages, matte C300 cover), protectively box it, and deliver across Vietnam.'
                  )}
                </li>
              </ol>
            </article>

            <div className={s.formGrid}>
              <article className={s.cardWarm}>
                <h2 className={s.cardTitle} data-tb-content-id="about.editorialHeading">
                  {getCopy('about.editorialHeading', lang)}
                </h2>
                <p className={s.cardText}>
                  {t(
                    'Chuẩn thiết kế của TaleBean phân chia rõ 5 nhóm tuổi 0–1, 1–2, 3–4, 5–6 và 7–9; giữ dấu tiếng Việt trọn vẹn, vùng chữ thoáng dễ đọc và lưu giữ những chi tiết thân thương của gia đình.',
                    'TaleBean’s editorial system spans 5 age tiers (0–1, 1–2, 3–4, 5–6, and 7–9), honoring crisp Vietnamese diacritics, generous reading margins, and authentic family details.'
                  )}
                </p>
              </article>

              <article className={s.card}>
                <h2 className={s.cardTitle} data-tb-content-id="about.aiTransparencyHeading">
                  {getCopy('about.aiTransparencyHeading', lang)}
                </h2>
                <p className={s.cardText}>
                  {t(
                    'Công nghệ AI hỗ trợ dựng ý tưởng, định hướng minh họa và giữ sự nhất quán nhân vật. Tuy nhiên, phụ huynh luôn là người duyệt trọn phần chữ và đội ngũ con người kiểm tra bản in trước khi bàn giao.',
                    'AI tools assist with story drafting and visual consistency, while parents always hold full approval over every word and real humans inspect print readiness.'
                  )}
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className={e.sectionAlt}>
        <div className={e.wrap}>
          <div className={s.card} style={{ marginBottom: 24 }}>
            <h2 className={s.cardTitle} data-tb-content-id="about.privacyHeading">
              {getCopy('about.privacyHeading', lang)}
            </h2>
            <p className={s.cardText}>
              {t(
                'Không cần ảnh thật để xem mẫu. TaleBean không dùng ảnh trẻ em để huấn luyện AI công khai và tuân thủ Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân tại Việt Nam.',
                'No real photo is needed to explore previews. TaleBean never trains public AI models on children’s photos and aligns with Vietnam Decree 13/2023/ND-CP on personal data protection.'
              )}{' '}
              <Link href="/privacy-policy" style={{ fontWeight: 700, textDecoration: 'underline' }}>
                {t('Đọc đầy đủ Chính sách bảo mật →', 'Read full Privacy Policy →')}
              </Link>
            </p>
          </div>

          <CommercialTrust116 />

          <div style={{ marginTop: 32 }}>
            <div className={e.sectionHead}>
              <p className={e.lightKicker}>{t('Giải đáp nhanh', 'Quick answers')}</p>
              <h2>{t('Câu hỏi thường gặp', 'Frequently Asked Questions')}</h2>
            </div>
            <div className={e.faqList}>
              {faqItems.map(item => (
                <details key={item.id} className={e.faqItem}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
