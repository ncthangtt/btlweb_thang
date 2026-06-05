/* 
   [Phần này em (Phú) phụ trách giải trình trong Phụ lục Báo cáo]
   Em xây dựng các Middleware kiểm soát truy cập để bảo vệ tài nguyên hệ thống.
   Việc tách riêng các hàm này giúp code ở routes sạch hơn và đúng tiêu chí bảo mật của đồ án.
*/

/**
 * Middleware: isAuthenticated
 * Mục đích: Em dùng hàm này để 'gác cổng' cho các trang như Upload hay Xem Profile.
 * Cách chạy: Em kiểm tra xem trong session có thông tin user không. 
 * Nếu chưa đăng nhập, em bắt user quay lại trang Login ngay, tránh việc truy cập trái phép qua URL.
 */
function isAuthenticated(req, res, next) {
  if (req.session.user) return next();
  res.redirect('/auth/login');
}

/**
 * Middleware: isAdmin
 * Mục đích: Đây là lớp bảo mật cao hơn cho khu vực Quản trị (/admin).
 * Lý do chọn: Em kết hợp check session và check thuộc tính role. 
 * Chỉ ai có role là 'admin' mới đi tiếp được, còn lại em chặn hết để đảm bảo an toàn dữ liệu hệ thống.
 */
function isAdmin(req, res, next) {
  if (req.session.user && req.session.user.role === 'admin') return next();
  res.redirect('/auth/login');
}

module.exports = { isAuthenticated, isAdmin };
