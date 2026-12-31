export type StoryThemeFilter = 'all' | 'fantasy' | 'warm' | 'bedtime';

export interface StoryReaderSpread {
  titleVi: string;
  titleEn: string;
  image: string;
  textVi: string;
  textEn: string;
  isCover?: boolean;
}

export interface StoryLibraryBook {
  id: string;
  worldId: 'space' | 'dragon' | 'floating-forest' | 'ocean';
  styleId?: string;
  categories: Array<Exclude<StoryThemeFilter, 'all'>>;
  coverSrc: string;
  titleVi: string;
  titleEn: string;
  synopsisVi: string;
  synopsisEn: string;
  metaVi: string;
  metaEn: string;
  spreads: StoryReaderSpread[];
}

export const STORY_THEME_FILTERS: Array<{
  id: StoryThemeFilter;
  labelVi: string;
  labelEn: string;
}> = [
  { id: 'all', labelVi: 'Tất cả', labelEn: 'All stories' },
  { id: 'fantasy', labelVi: 'Phiêu lưu kỳ ảo', labelEn: 'Fantasy adventures' },
  { id: 'warm', labelVi: 'Đời thường ấm áp', labelEn: 'Warm everyday' },
  { id: 'bedtime', labelVi: 'Đọc trước giờ ngủ', labelEn: 'Bedtime reads' },
];

export const STORY_LIBRARY_BOOKS: StoryLibraryBook[] = [
  {
    id: 'be-bong',
    worldId: 'floating-forest',
    styleId: 'soft-watercolor',
    categories: ['warm', 'bedtime'],
    coverSrc: '/assets/customer-preview/cover-1.jpg',
    titleVi: 'Bé Bông và cún Milo tìm nắng mai',
    titleEn: 'Be Bong and Milo Follow the Morning Sun',
    synopsisVi:
      'Một buổi sáng dịu dàng cùng chú cún nhỏ men theo con đường ngập ánh đèn lồng, nơi từng khoảnh khắc quen thuộc hóa thành điều kỳ diệu.',
    synopsisEn:
      'A tender morning stroll with a little puppy along a lantern-lit path where familiar everyday moments turn quietly magical.',
    metaVi: '3–6 tuổi · ~4 phút đọc · Đời thường ấm áp',
    metaEn: 'Ages 3–6 · ~4 min read · Warm everyday',
    spreads: [
      {
        titleVi: 'Bìa sách · Bé Bông và cún Milo tìm nắng mai',
        titleEn: 'Cover · Be Bong and Milo Follow the Morning Sun',
        image: '/assets/customer-preview/cover-1.jpg',
        textVi:
          'Bông mở cuốn sách nhỏ trước giờ đi ngủ, gọi chú cún Milo lại gần và lắng nghe tiếng gió thì thầm từ khu rừng sáng đèn.',
        textEn:
          'Bong opens a glowing little storybook at bedtime, calls Milo close, and listens to the gentle breeze whispering from the lantern woods.',
        isCover: true,
      },
      {
        titleVi: 'Trang đôi 1 · Bước chân đầu tiên ra khu vườn sớm',
        titleEn: 'Spread 1 · First Footsteps Into the Garden',
        image: '/assets/customer-preview/spread-01.jpg',
        textVi:
          'Dưới nắng sớm dịu mắt, Bông và Milo băng qua thảm cỏ mềm đầy hoa dại — mỗi bước chân nhỏ đều vang lên tiếng cười trong trẻo.',
        textEn:
          'Under soft morning light, Bong and Milo cross a dewy meadow of wildflowers—every small step filled with bright laughter.',
      },
      {
        titleVi: 'Trang đôi 2 · Gặp gỡ người bạn nhỏ dọc đường',
        titleEn: 'Spread 2 · Meeting a Little Friend Along the Way',
        image: '/assets/customer-preview/spread-13.jpg',
        textVi:
          'Bông mỉm cười vẫy tay chào người bạn đồng hành mới, rồi cả hai cùng lần theo con đường rợp bóng cây để tìm tia nắng ấm nhất.',
        textEn:
          'Bong smiles and waves to a new woodland companion, and together they follow the shaded path in search of the warmest sunbeam.',
      },
      {
        titleVi: 'Trang đôi 3 · Lời chúc ngủ ngon ấm áp',
        titleEn: 'Spread 3 · A Warm Goodnight Whisper',
        image: '/assets/customer-preview/spread-21.jpg',
        textVi:
          'Khi bầu trời dần ngả màu chiều êm, Bông mang nắng ấm về nhà để cả gia đình ôm nhau thật chặt và chìm vào giấc mơ ngọt ngào.',
        textEn:
          'As twilight softens the sky, Bong brings that quiet warmth home for one last family hug and peaceful dreams.',
      },
    ],
  },
  {
    id: 'space',
    worldId: 'space',
    categories: ['fantasy', 'bedtime'],
    coverSrc: '/assets/hybrid-covers/tina-space-800.webp',
    titleVi: 'Tina và hành tinh bị lãng quên',
    titleEn: 'Tina and the Forgotten Planet',
    synopsisVi:
      'Bước lên phi thuyền nhỏ giữa bầu trời sao lấp lánh, bé khám phá rằng ngôi sao sáng nhất luôn mang điều ước dịu dàng của gia đình.',
    synopsisEn:
      'Aboard a cozy starship drifting through stardust, your child discovers the brightest stars hold every tender family wish.',
    metaVi: '4–8 tuổi · ~5 phút đọc · Khám phá vũ trụ',
    metaEn: 'Ages 4–8 · ~5 min read · Space discovery',
    spreads: [
      {
        titleVi: 'Bìa sách · Tina và hành tinh bị lãng quên',
        titleEn: 'Cover · Tina and the Forgotten Planet',
        image: '/assets/hybrid-covers/tina-space-800.webp',
        textVi:
          'Khi bầu trời đêm bắt đầu lấp lánh, Tina mở nắp phi thuyền nhỏ và lắng nghe lời mời dịu dàng từ dải Ngân Hà xa xôi.',
        textEn:
          'As the evening sky begins to shimmer, Tina opens the hatch of her little starship and hears the distant Milky Way calling.',
        isCover: true,
      },
      {
        titleVi: 'Trang đôi 1 · Khởi hành giữa dải ngân hà',
        titleEn: 'Spread 1 · Liftoff Through Stardust',
        image: '/assets/hybrid-covers/space-800.webp',
        textVi:
          'Những đám mây bụi sao cuộn tròn quanh cửa kính, mang theo tiếng cười giòn tan và niềm tò mò của nhà thám hiểm nhí.',
        textEn:
          'Ribbons of golden stardust swirl outside the window, carrying the joyful laughter and curiosity of our little explorer.',
      },
      {
        titleVi: 'Trang đôi 2 · Ngọn đèn nhỏ trên hành tinh trăng',
        titleEn: 'Spread 2 · Lantern on the Moon Planet',
        image: '/style-previews/cinematic-3d.webp',
        textVi:
          'Dưới ánh đèn ấm áp, Tina nhận ra hành tinh yên lặng kia vẫn luôn chờ một bàn tay nhỏ đến thắp lại ánh sáng của niềm vui.',
        textEn:
          'By warm lantern light, Tina discovers the quiet planet had been waiting for a gentle hand to rekindle its joyful glow.',
      },
      {
        titleVi: 'Trang đôi 3 · Mang ánh sao về phòng ngủ',
        titleEn: 'Spread 3 · Bringing Starlight Home',
        image: '/v71/consistency-scene-02.webp',
        textVi:
          'Phi thuyền nhẹ nhàng hạ cánh bên khung cửa sổ quen thuộc, khép lại chuyến phiêu lưu bằng một giấc ngủ thật ngon.',
        textEn:
          'The starship drifts gently back to the bedroom window, tucking the night away with a peaceful dream.',
      },
    ],
  },
  {
    id: 'dragon',
    worldId: 'dragon',
    categories: ['fantasy', 'bedtime'],
    coverSrc: '/assets/hybrid-covers/tina-dragon-800.webp',
    titleVi: 'Tina và chú rồng canh mây',
    titleEn: 'Tina and the Cloud-Keeper Dragon',
    synopsisVi:
      'Trên đỉnh đồi mây bồng bềnh, bé làm bạn với chú rồng ngọc bích nhút nhát và cùng nhau học bài học dịu dàng về lòng dũng cảm.',
    synopsisEn:
      'High above drifting cloud hills, your child befriends a shy emerald dragon and shares a gentle lesson in everyday courage.',
    metaVi: '4–7 tuổi · ~5 phút đọc · Lòng dũng cảm',
    metaEn: 'Ages 4–7 · ~5 min read · Gentle courage',
    spreads: [
      {
        titleVi: 'Bìa sách · Tina và chú rồng canh mây',
        titleEn: 'Cover · Tina and the Cloud-Keeper Dragon',
        image: '/assets/hybrid-covers/tina-dragon-800.webp',
        textVi:
          'Trên đỉnh đồi mây bồng bềnh, Tina gặp một chú rồng nhỏ màu ngọc bích đang e dè tập vỗ đôi cánh đầu tiên.',
        textEn:
          'High above the drifting cloud hills, Tina meets a shy emerald baby dragon learning to lift its wings for the very first time.',
        isCover: true,
      },
      {
        titleVi: 'Trang đôi 1 · Cưỡi gió qua thung lũng mây',
        titleEn: 'Spread 1 · Gliding Across Cloud Valley',
        image: '/assets/hybrid-covers/dragon-800.webp',
        textVi:
          'Chú rồng mây khẽ nghiêng cánh đón Tina bay qua những tầng mây ánh vàng ấm áp của buổi chiều tà.',
        textEn:
          'The cloud dragon tilts its soft wings and carries Tina above sun-warmed valleys of drifting evening mist.',
      },
      {
        titleVi: 'Trang đôi 2 · Bài học về lòng dũng cảm',
        titleEn: 'Spread 2 · A Gentle Lesson in Courage',
        image: '/style-previews/classic-fairytale.webp',
        textVi:
          'Tina thì thầm cổ vũ người bạn nhỏ: chỉ cần bước từng bước chậm rãi, bầu trời rộng lớn sẽ luôn nâng đỡ mình.',
        textEn:
          'Tina whispers encouragement to her little friend: one steady breath at a time, and the wide sky will always lift you.',
      },
      {
        titleVi: 'Trang đôi 3 · Lời hẹn ngày mai gặp lại',
        titleEn: 'Spread 3 · Until Tomorrow’s Breeze',
        image: '/v71/consistency-scene-01.webp',
        textVi:
          'Trước khi mặt trời khuất bóng, hai người bạn vẫy tay hẹn nhau ở giấc mơ mây trắng bình yên đêm nay.',
        textEn:
          'As dusk settles softly, the two friends wave goodnight and promise to meet again on the white clouds tonight.',
      },
    ],
  },
  {
    id: 'floating-forest',
    worldId: 'floating-forest',
    categories: ['fantasy', 'warm'],
    coverSrc: '/assets/hybrid-covers/tina-forest-800.webp',
    titleVi: 'Tina và khu rừng đảo bay',
    titleEn: 'Tina and the Floating Forest',
    synopsisVi:
      'Giữa những hòn đảo xanh lơ lửng trên tầng mây, hàng trăm chiếc đèn lồng đom đóm dẫn bé tìm thấy kho báu của tình bạn và lòng tốt.',
    synopsisEn:
      'Among emerald islands drifting in the sky, glowing firefly lanterns guide your child to the quiet treasure of friendship and kindness.',
    metaVi: '4–7 tuổi · ~5 phút đọc · Tình bạn & lòng tốt',
    metaEn: 'Ages 4–7 · ~5 min read · Friendship & kindness',
    spreads: [
      {
        titleVi: 'Bìa sách · Tina và khu rừng đảo bay',
        titleEn: 'Cover · Tina and the Floating Forest',
        image: '/assets/hybrid-covers/tina-forest-800.webp',
        textVi:
          'Giữa những hòn đảo xanh lơ lửng trên tầng mây, hàng trăm chiếc đèn lồng đom đóm bừng sáng đón bước chân Tina.',
        textEn:
          'Among emerald islands floating above the clouds, glowing firefly lanterns light a welcoming secret pathway for Tina.',
        isCover: true,
      },
      {
        titleVi: 'Trang đôi 1 · Lối đi ánh đèn lồng',
        titleEn: 'Spread 1 · The Lantern Canopy',
        image: '/assets/hybrid-covers/forest-800.webp',
        textVi:
          'Mỗi tán cây biết hát một giai điệu êm dịu, dẫn Tina bước qua chiếc cầu gỗ nối liền những ngọn đồi xanh mát.',
        textEn:
          'Every whispering tree hums a gentle melody, guiding Tina across wooden sky-bridges between floating green hills.',
      },
      {
        titleVi: 'Trang đôi 2 · Những người bạn của khu rừng',
        titleEn: 'Spread 2 · Friends of the Woodland',
        image: '/style-previews/green-forest.webp',
        textVi:
          'Chú sóc nhỏ và đàn bướm phát sáng cùng Tina tìm thấy chiếc chìa khóa mở ra kho báu ấm áp của lòng tốt.',
        textEn:
          'A curious squirrel and glowing butterflies join Tina to unlock the quiet, lasting treasure of kindness.',
      },
      {
        titleVi: 'Trang đôi 3 · Góc đọc sách bình yên',
        titleEn: 'Spread 3 · A Quiet Reading Nook',
        image: '/v71/consistency-scene-03.webp',
        textVi:
          'Khu rừng đảo bay khẽ ru nhẹ trong gió, gửi lại cho Tina niềm vui trong trẻo để kể ba mẹ nghe sáng mai.',
        textEn:
          'The floating forest sways softly in the evening breeze, leaving Tina with bright wonders to share at breakfast.',
      },
    ],
  },
  {
    id: 'ocean',
    worldId: 'ocean',
    categories: ['fantasy', 'bedtime'],
    coverSrc: '/assets/hybrid-covers/tina-ocean-800.webp',
    titleVi: 'Tina và vương quốc san hô phát sáng',
    titleEn: 'Tina and the Glowing Coral Kingdom',
    synopsisVi:
      'Theo tiếng hát từ chiếc vỏ ốc ngọc trai, bé lặn vào khu vườn san hô dịu êm để lắng nghe khúc ca sẻ chia của biển cả.',
    synopsisEn:
      'Following the lullaby of a pearl shell, your child dives into a calm coral garden to hear the ocean’s song of sharing.',
    metaVi: '3–7 tuổi · ~5 phút đọc · Sẻ chia & dịu êm',
    metaEn: 'Ages 3–7 · ~5 min read · Sharing & calm',
    spreads: [
      {
        titleVi: 'Bìa sách · Tina và vương quốc san hô phát sáng',
        titleEn: 'Cover · Tina and the Glowing Coral Kingdom',
        image: '/assets/hybrid-covers/tina-ocean-800.webp',
        textVi:
          'Theo tiếng hát từ chiếc vỏ ốc ngọc trai, Tina lặn xuống khu vườn san hô rực rỡ sắc màu dưới lòng biển êm.',
        textEn:
          'Following the song of a pearl shell, Tina dives gently into a luminous coral garden beneath calm blue waves.',
        isCover: true,
      },
      {
        titleVi: 'Trang đôi 1 · Vòng tròn cá nhỏ rạng rỡ',
        titleEn: 'Spread 1 · Swirling Reef Friends',
        image: '/assets/hybrid-covers/ocean-800.webp',
        textVi:
          'Đàn cá sắc màu uốn lượn quanh Tina như dải lụa mềm, mở lối đến cung điện ngọc trai lấp lánh ánh sáng dịu dàng.',
        textEn:
          'Playful reef fish ribbon around Tina like bright silk, guiding her toward the shimmering pearl pavilion.',
      },
      {
        titleVi: 'Trang đôi 2 · Lắng nghe nhịp thở đại dương',
        titleEn: 'Spread 2 · Listening to the Ocean Song',
        image: '/style-previews/soft-watercolor.webp',
        textVi:
          'Từng gợn sóng màu nước dịu nhẹ kể cho Tina nghe câu chuyện về tình bạn và sự sẻ chia giữa muôn loài.',
        textEn:
          'Soft watercolor tides share a soothing tale of friendship and gentle care for every creature.',
      },
      {
        titleVi: 'Trang đôi 3 · Ánh sáng dịu dàng trở về bờ',
        titleEn: 'Spread 3 · Drifting Back to Shore',
        image: '/assets/customer-preview/spread-15.jpg',
        textVi:
          'Một vỏ ốc nhỏ phát sáng nằm gọn trong lòng bàn tay, nhắc Tina nhớ mãi chuyến du ngoạn kỳ diệu trước giờ ngủ.',
        textEn:
          'A tiny glowing seashell rests safely in Tina’s hand—a gentle keepsake from an unforgettable bedtime voyage.',
      },
    ],
  },
];
