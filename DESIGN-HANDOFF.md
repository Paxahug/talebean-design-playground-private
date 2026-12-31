# TaleBean — Tài Liệu Bàn Giao Giao Diện (Design Handoff)

> **Phạm vi bàn giao:** Phiên bản giao diện frontend độc lập (`React 19 + Vite 6 + TypeScript`), **không chứa backend, không chứa API key/secret, không chứa logic thanh toán thật**.
> **Ngôn ngữ thiết kế thương hiệu:** Midnight Navy (`#0b1026` / `#171b46`), Warm Gold (`#ffd16a` / `#f4d38a`), Paper Cream (`#fff9f0`), bộ font `Lora Variable` (serif tiêu đề) + `Plus Jakarta Sans` (sans nội dung), hỗ trợ song ngữ `VI / EN` và giữ nguyên toàn bộ `77` `data-tb-content-id` cùng `src/content/protected-boundaries.readonly.json`.

---

## 1. Các trang đã thiết kế

Toàn bộ định tuyến được khai báo trong `src/App.tsx` (qua `PlaygroundRouterProvider` — không dùng backend router):

| Đường dẫn | File trang | Vai trò & nội dung chính |
| :--- | :--- | :--- |
| `/` | `src/components/hybrid/HybridHome.tsx` | **Trang chủ (14 bước mạch cảm xúc):** 1. Hero (`#hero`) → 2. Bằng chứng nhân vật giống con (`LikenessProof`) → 3. Sách mở 2 trang đôi (`#sample-reader`) → 4. Chọn thế giới & tên bé (`#worlds`) → 5. Quy trình 3 bước (`HomeStepsSection`) → 6. Khám phá phong cách vẽ (`#styles`) → 7. Khoảnh khắc đọc cùng con + liên kết nhẹ StoryMotion (`HomeReadTogetherSection`) → 8. Manifesto cảm xúc (`#manifesto` đặt ngay trước giá trị kỷ vật & bảng giá) → 9. Từ trang giấy đến món quà (`HomeGiftValueSection`) → 10. Hai phiên bản giá thật (`HomeEditionsSection`: `199.000đ` PDF / `499.000đ` Bìa cứng + PDF) → 11. Cam kết riêng tư & chất lượng (`CommercialTrust116`) → 12. 4 FAQ cốt lõi (`#faq`) → 13. CTA kết đêm trăng → 14. Footer. |
| `/create` | `src/pages/CreatePage.tsx` | **Studio tạo sách 4 bước cho bé:** Nhận & đồng bộ handoff từ Trang chủ / Kho truyện / StoryMotion (`sessionStorage`), Bước 1 tách bạch tải ảnh bé vs mô tả bằng từ ngữ (có liên kết `/privacy-policy`, checkbox chưa tick sẵn, gợi ý mềm khi chưa tải ảnh), Bước 2 tách rõ **Nguồn câu chuyện** (4 lựa chọn trung thực: TaleBean sáng tác / Giữ nguyên / Trau chuốt / Kỷ niệm gia đình), Live Preview bìa hỗ trợ ý tưởng riêng + fallback ảnh an toàn, thanh thao tác di động gọn gàng (`Xem trước sách` + `Tiếp tục`) chừa safe-area. |
| `/stories` | `src/pages/StoriesPage.tsx` | **Kho Truyện — Thư viện đọc cùng bé:** Header nền tối đồng bộ Hero Midnight Navy, bộ lọc chủ đề/độ tuổi, đọc ngay mẫu nổi bật, lưới sách minh họa, trình đọc toàn màn hình (`StoryReaderModal` hỗ trợ vuốt ngang di động, bật/tắt `Aa` cỡ chữ lớn, khung `2:1 contain` không cắt tranh toàn cảnh Bé Bông + Milo, lưu & khôi phục focus khi mở/đóng modal). |
| `/video` | `src/pages/VideoPage.tsx` | **StoryMotion (Video kể chuyện mua kèm sách):** 1 trình phát video mẫu duy nhất (`StoryMotionPlayer`), 4 thẻ mẫu chuyển động, trải nghiệm quét QR đầu giường (định vị rõ là quà tặng kèm trong sách), chọn thử 3 chế độ giọng kể (Web Audio + Web Speech), giữ nét nhân vật 2 bước, 3 gói mua kèm sách (`+99.000đ`, `+199.000đ`, `+499.000đ`), 5 FAQ cốt lõi. |
| `/styles` | `src/pages/StylesPage.tsx` | **Phong cách vẽ:** Hero chia 2 cột cân bằng trên desktop (cột trái chữ + cột phải lưới collage 2×2 các tranh minh họa sẵn có) và trình chọn thử 15 phong cách minh họa TaleBean. |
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

1. **Tái cấu trúc & hoàn thiện Trang chủ (`/`) theo luồng 14 bước thống nhất:**
   - Sắp xếp lại thứ tự để đạt cao trào cảm xúc tự nhiên: Hero → Bằng chứng giống con → Sách mở 2 trang đôi → Chọn thế giới & tên bé (`#worlds`) → Quy trình 3 bước (`HomeStepsSection`) → Phong cách vẽ (`#styles`) → Đọc cùng con (`HomeReadTogetherSection`) → Manifesto (`#manifesto`, đặt ngay trước giá trị kỷ vật & bảng giá) → Từ trang giấy đến món quà (`HomeGiftValueSection`) → Hai phiên bản giá thật (`HomeEditionsSection`) → Bảo mật & chất lượng (`CommercialTrust116`) → 4 FAQ → CTA đêm trăng → Footer.
   - Dải `#worlds`: bỏ `white-space: nowrap` trên CTA, nới cột sách 3D để không bao giờ đè lên nút bấm, thu gọn nhãn CTA thông minh khi tên bé dài (`> 16` ký tự) đồng thời co chữ trên bìa 3D (`PhysicalBook.tsx`) và thêm dấu kiểm `✓` cho thẻ thế giới đang chọn (không chỉ dựa vào màu sắc).
   - Đường nối chuyển vùng mượt giữa các dải Midnight Navy và Paper Cream (viền cong nhẹ thay cho đường cắt cứng 1px) và bóng đổ dịu hơn trên các khung ảnh kỷ vật.
2. **Đồng bộ Header, độ tương phản & cảm ứng di động:**
   - Đồng bộ Header nền tối trên `/stories` (khớp với `/` và `/video`), giữ độ tương phản H1 (`#fff9f0`) và phụ đề trên Hero tối của `/stories` và `/video`.
   - Đảm bảo vùng chạm tối thiểu `>= 44×44px` cho nút CTA, nút menu hamburger và thanh sticky di động.
   - Nâng cấp Hero `/styles` thành bố cục chia 2 cột cân đối có collage 2×2 tranh phong cách trên desktop.
3. **Hoàn thiện `/create` & hai trình đọc sách:**
   - Sửa Live Preview bìa khi có ý tưởng riêng (hiển thị *"Thế giới riêng của bé"* + nền `/hero-dobi-universe.webp` + fallback ảnh an toàn khi lỗi, giảm scrim tối và sắp xếp z-index rõ ràng).
   - Đồng bộ state `homeHandoff` hai chiều trong `/create` để quay lại/đi tiếp không làm mất tên bé hay ý tưởng riêng.
   - Tách rõ Bước 1 (Tạo nhân vật: *Tải ảnh của bé* vs *Mô tả bé bằng từ ngữ*, có liên kết `/privacy-policy`, checkbox chưa tick sẵn, gợi ý mềm khi chưa tải ảnh) và Bước 2 (**Nguồn câu chuyện**: 4 lựa chọn trung thực tách biệt khỏi Bước 1).
   - Thay nút nổi di động cũ bằng thanh thao tác đáy gọn (`Xem trước sách` + `Tiếp tục`) có `env(safe-area-inset-bottom)` và đệm đáy `112px` trên mobile để không che ô nhập hay lỗi.
   - Bổ sung vuốt ngang cảm ứng (touch swipe) cho cả `OpenBookSpreadReader` và `StoryReaderModal`; riêng `StoryReaderModal` có thêm nút `Aa` cỡ chữ lớn, khung `2:1 contain` không cắt tranh toàn cảnh Bé Bông + Milo, và lưu/khôi phục focus về nút mở modal khi đóng.
4. **Rà soát tính trung thực nội dung & dọn tài nguyên thừa:**
   - Loại bỏ các chuỗi nội bộ *"Design Playground"* / *"Playground"* khỏi các trang khách hàng (`/contact`, `/shipping`, `/terms-of-service`, `siteConfig.ts`); diễn đạt trung thực trạng thái bản xem trước cho biểu mẫu liên hệ và chính sách dữ liệu (không khẳng định các cam kết chưa kiểm chứng như *"tuyệt đối"*, *"giống hệt"*, *"xóa tự động sau X ngày"* khi chưa có backend).
   - Xóa hoàn toàn thư mục ảnh thừa không tham chiếu `public/assets/aistudio/` (gồm ảnh chụp màn hình đối thủ `cameobook.com_create-story_4f02dc40.png` và 19 ảnh chụp chat) để không lọt vào bản build `dist/`.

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
- **Dọn CSS legacy không còn dùng:** Trong `src/components/v7/v71.css` còn 1 quy tắc cũ `.v7-final` tham chiếu `/v71/hero_storybook_universe_1796797369252.jpg` (không sử dụng ở bất kỳ route hoạt động nào); giữ nguyên để không ảnh hưởng code cũ, đội kỹ thuật có thể gỡ thư mục `v7` khi tích hợp vào ứng dụng chính.

---

## 8. Danh sách tài nguyên ảnh cần đội kỹ thuật / pháp lý rà soát trước khi vận hành thương mại

- **Đã gỡ bỏ khỏi mã nguồn & bản build:** Toàn bộ thư mục `public/assets/aistudio/` (20 ảnh chụp màn hình chat và ảnh tham khảo đối thủ `cameobook.com_create-story_4f02dc40.png`) đã được xóa hoàn toàn; không còn xuất hiện trong `dist/`.
- **Cần xác minh quyền sử dụng & thay bằng ảnh chụp thật trước khi chạy quảng cáo / thương mại:**
  - `src/assets/images/likeness_bebong_photo_*.jpg`, `likeness_minhkhoi_photo_*.jpg`, `likeness_giahan_photo_*.jpg`, `likeness_giahan_art_*.jpg`: Ảnh chân dung & minh họa mẫu cho phần so sánh độ giống (`LikenessShowcase`, hiện đã gắn nhãn *"Hình minh họa mẫu định hướng"*).
  - `src/assets/images/home_read_together_*.jpg`, `home_gift_box_book_*.jpg`, `home_dedication_page_*.jpg`, `manifesto_open_book_*.jpg`, `closing_night_valley_*.jpg`: Ảnh minh họa bối cảnh đọc sách, hộp quà và chân trang (nên thay bằng ảnh chụp sản phẩm in thật khi có hàng mẫu).
  - `src/assets/images/storymotion_*.jpg`: Ảnh minh họa mẫu trên trang `/video`.
  - `public/v71/physical_hardcover_craft_*.jpg`, `public/v71/physical_heirloom_book_*.jpg`, `public/v71/consistency-scene-01..03.webp`, `public/v71/wizard-*.webp`: Ảnh mẫu sách in và nhân vật minh họa định hướng.
  - `public/assets/customer-preview/*`, `public/assets/hybrid-covers/*`, `public/style-previews/*`: Bộ tranh minh họa truyện mẫu & 15 phong cách vẽ (xác nhận quyền sở hữu thương mại với đội ngũ thiết kế/họa sĩ trước khi public).

---

## Kết quả kiểm tra kỹ thuật trước bàn giao

- **TypeScript (`tsc --noEmit`) & Build production (`tsc -b && vite build`):** Đạt (0 lỗi biên dịch, 0 lỗi bundler).
- **Kiểm tra `dist/`:** Đã xác nhận không còn thư mục `aistudio` hay ảnh `cameobook` trong bản build.
- **Bảo mật & Quyền riêng tư:** 0 API key, 0 secret, 0 dữ liệu cá nhân thật; không thêm backend, thanh toán hay A/B test.
- **Content IDs:** Bảo toàn nguyên vẹn thuộc tính `data-tb-content-id` và không chỉnh sửa `src/content/protected-boundaries.readonly.json`.
- **Lưu ý QA độc lập:** Bản giao diện này **chưa được kiểm thử QA độc lập trên thiết bị thật / trình duyệt đa nền tảng (iOS Safari, Android Chrome, Desktop Safari/Firefox)** và **chưa kết nối backend, thanh toán, lưu trữ ảnh bảo mật hay pháp lý chính thức** — cần đội kỹ thuật và QA kiểm thử độc lập đầy đủ trước khi mở bán thương mại.
