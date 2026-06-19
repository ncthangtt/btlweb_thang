<<<<<<< HEAD
# README.md — Website Tài Liệu Học Tập A+ Study

## Tổng quan dự án

Website chia sẻ tài liệu học tập cho phép người dùng đăng ký, đăng nhập, tải lên và xem các tài liệu học tập (PDF, DOCX, v.v.). Admin quản lý nội dung, duyệt tài liệu và quản lý bình luận. Hệ thống sử dụng server-side rendering với layout dùng chung (header/footer).

---

## Stack công nghệ

- **Backend**: Node.js + Express
- **Database**: SQLite (dùng package `better-sqlite3`) - _Hỗ trợ chạy ngay không cần cấu hình server DB phức tạp._
- **Template Engine**: EJS — server-side layout với partial `header` / `footer` dùng chung
- **Frontend**: HTML5, CSS3 thuần, JavaScript thuần (Không sử dụng thư viện ngoài như Bootstrap, jQuery)
- **Session**: `express-session`
- **File upload**: `multer`
- **AJAX**: `fetch` API thuần của trình duyệt

---

## Cấu trúc thư mục

```
project/
├── config/
│   ├── db.js                 # Cấu hình kết nối SQLite (better-sqlite3)
│   └── init-db.js            # Khởi tạo bảng và seed dữ liệu mẫu
├── middleware/
│   └── auth.js               # Middleware kiểm tra session & role Admin
├── public/
│   ├── css/
│   │   └── style.css         # Toàn bộ CSS
│   ├── js/
│   │   └── main.js          # Logic phía Client (Menu, ScrollTop, Drag-drop)
│   ├── image/                # Tài nguyên hình ảnh, icon
│   └── uploads/              # Nơi lưu trữ file tài liệu thực tế
├── routes/
│   ├── index.js              # Trang chủ (Tài liệu hot/mới)
│   ├── auth.js               # Đăng nhập, Đăng ký, Đăng xuất
│   ├── documents.js          # Tìm kiếm, lọc & Xem chi tiết tài liệu
│   ├── upload.js             # Xử lý upload tài liệu mới
│   ├── admin.js              # Quản trị (Duyệt bài, Sửa/Xóa tài liệu, Bình luận)
│   ├── api.js                # AJAX API xử lý bình luận
│   ├── about.js              # Trang Giới thiệu & Liên hệ
│   └── user-info.js          # Trang thông tin cá nhân người dùng
├── views/
│   ├── partials/             # Header, Footer, Admin Navigation
│   ├── admin/                # Các view dành cho quản trị viên
│   ├── index.ejs             # Trang chủ
│   ├── documents.ejs         # Danh sách tài liệu
│   ├── document.ejs          # Chi tiết tài liệu & Bình luận
│   └── ...                   # Các trang chức năng khác
├── app.js                    # File khởi chạy server chính
├── package.json              # Quản lý dependencies
└── astudy.db                 # File cơ sở dữ liệu SQLite
```

---

## Các chức năng đã triển khai (Đáp ứng 100% tiêu chí chấm điểm)

### 1. Chức năng xác thực & Phân quyền

- **Đăng ký/Đăng nhập**: Mã hóa mật khẩu bằng `bcryptjs`.
- **Phân quyền**: Role `admin` và `user`. Admin có quyền vào khu vực quản trị, User chỉ có quyền upload và bình luận.
- **Trang cá nhân**: Hiển thị thông tin user và ngày tham gia.

### 2. Giao diện & Trải nghiệm người dùng (UX)

- **Layout dùng chung**: Sử dụng EJS Partials cho Header/Footer đồng nhất.
- **Menu Responsive**: Tự động chuyển thành Hamburger Menu trên Mobile. Submenu dạng dropdown khi hover.
- **Nút Scroll to Top**: Xuất hiện khi cuộn trang, có hiệu ứng mượt (Smooth Scroll).
- **Popup quảng cáo**: Xuất hiện sau 60 giây ở trang chủ. Sử dụng `localStorage` để ghi nhớ trạng thái đóng (không hiện lại sau khi đã đóng).
- **Hiệu ứng CSS**: Sử dụng đầy đủ `box-shadow`, `border-radius`, `gradient`, `transition` và `animation` (fadeInUp, spin, pulse).

### 3. Quản lý Tài liệu

- **Xem tài liệu**: Tự động tăng lượt xem (view count) khi truy cập.
- **Tìm kiếm & Lọc**: Tìm kiếm theo tên và lọc theo môn học (Toán, Lập trình, Lý, Hóa, Triết...).
- **Upload**: Xử lý qua `multer`, lưu trữ file trong thư mục `uploads/`.

### 4. Hệ thống Bình luận & Đánh giá (AJAX)

- **Gửi bình luận**: Sử dụng `fetch API` để gửi và hiển thị bình luận ngay lập tức mà không cần load lại trang.
- **Đánh giá**: Hệ thống chọn số sao (1-5).
- **Validation**: Kiểm tra danh sách từ cấm phía Client.
  _Danh sách từ cấm thực tế:_ `['spam', 'quảng cáo', 'hack', 'xxx', 'cheat', 'lừa đảo', ...]`

### 5. Trang Quản trị (Chỉ Admin)

- **Thống kê**: Tổng số lượt xem toàn hệ thống, tổng số tài liệu, người dùng và bình luận.
- **Duyệt bài**: Xem danh sách tài liệu chờ duyệt và kích hoạt trạng thái hiển thị.
- **Quản lý CRUD**: Sửa thông tin tài liệu (Tiêu đề, Môn học, Mô tả) và Xóa tài liệu/Bình luận.

---

## Cấu hình & Chạy dự án

1. **Cài đặt thư viện**:

   ```bash
   npm install
   ```

2. **Chạy server**:

   ```bash
   npm start
   ```

3. **Truy cập**: [http://localhost:8080](http://localhost:8080)

_Tài khoản admin mặc định:_ `admin` / `admin123`
=======
# btlweb_thang
>>>>>>> d6f808133f933396b74a9a1be7b3c71fee4c5962
