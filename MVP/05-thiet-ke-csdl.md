# 05. Thiết kế cơ sở dữ liệu MVP

## Tổng quan

Dự án A+ Study sử dụng SQLite thông qua package `better-sqlite3`. CSDL tối thiểu cho MVP cần đủ để quản lý người dùng, tài liệu, bình luận/đánh giá và liên hệ. Trong đó, 3 bảng quan trọng nhất đối với MVP là `users`, `documents`, `comments`; bảng `contacts` là bảng hỗ trợ cho trang giới thiệu/liên hệ.

## Mô hình quan hệ tổng quát

```text
users (1) ---- (N) documents (1) ---- (N) comments

contacts là bảng độc lập, dùng để lưu nội dung liên hệ từ người dùng.
```

## Bảng 1: users

### Mục đích

Lưu thông tin tài khoản người dùng, phục vụ xác thực, phân quyền và xác định người upload tài liệu.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `id` | INTEGER | PRIMARY KEY, AUTOINCREMENT | Mã người dùng |
| `username` | TEXT | NOT NULL, UNIQUE | Tên đăng nhập |
| `password` | TEXT | NOT NULL | Mật khẩu đã mã hóa bằng bcrypt |
| `email` | TEXT | NOT NULL, UNIQUE | Email người dùng |
| `role` | TEXT | DEFAULT `'user'`, CHECK `admin/user` | Phân quyền người dùng |
| `created_at` | TEXT | DEFAULT thời gian hiện tại | Ngày tạo tài khoản |

### Ghi chú MVP

Mặc dù đăng nhập không được tính là chức năng chính, bảng `users` vẫn cần có để xác định người upload và phân quyền cơ bản.

## Bảng 2: documents

### Mục đích

Lưu thông tin tài liệu học tập được upload lên hệ thống.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `id` | INTEGER | PRIMARY KEY, AUTOINCREMENT | Mã tài liệu |
| `title` | TEXT | NOT NULL | Tiêu đề tài liệu |
| `description` | TEXT | Có thể rỗng | Mô tả tài liệu |
| `subject` | TEXT | Có thể rỗng | Môn học hoặc nhóm môn học |
| `file_path` | TEXT | NOT NULL | Tên file hoặc đường dẫn file trong `public/uploads/` |
| `uploaded_by` | INTEGER | FOREIGN KEY -> `users(id)`, ON DELETE SET NULL | Người upload tài liệu |
| `view_count` | INTEGER | DEFAULT 0 | Số lượt xem tài liệu |
| `status` | INTEGER | 0 hoặc 1 | Trạng thái duyệt: 0 là chờ duyệt, 1 là đã duyệt |
| `created_at` | TEXT | DEFAULT thời gian hiện tại | Ngày tạo tài liệu |
| `updated_at` | TEXT | DEFAULT thời gian hiện tại | Ngày cập nhật tài liệu |

### Ghi chú MVP

Chỉ tài liệu có `status = 1` mới xuất hiện trên trang danh sách và trang chủ. Điều này giúp đảm bảo tài liệu được kiểm duyệt trước khi công khai.

## Bảng 3: comments

### Mục đích

Lưu bình luận và đánh giá sao của người dùng đối với từng tài liệu.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `id` | INTEGER | PRIMARY KEY, AUTOINCREMENT | Mã bình luận |
| `document_id` | INTEGER | NOT NULL, FOREIGN KEY -> `documents(id)`, ON DELETE CASCADE | Tài liệu được bình luận |
| `name` | TEXT | NOT NULL | Tên người bình luận |
| `email` | TEXT | NOT NULL | Email người bình luận |
| `content` | TEXT | NOT NULL | Nội dung bình luận |
| `rating` | INTEGER | CHECK từ 1 đến 5 | Số sao đánh giá |
| `created_at` | TEXT | DEFAULT thời gian hiện tại | Thời điểm gửi bình luận |

### Ghi chú MVP

Khi tài liệu bị xóa, các bình luận liên quan cũng bị xóa theo nhờ ràng buộc `ON DELETE CASCADE`.

## Bảng 4: contacts

### Mục đích

Lưu thông tin liên hệ hoặc góp ý của người dùng gửi qua trang giới thiệu/liên hệ.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả |
| --- | --- | --- | --- |
| `id` | INTEGER | PRIMARY KEY, AUTOINCREMENT | Mã liên hệ |
| `name` | TEXT | NOT NULL | Tên người gửi |
| `email` | TEXT | NOT NULL | Email người gửi |
| `message` | TEXT | NOT NULL | Nội dung liên hệ |
| `created_at` | TEXT | DEFAULT thời gian hiện tại | Thời điểm gửi liên hệ |

## Quan hệ giữa các bảng

| Quan hệ | Kiểu quan hệ | Ý nghĩa |
| --- | --- | --- |
| `users.id` -> `documents.uploaded_by` | 1 - N | Một người dùng có thể upload nhiều tài liệu |
| `documents.id` -> `comments.document_id` | 1 - N | Một tài liệu có thể có nhiều bình luận |

## Số bảng tối thiểu cho MVP

Nếu chỉ xét đúng 3 chức năng MVP, số bảng tối thiểu là **3 bảng**:

| Bảng | Có bắt buộc không? | Lý do |
| --- | --- | --- |
| `users` | Có | Cần để xác định người upload và phân quyền cơ bản |
| `documents` | Có | Bảng trung tâm của hệ thống chia sẻ tài liệu |
| `comments` | Có | Cần cho chức năng bình luận và đánh giá |
| `contacts` | Không bắt buộc cho MVP lõi | Chỉ phục vụ trang liên hệ, có thể giữ nếu muốn đầy đủ theo dự án hiện tại |

## Lệnh tạo bảng SQLite tham khảo

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT DEFAULT 'user' CHECK(role IN ('admin','user')),
  created_at TEXT DEFAULT (datetime('now','localtime'))
);

CREATE TABLE documents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  subject TEXT,
  file_path TEXT NOT NULL,
  uploaded_by INTEGER,
  view_count INTEGER DEFAULT 0,
  status INTEGER,
  created_at TEXT DEFAULT (datetime('now','localtime')),
  updated_at TEXT DEFAULT (datetime('now','localtime')),
  FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  document_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  content TEXT NOT NULL,
  rating INTEGER CHECK(rating BETWEEN 1 AND 5),
  created_at TEXT DEFAULT (datetime('now','localtime')),
  FOREIGN KEY (document_id) REFERENCES documents(id) ON DELETE CASCADE
);
```