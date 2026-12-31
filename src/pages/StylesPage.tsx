import { useState } from 'react';
import { Link } from '@/adapters/router';
import { hybridStyles } from '@/lib/hybrid-catalog';
import { enterJourney } from '@/lib/customer-entry';
import { useLanguage } from '@/i18n/LanguageContext';
import { getStyleText } from '@/i18n/catalogTranslations';
import { prepareCreateEntry } from '@/components/hybrid/homeHandoff';
import s from './EditorialPages.module.css';

type StyleCategory = 'all' | 'gentle' | 'modern3d' | 'craft' | 'playful';

type StyleEditorial = {
  category: Exclude<StyleCategory, 'all'>;
  categoryLabelVi: string;
  categoryLabelEn: string;
  moodVi: string;
  moodEn: string;
  editorialNoteVi: string;
  editorialNoteEn: string;
  bestForVi: string;
  bestForEn: string;
};

const STYLE_DETAILS: Record<string, StyleEditorial> = {
  'soft-watercolor': {
    category: 'gentle',
    categoryLabelVi: 'Dịu dàng & Cổ tích',
    categoryLabelEn: 'Gentle & Fairytale',
    moodVi: 'Trong trẻo · Sách tranh truyền thống',
    moodEn: 'Luminous · Classic picture book',
    editorialNoteVi:
      'Lớp màu nước loang nhẹ kết hợp nét vẽ thanh mảnh, gợi lại cảm giác ấm êm của những cuốn sách tranh tuổi thơ kinh điển.',
    editorialNoteEn:
      'Translucent washes and delicate ink lines evoking the timeless warmth of heirloom bedtime picture books.',
    bestForVi: 'Phù hợp cho truyện chúc ngủ ngon, bé từ 0–5 tuổi và quà tặng lưu giữ kỷ niệm gia đình.',
    bestForEn: 'Ideal for bedtime stories, ages 0–5, and cherished family keepsake gifts.',
  },
  'cinematic-3d': {
    category: 'modern3d',
    categoryLabelVi: 'Hiện đại & 3D',
    categoryLabelEn: 'Modern & 3D',
    moodVi: 'Ánh sáng sâu · Giàu tính điện ảnh',
    moodEn: 'Warm depth · Cinematic lighting',
    editorialNoteVi:
      'Tạo hình có khối nổi mềm mại, ánh sáng ấm và khung cảnh giàu chiều sâu như một thước phim hoạt hình màn ảnh rộng.',
    editorialNoteEn:
      'Soft sculptural forms and rich theatrical glow that make every spread feel like an animated film frame.',
    bestForVi: 'Phù hợp cho các chuyến phiêu lưu vũ trụ, đại dương và các bé yêu thích thế giới kỳ ảo sống động.',
    bestForEn: 'Great for space voyages, ocean adventures, and kids who love vivid magical worlds.',
  },
  'classic-fairytale': {
    category: 'gentle',
    categoryLabelVi: 'Dịu dàng & Cổ tích',
    categoryLabelEn: 'Gentle & Fairytale',
    moodVi: 'Ấm áp · Cổ tích vượt thời gian',
    moodEn: 'Warm · Timeless storybook',
    editorialNoteVi:
      'Bố cục tinh tế, gam màu trầm ấm và chi tiết nền giàu chất thơ, mang tinh thần những trang truyện cổ tích gia đình.',
    editorialNoteEn:
      'Poetic backgrounds and mellow golden palettes capturing the quiet magic of classic family tales.',
    bestForVi: 'Phù hợp làm quà sinh nhật, quà ông bà tặng cháu và các câu chuyện về lòng dũng cảm, tình thân.',
    bestForEn: 'Wonderful for birthdays, grandparent gifts, and stories about courage and family bonds.',
  },
  'artistic-gouache': {
    category: 'craft',
    categoryLabelVi: 'Nghệ thuật thủ công',
    categoryLabelEn: 'Handcrafted Art',
    moodVi: 'Mảng màu đằm · Cọ vẽ thủ công',
    moodEn: 'Velvety pigments · Hand-painted',
    editorialNoteVi:
      'Chất liệu màu bột gouache dày dặn, sắc màu sâu và ánh sáng dịu như tranh vẽ tay trưng bày trong phòng tranh thiếu nhi.',
    editorialNoteEn:
      'Rich matte gouache brushstrokes with gallery warmth and deep, comforting color harmony.',
    bestForVi: 'Phù hợp cho gia đình yêu thẩm mỹ hội họa tinh tế và các câu chuyện giàu cảm xúc.',
    bestForEn: 'Made for art-loving parents and emotionally rich, heartfelt stories.',
  },
  'clay-world': {
    category: 'modern3d',
    categoryLabelVi: 'Hiện đại & 3D',
    categoryLabelEn: 'Modern & 3D',
    moodVi: 'Tròn đầy · Cảm giác đất nặn gần gũi',
    moodEn: 'Tactile · Stop-motion clay charm',
    editorialNoteVi:
      'Từng nhân vật và khung cảnh mang chất liệu đất nặn thủ công mộc mạc, tạo nét vui tươi, ngộ nghĩnh khó nhầm lẫn.',
    editorialNoteEn:
      'Rounded handcrafted clay characters and miniature worlds bursting with playful warmth.',
    bestForVi: 'Phù hợp cho bé nhỏ 2–6 tuổi và những câu chuyện hóm hỉnh, nhiều nhân vật bạn đồng hành.',
    bestForEn: 'Perfect for ages 2–6 and lively, humorous tales with animal companions.',
  },
  'colored-pencil': {
    category: 'craft',
    categoryLabelVi: 'Nghệ thuật thủ công',
    categoryLabelEn: 'Handcrafted Art',
    moodVi: 'Gần gũi · Nét chì ấm tay',
    moodEn: 'Intimate · Hand-sketched warmth',
    editorialNoteVi:
      'Hạt giấy và từng đường chì màu mềm mại tạo cảm giác chân thật, dịu mắt như cuốn sổ ký họa tuổi thơ của chính bé.',
    editorialNoteEn:
      'Soft paper grain and gentle colored-pencil strokes reminiscent of a beloved childhood sketchbook.',
    bestForVi: 'Phù hợp cho chuyện thường ngày, kỷ niệm đầu đời và lời nhắn nhủ dịu dàng từ ba mẹ.',
    bestForEn: 'Lovely for everyday memories, new-sibling milestones, and gentle family notes.',
  },
  'comic-adventure': {
    category: 'playful',
    categoryLabelVi: 'Tươi vui & Phiêu lưu',
    categoryLabelEn: 'Playful & Adventure',
    moodVi: 'Rõ nét · Giàu năng lượng',
    moodEn: 'Crisp lines · High energy',
    editorialNoteVi:
      'Đường viền dứt khoát, biểu cảm sinh động và tiết tấu hình ảnh nhanh giúp các bé lớn đọc say mê qua từng trang.',
    editorialNoteEn:
      'Expressive ink outlines and dynamic pacing that keep curious older readers turning every page.',
    bestForVi: 'Phù hợp cho bé 5–9 tuổi thích khám phá, giải đố và các hành trình phiêu lưu sôi nổi.',
    bestForEn: 'Built for ages 5–9 who love quests, mysteries, and bold explorations.',
  },
  'doodle-fun': {
    category: 'playful',
    categoryLabelVi: 'Tươi vui & Phiêu lưu',
    categoryLabelEn: 'Playful & Adventure',
    moodVi: 'Tự nhiên · Nét vẽ giàu trí tưởng tượng',
    moodEn: 'Whimsical · Free-spirited lines',
    editorialNoteVi:
      'Nét vẽ phóng khoáng, vui nhộn như những ý tưởng bất chợt trong trí tưởng tượng không giới hạn của trẻ nhỏ.',
    editorialNoteEn:
      'Joyful, spontaneous illustrations echoing the boundless imagination of childhood.',
    bestForVi: 'Phù hợp cho những câu chuyện dí dỏm, khơi gợi niềm vui đọc sách tự nhiên mỗi ngày.',
    bestForEn: 'Ideal for silly, funny stories that spark giggles at storytime.',
  },
  'flat-naive-fun': {
    category: 'playful',
    categoryLabelVi: 'Tươi vui & Phiêu lưu',
    categoryLabelEn: 'Playful & Adventure',
    moodVi: 'Tươi sáng · Hình khối rõ ràng',
    moodEn: 'Cheerful · Bold friendly shapes',
    editorialNoteVi:
      'Mảng màu trong sáng, hình khối đơn giản và biểu cảm cởi mở giúp các bé nhỏ dễ nhận diện nhân vật và vật thể.',
    editorialNoteEn:
      'Clean bright colors and clear shapes crafted for little eyes discovering the world.',
    bestForVi: 'Phù hợp cho nhóm 1–4 tuổi và các câu chuyện khám phá thế giới xung quanh.',
    bestForEn: 'Great for ages 1–4 and playful first-discovery stories.',
  },
  'green-forest': {
    category: 'gentle',
    categoryLabelVi: 'Dịu dàng & Cổ tích',
    categoryLabelEn: 'Gentle & Fairytale',
    moodVi: 'Dịu mát · Thiên nhiên trong lành',
    moodEn: 'Serene · Sun-dappled nature',
    editorialNoteVi:
      'Bảng màu lá xanh dịu mắt hòa cùng ánh nắng xuyên tán cây, đem lại cảm giác thư thái như bước vào khu rừng cổ tích.',
    editorialNoteEn:
      'Leafy emerald palettes and sunlit woodland paths brimming with gentle calm.',
    bestForVi: 'Phù hợp với thế giới Rừng đảo bay và các câu chuyện về thiên nhiên, muông thú.',
    bestForEn: 'Pairs naturally with Floating Forest and nature-loving adventures.',
  },
  'morandi-micro': {
    category: 'gentle',
    categoryLabelVi: 'Dịu dàng & Cổ tích',
    categoryLabelEn: 'Gentle & Fairytale',
    moodVi: 'Trầm nhẹ · Tinh tế, hiện đại',
    moodEn: 'Understated · Modern heirloom',
    editorialNoteVi:
      'Tông màu Morandi dịu nhẹ, ít chói mắt nhưng vẫn giàu chiều sâu, giữ sự thanh lịch khi in thành sách bìa cứng.',
    editorialNoteEn:
      'Muted, balanced Morandi hues that print beautifully as a sophisticated hardcover keepsake.',
    bestForVi: 'Phù hợp cho phụ huynh yêu phong cách tối giản, ấm áp và trang nhã.',
    bestForEn: 'Loved by parents who appreciate calm, refined editorial aesthetics.',
  },
  'nordic-minimal': {
    category: 'craft',
    categoryLabelVi: 'Nghệ thuật thủ công',
    categoryLabelEn: 'Handcrafted Art',
    moodVi: 'Thoáng đãng · Bố cục Bắc Âu',
    moodEn: 'Airy · Scandinavian calm',
    editorialNoteVi:
      'Khoảng thở rộng rãi, đường nét tinh giản và phối màu hài hòa giúp chữ tiếng Việt nổi bật, dễ đọc cùng con trước giờ ngủ.',
    editorialNoteEn:
      'Generous negative space and quiet harmony making every line effortless to read aloud.',
    bestForVi: 'Phù hợp cho đọc sách buổi tối, bé mới tập đọc và làm quà tặng tinh tế.',
    bestForEn: 'Excellent for early readers, calm evenings, and thoughtful gifting.',
  },
  'paper-cut': {
    category: 'craft',
    categoryLabelVi: 'Nghệ thuật thủ công',
    categoryLabelEn: 'Handcrafted Art',
    moodVi: 'Lớp cắt giấy · Chiều sâu nổi khối',
    moodEn: 'Layered paper · Miniature theater',
    editorialNoteVi:
      'Các lớp giấy cắt xếp tầng cùng đổ bóng nhẹ tạo hiệu ứng sân khấu thu nhỏ đầy bất ngờ ở mỗi lần lật trang.',
    editorialNoteEn:
      'Sculpted paper layers and soft shadows turning every spread into a tiny diorama.',
    bestForVi: 'Phù hợp cho những câu chuyện kỳ diệu muốn tạo ấn tượng nghệ thuật đặc biệt trên giá sách.',
    bestForEn: 'A show-stopping artistic choice for magical worlds and milestone gifts.',
  },
  'print-dream': {
    category: 'craft',
    categoryLabelVi: 'Nghệ thuật thủ công',
    categoryLabelEn: 'Handcrafted Art',
    moodVi: 'Chất in mộc · Dư vị hoài niệm',
    moodEn: 'Artisanal print · Nostalgic depth',
    editorialNoteVi:
      'Bề mặt hạt in tinh tế gợi nhớ tranh in khắc nghệ thuật, cân bằng giữa nét mộng mơ và cảm giác thủ công cao cấp.',
    editorialNoteEn:
      'Fine printmaking grain blending dreamy imagination with vintage handcrafted character.',
    bestForVi: 'Phù hợp cho sách kỷ niệm gia đình và các câu chuyện mang thông điệp sâu lắng.',
    bestForEn: 'Ideal for family heirloom keepsakes and meaningful life lessons.',
  },
  'rough-line-healing': {
    category: 'playful',
    categoryLabelVi: 'Tươi vui & Phiêu lưu',
    categoryLabelEn: 'Playful & Adventure',
    moodVi: 'Nét mộc · Dịu dàng, chữa lành',
    moodEn: 'Organic ink · Warm & soothing',
    editorialNoteVi:
      'Đường nét tự do mềm mại kết hợp sắc màu ấm áp, mang lại cảm giác gần gũi và an yên trong từng khung hình.',
    editorialNoteEn:
      'Soft organic brushstrokes and tender tones that wrap every scene in comfort.',
    bestForVi: 'Phù hợp cho những câu chuyện về tình bạn, sự sẻ chia và cảm xúc tuổi thơ.',
    bestForEn: 'Perfect for friendship, social stories, and gentle emotional growth.',
  },
};

export default function StylesPage() {
  const { lang, t } = useLanguage();
  const [category, setCategory] = useState<StyleCategory>('all');
  const [featuredId, setFeaturedId] = useState<string>(hybridStyles[0][0]);

  const categories: Array<{ id: StyleCategory; label: string }> = [
    { id: 'all', label: t('Tất cả (15)', 'All (15)') },
    { id: 'gentle', label: t('Dịu dàng & Cổ tích', 'Gentle & Fairytale') },
    { id: 'modern3d', label: t('Hiện đại & 3D', 'Modern & 3D') },
    { id: 'craft', label: t('Nghệ thuật thủ công', 'Handcrafted Art') },
    { id: 'playful', label: t('Tươi vui & Phiêu lưu', 'Playful & Adventure') },
  ];

  const filteredStyles = hybridStyles.filter(([id]) => {
    if (category === 'all') return true;
    return STYLE_DETAILS[id]?.category === category;
  });

  const featuredEntry = hybridStyles.find(([id]) => id === featuredId) ?? hybridStyles[0];
  const featuredText = getStyleText(featuredEntry, lang);
  const featuredMeta = STYLE_DETAILS[featuredEntry[0]];

  return (
    <main className={s.page} data-tb-component-id="StylesPage">
      <section className={s.heroBanner}>
        <div className={s.wrap}>
          <div className={s.heroSplit}>
            <div className={s.heroCopy}>
              <p className={s.kicker}>{t('15 phong cách minh họa TaleBean', '15 TaleBean Illustration Styles')}</p>
              <h1 className={s.heroTitle}>
                {t('Mỗi câu chuyện đều có ', 'Every story deserves ')}
                <em>{t('nét vẽ hợp với riêng con.', 'its own artistic voice.')}</em>
              </h1>
              <p className={s.heroLead}>
                {t(
                  'Từ màu nước trong trẻo, cổ tích kinh điển đến điện ảnh 3D, đất nặn hay cắt giấy thủ công — phụ huynh có thể chọn bất kỳ phong cách nào cho câu chuyện của bé và xem trước ngay trên trình duyệt.',
                  'From luminous watercolor and classic fairytale to cinematic 3D, clay world, and layered cut paper—explore all 15 styles and preview them instantly.'
                )}
              </p>
              <div className={s.heroActions}>
                <Link href="/create" className={s.goldBtn}>
                  {t('Tạo truyện cho bé', 'Create a storybook')}
                </Link>
                <a href="#bo-suu-tap-net-ve" className={s.ghostBtn}>
                  {t('Khám phá 15 phong cách', 'Explore all 15 styles')}
                </a>
              </div>
            </div>

            <div className={s.heroVisualCol} aria-hidden="true">
              <div className={s.heroStylesCollage}>
                {(
                  [
                    { id: 'soft-watercolor', vi: 'Màu nước trong trẻo', en: 'Soft Watercolor' },
                    { id: 'cinematic-3d', vi: 'Điện ảnh 3D', en: 'Cinematic 3D' },
                    { id: 'classic-fairytale', vi: 'Cổ tích kinh điển', en: 'Classic Fairytale' },
                    { id: 'clay-world', vi: 'Thế giới đất nặn', en: 'Clay World' },
                  ] as const
                ).map(item => (
                  <figure key={item.id} className={s.heroStyleTile}>
                    <img
                      src={`/style-previews/${item.id}.webp`}
                      alt=""
                      loading="eager"
                    />
                    <figcaption>{t(item.vi, item.en)}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="bo-suu-tap-net-ve" className={s.section}>
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <p className={s.lightKicker}>{t('Xem chi tiết từng nét vẽ', 'Close-up Gallery')}</p>
            <h2>{t('Cùng một nhân vật, 15 sắc thái nghệ thuật', 'One character, 15 distinct artistic worlds')}</h2>
            <p>
              {t(
                'Nhấn vào từng phong cách để xem cận cảnh chất liệu màu sắc, không khí minh họa và gợi ý nhóm tuổi phù hợp nhất cho cuốn sách của bé.',
                'Click any style to inspect its texture, emotional atmosphere, and recommended age range.'
              )}
            </p>
          </div>

          <div className={s.spotlight} aria-live="polite">
            <div className={s.spotlightMedia}>
              <img
                src={`/style-previews/${featuredEntry[0]}.webp`}
                alt={t(`Minh họa mẫu phong cách ${featuredText.label}`, `${featuredText.label} sample art`)}
              />
            </div>
            <div className={s.spotlightBody}>
              <p className={s.spotlightMeta}>
                {lang === 'en' ? featuredMeta?.categoryLabelEn : featuredMeta?.categoryLabelVi} ·{' '}
                {lang === 'en' ? featuredMeta?.moodEn : featuredMeta?.moodVi}
              </p>
              <h2>{featuredText.label}</h2>
              <p className={s.spotlightDesc}>
                {(lang === 'en' ? featuredMeta?.editorialNoteEn : featuredMeta?.editorialNoteVi) ??
                  featuredText.desc}
              </p>
              <p className={s.spotlightBestFor}>
                <strong>{t('Gợi ý phù hợp:', 'Best for:')}</strong>{' '}
                {lang === 'en' ? featuredMeta?.bestForEn : featuredMeta?.bestForVi}
              </p>
              <button
                type="button"
                className={s.goldBtn}
                onClick={() => {
                  prepareCreateEntry({ illustrationStyle: featuredEntry[0] });
                  enterJourney({ illustrationStyle: featuredEntry[0] }, { style: true });
                }}
              >
                {t(
                  `Chọn phong cách ${featuredText.label} để tạo sách`,
                  `Create a book in ${featuredText.label}`
                )}
              </button>
            </div>
          </div>

          <div className={s.filterBar} role="group" aria-label={t('Lọc phong cách minh họa', 'Filter art styles')}>
            {categories.map(item => (
              <button
                key={item.id}
                type="button"
                className={`${s.filterBtn} ${category === item.id ? s.filterBtnActive : ''}`}
                aria-pressed={category === item.id}
                onClick={() => setCategory(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className={s.styleCards}>
            {filteredStyles.map(tuple => {
              const [id] = tuple;
              const { label, desc } = getStyleText(tuple, lang);
              const meta = STYLE_DETAILS[id];
              const isSelected = id === featuredEntry[0];
              return (
                <article
                  key={id}
                  className={`${s.styleCard} ${isSelected ? s.styleCardSelected : ''}`}
                >
                  <button
                    type="button"
                    className={s.styleThumbBtn}
                    onClick={() => setFeaturedId(id)}
                    aria-label={t(`Xem chi tiết phong cách ${label}`, `Inspect ${label}`)}
                  >
                    <img src={`/style-previews/${id}.webp`} alt={label} loading="lazy" />
                  </button>
                  <div className={s.styleCardBody}>
                    <p className={s.styleCategory}>
                      {lang === 'en' ? meta?.categoryLabelEn : meta?.categoryLabelVi} ·{' '}
                      {lang === 'en' ? meta?.moodEn : meta?.moodVi}
                    </p>
                    <h3>{label}</h3>
                    <p>{(lang === 'en' ? meta?.editorialNoteEn : meta?.editorialNoteVi) ?? desc}</p>
                    <div className={s.styleCardActions}>
                      <button
                        type="button"
                        className={s.textAction}
                        onClick={() => {
                          prepareCreateEntry({ illustrationStyle: id });
                          enterJourney({ illustrationStyle: id }, { style: true });
                        }}
                      >
                        {t('Dùng nét vẽ này', 'Use this style')}
                      </button>
                      <button
                        type="button"
                        className={s.textActionMuted}
                        onClick={() => {
                          setFeaturedId(id);
                          document.getElementById('bo-suu-tap-net-ve')?.scrollIntoView({
                            behavior: 'smooth',
                          });
                        }}
                      >
                        {isSelected ? t('Đang xem lớn', 'Viewing') : t('Xem lớn', 'Enlarge')}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={s.sectionDark}>
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <p className={s.kicker}>{t('Nhất quán từ bìa đến trang cuối', 'Consistent from Cover to End')}</p>
            <h2>
              {t(
                'Dù chọn phong cách nào, nhân vật vẫn liền mạch qua từng khung cảnh',
                'Whichever style you choose, your child stays recognizable on every page'
              )}
            </h2>
            <p>
              {t(
                'TaleBean thiết kế quy trình định hướng nhân vật theo độ tuổi, kiểu tóc, trang phục và bạn đồng hành để bé luôn nhận ra chính mình trong suốt chuyến phiêu lưu.',
                'Our visual direction keeps hair, outfit, expression, and companions cohesive across every scene of the book.'
              )}
            </p>
          </div>

          <div className={s.consistencyGrid}>
            <figure className={s.consistencyFigure}>
              <img src="/v71/consistency-scene-01.webp" alt="Scene 1" loading="lazy" />
              <figcaption>
                {t(
                  'Cảnh mở đầu — giữ rõ diện mạo, sắc áo và ánh sáng ấm của nhân vật.',
                  'Opening scene — consistent face, outfit colors, and warm light.'
                )}
              </figcaption>
            </figure>
            <figure className={s.consistencyFigure}>
              <img src="/v71/consistency-scene-02.webp" alt="Scene 2" loading="lazy" />
              <figcaption>
                {t(
                  'Cảnh cao trào — nhân vật giữ đúng đường nét khi bước sang bối cảnh mới.',
                  'Mid-story adventure — seamless character likeness in a new setting.'
                )}
              </figcaption>
            </figure>
            <figure className={s.consistencyFigure}>
              <img src="/v71/consistency-scene-03.webp" alt="Scene 3" loading="lazy" />
              <figcaption>
                {t(
                  'Cảnh khép lại — bảng màu và không khí đồng nhất đến trang cuối cùng.',
                  'Warm finale — unified palette and tender mood through the closing spread.'
                )}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className={s.closingBanner}>
        <div className={s.wrap}>
          <h2>{t('Đã tìm thấy nét vẽ mà con sẽ thích?', 'Found the art style your child will adore?')}</h2>
          <p>
            {t(
              'Bạn có thể đổi qua lại giữa các phong cách minh họa mẫu ngay trong trang tạo truyện trước khi quyết định.',
              'You can freely switch between all 15 art styles right inside the story studio before approving.'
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
