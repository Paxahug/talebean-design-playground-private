import { useLanguage } from '@/i18n/LanguageContext';
import { STORYMOTION_FAQ, getVideoCopy } from '@/content/storymotion-content';
import s from './StoryMotionSections.module.css';

export function VideoFAQ() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="video-faq"
      data-tb-component-id="VideoFAQ"
      className={s.creamBand}
      aria-labelledby="video-faq-heading"
    >
      <div className={s.wrap}>
        <div className={s.sectionHeader}>
          <p className={s.eyebrowLight} data-tb-content-id="video.faq.eyebrow">
            {getVideoCopy('video.faq.eyebrow', lang)}
          </p>
          <h2 id="video-faq-heading" className={s.sectionHeadingLight} data-tb-content-id="video.faq.title">
            {getVideoCopy('video.faq.title', lang)}
          </h2>
          <p className={s.sectionLeadLight} data-tb-content-id="video.faq.subtitle">
            {getVideoCopy('video.faq.subtitle', lang)}
          </p>
        </div>

        <div className={s.faqList}>
          {STORYMOTION_FAQ.map(item => (
            <details key={item.id} className={s.faqItem}>
              <summary>
                <span>{lang === 'en' ? item.questionEn : item.questionVi}</span>
                <span className={s.faqPlus} aria-hidden="true">+</span>
              </summary>
              <div className={s.faqBody}>
                <p>{lang === 'en' ? item.answerEn : item.answerVi}</p>
                {item.pendingPolicy && (
                  <span className={s.policyPendingNote}>
                    {t(
                      'Trạng thái chính sách: Chờ xác nhận nội bộ trước khi công bố chính thức.',
                      'Policy status: Pending internal confirmation prior to official launch.'
                    )}
                  </span>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
