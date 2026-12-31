import { Link } from '@/adapters/router';
import { enterJourney } from '@/lib/customer-entry';
import { useLanguage } from '@/i18n/LanguageContext';
import e from './EditorialPages.module.css';
import s from './Subpages.module.css';

type ThemeCard = {
  titleVi: string;
  titleEn: string;
  descVi: string;
  descEn: string;
  img: string;
  worldId: string;
  styleId: string;
};

type ThemePageConfig = {
  componentId: string;
  kickerVi: string;
  kickerEn: string;
  titleVi: string;
  titleAccentVi: string;
  titleEn: string;
  titleAccentEn: string;
  leadVi: string;
  leadEn: string;
  highlightsHeadingVi: string;
  highlightsHeadingEn: string;
  highlightsLeadVi: string;
  highlightsLeadEn: string;
  highlights: Array<{ titleVi: string; titleEn: string; descVi: string; descEn: string }>;
  ideasHeadingVi: string;
  ideasHeadingEn: string;
  ideas: ThemeCard[];
  closingTitleVi: string;
  closingTitleEn: string;
  closingDescVi: string;
  closingDescEn: string;
};

function ThemeEditorialTemplate({ config }: { config: ThemePageConfig }) {
  const { lang, t } = useLanguage();

  return (
    <main className={e.page} data-tb-component-id={config.componentId}>
      <section className={e.heroBanner}>
        <div className={e.wrap}>
          <p className={e.kicker}>{lang === 'en' ? config.kickerEn : config.kickerVi}</p>
          <h1 className={e.heroTitle}>
            {lang === 'en' ? config.titleEn : config.titleVi}{' '}
            <em>{lang === 'en' ? config.titleAccentEn : config.titleAccentVi}</em>
          </h1>
          <p className={e.heroLead}>{lang === 'en' ? config.leadEn : config.leadVi}</p>
          <div className={e.heroActions}>
            <Link href="/create" className={e.goldBtn}>
              {t('Tạo truyện cho bé ngay', 'Start creating a story')}
            </Link>
            <Link href="/styles" className={e.ghostBtn}>
              {t('Xem 15 phong cách vẽ', 'Explore 15 art styles')}
            </Link>
          </div>
        </div>
      </section>

      <section className={e.section}>
        <div className={e.wrap}>
          <div className={e.sectionHead}>
            <p className={e.lightKicker}>{t('GIÁ TRỊ DÀNH CHO BÉ', 'WHY IT RESONATES')}</p>
            <h2>{lang === 'en' ? config.highlightsHeadingEn : config.highlightsHeadingVi}</h2>
            <p>{lang === 'en' ? config.highlightsLeadEn : config.highlightsLeadVi}</p>
          </div>

          <div className={s.threeCol}>
            {config.highlights.map(item => (
              <article key={item.titleVi} className={s.card}>
                <h3 className={s.cardTitle}>{lang === 'en' ? item.titleEn : item.titleVi}</h3>
                <p className={s.cardText}>{lang === 'en' ? item.descEn : item.descVi}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={e.sectionAlt}>
        <div className={e.wrap}>
          <div className={e.sectionHead}>
            <p className={e.lightKicker}>{t('GỢI Ý Ý TƯỞNG CÂU CHUYỆN', 'STORY INSPIRATION')}</p>
            <h2>{lang === 'en' ? config.ideasHeadingEn : config.ideasHeadingVi}</h2>
          </div>

          <div className={s.threeCol}>
            {config.ideas.map(card => (
              <article key={card.titleVi} className={s.blogCard}>
                <div className={s.blogThumb}>
                  <img
                    src={card.img}
                    alt={lang === 'en' ? card.titleEn : card.titleVi}
                    loading="lazy"
                  />
                </div>
                <div className={s.blogCardBody}>
                  <h3>{lang === 'en' ? card.titleEn : card.titleVi}</h3>
                  <p>{lang === 'en' ? card.descEn : card.descVi}</p>
                  <button
                    type="button"
                    className={e.outlineBtn}
                    style={{ marginTop: 10, alignSelf: 'flex-start' }}
                    onClick={() =>
                      enterJourney(
                        { world: card.worldId, illustrationStyle: card.styleId },
                        { theme: true, style: true }
                      )
                    }
                  >
                    {t('Thử ý tưởng này', 'Try this story idea')}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={e.closingBanner}>
        <div className={e.wrap}>
          <h2>{lang === 'en' ? config.closingTitleEn : config.closingTitleVi}</h2>
          <p>{lang === 'en' ? config.closingDescEn : config.closingDescVi}</p>
          <Link href="/create" className={e.goldBtn}>
            {t('Mở không gian tạo truyện', 'Open story studio')}
          </Link>
        </div>
      </section>
    </main>
  );
}

export function EducationStoriesPage() {
  return (
    <ThemeEditorialTemplate
      config={{
        componentId: 'EducationStoriesPage',
        kickerVi: 'TRUYỆN CHO GIÁO DỤC & LỚP HỌC',
        kickerEn: 'STORIES FOR TEACHERS & SCHOOLS',
        titleVi: 'Khơi dậy niềm vui đọc sách ',
        titleAccentVi: 'trong từng lớp học Việt.',
        titleEn: 'Sparking a love of reading ',
        titleAccentEn: 'in every classroom.',
        leadVi:
          'Khi các em nhỏ nhìn thấy chính mình và bạn bè cùng lớp bước vào trang sách, việc tập đọc tiếng Việt, mở rộng vốn từ và rèn kỹ năng kể chuyện trở nên tự nhiên và đầy hào hứng.',
        leadEn:
          'When young learners see themselves and classmates stepping into a story, early literacy, vocabulary growth, and joyful classroom reading happen naturally.',
        highlightsHeadingVi: 'Giáo viên và nhà trường ứng dụng TaleBean như thế nào?',
        highlightsHeadingEn: 'How teachers and preschools use TaleBean',
        highlightsLeadVi:
          'Phù hợp cho mầm non, tiền tiểu học và các lớp tiểu học từ 3 đến 9 tuổi.',
        highlightsLeadEn:
          'Designed for preschool, kindergarten, and primary classrooms from ages 3 to 9.',
        highlights: [
          {
            titleVi: 'Tạo hứng thú cho bé chưa thích đọc',
            titleEn: 'Engage reluctant young readers',
            descVi:
              'Trẻ hào hứng gấp nhiều lần khi thấy tên mình xuất hiện trong câu chuyện, giúp hình thành thói quen đọc sách chủ động.',
            descEn:
              'Seeing their own name on the page gives shy or reluctant readers immediate motivation to follow every sentence.',
          },
          {
            titleVi: 'Chuẩn độ dài câu theo từng khối lớp',
            titleEn: 'Age-leveled vocabulary & pacing',
            descVi:
              'Chọn nhanh mức ít chữ cho lớp mầm non hoặc nhiều chữ hơn cho các em tiểu học tập đánh vần và đọc hiểu.',
            descEn:
              'Switch effortlessly between short rhythmic lines for toddlers and richer paragraphs for growing independent readers.',
          },
          {
            titleVi: 'Quà tổng kết năm học đầy ý nghĩa',
            titleEn: 'Memorable end-of-year keepsakes',
            descVi:
              'Nhiều giáo viên chọn sách bìa cứng có lời nhắn riêng của cô giáo làm món quà ra trường ấm áp cho cả lớp.',
            descEn:
              'Teachers love gifting hardcover books with a personal class dedication for graduation or end-of-term celebrations.',
          },
        ],
        ideasHeadingVi: 'Ba chủ đề lớp học được thầy cô yêu thích',
        ideasHeadingEn: 'Three classroom story themes',
        ideas: [
          {
            titleVi: 'Chuyến thám hiểm khoa học giữa ngân hà',
            titleEn: 'Classroom Space Science Adventure',
            descVi: 'Lồng ghép kiến thức mặt trăng, các hành tinh và tinh thần đặt câu hỏi khoa học.',
            descEn: 'Weave planets, stars, and curiosity into an engaging group discovery journey.',
            img: '/assets/hybrid-covers/tina-space-800.webp',
            worldId: 'space',
            styleId: 'cinematic-3d',
          },
          {
            titleVi: 'Khu rừng biết ơn và bảo vệ thiên nhiên',
            titleEn: 'Guardians of the Floating Forest',
            descVi: 'Giúp các em yêu cây xanh, động vật và bài học sẻ chia trong tập thể lớp.',
            descEn: 'Celebrate care for nature, teamwork, and kindness toward woodland friends.',
            img: '/assets/hybrid-covers/tina-forest-800.webp',
            worldId: 'floating-forest',
            styleId: 'green-forest',
          },
          {
            titleVi: 'Bí mật đại dương xanh của các nhà thám hiểm nhí',
            titleEn: 'Little Ocean Explorers',
            descVi: 'Khơi gợi tình yêu sinh vật biển và ý thức giữ gìn môi trường nước sạch.',
            descEn: 'Spark wonder for coral reefs and marine life through vivid visual storytelling.',
            img: '/assets/hybrid-covers/tina-ocean-800.webp',
            worldId: 'ocean',
            styleId: 'soft-watercolor',
          },
        ],
        closingTitleVi: 'Cần tư vấn đặt sách theo lớp hoặc trường học?',
        closingTitleEn: 'Planning personalized books for a classroom?',
        closingDescVi:
          'Bắt đầu thử ngay một bản mẫu trong Studio hoặc nhắn cho đội ngũ TaleBean để được hỗ trợ gói in cho trường.',
        closingDescEn:
          'Preview a sample book right away or message our Vietnam team for group classroom printing.',
      }}
    />
  );
}

export function BedtimeStoriesPage() {
  return (
    <ThemeEditorialTemplate
      config={{
        componentId: 'BedtimeStoriesPage',
        kickerVi: 'TRUYỆN CHÚC NGỦ NGON',
        kickerEn: 'PERSONALIZED BEDTIME STORIES',
        titleVi: 'Biến 15 phút trước giờ đi ngủ thành ',
        titleAccentVi: 'khoảnh khắc con mong chờ nhất.',
        titleEn: 'Turn the last 15 minutes of the day into ',
        titleAccentEn: 'their favorite cozy ritual.',
        leadVi:
          'Giọng kể êm dịu, bảng màu trầm ấm dịu mắt và chú gấu bông thân quen của bé xuất hiện trong câu chuyện — giúp con thả lỏng, tắt màn hình và chìm vào giấc ngủ thật bình yên.',
        leadEn:
          'Soothing pacing, calm twilight palettes, and your child’s favorite stuffed animal woven into the story—helping little minds unwind naturally without screens.',
        highlightsHeadingVi: 'Điều gì tạo nên một cuốn truyện ngủ ngon trọn vẹn?',
        highlightsHeadingEn: 'What makes a gentle bedtime book work',
        highlightsLeadVi:
          'Mọi chi tiết từ giấy in chống lóa đến nhịp câu văn đều được cân chỉnh cho buổi tối êm đềm.',
        highlightsLeadEn:
          'Every element—from matte anti-glare paper to rhythmic prose—is crafted for calm evenings.',
        highlights: [
          {
            titleVi: 'Nhịp kể chậm rãi, êm ái',
            titleEn: 'Calm, unhurried cadence',
            descVi:
              'Chọn không khí "Chúc ngủ ngon" cùng văn xuôi ấm áp hoặc thơ vần du dương để giọng đọc của ba mẹ thật thư giãn.',
            descEn:
              'Select the Bedtime tone with warm prose or gentle rhyme designed to be read aloud softly.',
          },
          {
            titleVi: 'Chứa đựng món đồ bé ôm khi ngủ',
            titleEn: 'Features their real bedtime buddy',
            descVi:
              'Đưa chú thỏ bông, chiếc chăn nhỏ hay câu chúc quen thuộc của gia đình vào trang truyện để bé thấy an toàn và thân thuộc.',
            descEn:
              'Include their real plush bunny, favorite blanket, or nightly goodnight phrase right inside the adventure.',
          },
          {
            titleVi: 'Thay thế thời gian xem màn hình',
            titleEn: 'A treasured screen-free habit',
            descVi:
              'Ánh đèn ngủ dịu nhẹ cùng giấy mỹ thuật không chói giúp bé sẵn sàng cho giấc ngủ sâu hơn mỗi tối.',
            descEn:
              'Warm bedside light on matte art pages replaces evening screen glare with family connection.',
          },
        ],
        ideasHeadingVi: 'Gợi ý những chuyến phiêu lưu êm dịu trước giờ ngủ',
        ideasHeadingEn: 'Soothing bedtime story ideas',
        ideas: [
          {
            titleVi: 'Chiếc đèn lồng đom đóm đưa con về giấc mơ',
            titleEn: 'The Firefly Lantern to Dreamland',
            descVi: 'Nét màu nước trong trẻo cùng khu rừng đêm dịu êm đầy những chú đom đóm nhỏ.',
            descEn: 'Soft watercolor washes guiding your child through a quiet, lantern-lit forest.',
            img: '/style-previews/soft-watercolor.webp',
            worldId: 'floating-forest',
            styleId: 'soft-watercolor',
          },
          {
            titleVi: 'Đếm sao trên đám mây cùng chú rồng nhỏ',
            titleEn: 'Counting Stars with the Cloud Dragon',
            descVi: 'Bầu trời đêm êm ả và chú rồng hiền hòa giúp bé xua tan nỗi sợ bóng tối.',
            descEn: 'A gentle sky companion who shows your child how friendly the starry night can be.',
            img: '/assets/hybrid-covers/tina-dragon-800.webp',
            worldId: 'dragon',
            styleId: 'morandi-micro',
          },
          {
            titleVi: 'Khúc ru của dải ngân hà lấp lánh',
            titleEn: 'Lullaby of the Starry Sky',
            descVi: 'Hành trình du hành vũ trụ nhẹ nhàng kết thúc bằng cái ôm chúc ngủ ngon tại nhà.',
            descEn: 'A dreamy float among glowing constellations ending softly back in their own bed.',
            img: '/style-previews/nordic-minimal.webp',
            worldId: 'space',
            styleId: 'nordic-minimal',
          },
        ],
        closingTitleVi: 'Tạo cuốn truyện chúc ngủ ngon đầu tiên của bé',
        closingTitleEn: 'Create your child’s favorite bedtime book',
        closingDescVi:
          'Chỉ mất vài phút để viết tên bé, thêm bạn thú bông quen thuộc và xem trước trang truyện.',
        closingDescEn:
          'Take just a few minutes to add your child’s name, bedtime buddy, and preview their pages.',
      }}
    />
  );
}

export function StoriesForAllPage() {
  return (
    <ThemeEditorialTemplate
      config={{
        componentId: 'StoriesForAllPage',
        kickerVi: 'TRUYỆN CHO MỌI EM NHỎ',
        kickerEn: 'STORIES FOR EVERY CHILD',
        titleVi: 'Mọi em nhỏ đều xứng đáng ',
        titleAccentVi: 'nhìn thấy mình là nhân vật chính.',
        titleEn: 'Every child deserves to see ',
        titleAccentEn: 'themselves as the hero.',
        leadVi:
          'Dù bé có mái tóc xoăn tự nhiên, đeo kính cận, thích yên tĩnh hay tràn đầy năng lượng, lớn lên cùng ba mẹ hay ông bà — TaleBean tôn vinh đúng con người thật của từng em nhỏ.',
        leadEn:
          'Whether your child has curly hair, wears glasses, is softly spoken or wildly curious, or lives in a multi-generational home—TaleBean celebrates exactly who they are.',
        highlightsHeadingVi: 'Sự gần gũi đến từ từng chi tiết nhỏ nhất',
        highlightsHeadingEn: 'Belonging begins in the details',
        highlightsLeadVi:
          'Khi trẻ nhìn thấy nét riêng của mình được khắc họa ấm áp trên trang sách, sự tự tin và niềm yêu thích bản thân lớn lên từng ngày.',
        highlightsLeadEn:
          'Seeing their real likeness, family structure, and interests rendered with care builds lasting confidence.',
        highlights: [
          {
            titleVi: 'Tôn trọng mọi nét ngoại hình riêng',
            titleEn: 'Every appearance celebrated',
            descVi:
              'Từ mái tóc, cặp kính tròn, trang phục yêu thích đến nụ cười đặc trưng — không rập khuôn theo một mẫu nhân vật có sẵn.',
            descEn:
              'From curly hair and round glasses to favorite outfits—no cookie-cutter character templates.',
          },
          {
            titleVi: 'Trọn vẹn mọi mái ấm gia đình Việt',
            titleEn: 'Every family shape honored',
            descVi:
              'Thêm ba, mẹ, ông bà nội ngoại, anh chị em hoặc thú cưng thân thiết cùng xuất hiện tự nhiên trong cuốn sách của bé.',
            descEn:
              'Feature parents, grandparents, siblings, or beloved pets naturally alongside your child.',
          },
          {
            titleVi: 'Phù hợp mọi cá tính & tốc độ đọc',
            titleEn: 'Tailored to every personality',
            descVi:
              'Bé rụt rè hay bé ưa mạo hiểm đều có nhịp kể chuyện, lượng chữ và giọng văn vừa vặn với trái tim của con.',
            descEn:
              'Gentle explorers and bold adventurers alike get a tone, word density, and pace made for them.',
          },
        ],
        ideasHeadingVi: 'Những nét vẽ tôn vinh cá tính riêng của từng bé',
        ideasHeadingEn: 'Art styles that celebrate individuality',
        ideas: [
          {
            titleVi: 'Bé thích nghệ thuật & thế giới dịu dàng',
            titleEn: 'For observant, tender dreamers',
            descVi: 'Nét màu bột gouache giàu chiều sâu, trân trọng những cảm xúc tinh tế của bé.',
            descEn: 'Rich artistic gouache capturing quiet curiosity and tender moments.',
            img: '/style-previews/artistic-gouache.webp',
            worldId: 'floating-forest',
            styleId: 'artistic-gouache',
          },
          {
            titleVi: 'Bé ham khám phá & giàu năng lượng',
            titleEn: 'For lively, curious explorers',
            descVi: 'Phong cách truyện tranh phiêu lưu sống động cho những tâm hồn mê đặt câu hỏi.',
            descEn: 'Energetic comic adventure lines made for big imaginations.',
            img: '/style-previews/comic-adventure.webp',
            worldId: 'space',
            styleId: 'comic-adventure',
          },
          {
            titleVi: 'Bé nhỏ tuổi đang tập nhận biết thế giới',
            titleEn: 'For little ones discovering the world',
            descVi: 'Chất liệu đất nặn tròn đầy, tươi vui và thân thiện với đôi mắt trẻ thơ.',
            descEn: 'Warm, tactile clay-world textures that delight toddlers and preschoolers.',
            img: '/style-previews/clay-world.webp',
            worldId: 'ocean',
            styleId: 'clay-world',
          },
        ],
        closingTitleVi: 'Kể câu chuyện tôn vinh đúng con người thật của bé',
        closingTitleEn: 'Tell a story that celebrates who they truly are',
        closingDescVi:
          'Mở trang tạo truyện để chọn nét nhân vật hoặc thử ảnh cục bộ và xem bé tỏa sáng ngay trong cuốn sách riêng.',
        closingDescEn:
          'Open the story studio to personalize characters, family companions, and art style.',
      }}
    />
  );
}

export function SocialStoriesPage() {
  return (
    <ThemeEditorialTemplate
      config={{
        componentId: 'SocialStoriesPage',
        kickerVi: 'TRUYỆN KỸ NĂNG XÃ HỘI & CỘT MỐC ĐẦU ĐỜI',
        kickerEn: 'PERSONALIZED SOCIAL STORIES',
        titleVi: 'Cùng con bước qua những lần đầu tiên ',
        titleAccentVi: 'thật nhẹ nhàng và dũng cảm.',
        titleEn: 'Help your child navigate big firsts ',
        titleAccentEn: 'with calm & confidence.',
        leadVi:
          'Ngày đầu đi nhà trẻ, đón em bé mới chào đời, lần đầu đi khám răng hay tập ngủ riêng — khi chính bé là nhân vật vượt qua thử thách trong trang sách, nỗi lo lắng bỗng hóa thành sự háo hức.',
        leadEn:
          'First day of preschool, welcoming a new sibling, visiting the dentist, or sleeping in their own bed—seeing themselves succeed in a storybook turns nerves into readiness.',
        highlightsHeadingVi: 'Vì sao truyện kỹ năng xã hội cá nhân hóa lại hiệu quả?',
        highlightsHeadingEn: 'Why personalized social stories help children thrive',
        highlightsLeadVi:
          'Trẻ nhỏ học cách chuẩn bị tâm lý tốt nhất qua hình ảnh quen thuộc và những câu chuyện lặp lại nhẹ nhàng.',
        highlightsLeadEn:
          'Young children process new routines best through familiar faces, gentle repetition, and reassuring narratives.',
        highlights: [
          {
            titleVi: 'Đọc trước khi cột mốc diễn ra',
            titleEn: 'Rehearse new moments calmly',
            descVi:
              'Đọc cùng bé vài tối trước ngày nhập học hay chuyến bay đầu tiên giúp con hình dung điều sắp tới một cách tích cực.',
            descEn:
              'Reading together a few evenings before a milestone helps your child picture what comes next without fear.',
          },
          {
            titleVi: 'Gọi tên cảm xúc thật dịu dàng',
            titleEn: 'Name big feelings with kindness',
            descVi:
              'Câu chuyện thừa nhận bé có thể hơi hồi hộp, rồi nhẹ nhàng dẫn dắt con tìm thấy sự dũng cảm bên trong mình.',
            descEn:
              'Stories validate butterflies and shyness while gently modeling brave, practical next steps.',
          },
          {
            titleVi: 'Gắn liền với người thân & thói quen thật',
            titleEn: 'Grounded in your real routine',
            descVi:
              'Thêm tên cô giáo, em bé mới hoặc câu nói động viên quen thuộc của ba mẹ ngay ở Bước 2 của trang tạo truyện.',
            descEn:
              'Weave in real names, favorite comfort toys, and your family’s reassuring words in Step 2 of the studio.',
          },
        ],
        ideasHeadingVi: 'Những cột mốc tuổi thơ ba mẹ thường tạo sách nhất',
        ideasHeadingEn: 'Popular milestone stories parents create',
        ideas: [
          {
            titleVi: 'Con làm anh/chị lớn đón em bé mới',
            titleEn: 'Becoming a Proud Big Sibling',
            descVi: 'Giúp bé cảm nhận mình luôn được yêu thương và háo hức với vai trò mới.',
            descEn: 'Reassure your child of their special place while building excitement for the new baby.',
            img: '/assets/customer-preview/spread-01.jpg',
            worldId: 'floating-forest',
            styleId: 'colored-pencil',
          },
          {
            titleVi: 'Ngày đầu tiên con tự tin đến lớp',
            titleEn: 'My Brave First Day of Preschool',
            descVi: 'Làm quen lớp học, cô giáo mới, bạn bè mới và niềm vui lúc ba mẹ đón về chiều.',
            descEn: 'Walk gently through morning drop-off, making new friends, and joyful afternoon pickup.',
            img: '/style-previews/paper-cut.webp',
            worldId: 'dragon',
            styleId: 'paper-cut',
          },
          {
            titleVi: 'Chiến binh nhí dũng cảm đi khám nha sĩ',
            titleEn: 'A Brave Visit to the Dentist',
            descVi: 'Biến phòng khám thành chuyến phiêu lưu nhẹ nhàng bảo vệ những chiếc răng sáng bóng.',
            descEn: 'Turn an unfamiliar checkup into a playful mission keeping every tooth sparkling clean.',
            img: '/style-previews/rough-line-healing.webp',
            worldId: 'ocean',
            styleId: 'rough-line-healing',
          },
        ],
        closingTitleVi: 'Chuẩn bị một câu chuyện nhỏ cho cột mốc sắp tới của bé',
        closingTitleEn: 'Prepare a gentle story for their next milestone',
        closingDescVi:
          'Chỉ cần viết 2–3 dòng về tình huống bé sắp trải qua trong ô ý tưởng ở trang Tạo truyện.',
        closingDescEn:
          'Just jot down 2–3 lines about the upcoming milestone in Step 2 of our story studio.',
      }}
    />
  );
}
