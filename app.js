// [Nhiệm vụ: Hoàng Mạc Gia Phú]
// Chức năng: Khởi tạo Server và cấu hình các Middleware cơ bản
// Tiêu chí: Hệ thống Server-side Rendering và quản lý Session
const express = require('express');
const session = require('express-session');
const path = require('path');

// Khởi tạo SQLite database và seed dữ liệu mẫu
// [Nhiệm vụ: Hoàng Mạc Gia Phú] - Đảm bảo dữ liệu ban đầu cho đồ án
require('./config/init-db');

const app = express();

// [Nhiệm vụ: Trần Thế Quang]
// Tiêu chí: Sử dụng Template Engine EJS để render giao diện phía Server
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Cấu hình Middleware xử lý dữ liệu từ Form (URL-encoded) và JSON (AJAX)
// [Nhiệm vụ: Hoàng Mạc Gia Phú]
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Phục vụ các tệp tĩnh (CSS, JS, Hình ảnh) từ thư mục 'public'
app.use(express.static(path.join(__dirname, 'public')));

// [Nhiệm vụ: Hoàng Mạc Gia Phú]
// Tiêu chí: Quản lý phiên làm việc của người dùng (Session)
// Middleware này cho phép lưu trạng thái đăng nhập trên Server
app.use(session({
  secret: 'hoctap_secret_key_2024',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 } // Session tồn tại trong 1 ngày
}));

// Global Middleware: Gán thông tin user vào res.locals để mọi view EJS có thể truy cập
// [Nhiệm vụ: Hoàng Mạc Gia Phú] - Giúp hiển thị tên người dùng trên Header
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// Định nghĩa các luồng Route chính của hệ thống
// [Phân công: Mỗi thành viên chịu trách nhiệm các Module tương ứng]
app.use('/', require('./routes/index'));           // Trang chủ
app.use('/documents', require('./routes/documents')); // Danh sách tài liệu
app.use('/auth', require('./routes/auth'));       // Đăng nhập/Đăng ký
app.use('/upload', require('./routes/upload'));   // Tải lên tài liệu
app.use('/about', require('./routes/about'));     // Giới thiệu & Liên hệ
app.use('/api', require('./routes/api'));         // Các API bổ trợ (Bình luận)
app.use('/admin', require('./routes/admin'));     // Khu vực Quản trị
app.use('/user-info', require('./routes/user-info')); // Thông tin cá nhân

app.listen(8080, () => console.log('Server chạy tại http://localhost:8080'));
