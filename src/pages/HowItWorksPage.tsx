import { Link } from '@/adapters/router';
import { CommercialTrust116 } from '@/components/hybrid/Commercial116';
import { getFaqItems } from '@/content/marketing-content';
import { useLanguage } from '@/i18n/LanguageContext';
import s from './EditorialPages.module.css';

export default function HowItWorksPage() {
  const { lang, t } = useLanguage();
  const faqItems = getFaqItems(lang);

  const ageGroups = [
    {
      range: t('0–1 tuổi', 'Ages 0–1'),
      note: t(
        'Câu chữ ngắn, nhịp điệu êm dịu, hình khối rõ ràng để ba mẹ đọc cùng bé mỗi tối.',
        'Gentle rhythmic lines and bold shapes for soothing parent read-alouds.'
      ),
    },
    {
      range: t('1–2 tuổi', 'Ages 1–2'),
      note: t(
        'Từ vựng thân quen, lặp nhịp vui tai giúp bé làm quen với tên mình và đồ vật xung quanh.',
        'Familiar words and playful repetition helping toddlers recognize their name.'
      ),
    },
    {
      range: t('3–4 tuổi', 'Ages 3–4'),
      note: t(
        'Cốt truyện kỳ diệu dễ theo dõi, nuôi dưỡng trí tò mò và khả năng đặt câu hỏi của bé.',
        'Easy-to-follow magical adventures sparking curiosity and daily questions.'
      ),
    },
    {
      range: t('5–6 tuổi', 'Ages 5–6'),
      note: t(
        'Hành trình phiêu lưu giàu cảm xúc, khích lệ lòng dũng cảm, sự tự tin và tình bạn.',
        'Heartfelt journeys encouraging bravery, empathy, and growing confidence.'
      ),
    },
    {
      range: t('7–9 tuổi', 'Ages 7–9'),
      note: t(
        'Tình tiết sâu hơn, ngôn từ giàu hình ảnh để bé tự đọc và giữ làm kỷ niệm.',
        'Richer storytelling crafted for independent reading and lasting keepsakes.'
      ),
    },
  ];

  return (
    <main className={s.page} data-tb-component-id="HowItWorksPage">
      <section className={s.heroBanner}>
        <div className={s.wrap}>
          <p className={s.kicker}>{t('Hướng dẫn tạo truyện TaleBean', 'How TaleBean Works')}</p>
          <h1 className={s.heroTitle}>
            {t('Ba bước nhẹ nhàng để tạo nên ', 'Three gentle steps to craft ')}
            <em>{t('cuốn sách mang tên con.', 'a book starring your child.')}</em>
          </h1>
          <p className={s.heroLead}>
            {t(
              'Từ một tấm ảnh rõ mặt (hoặc vài nét mô tả nhỏ) đến cuốn sách tranh 20 × 20 cm có lời đề tặng riêng của gia đình — phụ huynh luôn là người đọc, chỉnh sửa và duyệt trước khi hoàn thiện.',
              'From a single clear photo (or a few descriptive cues) to a 20 × 20 cm heirloom book with your personal dedication—parents always read, edit, and approve before printing.'
            )}
          </p>
          <div className={s.heroActions}>
            <Link href="/create" className={s.goldBtn}>
              {t('Bắt đầu tạo truyện cho bé', 'Start creating your book')}
            </Link>
            <Link href="/styles" className={s.ghostBtn}>
              {t('Xem 15 phong cách vẽ', 'Explore 15 art styles')}
            </Link>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <p className={s.lightKicker}>{t('Quy trình 3 bước nhẹ nhàng', 'Three Gentle Steps')}</p>
            <h2>{t('Mỗi cuốn sách được tạo nên như thế nào?', 'How each storybook comes together')}</h2>
            <p>
              {t(
                'Không cần viết văn, không cần biết thiết kế — chỉ vài phút kể về bé, chọn nét vẽ con yêu và duyệt trọn cuốn sách trước khi lưu giữ.',
                'No writing or design skills needed—just a few minutes to share about your child, pick their art style, and approve the finished story.'
              )}
            </p>
          </div>

          <div className={s.stepsStack}>
            <article className={s.stepRow}>
              <div className={s.stepContent}>
                <p className={s.stepNumber}>{t('Bước 01', 'Step 01')}</p>
                <h3>{t('Chọn ảnh & kể về con', 'Choose a photo & tell us about them')}</h3>
                <p>
                  {t(
                    'Tải một tấm ảnh rõ mặt để nhân vật giống hệt bé (hoặc chọn mô tả đặc điểm bằng từ ngữ nếu ba mẹ chưa tiện tải ảnh), thêm tên gọi thân thương, độ tuổi và chọn thế giới con yêu thích hoặc tự tưởng tượng thế giới riêng.',
                    'Upload one clear photo so the character looks just like your child (or describe them in words if you prefer), then add their nickname, age, and favorite adventure world.'
                  )}
                </p>
                <ul className={s.stepList}>
                  <li>{t('Ảnh của bé chỉ dùng để vẽ nhân vật cho riêng gia đình bạn và luôn được giữ riêng tư.', 'Your child’s photo is used solely for your family’s book and always kept private.')}</li>
                  <li>{t('Giữ trọn dấu tiếng Việt tự nhiên trong tên gọi, biệt danh và chi tiết đời sống của bé.', 'Preserves crisp Vietnamese diacritics, nicknames, and everyday personality details.')}</li>
                  <li>{t('Có thể thêm ba mẹ, ông bà hoặc bạn thú cưng thân thiết cùng xuất hiện.', 'Optionally include parents, grandparents, or a beloved family pet.')}</li>
                </ul>
              </div>
              <div className={s.stepMedia}>
                <div className={s.mediaTriad}>
                  <img src="/v71/wizard-baby.webp" alt={t('Nhóm tuổi 0-2', 'Baby age tier')} loading="lazy" />
                  <img src="/v71/wizard-toddler.webp" alt={t('Nhóm tuổi 3-4', 'Toddler age tier')} loading="lazy" />
                  <img src="/v71/wizard-kid.webp" alt={t('Nhóm tuổi 5-9', 'Kid age tier')} loading="lazy" />
                </div>
              </div>
            </article>

            <article className={`${s.stepRow} ${s.stepRowReverse}`}>
              <div className={s.stepContent}>
                <p className={s.stepNumber}>{t('Bước 02', 'Step 02')}</p>
                <h3>{t('Chọn nét vẽ & duyệt trọn câu chuyện', 'Pick an art style & review every page')}</h3>
                <p>
                  {t(
                    'Thử qua 15 phong cách minh họa TaleBean — từ màu nước dịu êm, cổ tích kinh điển đến cắt giấy thủ công và điện ảnh 3D. Ba mẹ luôn đọc, chỉnh sửa câu chữ theo cách xưng hô riêng và duyệt tính nhất quán của nhân vật xuyên suốt từng khung cảnh.',
                    'Explore 15 TaleBean art styles—from soft watercolor and classic fairytale to cut paper and cinematic 3D. Parents read, refine the wording, and verify character likeness across every spread.'
                  )}
                </p>
                <ul className={s.stepList}>
                  <li>{t('Tùy chọn giọng kể văn xuôi ấm áp hoặc thơ vần vui tai theo nhịp đọc của gia đình.', 'Choose warm storybook prose or playful rhyme tuned to your family’s bedtime voice.')}</li>
                  <li>{t('Nhân vật giữ nhất quán nét mặt, kiểu tóc và trang phục từ trang mở đầu đến trang cuối.', 'Consistent face, hair, and outfit details from the opening cover to the closing spread.')}</li>
                  <li>
                    <Link href="/styles" style={{ textDecoration: 'underline', fontWeight: 600 }}>
                      {t('So sánh đầy đủ 15 phong cách minh họa', 'Compare all 15 illustration styles')}
                    </Link>
                  </li>
                </ul>
              </div>
              <div className={s.stepMedia}>
                <div className={s.mediaQuad}>
                  <img src="/style-previews/soft-watercolor.webp" alt={t('Phong cách màu nước', 'Watercolor')} loading="lazy" />
                  <img src="/style-previews/paper-cut.webp" alt={t('Phong cách cắt giấy', 'Cut paper')} loading="lazy" />
                  <img src="/v71/consistency-scene-01.webp" alt={t('Tính nhất quán nhân vật cảnh 1', 'Character consistency scene 1')} loading="lazy" />
                  <img src="/v71/consistency-scene-02.webp" alt={t('Tính nhất quán nhân vật cảnh 2', 'Character consistency scene 2')} loading="lazy" />
                </div>
              </div>
            </article>

            <article className={s.stepRow}>
              <div className={s.stepContent}>
                <p className={s.stepNumber}>{t('Bước 03', 'Step 03')}</p>
                <h3>{t('Lưu giữ bản số PDF hoặc sách bìa cứng 20 × 20 cm', 'Keep as Digital PDF or 20 × 20 cm Hardcover')}</h3>
                <p>
                  {t(
                    'Viết thêm trang lời đề tặng riêng của ba mẹ hoặc ông bà ở đầu sách (tất cả đều tùy chọn), rồi chọn bản đọc số PDF sắc nét (199.000đ) hoặc cuốn sách in bìa cứng cán mờ 20 × 20 cm kèm PDF (499.000đ).',
                    'Add a heartfelt family dedication page (completely optional), then choose a crisp digital PDF (199,000đ) or a velvety matte 20 × 20 cm hardcover keepsake plus PDF (499,000đ).'
                  )}
                </p>
                <ul className={s.stepList}>
                  <li>{t('Khổ vuông 20 × 20 cm cân đối, giấy mỹ thuật chống lóa dịu mắt dưới đèn ngủ.', 'Balanced 20 × 20 cm square format on anti-glare art paper made for bedside lamps.')}</li>
                  <li>{t('Tùy chọn in thêm bản bìa cứng (+300.000đ) gửi tặng ông bà nội ngoại.', 'Optional extra matching hardcover copy (+300,000đ) for grandparents.')}</li>
                  <li>
                    <Link href="/the-book#pricing" style={{ textDecoration: 'underline', fontWeight: 600 }}>
                      {t('Xem quy cách sách in & bảng giá minh bạch', 'View print craft & transparent pricing')}
                    </Link>
                  </li>
                </ul>
              </div>
              <div className={s.stepMedia}>
                <div className={s.mediaPair}>
                  <img
                    src="/v71/physical_hardcover_craft_1796797376302.jpg"
                    alt={t('Chi tiết bìa cứng TaleBean', 'Hardcover detail')}
                    width={600}
                    height={448}
                    loading="eager"
                    decoding="async"
                  />
                  <img
                    src="/v71/physical_heirloom_book_1796797901348.jpg"
                    alt={t('Sách kỷ niệm TaleBean', 'Heirloom book')}
                    width={600}
                    height={448}
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={s.sectionAlt}>
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <p className={s.lightKicker}>{t('Chuẩn độ tuổi đọc', 'Age-Tailored Reading')}</p>
            <h2>{t('Nhịp kể chuyện thiết kế theo từng giai đoạn lớn lên của bé', 'Story pacing tailored to every childhood stage')}</h2>
            <p>
              {t(
                'Tiêu chuẩn biên tập của TaleBean chia theo 5 nhóm tuổi để độ dài câu chữ và chiều sâu cốt truyện luôn vừa vặn với lứa tuổi của con.',
                'Our editorial system adjusts sentence length, vocabulary, and story depth across 5 distinct age groups.'
              )}
            </p>
          </div>
          <div className={s.ageList}>
            {ageGroups.map(group => (
              <div key={group.range} className={s.ageItem}>
                <strong>{group.range}</strong>
                <p>{group.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.wrap}>
          <CommercialTrust116 />
          <div style={{ marginTop: 40 }}>
            <div className={s.sectionHead}>
              <p className={s.lightKicker}>{t('Giải đáp nhanh', 'Quick Answers')}</p>
              <h2>{t('Câu hỏi thường gặp', 'Frequently Asked Questions')}</h2>
            </div>
            <div className={s.faqList}>
              {faqItems.map(item => (
                <details key={item.id} className={s.faqItem}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={s.closingBanner}>
        <div className={s.wrap}>
          <h2>{t('Thử mở trang đầu tiên cho bé ngay hôm nay', 'Open page one for your child today')}</h2>
          <p>
            {t(
              'Bắt đầu từ tên gọi thân quen và một tấm ảnh rõ mặt (hoặc vài nét mô tả nhỏ) để xem cuốn sách của bé hiện ra ngay trên trình duyệt.',
              'Start with their favorite name and a clear photo (or a few descriptive cues) to see your child’s book come alive right in your browser.'
            )}
          </p>
          <Link href="/create" className={s.goldBtn}>
            {t('Tạo truyện cho bé', 'Create a storybook')}
          </Link>
        </div>
      </section>
    </main>
  );
}
