# CLAUDE.md

Tài liệu mô tả quy tắc phát triển dành cho template `React + Vite + Tailwind + React Router v6` hiện tại. Mọi AI/Agent tham gia chỉnh sửa phải tuân thủ các chuẩn dưới đây.

---

## 1. Kiến trúc & cấu trúc thư mục
- App chạy bằng **React 19** với **Vite**. Entry chính: `src/main.jsx`.
- Router được khai báo trong `src/App.jsx`, sử dụng `react-router-dom@6`.
- Nội dung trang được tách thành:
  - `src/pages/*`: các page (Home, News List, News Detail, ...)
  - `src/components/*`: chỉ chứa đúng **2 component** được phép: `AppHeader.jsx` và `AppFooter.jsx`.
  - `src/data/*`: dữ liệu tĩnh dùng chung (vd: `newsPosts`).
- **Không được** tạo thêm component React mới ngoài header/footer trừ khi user thay đổi yêu cầu.
- Template được xây dựng xoay quanh HomePage nên tối thiểu phải tồn tại **3 trang**: `Home`, `News List`, `News Detail`. Khi mở rộng, giữ phong cách, giọng điệu và UI đồng bộ với 3 trang gốc.
- Chỉ tạo file mới khi thực sự cần thiết và phù hợp với kiến trúc trên.

---

## 2. Chuẩn coding React
- Component dùng **function component** + hooks, không class component.
- Export default cho mỗi file component/page.
- Props, state, hook đặt tên rõ nghĩa; tránh logic phức tạp trong JSX.
- Không dùng thư viện ngoài ngoài danh mục đã cài, trừ khi user yêu cầu.
- **Không được** tách nhỏ UI thành component.

---

## 3. Routing
- Dùng `BrowserRouter` (đã bọc trong `main.jsx`). Không tự ý thay đổi loại router.
- Route chỉ khai báo trong `App.jsx` hoặc tệp router trung tâm (nếu được tạo sau này).
- Đường dẫn hiện tại:
  - `/` → `HomePage`
  - `/news` → `NewsListPage`
  - `/news/:slug` → `NewsDetailPage`
- Khi thêm route mới, cập nhật navigation trong `AppHeader` (hoặc cấu trúc điều hướng được cung cấp).

---

## 4. 🔍 Quy tắc SEO (bắt buộc)
- Mỗi trang cần đảm bảo tối ưu SEO cơ bản ngay từ giai đoạn template.

### ✅ Meta Tags
- `<title>` mô tả rõ nội dung trang.
- `<meta name="description">` mô tả súc tích.
- `<meta name="keywords">` nếu cần.
- `<meta name="viewport" content="width=device-width, initial-scale=1">`

### ✅ Semantic HTML
- Luôn dùng các thẻ semantic: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`.
- Tránh sử dụng `<div>` vô tội vạ nếu đã có thẻ semantic phù hợp.

### ✅ Heading chuẩn SEO
- Mỗi trang chỉ có **một** thẻ `<h1>`.
- Các mục nhỏ dùng `<h2>`, `<h3>` theo đúng cấp bậc.

### ✅ Tối ưu hình ảnh
- Mọi ảnh phải có thuộc tính `alt` mô tả ngắn gọn.
- Ưu tiên ảnh dung lượng thấp nhất có thể mà vẫn giữ chất lượng chấp nhận được.

### ✅ Link internal & external
- Link nội bộ dùng đường dẫn chuẩn, thống nhất.
- Link ra ngoài bổ sung `rel="noopener noreferrer"` khi target `_blank`.

---

## 5. Styling & UI
- Sử dụng **Tailwind CSS** qua lớp utility. Không thêm CSS thuần ngoài `src/index.css` trừ khi team yêu cầu.
- Giữ layout responsive; ưu tiên breakpoint `sm`, `md`, `lg`, `xl`, `2xl`.
- Tránh lặp lớp Tailwind dư thừa; cân nhắc trích xuất component nếu cần.
- Comment chỉ dùng khi logic UI khó hiểu; không thêm comment mô tả hiển nhiên.

---

## 6. Dữ liệu & xử lý
- Dữ liệu demo nằm trong `src/data`. Khi cần mock mới, thêm tại đây và export có cấu trúc rõ ràng.
- Không hardcode dữ liệu lớn ngay trong component nếu có thể tách riêng.
- Khi truy xuất detail (ví dụ `useParams`), luôn xử lý case không tìm thấy dữ liệu và trả về UI thân thiện.
- Các danh sách (list/news feed, v.v.) **phải xử lý trường hợp mảng rỗng**: hiển thị thông báo phù hợp thay vì để UI trống hoặc lỗi.

---

## 7. Assets & tài nguyên
- Icon mặc định của Vite nằm trong `public/`. Khi cần thêm ảnh/tệp tĩnh, đặt ở `public/` và tham chiếu bằng đường dẫn tuyệt đối `/`.
- Không tạo thư mục assets riêng nếu chưa thống nhất với user.

---

## 8. Clean code & kiểm thử
- Chạy `npm run lint` sau mỗi thay đổi lớn.
- Không để console.log/thử nghiệm tồn tại trong mã cuối cùng.
- Đảm bảo component không chứa logic chết hoặc biến không dùng.

---

## 9. Quy tắc dành cho AI Agent
- Hiểu rõ yêu cầu user, chỉ chỉnh phần liên quan.
- Không cài thêm package hoặc sửa cấu hình build nếu không được yêu cầu.
- Mọi thay đổi phải giữ đúng phong cách đang có (ngôn ngữ tiếng Việt, tone UI, spacing Tailwind).
- Ghi chú trong PR/summary rõ những file đã đụng tới và lý do.

---

## 10. Checklist thao tác nhanh
1. Kiểm tra yêu cầu có ảnh hưởng router/component/data không.
2. Sửa code theo cấu trúc React hiện tại.
3. Chạy `npm run lint`.
4. Tóm tắt thay đổi, nêu file chính, hướng dẫn test nếu cần.

Tuân thủ các nguyên tắc trên giúp template giữ được sự gọn gàng, dễ mở rộng và nhất quán cho mọi tác vụ tiếp theo.***

---

## 11. 🖼️ Quy tắc tạo ảnh minh họa
- Nếu cần sinh ảnh minh họa, **bắt buộc** sử dụng đúng định dạng link:

```
https://gen-img.hirogohanoi.com/api/generate-img?prompt=<prompt>&aspectRatio=<aspectRatio>
```

- Giá trị `aspectRatio` hợp lệ: `1:1`, `9:16`, `16:9`, `4:3`, `3:4`.
- Luôn mô tả prompt rõ ràng (ngôn ngữ Việt) để giữ phong cách thống nhất cho dự án.***
