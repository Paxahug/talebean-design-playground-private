# TaleBean — Tài Liệu Bàn Giao Giao Diện (Design Handoff)

> **Phạm vi bàn giao:** Phiên bản giao diện frontend độc lập (`React 19 + Vite 6 + TypeScript`), **không chứa backend, không chứa API key/secret, không chứa logic thanh toán thật**.
> **Ngôn ngữ thiết kế thương hiệu:** Midnight Navy (`#0b1026` / `#171b46`), Warm Gold (`#ffd16a` / `#f4d38a`), Paper Cream (`#fff9f0`), bộ font `Lora Variable` (serif tiêu đề) + `Plus Jakarta Sans` (sans nội dung), hỗ trợ song ngữ `VI / EN` và giữ nguyên toàn bộ `77` `data-tb-content-id` cùng `src/content/protected-boundaries.readonly.json`.

---

## 1. Các trang đã thiết kế

Toàn bộ định tuyến được khai báo trong `src/App.tsx` (qua `PlaygroundRouterProvider` — không dùng backend router):

| Đường dẫn | File trang | Vai trò & nội dung chính |
| :--- | :--- | :--- |
| `/` | `src/components/hybrid/HybridHome.tsx` | **Trang chủ**: Hero banner, Manifesto (`Tuổi thơ con trong từng trang sách`), dải ngang 3 cột chọn thế giới + tên bé + sách 3D (`#worlds`), bằng chứng nhân vật giống con (`LikenessProof`), sách mở 2 trang đôi (`OpenBookSpreadReader`), `Đọc cùng con` & `Từ trang giấy đến món quà`, `StyleExplorer` gọn nhẹ, quy trình 3 bước & chọn 2 phiên bản giá thật (`199.000đ` PDF / `499.000đ` Bìa cứng + PDF), bảo mật ảnh & 4 FAQ cốt lõi, khối kết đêm trăng cầm đèn lồng. |
| `/create` | `src/pages/CreatePage.tsx` | **Studio tạo sách cho bé**: Nhận trạng thái handoff từ Trang chủ / Kho truyện / StoryMotion (`sessionStorage`), hỗ trợ tạo nhân vật bằng tải ảnh thật hoặc mô tả nét đặc trưng, chọn thế giới/ý tưởng riêng, phong cách vẽ và xem trước cuốn sách cá nhân hóa. |
| `/stories` | `src/pages/StoriesPage.tsx` | **Kho Truyện — Thư viện đọc cùng bé**: Hero + lọc chủ đề/độ tuổi, đọc ngay mẫu truyện nổi bật, lưới sách minh họa, trải nghiệm mở sách đọc toàn màn hình (`StoryReaderModal`), gợi ý tạo sách riêng và lưu kệ gia đình (mô phỏng đăng nhập). |
| `/video` | `src/pages/VideoPage.tsx` | **StoryMotion (Video kể chuyện mua kèm sách)**: 1 trình phát video mẫu duy nhất (`StoryMotionPlayer`), 4 thẻ mẫu chuyển động, trải nghiệm quét QR đầu giường, chọn thử 3 chế độ giọng kể (Web Audio + Web Speech), giữ nét nhân vật 2 bước, 3 gói mua kèm sách (`+99.000đ`, `+199.000đ`, `+499.000đ`), 5 FAQ cốt lõi. |
| `/styles` | `src/pages/StylesPage.tsx` | **Phong cách vẽ**: Trưng bày và chọn thử các phong cách minh họa TaleBean. |
| `/the-book` | `src/pages/TheBookPage.tsx` | **Cuốn sách & Bảng giá**: Thông số in ấn khổ vuông `20 × 20 cm`, giấy bìa cứng, hộp quà và bảng giá phiên bản. |
| `/how-it-works` | `src/pages/HowItWorksPage.tsx` | **Cách hoạt động**: Quy trình tạo sách từng bước và cam kết bảo mật. |
| `/faq` | `src/pages/FaqPage.tsx` | **Câu hỏi thường gặp**: Danh sách đầy đủ giải đáp về sách, ảnh bé, vận chuyển và bản quyền. |
| `/shipping` | `src/pages/ShippingPage.tsx` | **Giao hàng & Đóng gói**: Thời gian in ấn, vận chuyển toàn quốc và quy cách hộp quà. |
| `/about`, `/about-us` | `src/pages/AboutPage.tsx` | **Về TaleBean**: Câu chuyện thương hiệu và triết lý sáng tạo. |
| `/blog` | `src/pages/BlogPage.tsx` | **Góc đọc cùng con**: Bài viết chia sẻ thói quen đọc truyện cùng bé. |
| `/contact` | `src/pages/ContactPage.tsx` | **Liên hệ**: Biểu mẫu liên hệ giao diện (chưa nối API gửi mail). |
| `/stories-for-education`, `/bedtime-stories`, `/stories-for-all`, `/social-stories` | `src/pages/ThemeStoryPages.tsx` | **Các trang chủ đề chuyên biệt**: Truyện giáo dục, truyện trước giờ ngủ, truyện hòa nhập và kỹ năng xã hội. |
| `/privacy-policy`, `/terms-of-service` | `src/pages/PrivacyPolicyPage.tsx`, `src/pages/TermsOfServicePage.tsx` | **Pháp lý**: Chính sách quyền riêng tư (xử lý ảnh trẻ em) và Điều khoản dịch vụ. |
| `/animation-playground` | `src/pages/AnimationPlaygroundPage.tsx` | **Trang thử nghiệm chuyển động nội bộ**: Bật/tắt từng hiệu ứng trong `MotionProvider` để đội dev kiểm tra. |

---

## 2. Các component chính

- **Khung giao diện & Điều hướng:**
  - `src/components/sky/JourneyHeader.tsx`: Thanh điều hướng cố định, chuyển đổi ngôn ngữ `VI/EN`, nút CTA `/create` và modal đăng nhập mô phỏng (lắng nghe sự kiện `tb:open-login`).
  - `src/components/SiteFooter.tsx`: Chân trang giữ nguyên ảnh nền đêm trăng cầm đèn lồng, tagline *"Một câu chuyện kể về con"* và hệ thống liên kết chính sách/điều hướng (đã bỏ dòng thông tin hộ kinh doanh theo yêu cầu).
  - `src/i18n/LanguageContext.tsx` & `src/adapters/router.tsx`: Quản lý ngôn ngữ song ngữ và client-side routing gọn nhẹ.
- **Nhóm component Trang chủ (`src/components/hybrid/`):**
  - `HybridHome.tsx` + `HomeWorldStrip.module.css`: Khối Hero, Manifesto và dải 3 cột chọn thế giới/tên bé/ý tưởng riêng đồng bộ trực tiếp sang `/create` qua `homeHandoff.ts`.
  - `PhysicalBook.tsx`: Mô hình sách bìa cứng 3D hiển thị đầy đủ bìa không cắt góc, cập nhật tên bé và chủ đề theo thời gian thực.
  - `OpenBookSpreadReader.tsx`: Sách bìa cứng mở 2 trang đôi thật, khung hoa văn vàng, nút lật `<` `>`, bộ đếm `Trang X / 4`, nút `Aa Cỡ chữ lớn` và khung ảnh toàn cảnh không bị cắt nhân vật.
  - `HomeKeepsakeBand.tsx`: Gồm `HomeKeepsakeShowcase` (`Đọc cùng con` với 3 dịp tặng + `Từ trang giấy đến món quà` với 3 tab tương tác `Bìa sách` / `Trang ruột` / `Lời đề tặng` tự chèn tên bé) và `HomeStepsAndEditions` (3 bước ngang + 2 thẻ phiên bản giá thật).
  - `LikenessShowcase.tsx`, `StyleExplorer.tsx`, `Commercial116.tsx`, `CharacterStep1.tsx`: Chứng minh độ giống nhân vật, chọn phong cách vẽ, cam kết bảo mật ảnh và bước tạo nhân vật.
- **Nhóm Kho Truyện (`src/components/stories/`):**
  - `storiesCatalog.ts`: Dữ liệu danh mục truyện mẫu và trang đôi đọc thử.
  - `StoryReaderModal.tsx`: Trình đọc sách toàn màn hình với lật trang, điều chỉnh cỡ chữ, nút lưu yêu thích và chuyển thẳng sang `/create`.
- **Nhóm StoryMotion (`src/components/video/`):**
  - `StoryMotionPlayer.tsx` & `storymotionAudio.ts`: Trình phát kịch bản video mẫu có phụ đề, thanh tiến độ và âm thanh nhạc ru / giọng đọc mô phỏng bằng Web Audio API + Web Speech API.
  - `src/components/motion/MotionCanvasStage.tsx`: Sân khấu hạt ánh sáng (đom đóm, tia nắng, bong bóng) chạy mượt trên `<canvas>`.

---

## 3. Các animation

Toàn bộ hiệu ứng được quản lý tập trung tại `src/motion/primitives.tsx` và `src/motion/motion.css` thông qua `MotionProvider`:

- **Tự động tôn trọng khả năng tiếp cận & hiệu năng:** Kiểm tra `prefers-reduced-motion: reduce` (tắt toàn bộ motion) và tự động tắt `gentleParallax` + `bookTilt` trên viewport `< 768px` (mobile).
- **9 hiệu ứng nền tảng (`MotionEffectId`):**
  1. `softReveal` — Hiện dần nhẹ nhàng khi khối xuất hiện.
  2. `fadeAndSlide` — Trượt lên kết hợp mờ dần cho tiêu đề và thẻ nội dung.
  3. `subtleFloating` — Dao động lơ lửng rất nhẹ cho vật thể trang trí.
  4. `ctaHover` — Nâng nhẹ nút CTA vàng khi di chuột.
  5. `starTwinkle` — Lấp lánh các ngôi sao nhỏ trên nền Midnight Navy.
  6. `gentleParallax` — Dịch chuyển chiều sâu biên độ giới hạn `[-16px, +16px]`.
  7. `bookTilt` — Nghiêng 3D nhẹ cho mô hình bìa sách trên desktop.
  8. `personalizedTitleTransition` — Chuyển mượt khi tên bé trên bìa sách thay đổi.
  9. `worldSelectionTransition` — Chuyển cảnh êm khi đổi thế giới câu chuyện.
- **Chuyển động chuyên biệt theo trang:**
  - Hiệu ứng Ken Burns (zoom/pan chậm) và chuyển cảnh trang trong `StoryMotionPlayer.tsx`.
  - Hạt sáng canvas nhẹ trong `MotionCanvasStage.tsx`.
  - Chuyển đổi trạng thái tab (`Bìa sách` / `Trang ruột` / `Lời đề tặng`) và lật trang trong `OpenBookSpreadReader.tsx` & `StoryReaderModal.tsx`.

---

## 4. Các thay đổi so với phiên bản ban đầu

1. **Tái cấu trúc toàn diện Trang chủ (`/`) theo luồng mua hàng 7 bước & bố cục 4 ảnh tham khảo:**
   - Đưa module `HomeManifesto` (*"Món quà chỉ thuộc về con — Tuổi thơ con trong từng trang sách."*) lên ngay sau Hero banner.
   - Thiết kế mới dải chọn thế giới 3 cột gọn trên nền Midnight Navy (`#worlds`): nhập tên bé + 4 nút thế giới (`Rừng`, `Đại dương`, `Vũ trụ`, `Rồng`) + `✨ Ý tưởng riêng` ở cột trái, sách bìa cứng 3D ở giữa, CTA vàng cá nhân hóa ở cột phải; xử lý dứt điểm lỗi tràn chồng sách và xung đột reset CSS nút bấm trong `hybrid.module.css`.
   - Nâng cấp khối đọc thử thành sách bìa cứng mở 2 trang đôi (`OpenBookSpreadReader`) hiển thị đầy đủ bìa và toàn cảnh nhân vật (không cắt phần dưới sách hay chú chó Milo).
   - Bổ sung 3 ảnh nghệ thuật mới cho các khối *"Đọc cùng con"*, *"Từ trang giấy đến món quà"* (kèm lời đề tặng chèn tên bé động), thanh 3 bước ngang *"Cách tạo sách"* và 2 thẻ giá thật *"Chọn phiên bản cho con"* (`199.000đ` PDF & `499.000đ` Bìa cứng + PDF); loại bỏ khối *"Vũ trụ TaleBean — Đang phát triển"*.
2. **Chân trang (`SiteFooter`):** Giữ lại ảnh nền đêm trăng cầm đèn lồng ở khối kết và xóa dòng *"Hộ Kinh Doanh Batina · TP. Hồ Chí Minh, Việt Nam"*.
3. **Nâng cấp Kho Truyện (`/stories`):** Chuyển từ danh sách 4 mẫu tĩnh sang thư viện đọc cùng bé 5 phần có bộ lọc, trình đọc toàn màn hình (`StoryReaderModal`) và nút dẫn tự nhiên sang `/create`; bỏ nhãn *"Bốn thế giới tưởng tượng"*.
4. **Tinh gọn StoryMotion (`/video`):** Loại bỏ hoàn toàn trình phát lặp lại, màn hình tiến độ giả lập 68% và thuật ngữ kỹ thuật/prototype; tập trung vào 1 trình phát duy nhất và 3 gói video mua kèm sách minh bạch.

---

## 5. Những dữ liệu đang dùng mock

- **Trạng thái phiên (`sessionStorage`):**
  - `tb_home_studio_handoff_v1` (truyền tên bé, thế giới, ý tưởng riêng từ `/` sang `/create`).
  - `tb116_playground_draft_v1` & `journeyStorageKey` (lưu nháp bước tạo sách trong trình duyệt).
  - `tb_storymotion_addon_v1` (lưu gói StoryMotion được chọn từ `/video`).
- **Nội dung & nhân vật mẫu:** Toàn bộ truyện đọc thử, tên bé mẫu (`Bé Bông`, `Sunny`, `Tina`, `Bé Mây`), hình minh họa bìa/trang đôi và bảng giá tĩnh trong `src/lib/hybrid-catalog.ts`, `src/content/marketing-content.ts`, `src/components/stories/storiesCatalog.ts`.
- **Âm thanh & video trên `/video`:** Không dùng file `.mp4` render thật; trình phát mô phỏng chuyển động bằng CSS + ảnh tĩnh và phát thử nhạc ru/giọng kể bằng `Web Audio API` + `window.speechSynthesis`.
- **Đăng nhập & sự kiện đo lường:** Modal đăng nhập trong `JourneyHeader.tsx` chỉ mô phỏng UI; `recordConversion116` (`src/shared/commercial116/conversionEvents116.ts`) chỉ ghi log phía client, không gửi về server.

---

## 6. Những chức năng cần backend thật

1. **Xác thực người dùng & Kệ sách gia đình:** Đăng nhập/đăng ký (Google/Email/OTP), lưu sách đã tạo, danh sách truyện yêu thích trên `/stories` và lịch sử đơn hàng.
2. **Tải ảnh bé & Quy trình tạo nhân vật AI:** Upload ảnh an toàn lên cloud storage riêng tư, pipeline sinh nhân vật đồng nhất qua từng trang, đồng thời thực thi chính sách tự động xóa ảnh gốc sau khi hoàn tất theo cam kết trên UI.
3. **Sinh sách hoàn chỉnh & Xuất bản in ấn:** Tạo nội dung truyện tiếng Việt theo tên/độ tuổi/ý tưởng riêng, xuất file PDF độ phân giải cao (`199.000đ`) và đẩy đơn in bìa cứng `20 × 20 cm` + đóng hộp quà (`499.000đ`) sang xưởng in & đơn vị vận chuyển.
4. **Thanh toán & Quản lý đơn hàng:** Tích hợp cổng thanh toán thật (VNPay / MoMo / chuyển khoản VietQR / Stripe), mã giảm giá, email xác nhận và theo dõi vận đơn.
5. **StoryMotion Video & QR đầu giường:** Render video thật từ bộ tranh của bé, lưu trữ file giọng đọc của ba mẹ (upload/ghi âm + trộn nhạc nền) và tạo đường link QR bảo mật riêng cho từng cuốn sách.
6. **Biểu mẫu liên hệ & Tracking thật:** Nối form `/contact` với hệ thống hỗ trợ/email và thay `recordConversion116` bằng analytics thật.

---

## 7. Những phần giao diện còn đang chỉnh sửa

- **Đồng bộ hiển thị gói StoryMotion tại bước tóm tắt `/create`:** Hiện `/video` đã lưu gói người dùng chọn vào `tb_storymotion_addon_v1`, đội kỹ thuật/UI cần nối hiển thị dòng phụ trội gói video này vào khung tóm tắt đơn hàng thật ở bước cuối `/create`.
- **Thay thế ảnh minh họa bằng ảnh chụp sản phẩm in thật:** Một số ảnh bìa hộp quà và khoảnh khắc đọc sách hiện đang dùng ảnh minh họa tạo sẵn (`Ảnh minh họa`); sau khi có ảnh chụp cuốn sách in bìa cứng và ảnh khách hàng đồng ý chia sẻ, chỉ cần thay asset tại `src/assets/images/` mà không phải sửa bố cục.
- **Dọn CSS legacy không còn dùng:** Trong `src/components/v7/v71.css` còn 1 quy tắc cũ `.v7-final` tham chiếu `/v71/hero_storybook_universe_1796797369252.jpg` (không sử dụng ở bất kỳ route hoạt động nào); giữ nguyên để không ảnh hưởng code cũ, đội kỹ thuật có thể gỡ thư mục `v7` khi tích hợp vào ứng dụng chính.

---

## Kết quả kiểm tra trước bàn giao

- **Build production (`tsc -b && vite build`):** Đạt (0 lỗi TypeScript, 0 lỗi bundler).
- **Import & Dependencies:** Đạt (0 gói thiếu, 0 đường dẫn import hỏng).
- **Hình ảnh & Đường dẫn điều hướng:** 100% ảnh trên các trang hoạt động hợp lệ; 100% đường dẫn `<Link>` khớp với các tuyến trong `src/App.tsx`.
- **Bảo mật & Quyền riêng tư:** 0 API key, 0 secret, 0 dữ liệu cá nhân thật trong mã nguồn; không có backend hay logic thanh toán.
- **Content IDs:** Bảo toàn nguyên vẹn `77` thuộc tính `data-tb-content-id` và file `src/content/protected-boundaries.readonly.json`.
- **Console errors:** Ứng dụng không phát sinh lỗi runtime (lỗi `Cannot set property fetch` ghi nhận trước đó đến từ tiện ích trình duyệt Chrome extension bên ngoài, không thuộc mã nguồn TaleBean).
