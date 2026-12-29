# TaleBean Design Playground — Hướng dẫn sử dụng với Google AI Studio Build

## 1. Trạng thái tương thích & Minh bạch kỹ thuật
- **Runtime**: React 19 + Vite 6 + TypeScript + Tailwind CSS 4 (chỉ gồm frontend độc lập, **0 backend**, **0 PostgreSQL**, **0 Paid AI API**).
- **Nguồn UI chuẩn**: Trích xuất trực tiếp từ nhánh `Paxahug/tb-wave-116-commercial-exp` (commit `6dca6113db3517a9bec70162b7dfd4019aa48365`), đối chiếu với baseline `tb-wave-107-consolidation` (`024653c3f522749717ec142b4c51f8515844821d`).
- **Trạng thái kiểm chứng**:
  - Build cục bộ (`npm ci && npm run build`) & preview cổng `3180` trên 5 viewport: **ĐÃ KIỂM CHỨNG**.
  - Chạy thực tế trong Google AI Studio Build: **`PENDING_PO_AISTUDIO_IMPORT_TEST`** (chờ PO import vào tài khoản Google AI Studio của PO để chạy thử).

## 2. Cách nhập dự án vào Google AI Studio Build (Chính thức)
> **Lưu ý quan trọng**: Giao diện Google AI Studio Build hiện tại **chưa hỗ trợ nút tải trực tiếp file `.zip` một chạm** vào Build mode (ZIP dùng để lưu trữ/export). Đường dẫn chính thức của Google AI Studio là **`+ -> Import from GitHub`**.

### Các bước thực hiện dành cho PO:
1. Tạo một **private GitHub repository riêng** (khuyến nghị đặt tên: `talebean-design-playground-private` — **tuyệt đối không dùng repo sản xuất**).
2. Giải nén `talebean-design-playground.zip` (hoặc dùng thư mục sạch `talebean-design-playground/`), push lên nhánh `main` của repo private đó.
3. Mở **Google AI Studio -> Build**, nhấn **`+ -> Import from GitHub`**, chọn repo `talebean-design-playground-private`.
4. Dùng **Annotation Mode** hoặc khung chat để chỉnh sửa giao diện trực quan.

## 3. Mẫu prompt tiếng Việt cho PO trong Google AI Studio
- **Đổi tiêu đề & CTA**: *"Chỉ sửa file `src/content/marketing-content.vi.json`: đổi `home.hero.title` thành câu ấm áp hơn cho ba mẹ và đổi `home.hero.cta` thành 'Bắt đầu tạo sách cho bé ↗'. Không sửa logic hay giá."*
- **Chỉnh khoảng cách / màu sắc**: *"Tăng khoảng thở (padding) cho khối Hero và thẻ thế giới trong `src/components/hybrid/hybrid.module.css`, giữ nguyên bố cục responsive mobile 360px."*
- **Thử nghiệm chuyển động**: *"Mở trang `/animation-playground` và tinh chỉnh độ mượt của hiệu ứng `tb-motion-soft-reveal` trong `src/motion/motion.css`. Không thay đổi bố cục trang chủ."*

## 4. Xuất mã sau khi chỉnh sửa & đưa về Orca kiểm tra Roundtrip
1. Export dự án từ Google AI Studio (tải ZIP hoặc `git pull` từ repo private).
2. Chạy lệnh đối chiếu an toàn (chế độ `--dry-run`, không bao giờ tự ghi đè mã nguồn gốc):
   ```bash
   node scripts/playground-roundtrip.mjs --baseline generated/tb-creative-studio-001/talebean-design-playground --edited <thu-muc-da-sua> --dry-run
   ```
3. Xem phân loại thay đổi (`CONTENT_ONLY`, `CSS_ONLY`, `ASSET_ONLY`, `ANIMATION_ONLY`, `COMPONENT_CHANGE`, `BUSINESS_LOGIC_CHANGE`, `REQUIRES_MANUAL_REVIEW`) và cảnh báo xung đột `CONFLICT_CANONICAL_DRIFT` trước khi PO duyệt đưa vào sản phẩm thật.

## 5. Chạy cục bộ trên Windows
- Nhấp đúp `Start-TaleBean-Playground.cmd` hoặc chạy:
  ```bash
  npm ci
  npm run dev
  ```
- Mở trình duyệt tại `http://127.0.0.1:3180`.
