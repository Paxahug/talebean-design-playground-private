import { useState } from 'react';
import { Link } from '@/adapters/router';
import { useLanguage } from '@/i18n/LanguageContext';
import e from './EditorialPages.module.css';
import s from './Subpages.module.css';

type BlogCategory = 'all' | 'reading' | 'gifts' | 'milestones';

type BlogPost = {
  id: string;
  cat: Exclude<BlogCategory, 'all'>;
  catLabelVi: string;
  catLabelEn: string;
  date: string;
  readTimeVi: string;
  readTimeEn: string;
  img: string;
  titleVi: string;
  titleEn: string;
  excerptVi: string;
  excerptEn: string;
  paragraphsVi: string[];
  paragraphsEn: string[];
};

const POSTS: BlogPost[] = [
  {
    id: 'bedtime-ritual',
    cat: 'reading',
    catLabelVi: 'Thói quen đọc sách',
    catLabelEn: 'Reading Habits',
    date: '15/05/2026',
    readTimeVi: '4 phút đọc',
    readTimeEn: '4 min read',
    img: '/assets/customer-preview/spread-01.jpg',
    titleVi: 'Vì sao 15 phút đọc sách mỗi tối cùng con lại quý giá hơn mọi món đồ chơi?',
    titleEn: 'Why 15 minutes of bedtime reading means more than any toy',
    excerptVi:
      'Những cuộc trò chuyện nhỏ bên trang sách tranh giúp bé phát triển vốn từ tiếng Việt và cảm giác an toàn sâu sắc trước giấc ngủ.',
    excerptEn:
      'Quiet conversations over illustrated pages nurture rich vocabulary and deep emotional security before sleep.',
    paragraphsVi: [
      'Giữa nhịp sống bận rộn của các gia đình trẻ, 15 phút tắt điện thoại để ngồi cạnh con bên ánh đèn ngủ ấm áp là khoảng thời gian hiếm hoi bé nhận trọn sự chú ý của ba mẹ.',
      'Khi nhân vật trong sách mang chính tên gọi ở nhà của bé và nhắc đến chú gấu bông quen thuộc, trẻ không chỉ nghe thụ động mà còn hào hứng chỉ tay, đặt câu hỏi và kể tiếp đoạn kết theo trí tưởng tượng của mình.',
      'Hãy thử duy trì cùng một khung giờ đọc sách mỗi tối, giữ giọng kể chậm rãi và cho phép bé tự chọn cuốn sách con muốn đọc lại — đó là nền tảng tuyệt vời để tình yêu sách lớn lên tự nhiên.',
    ],
    paragraphsEn: [
      'In busy family schedules, 15 screen-free minutes beside a warm bedside lamp gives children something irreplaceable: your undivided presence.',
      'When the hero on the page shares their nickname and carries their familiar plush companion, children lean in—pointing, asking questions, and inventing new endings together with you.',
      'Keeping a steady evening reading rhythm, using an unhurried voice, and letting your child choose favorite spreads builds a lifelong love of reading.',
    ],
  },
  {
    id: 'first-birthday-keepsake',
    cat: 'gifts',
    catLabelVi: 'Gợi ý quà tặng',
    catLabelEn: 'Gift Ideas',
    date: '02/05/2026',
    readTimeVi: '3 phút đọc',
    readTimeEn: '3 min read',
    img: '/v71/physical_heirloom_book_1796797901348.jpg',
    titleVi: 'Gợi ý viết lời đề tặng xúc động cho cuốn sách sinh nhật của bé',
    titleEn: 'How to write a heartfelt dedication page for your child’s birthday book',
    excerptVi:
      'Chỉ cần 3–4 câu chân thành ghi lại biệt danh, sở thích năm nay và điều ba mẹ tự hào nhất — 10 năm sau đọc lại cả nhà sẽ rưng rưng.',
    excerptEn:
      'Three honest sentences capturing this year’s nickname, favorite quirk, and your wish for them become a priceless time capsule.',
    paragraphsVi: [
      'Nhiều ba mẹ hay phân vân khi viết trang lời đề tặng vì sợ viết không hay như văn mẫu. Thật ra, những lời nhắn đáng nhớ nhất lại luôn giản dị và thật thà nhất.',
      'Một công thức nhỏ rất dễ viết: (1) Gọi tên thân mật của bé lúc này, (2) Nhắc một thói quen dễ thương của tuổi hiện tại như "mê kem dâu" hay "câu cửa miệng để con tự làm", và (3) Một lời chúc ngắn gọn kèm ngày tháng tặng sách.',
      'Vài năm nữa khi con lớn hơn, chính trang mở đầu nhỏ bé ấy sẽ kể lại cho con biết năm lên 3, lên 5 con đã được cả nhà yêu thương dịu dàng đến nhường nào.',
    ],
    paragraphsEn: [
      'Many parents hesitate over the dedication page, worrying it needs to sound poetic. In truth, the most treasured dedications are the simplest and most specific.',
      'Try this gentle three-part note: open with their current nickname, mention one tiny detail from this year—a favorite snack or catchphrase—and close with a warm wish and the exact date.',
      'Years from now, that opening page will remind your grown child of the exact voice and warmth of home.',
    ],
  },
  {
    id: 'choose-art-style',
    cat: 'reading',
    catLabelVi: 'Nghệ thuật sách tranh',
    catLabelEn: 'Picture Book Craft',
    date: '20/04/2026',
    readTimeVi: '5 phút đọc',
    readTimeEn: '5 min read',
    img: '/style-previews/paper-cut.webp',
    titleVi: 'Chọn phong cách minh họa hợp với độ tuổi và tính cách của bé',
    titleEn: 'Choosing the right illustration style for your child’s age & personality',
    excerptVi:
      'Từ màu nước trong trẻo, đất nặn tròn đầy đến cắt giấy nổi khối và điện ảnh 3D — mỗi chất liệu tranh mang đến một trải nghiệm thị giác khác nhau.',
    excerptEn:
      'From luminous watercolor and tactile clay to layered cut paper and cinematic 3D—each medium shapes the mood of the story.',
    paragraphsVi: [
      'Với các bé 1–3 tuổi đang làm quen màu sắc và hình khối, những phong cách có đường nét rõ ràng và ấm áp như Đất nặn (Clay World) hoặc Hồn nhiên sắc màu giúp bé dễ chỉ tên đồ vật.',
      'Với những buổi đọc chúc ngủ ngon cho bé 3–6 tuổi, Màu nước, Chì màu hay Bắc Âu tối giản mang lại khoảng thở thị giác dịu nhẹ dưới ánh đèn phòng ngủ.',
      'Còn với các nhà thám hiểm nhí 5–9 tuổi thích cốt truyện giàu hành động, Điện ảnh 3D hoặc Truyện tranh phiêu lưu sẽ khiến từng trang mở ra đầy bất ngờ.',
    ],
    paragraphsEn: [
      'For toddlers aged 1–3 discovering shapes and colors, clear rounded styles like Clay World or Bright & Naive make pointing and naming objects effortless.',
      'For calm bedtime reading from ages 3–6, Soft Watercolor, Colored Pencil, and Nordic Minimal offer soothing visual breathing room.',
      'For older explorers aged 5–9 who crave dynamic adventures, Cinematic 3D and Comic Adventure bring high energy to every spread.',
    ],
  },
  {
    id: 'new-sibling-prep',
    cat: 'milestones',
    catLabelVi: 'Cột mốc tuổi thơ',
    catLabelEn: 'Childhood Milestones',
    date: '08/04/2026',
    readTimeVi: '4 phút đọc',
    readTimeEn: '4 min read',
    img: '/assets/hybrid-covers/tina-dragon-800.webp',
    titleVi: 'Chuẩn bị tâm lý cho bé lớn đón em bé mới bằng một cuốn truyện riêng',
    titleEn: 'Preparing your older child for a new sibling through personalized stories',
    excerptVi:
      'Làm sao để bé cảm thấy mình không bị chia sẻ tình yêu thương mà đang bước vào một vai trò mới thật tự hào?',
    excerptEn:
      'How a gentle story starring your older child builds excitement and reassures them of their irreplaceable place in your heart.',
    paragraphsVi: [
      'Sự xuất hiện của em bé mới là niềm vui lớn của cả nhà nhưng đôi khi cũng mang đến chút bối rối cho bé lớn. Đọc cùng con một câu chuyện có chính bé và em bé sắp chào đời giúp con làm quen với thay đổi thật êm ái.',
      'Trong truyện, hãy nhấn mạnh những điều tuyệt vời chỉ anh/chị lớn mới làm được: hát ru cho em, chỉ cho em xem chú chó bông hay cùng ba mẹ chọn đồ cho em.',
      'Cuốn sách trở thành món quà nhỏ từ chính em bé gửi tặng anh/chị lớn trong ngày đầu gặp mặt.',
    ],
    paragraphsEn: [
      'Welcoming a new baby is joyous yet can feel uncertain for an older sibling. Reading a story starring both of them turns an abstract change into something warm and familiar.',
      'Highlight the special things only a big brother or sister can do—showing the baby favorite toys, singing a silly song, or helping Mom and Dad.',
      'Many families even gift the finished book "from the new baby" on the day they first meet.',
    ],
  },
  {
    id: 'photo-guide',
    cat: 'gifts',
    catLabelVi: 'Mẹo tạo sách đẹp',
    catLabelEn: 'Creation Tips',
    date: '27/03/2026',
    readTimeVi: '3 phút đọc',
    readTimeEn: '3 min read',
    img: '/v71/consistency-scene-01.webp',
    titleVi: '3 mẹo nhỏ chọn ảnh bé để nhân vật trong sách giữ đúng nét đáng yêu',
    titleEn: '3 simple photo tips so your storybook character truly looks like your child',
    excerptVi:
      'Không cần ảnh chụp studio cầu kỳ — chỉ cần ánh sáng cửa sổ tự nhiên và góc chụp ngang tầm mắt bé.',
    excerptEn:
      'No studio photoshoot required—just natural window light and an eye-level smile.',
    paragraphsVi: [
      'Mẹo 1: Chọn ảnh chụp bằng ánh sáng ban ngày gần cửa sổ hoặc ngoài trời râm mát để màu tóc, đôi mắt và đường nét gương mặt rõ tự nhiên.',
      'Mẹo 2: Góc chụp chính diện ngang tầm mắt của bé, không bị mũ che trán, kính râm hay bóng đổ gắt.',
      'Mẹo 3: Nếu muốn tặng bất ngờ mà chưa có ảnh mới nhất, bạn hoàn toàn có thể dùng tính năng "mô tả nhân vật" ở Bước 1 để xem trước bố cục cuốn sách ngay hôm nay.',
    ],
    paragraphsEn: [
      'Tip 1: Pick a photo taken in soft natural daylight so hair color, eye shape, and expressions are crisp and true.',
      'Tip 2: Choose an eye-level, front-facing shot without sunglasses, hats, or heavy shadows.',
      'Tip 3: Planning a surprise and don’t have a photo handy yet? Use the character-trait drawer in Step 1 to preview the book right away.',
    ],
  },
  {
    id: 'vietnamese-diacritics',
    cat: 'reading',
    catLabelVi: 'Ngôn ngữ & Giáo dục',
    catLabelEn: 'Language & Literacy',
    date: '14/03/2026',
    readTimeVi: '4 phút đọc',
    readTimeEn: '4 min read',
    img: '/assets/customer-preview/spread-15.jpg',
    titleVi: 'Giữ gìn vẻ đẹp tiếng Việt có dấu trong từng trang sách cho thế hệ nhỏ',
    titleEn: 'Preserving the beauty of Vietnamese language for the next generation',
    excerptVi:
      'Kể cả với các gia đình Việt ở nước ngoài hay gia đình song ngữ, một cuốn sách mang tên con bằng tiếng mẹ đẻ là sợi dây gắn kết cội nguồn thật ấm áp.',
    excerptEn:
      'For families in Vietnam and bilingual families abroad, a book starring their child builds a warm bridge to heritage and home.',
    paragraphsVi: [
      'Tiếng Việt giàu thanh điệu và sắc thái yêu thương — từ cách gọi con là "Bông", "Sóc", "Minh Khôi" đến những câu chuyện giàu nhịp điệu.',
      'TaleBean thiết kế bố cục chữ với phông Lora và Plus Jakarta Sans hỗ trợ trọn bộ dấu tiếng Việt sắc nét, tránh lỗi rơi dấu hay dính chữ khi in ấn thực tế.',
      'Nhờ phiên bản song ngữ Anh – Việt ngay trên website, cả ông bà ở Việt Nam lẫn ba mẹ ở nước ngoài đều có thể dễ dàng cùng nhau tạo nên món quà ý nghĩa cho bé.',
    ],
    paragraphsEn: [
      'Vietnamese carries extraordinary musicality and tenderness—from affectionate home nicknames to rhythmic storytelling phrases.',
      'TaleBean pairs Lora and Plus Jakarta Sans typography with generous margins so every accent mark prints crisply on thick matte paper.',
      'With bilingual English–Vietnamese support across our site, grandparents in Vietnam and parents anywhere in the world can craft a keepsake together.',
    ],
  },
];

export default function BlogPage() {
  const { lang, t } = useLanguage();
  const [cat, setCat] = useState<BlogCategory>('all');
  const [activePostId, setActivePostId] = useState<string | null>(null);

  const activePost = POSTS.find(p => p.id === activePostId) ?? null;
  const visiblePosts = POSTS.filter(p => cat === 'all' || p.cat === cat);

  const filters: Array<{ id: BlogCategory; label: string }> = [
    { id: 'all', label: t('Tất cả bài viết', 'All stories') },
    { id: 'reading', label: t('Đọc sách & Nghệ thuật', 'Reading & Craft') },
    { id: 'gifts', label: t('Quà tặng & Mẹo tạo sách', 'Gifts & Tips') },
    { id: 'milestones', label: t('Cột mốc tuổi thơ', 'Milestones') },
  ];

  return (
    <main className={e.page} data-tb-component-id="BlogPage">
      <section className={e.heroBanner}>
        <div className={e.wrap}>
          <p className={e.kicker}>{t('Góc chia sẻ TaleBean', 'TaleBean Journal')}</p>
          <h1 className={e.heroTitle}>
            {t('Cảm hứng đọc sách & ', 'Stories, reading rituals & ')}
            <em>{t('nuôi dưỡng tuổi thơ cùng con.', 'family keepsake ideas.')}</em>
          </h1>
          <p className={e.heroLead}>
            {t(
              'Ghi chép từ đội ngũ biên tập TaleBean về thói quen đọc sách trước giờ ngủ, cách viết lời đề tặng xúc động và nghệ thuật sách tranh thiếu nhi.',
              'Notes from the TaleBean editorial studio on bedtime reading habits, heartfelt dedications, and children’s picture-book craft.'
            )}
          </p>
        </div>
      </section>

      <section className={e.section}>
        <div className={e.wrap}>
          {activePost ? (
            <article className={s.blogArticle}>
              <button
                type="button"
                className={e.outlineBtn}
                style={{ marginBottom: 20 }}
                onClick={() => setActivePostId(null)}
              >
                {t('← Quay lại danh sách bài viết', '← Back to all articles')}
              </button>
              <p className={s.blogMeta}>
                {lang === 'en' ? activePost.catLabelEn : activePost.catLabelVi} · {activePost.date} ·{' '}
                {lang === 'en' ? activePost.readTimeEn : activePost.readTimeVi}
              </p>
              <h2 style={{ fontSize: 'clamp(26px, 3vw, 38px)', marginTop: 8 }}>
                {lang === 'en' ? activePost.titleEn : activePost.titleVi}
              </h2>
              <img
                src={activePost.img}
                alt={lang === 'en' ? activePost.titleEn : activePost.titleVi}
                className={s.blogArticleHero}
              />
              {(lang === 'en' ? activePost.paragraphsEn : activePost.paragraphsVi).map(para => (
                <p key={para}>{para}</p>
              ))}
              <div style={{ marginTop: 28, paddingTop: 20, borderTop: '1px solid #e6ddd0' }}>
                <Link href="/create" className={e.goldBtn}>
                  {t('Tạo cuốn sách mang tên bé ngay', 'Create a book for your child')}
                </Link>
              </div>
            </article>
          ) : (
            <>
              <div className={e.filterBar} role="group" aria-label={t('Lọc chuyên mục blog', 'Filter blog categories')}>
                {filters.map(f => (
                  <button
                    key={f.id}
                    type="button"
                    className={`${e.filterBtn} ${cat === f.id ? e.filterBtnActive : ''}`}
                    aria-pressed={cat === f.id}
                    onClick={() => setCat(f.id)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className={s.blogGrid}>
                {visiblePosts.map(post => (
                  <article key={post.id} className={s.blogCard}>
                    <div className={s.blogThumb}>
                      <img
                        src={post.img}
                        alt={lang === 'en' ? post.titleEn : post.titleVi}
                        loading="lazy"
                      />
                    </div>
                    <div className={s.blogCardBody}>
                      <p className={s.blogMeta}>
                        {lang === 'en' ? post.catLabelEn : post.catLabelVi} ·{' '}
                        {lang === 'en' ? post.readTimeEn : post.readTimeVi}
                      </p>
                      <h3>{lang === 'en' ? post.titleEn : post.titleVi}</h3>
                      <p>{lang === 'en' ? post.excerptEn : post.excerptVi}</p>
                      <button
                        type="button"
                        className={e.textAction}
                        style={{ alignSelf: 'flex-start', marginTop: 8 }}
                        onClick={() => {
                          setActivePostId(post.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        {t('Đọc bài viết', 'Read article')}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
