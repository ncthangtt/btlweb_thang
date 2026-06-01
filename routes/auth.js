const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const pool = require("../config/db");

// Vào login lần đầu tiên
router.get("/login", (req, res) => res.render("login", { error: null }));

// So sánh thông tin đăng nhập với thông tin ở database
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const [rows] = await pool.execute("SELECT * FROM users WHERE username = ?", [
    username,
  ]);
  if (!rows.length || !(await bcrypt.compare(password, rows[0].password))) {
    return res.render("login", {
      error: "Tên đăng nhập hoặc mật khẩu không đúng",
    });
  }
  req.session.user = {
    id: rows[0].id,
    username: rows[0].username,
    role: rows[0].role,
  };
  // Kiểm tra nếu là admin thì vào phần /admin còn nếu không thì vào /
  res.redirect(rows[0].role === "admin" ? "/admin" : "/");
});

// Vào đăng ký lần đầu tiên
router.get("/register", (req, res) => res.render("register", { error: null }));

// Kiểm tra thông tin đăng ký(tên đăng nhập, email, password phải trùng khớp 2 lần)
router.post("/register", async (req, res) => {
  const { username, email, password, confirm } = req.body;
  if (password !== confirm)
    return res.render("register", { error: "Mật khẩu xác nhận không khớp" });
  const [exists] = await pool.execute(
    "SELECT id FROM users WHERE username = ? OR email = ?",
    [username, email],
  );
  if (exists.length)
    return res.render("register", {
      error: "Tên đăng nhập hoặc email đã tồn tại",
    });
  const hash = await bcrypt.hash(password, 10);
  await pool.execute(
    "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, 'user')",
    [username, email, hash],
  );
  res.redirect("/auth/login");
});

// Nếu nhận được /logout thì xóa bỏ phiên đăng nhập và về trang chủ /
router.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/");
});

// Xuất route ra ngoài
module.exports = router;
