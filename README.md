# Chức Window

Website giới thiệu xưởng nhôm kính **Chức Window (Chức Nhôm Owin TB)** tại Thái Bình. Đây là web giới thiệu, không phải web bán hàng: không giỏ hàng, không thanh toán — mục tiêu là khách xem được công trình thật rồi gọi điện.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Motion · Lenis

---

## Chạy dự án

```bash
npm install
npm run dev     # http://localhost:4124
```

Các lệnh khác:

```bash
npm run build   # build production
npm run start   # chạy bản đã build, cũng ở cổng 4124
npm run lint    # ESLint
```

Cổng ghim cứng ở **4124** để Cloudflare Tunnel luôn trỏ đúng chỗ. Public tại **https://nhomkinh.truonglb.cloud** — ingress khai trong `~/.cloudflared/config.yml`, hostname cũng khai lại trong `allowedDevOrigins` của `next.config.ts` để HMR chạy được qua tunnel.

Toàn bộ ảnh nằm trong `public/gallery/`, không phụ thuộc dịch vụ ngoài.

---

## Các trang

| Đường dẫn | Nội dung |
|---|---|
| `/` | Hero parallax, 4 nhóm sản phẩm, cam kết, dải công trình cuộn ngang, quy trình, khối liên hệ |
| `/san-pham` | Bốn nhóm hạng mục kèm mô tả và đặc điểm kỹ thuật |
| `/san-pham/[slug]` | Chi tiết một nhóm: mô tả, ưu điểm, lưới ảnh công trình |
| `/du-an` | Thư viện công trình, lọc theo hạng mục |
| `/quy-trinh` | Sáu bước làm việc + câu hỏi khách hay gặp |
| `/lien-he` | Hotline, Zalo, Facebook, khu vực và giờ làm việc |

---

## Nguồn nội dung

Thông tin và ảnh lấy từ hai trang Facebook của xưởng:

- `facebook.com/duong.chuc.7965` — trang chính: tên xưởng, danh mục sản phẩm, hotline 0962 285 629, khu vực Thái Bình
- `facebook.com/bong.suri.524` — trang phụ: bổ sung ảnh chi tiết khoá vân tay, tay nắm mạ vàng, hoa văn kính

Đã duyệt 148 ảnh từ cả hai trang, giữ lại **24 ảnh công trình**. Loại toàn bộ ảnh cá nhân, du lịch,
ăn uống, sự kiện và ảnh có chân dung rõ mặt; cũng loại ảnh công trình còn thô và ảnh có người phản
chiếu trong kính. Ảnh tải ở bản gốc qua photo viewer của Facebook (bản trong feed chỉ 443×590, quá
nhỏ để dùng), rồi chuẩn hoá về tối đa 1800px, chất lượng 82 — tổng khoảng 7,4 MB.

### Chỗ cần chủ xưởng bổ sung

Các điểm này được đánh dấu `TODO` ngay trong mã nguồn:

- **Địa chỉ xưởng chi tiết** — hiện chỉ ghi khu vực "Thái Bình" (`src/data/site-info.ts`, `src/app/lien-he/page.tsx`)
- **Ảnh cầu thang & lan can kính** — chưa có ảnh thật của hạng mục này, đang tạm mượn ảnh nội thất (`src/data/product-categories.ts`)
- **Số liệu thật** — số năm nghề, số công trình đã làm, nếu muốn hiển thị (`src/components/home/trust-stats.tsx`)
- **Tên công trình cụ thể** — hiện đặt theo đặc điểm hạng mục (`src/data/projects.ts`)

Thay ảnh: bỏ file mới vào `public/gallery/` rồi trỏ lại tên trong `src/data/product-categories.ts`
hoặc `src/data/projects.ts`. Không cần sửa component.

---

## Chuyển động

- **Hero parallax** — ảnh nền trôi chậm hơn chữ, tiêu đề hiện lên theo từng từ
- **Ảnh nổi dần** — ảnh mờ và trong suốt cho tới khi tải xong, có nền giữ chỗ
- **Dải công trình cuộn ngang** — do người dùng điều khiển: vuốt, kéo, hoặc bấm nút mũi tên. Cuộn dọc trang không đụng tới dải này
- **Lọc công trình** — viên nền trượt giữa các hạng mục, lưới sắp xếp lại bằng layout animation
- **Chuyển cảnh giữa trang** — nội dung mới hiện dần và trượt lên
- **Menu toàn màn hình** trên di động, mở bằng hiệu ứng cắt khung

Toàn bộ hiệu ứng tự tắt khi người dùng bật `prefers-reduced-motion`.

---

## Cấu trúc thư mục

```
src/
├── app/                      # App Router: layout, template chuyển cảnh, các trang
├── components/
│   ├── layout/               # header, menu di động, footer, thanh liên hệ nổi
│   ├── motion/               # khối chuyển động dùng lại: reveal, split-text
│   ├── home/                 # các section của trang chủ
│   ├── projects/             # lưới công trình có bộ lọc
│   └── ui/                   # ảnh nổi dần, đầu trang dùng chung
├── data/                     # thông tin xưởng, nhóm sản phẩm, công trình, quy trình
├── lib/                      # tiện ích chung
└── types/                    # kiểu dữ liệu dùng chung
```

---

## Quy ước

- Tên file kebab-case, mô tả rõ mục đích
- Mỗi file dưới 200 dòng, tách theo phạm vi trách nhiệm
- Màu và font khai báo tập trung trong `globals.css` bằng `@theme` của Tailwind v4
- Chữ phụ trên nền sáng dùng `text-pewter`, trên nền tối dùng `text-steel` — xem lý do trong `globals.css`

---

## Kiểm chứng giao diện

Giao diện được kiểm bằng đo đạc DOM qua Playwright, không chỉ nhìn ảnh chụp:

- Không trang nào bị cuộn ngang ở 1440px và 390px
- Không chữ nào bị khung `overflow-hidden` cắt mất dấu tiếng Việt
- Tương phản chữ/nền đạt WCAG AA — kể cả chữ nằm trên ảnh: hero 7.14:1 (mobile 4.37:1), header trên hero 8.98:1, khối CTA 7.95:1
- Không ảnh nào lỗi tải; không nhánh giao diện nào tải trùng ảnh của nhánh đang ẩn
- Mọi hiệu ứng được xác minh là có chạy thật, bằng cách đo transform ở nhiều mốc thời gian và so pixel giữa các khung hình — không kết luận qua ảnh tĩnh
- Bật `prefers-reduced-motion`: mọi khối nội dung hiện thẳng, không khối nào chờ hiệu ứng mới đọc được
- Tắt JavaScript: toàn bộ chữ vẫn đọc được (Motion ghi `opacity:0` từ máy chủ nên có `<noscript>` ghi đè)
- Bàn phím: mọi điểm dừng đều có viền focus, có liên kết bỏ qua menu
- Mỗi trang đúng một `h1`, không nhảy cấp tiêu đề, mọi ảnh có `alt`
- Không tràn ngang ở 390 / 768 / 1024 / 1280 / 1440px

### Riêng cho điện thoại

- Thân trang chừa đệm đáy lớn hơn thanh gọi nhanh cố định, nên chân trang không bị che
- Không còn chữ dưới 13px trong vùng nội dung
- Mọi nút và liên kết cao tối thiểu 44px
- Khoảng đệm dọc mỗi khối giảm còn 128px (desktop giữ 192px) để bớt phải cuộn
- Hai nút ở màn đầu trải hết bề ngang, bằng nhau
- Nút Zalo dùng nền sáng chữ đậm: nền xanh nhạt cũ chỉ đạt 3:1, dưới ngưỡng chữ thường
- Header tự thu lên khi cuộn xuống và hiện lại khi cuộn lên (desktop giữ nguyên) — header cộng thanh gọi nhanh vốn chiếm 15% chiều cao màn hình
- Menu toàn màn hình render thẳng vào `<body>` qua portal: header có `transform` nên nếu để lớp phủ bên trong, nó chỉ cao bằng header

---

## Phạm vi hiện tại

Chỉ có phần giao diện, dữ liệu tĩnh, chưa có backend. Chưa làm: form gửi yêu cầu báo giá (hiện dẫn thẳng
sang gọi điện và Zalo), bản đồ vị trí xưởng, trang tin tức.
