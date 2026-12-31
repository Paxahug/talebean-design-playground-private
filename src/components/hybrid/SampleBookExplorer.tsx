'use client';
import { useEffect, useRef, useState } from 'react';
import { Link } from '@/adapters/router';
import { fantasyWorlds } from '@/lib/hybrid-catalog';
import { enterJourney } from '@/lib/customer-entry';
import { ExcerptReader, type ReaderSpread } from '@/app/trial-v2/trial-book';
import { useLanguage } from '@/i18n/LanguageContext';
import { getWorldText } from '@/i18n/catalogTranslations';
import { prepareCreateEntry } from './homeHandoff';
import s from './hybrid.module.css';

const SAMPLE_COVER_URLS = [
  '/assets/customer-preview/cover-1.jpg',
  '/assets/hybrid-covers/tina-space-800.webp',
  '/assets/hybrid-covers/tina-dragon-800.webp',
  '/assets/hybrid-covers/tina-forest-800.webp',
  '/assets/hybrid-covers/tina-ocean-800.webp',
];

const TINA_BOOK_SPREADS: Record<string, ReaderSpread[]> = {
  space: [
    {
      titleVi: 'Bìa sách · Tina và con tàu hái sao',
      titleEn: 'Cover · Tina and the Star-Catching Rocket',
      image: '/assets/hybrid-covers/tina-space-800.webp',
      textVi: 'Khi bầu trời đêm bắt đầu lấp lánh, Tina mở nắp phi thuyền nhỏ và lắng nghe lời mời từ dải Ngân Hà.',
      textEn: 'As the evening sky begins to shimmer, Tina opens the hatch of her little starship and hears the Milky Way calling.',
      isCover: true,
    },
    {
      titleVi: 'Trang đôi 1 · Khởi hành giữa dải ngân hà',
      titleEn: 'Spread 1 · Liftoff Through Stardust',
      image: '/assets/hybrid-covers/space-800.webp',
      textVi: 'Những đám mây bụi sao cuộn tròn quanh cửa kính, mang theo tiếng cười giòn tan của nhà thám hiểm nhí.',
      textEn: 'Ribbons of golden stardust swirl outside the window, carrying the joyful laughter of our little explorer.',
    },
    {
      titleVi: 'Trang đôi 2 · Ngọn đèn nhỏ trên hành tinh trăng',
      titleEn: 'Spread 2 · Lantern on the Moon Planet',
      image: '/style-previews/cinematic-3d.webp',
      textVi: 'Dưới ánh đèn ấm áp, Tina khám phá rằng mỗi ngôi sao sáng nhất đều lưu giữ một điều ước dịu dàng của gia đình.',
      textEn: 'By warm lantern light, Tina discovers that the brightest stars hold every tender wish whispered at home.',
    },
    {
      titleVi: 'Trang đôi 3 · Mang ánh sao về phòng ngủ',
      titleEn: 'Spread 3 · Bringing Starlight Home',
      image: '/v71/consistency-scene-02.webp',
      textVi: 'Phi thuyền nhẹ nhàng hạ cánh bên khung cửa sổ quen thuộc, khép lại chuyến phiêu lưu bằng một giấc ngủ thật ngon.',
      textEn: 'The starship drifts gently back to the bedroom window, tucking the night away with a peaceful dream.',
    },
  ],
  dragon: [
    {
      titleVi: 'Bìa sách · Tina và chú rồng mây dịu dàng',
      titleEn: 'Cover · Tina and the Gentle Cloud Dragon',
      image: '/assets/hybrid-covers/tina-dragon-800.webp',
      textVi: 'Trên đỉnh đồi mây bồng bềnh, Tina gặp một chú rồng nhỏ màu ngọc bích đang tập vỗ đôi cánh đầu tiên.',
      textEn: 'High above the drifting cloud hills, Tina meets a shy emerald baby dragon learning to lift its wings.',
      isCover: true,
    },
    {
      titleVi: 'Trang đôi 1 · Cưỡi gió qua thung lũng mây',
      titleEn: 'Spread 1 · Gliding Across Cloud Valley',
      image: '/assets/hybrid-covers/dragon-800.webp',
      textVi: 'Chú rồng mây khẽ nghiêng cánh đón Tina bay qua những tầng mây ánh vàng ấm áp của buổi chiều tà.',
      textEn: 'The cloud dragon tilts its soft wings and carries Tina above sun-warmed valleys of drifting mist.',
    },
    {
      titleVi: 'Trang đôi 2 · Bài học về lòng dũng cảm',
      titleEn: 'Spread 2 · A Gentle Lesson in Courage',
      image: '/style-previews/classic-fairytale.webp',
      textVi: 'Tina thì thầm cổ vũ người bạn nhỏ: chỉ cần bước từng bước chậm rãi, bầu trời rộng lớn sẽ luôn nâng đỡ.',
      textEn: 'Tina whispers encouragement to her little friend: one steady breath at a time, and the wide sky will always lift you.',
    },
    {
      titleVi: 'Trang đôi 3 · Lời hẹn ngày mai gặp lại',
      titleEn: 'Spread 3 · Until Tomorrow’s Breeze',
      image: '/v71/consistency-scene-01.webp',
      textVi: 'Trước khi mặt trời khuất bóng, hai người bạn vẫy tay hẹn nhau ở giấc mơ mây trắng đêm nay.',
      textEn: 'As dusk settles softly, the two friends wave goodnight and promise to meet again on the clouds.',
    },
  ],
  'floating-forest': [
    {
      titleVi: 'Bìa sách · Tina ở khu rừng đảo bay',
      titleEn: 'Cover · Tina and the Floating Forest',
      image: '/assets/hybrid-covers/tina-forest-800.webp',
      textVi: 'Giữa những hòn đảo xanh lơ lửng trên tầng mây, hàng trăm chiếc đèn lồng đom đóm bừng sáng đón Tina.',
      textEn: 'Among emerald islands floating above the clouds, glowing firefly lanterns light a secret pathway for Tina.',
      isCover: true,
    },
    {
      titleVi: 'Trang đôi 1 · Lối đi ánh đèn lồng',
      titleEn: 'Spread 1 · The Lantern Canopy',
      image: '/assets/hybrid-covers/forest-800.webp',
      textVi: 'Mỗi tán cây biết hát một giai điệu êm dịu, dẫn Tina bước qua chiếc cầu gỗ nối liền những ngọn đồi xanh.',
      textEn: 'Every whispering tree hums a gentle melody, guiding Tina across wooden sky-bridges between floating hills.',
    },
    {
      titleVi: 'Trang đôi 2 · Những người bạn của khu rừng',
      titleEn: 'Spread 2 · Friends of the Woodland',
      image: '/style-previews/green-forest.webp',
      textVi: 'Chú sóc nhỏ và đàn bướm phát sáng cùng Tina tìm thấy chiếc chìa khóa mở ra kho báu của lòng tốt.',
      textEn: 'A curious squirrel and glowing butterflies join Tina to unlock the quiet treasure of kindness.',
    },
    {
      titleVi: 'Trang đôi 3 · Góc đọc sách bình yên',
      titleEn: 'Spread 3 · A Quiet Reading Nook',
      image: '/v71/consistency-scene-03.webp',
      textVi: 'Khu rừng đảo bay khẽ ru nhẹ trong gió, gửi lại cho Tina niềm vui trong trẻo để kể ba mẹ nghe sáng mai.',
      textEn: 'The floating forest sways softly in the evening breeze, leaving Tina with new wonders to share at breakfast.',
    },
  ],
  ocean: [
    {
      titleVi: 'Bìa sách · Tina và vương quốc san hô phát sáng',
      titleEn: 'Cover · Tina and the Glowing Coral Kingdom',
      image: '/assets/hybrid-covers/tina-ocean-800.webp',
      textVi: 'Theo tiếng hát từ chiếc vỏ ốc ngọc trai, Tina lặn xuống khu vườn san hô rực rỡ sắc màu dưới lòng biển êm.',
      textEn: 'Following the song of a pearl shell, Tina dives gently into a luminous coral garden beneath calm blue waves.',
      isCover: true,
    },
    {
      titleVi: 'Trang đôi 1 · Vòng tròn cá nhỏ rạng rỡ',
      titleEn: 'Spread 1 · Swirling Reef Friends',
      image: '/assets/hybrid-covers/ocean-800.webp',
      textVi: 'Đàn cá sắc màu uốn lượn quanh Tina như dải lụa mềm, mở lối đến cung điện ngọc trai lấp lánh.',
      textEn: 'Playful reef fish ribbon around Tina like bright silk, guiding her toward the shimmering pearl pavilion.',
      oceanCrop: true,
    },
    {
      titleVi: 'Trang đôi 2 · Lắng nghe nhịp thở đại dương',
      titleEn: 'Spread 2 · Listening to the Ocean Song',
      image: '/style-previews/soft-watercolor.webp',
      textVi: 'Từng gợn sóng màu nước dịu nhẹ kể cho Tina nghe câu chuyện về tình bạn và sự sẻ chia giữa muôn loài.',
      textEn: 'Soft watercolor tides share a soothing tale of friendship and gentle care for every creature.',
    },
    {
      titleVi: 'Trang đôi 3 · Ánh sáng dịu dàng trở về bờ',
      titleEn: 'Spread 3 · Drifting Back to Shore',
      image: '/assets/customer-preview/spread-15.jpg',
      textVi: 'Một vỏ ốc nhỏ phát sáng nằm gọn trong lòng bàn tay, nhắc Tina nhớ mãi chuyến du ngoạn kỳ diệu này.',
      textEn: 'A tiny glowing seashell rests safely in Tina’s hand—a keepsake from an unforgettable voyage.',
    },
  ],
};

export function SampleBookExplorer({
  page: controlledPage,
  onPageChange,
  homepage = false,
  childName,
}: {
  page?: number;
  onPageChange?: (page: number) => void;
  homepage?: boolean;
  childName?: string;
} = {}) {
  const { lang, t } = useLanguage();
  const [book, setBook] = useState(homepage ? 'be-bong' : 'be-bong');
  const [localPage, setLocalPage] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const page = controlledPage ?? localPage;
  const setPage = onPageChange ?? setLocalPage;

  // Preload all 5 book covers on mount so switching tabs never flashes the previous cover
  useEffect(() => {
    const preloaded: HTMLImageElement[] = SAMPLE_COVER_URLS.map(src => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      return img;
    });
    return () => {
      preloaded.length = 0;
    };
  }, []);

  const allTabIds = ['be-bong', ...fantasyWorlds.map(w => w.id)];
  const activeWorld = fantasyWorlds.find(w => w.id === book);
  const activeSpreads = activeWorld ? TINA_BOOK_SPREADS[activeWorld.id] : undefined;
  const cleanChildName = childName?.trim();

  function selectBook(nextBook: string) {
    setBook(nextBook);
    setPage(0);
  }

  function handleTabKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % allTabIds.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + allTabIds.length) % allTabIds.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = allTabIds.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      selectBook(allTabIds[nextIdx]);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  function handleStartWorld(worldId: string) {
    prepareCreateEntry(
      {
        world: worldId,
        ...(cleanChildName ? { preferredName: cleanChildName } : {}),
      },
      { clearCustomIdea: true, resetCustomTitle: true }
    );
    enterJourney(
      {
        world: worldId,
        ...(cleanChildName ? { preferredName: cleanChildName } : {}),
      },
      { theme: true }
    );
  }

  const activeTabId = `sample-book-tab-${book}`;

  return (
    <div className={s.sampleExplorer}>
      <div
        className={s.readerTabs}
        role="tablist"
        aria-label={t('Chọn sách mẫu để lật xem', 'Choose a sample book to flip through')}
      >
        <button
          ref={el => {
            tabRefs.current[0] = el;
          }}
          id="sample-book-tab-be-bong"
          type="button"
          role="tab"
          aria-selected={book === 'be-bong'}
          aria-controls="sample-book-tabpanel"
          tabIndex={book === 'be-bong' ? 0 : -1}
          onClick={() => selectBook('be-bong')}
          onKeyDown={e => handleTabKeyDown(e, 0)}
        >
          {t('Bé Bông', 'Be Bong')}
        </button>
        {fantasyWorlds.map((w, i) => {
          const wText = getWorldText(w, lang);
          const isSelected = book === w.id;
          const tabIndexPos = i + 1;
          return (
            <button
              key={w.id}
              ref={el => {
                tabRefs.current[tabIndexPos] = el;
              }}
              id={`sample-book-tab-${w.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="sample-book-tabpanel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectBook(w.id)}
              onKeyDown={e => handleTabKeyDown(e, tabIndexPos)}
            >
              Tina · {wText.label}
            </button>
          );
        })}
      </div>

      <div
        id="sample-book-tabpanel"
        role="tabpanel"
        aria-labelledby={activeTabId}
      >
        <ExcerptReader
          page={page}
          setPage={setPage}
          name="Bông"
          spreads={activeSpreads}
          footerAction={
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
              <button
                type="button"
                className={s.gold}
                onClick={() => handleStartWorld(activeWorld?.id ?? 'floating-forest')}
              >
                {cleanChildName
                  ? t(
                      `Tạo câu chuyện này cho ${cleanChildName}`,
                      `Create this story for ${cleanChildName}`
                    )
                  : t('Tạo câu chuyện ở thế giới này', 'Create a story in this world')}
              </button>
              <Link
                href="/stories"
                style={{
                  color: '#171b46',
                  fontWeight: 600,
                  fontSize: 14,
                  textDecoration: 'underline',
                  textUnderlineOffset: 4,
                }}
              >
                {t('Xem trọn kho truyện mẫu', 'Browse full story library')}
              </Link>
            </div>
          }
        />
      </div>
    </div>
  );
}
