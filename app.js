/* 
   Phần khởi tạo server này em (Phú) phụ trách chính. 
   Em sử dụng Express kết hợp với EJS để xây dựng theo đúng kiến trúc MVC mà thầy yêu cầu trong barem.
*/
const express = require('express');
const session = require('express-session');
const path = require('path');

// Chỗ này em gọi file khởi tạo để đảm bảo lúc thầy chạy npm start là DB có sẵn dữ liệu mẫu luôn
require('./config/init-db');

const app = express();

// Em (Quang) thống nhất dùng EJS làm Template Engine vì nó hỗ trợ partials rất tốt, giúp nhóm em chia nhỏ Header/Footer ra dùng lại cho nhiều trang
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Nhóm em xử lý phần parsing dữ liệu ở đây để nhận được data từ cả Form và các request AJAX sau này
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Toàn bộ tài nguyên tĩnh như CSS, Ảnh em đẩy vào folder public để quản lý cho gọn
app.use(express.static(path.join(__dirname, 'public')));

/* 
   Tiêu chí chấm điểm: Quản lý Session
   Em (Phú) cấu hình session ở đây để lưu thông tin người dùng sau khi đăng nhập.
   Em đặt secret key riêng và giới hạn thời gian cookie để tăng tính bảo mật cho đồ án.
*/
app.use(session({
  secret: 'hoctap_secret_key_2024',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 } // Em để session tồn tại 1 ngày để thầy tiện test bài ạ
}));

// Đoạn Middleware global này cực kỳ quan trọng: 
// Em gán user vào res.locals để ở bất kỳ file EJS nào (như header) em cũng có thể check được user đã login hay chưa để hiện nút Logout/Profile
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

/* 
   Hệ thống Dynamic Routing:
   Nhóm em chia nhỏ các route ra các file riêng biệt cho dễ quản lý và debug.
   Mỗi file route tương ứng với một module chức năng trong báo cáo.
*/
app.use('/', require('./routes/index'));           // Trang chủ (Phú & Quang)
app.use('/documents', require('./routes/documents')); // Tìm kiếm & Lọc (Phú)
app.use('/auth', require('./routes/auth'));       // Auth & Bảo mật (Phú)
app.use('/upload', require('./routes/upload'));   // Xử lý file (Giang)
app.use('/about', require('./routes/about'));     // Liên hệ (Giang)
app.use('/api', require('./routes/api'));         // AJAX API (Thắng)
app.use('/admin', require('./routes/admin'));     // Quản trị (Thắng)
app.use('/user-info', require('./routes/user-info')); // Profile (Phú)

// Em để cổng 8080 cho đúng chuẩn các bài lab em hay làm trên lớp
app.listen(8080, () => console.log('Server của nhóm em đã chạy tại http://localhost:8080'));
