// [Nhiệm vụ: Hoàng Mạc Gia Phú]
// Chức năng: Các bộ lọc (Middleware) kiểm soát quyền truy cập của người dùng
// Tiêu chí: Phân quyền Admin/User và bảo mật hệ thống

/**
 * Middleware: isAuthenticated
 * Vai trò: Kiểm tra người dùng đã đăng nhập hay chưa trước khi cho phép vào các trang như Upload, User Info.
 * Luồng: Nếu tồn tại req.session.user thì đi tiếp (next), nếu không thì quay về trang Login.
 */
function isAuthenticated(req, res, next) {
  if (req.session.user) return next();
  res.redirect('/auth/login');
}

/**
 * Middleware: isAdmin
 * Vai trò: Bảo vệ các route nhạy cảm của Admin (Duyệt bài, Xóa bình luận).
 * Lý do chọn: Đảm bảo chỉ tài khoản có role 'admin' mới truy cập được /admin/*. 
 * Đây là lớp bảo mật quan trọng nhất của ứng dụng.
 */
function isAdmin(req, res, next) {
  if (req.session.user && req.session.user.role === 'admin') return next();
  res.redirect('/auth/login');
}

module.exports = { isAuthenticated, isAdmin };
