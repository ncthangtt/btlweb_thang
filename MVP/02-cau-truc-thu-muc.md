# 02. Cấu trúc cây thư mục đề xuất

## Mục tiêu tổ chức mã nguồn

Cấu trúc dự án nên rõ ràng, dễ bảo trì và phản ánh mô hình MVC đơn giản đang được sử dụng trong A+ Study:

- `routes/` đóng vai trò Controller, xử lý request và điều hướng.
- `views/` đóng vai trò View, hiển thị giao diện EJS.
- `config/` và cơ sở dữ liệu SQLite đóng vai trò Model đơn giản.
- `public/` chứa tài nguyên tĩnh như CSS, JavaScript, hình ảnh và file upload.

## Cây thư mục đề xuất

```text

├── MVP/
│   ├── README.md
│   ├── 01-chuc-nang-chinh.md
│   ├── 02-cau-truc-thu-muc.md
│   ├── 03-thiet-ke-giao-dien.md
│   ├── 04-luong-xu-ly-chuc-nang.md
│   └── 05-thiet-ke-csdl.md
├── config/
│   ├── db.js
│   └── init-db.js
├── middleware/
│   └── auth.js
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   ├── image/
│   │   ├── logoweb.svg
│   │   └── ...
│   └── uploads/
│       ├── giaitich1.pdf
│       ├── LapTrinhC.pdf
│       └── ...
├── routes/
│   ├── index.js
│   ├── auth.js
│   ├── documents.js
│   ├── upload.js
│   ├── api.js
│   ├── admin.js
│   ├── about.js
│   └── user-info.js
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   ├── footer.ejs
│   │   └── admin-nav.ejs
│   ├── admin/
│   │   ├── index.ejs
│   │   ├── documents.ejs
│   │   ├── pending-documents.ejs
│   │   ├── edit-document.ejs
│   │   └── comments.ejs
│   ├── index.ejs
│   ├── documents.ejs
│   ├── document.ejs
│   ├── upload.ejs
│   ├── login.ejs
│   ├── register.ejs
│   ├── about.ejs
│   ├── user-info.ejs
│   └── 404.ejs
├── astudy.db
├── database.sql
├── app.js
├── package.json
├── package-lock.json
├── README.md
└── Bao_cao_BTL_Web.md
```

## Giải thích các thư mục chính

| Thư mục/Tệp            | Vai trò                                                                       |
| ---------------------- | ----------------------------------------------------------------------------- |
| `MVP/`                 | Chứa toàn bộ tài liệu phân tích và thiết kế riêng cho bản MVP                 |
| `config/db.js`         | Kết nối SQLite bằng `better-sqlite3`, bật khóa ngoại và cung cấp hàm truy vấn |
| `config/init-db.js`    | Tạo bảng và seed dữ liệu mẫu khi khởi động dự án                              |
| `middleware/auth.js`   | Kiểm tra đăng nhập và phân quyền admin/user                                   |
| `public/css/style.css` | Chứa toàn bộ style giao diện                                                  |
| `public/js/main.js`    | Chứa logic phía client như menu, scroll-to-top, AJAX, popup                   |
| `public/uploads/`      | Lưu các file tài liệu thật sau khi upload                                     |
| `routes/documents.js`  | Xử lý danh sách, tìm kiếm, lọc và chi tiết tài liệu                           |
| `routes/upload.js`     | Xử lý form upload và lưu file bằng Multer                                     |
| `routes/api.js`        | Xử lý API AJAX cho bình luận                                                  |
| `routes/admin.js`      | Xử lý dashboard, duyệt tài liệu, CRUD tài liệu và bình luận                   |
| `views/partials/`      | Header, footer và navigation dùng chung                                       |
| `views/documents.ejs`  | Giao diện danh sách tài liệu                                                  |
| `views/document.ejs`   | Giao diện chi tiết tài liệu và bình luận                                      |
| `views/upload.ejs`     | Giao diện upload tài liệu                                                     |
| `app.js`               | Điểm khởi động server Express                                                 |

## Nhận xét

Cấu trúc trên phù hợp với quy mô MVP vì mỗi nhóm chức năng có route và view riêng. Cách chia này giúp nhóm dễ phân công, dễ debug và dễ mở rộng thêm chức năng sau này như xem PDF trực tiếp, tìm kiếm nâng cao hoặc lưu tài liệu yêu thích.
