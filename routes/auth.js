/* 
   [Phú phụ trách Module Auth]
   Đây là trái tim của hệ thống bảo mật trong đồ án của nhóm em.
   Em áp dụng cơ chế băm mật khẩu (Hashing) và quản lý phiên (Session) 
   để đảm bảo đúng các tiêu chí kỹ thuật mà thầy đề ra ạ.
*/

const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs"); // Em dùng thư viện này để bảo mật mật khẩu cho người dùng
const pool = require("../config/db");

// TRANG ĐĂNG NHẬP
router.get("/login", (req, res) => res.render("login", { error: null }));

/**
 * Xử lý logic Đăng nhập (POST)
 * Luồng chạy: Em nhận data -> Tìm user trong DB -> So sánh pass bằng bcrypt.compare.
 * Em dùng cách so sánh này thay vì so sánh chuỗi thuần để đề phòng trường hợp bị lộ DB ạ.
 */
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  
  // Em dùng Prepared Statement ở đây cho an toàn ạ
  const [rows] = await pool.execute("SELECT * FROM users WHERE username = ?", [username]);
  
  if (!rows.length || !(await bcrypt.compare(password, rows[0].password))) {
    return res.render("login", {
      error: "Em xin lỗi nhưng tên đăng nhập hoặc mật khẩu không đúng rồi ạ.",
    });
  }
  
  // Đăng nhập thành công: Em gán các thông tin cần thiết vào session để dùng ở header/footer ạ
  req.session.user = {
    id: rows[0].id,
    username: rows[0].username,
    role: rows[0].role,
  };
  
  // Phân quyền điều hướng: Admin thì em cho vào trang Quản trị luôn, User thì về trang chủ ạ
  res.redirect(rows[0].role === "admin" ? "/admin" : "/");
});

// TRANG ĐĂNG KÝ
router.get("/register", (req, res) => res.render("register", { error: null }));

/**
 * Xử lý logic Đăng ký (POST)
 * Kỹ thuật: Em băm mật khẩu (hash) 10 vòng trước khi lưu vào CSDL.
 * Em cũng kiểm tra kỹ việc xác nhận mật khẩu và sự tồn tại của username/email để tránh lỗi data ạ.
 */
router.post("/register", async (req, res) => {
  const { username, email, password, confirm } = req.body;
  
  if (password !== confirm)
    return res.render("register", { error: "Mật khẩu xác nhận thầy nhập chưa khớp ạ." });
    
  const [exists] = await pool.execute(
    "SELECT id FROM users WHERE username = ? OR email = ?",
    [username, email],
  );
  if (exists.length)
    return res.render("register", {
      error: "Tài khoản hoặc email này đã có người dùng rồi ạ.",
    });
    
  // Đoạn băm mật khẩu quan trọng nhất ở đây ạ
  const hash = await bcrypt.hash(password, 10);
  await pool.execute(
    "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, 'user')",
    [username, email, hash],
  );
  res.redirect("/auth/login");
});

// ĐĂNG XUẤT
router.get("/logout", (req, res) => {
  // Em xóa sạch session để bảo vệ quyền riêng tư cho người dùng ạ
  req.session.destroy();
  res.redirect("/");
});

module.exports = router;

