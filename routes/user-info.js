/*
   [Phú phụ trách phần Profile]
   Xây dựng trang này để người dùng có thể xem lại thông tin cá nhân của mình.
   Sử dụng middleware 'isAuthenticated' để đảm bảo chỉ chủ tài khoản mới xem được thông tin này.
*/

const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const { isAuthenticated } = require("../middleware/auth");

router.get("/", isAuthenticated, async (req, res) => {
  try {
    // Lấy ID từ session của người đang đăng nhập hiện tại
    const userId = req.session.user.id;

    // Truy vấn thông tin người dùng
    const [rows] = await pool.execute("SELECT * FROM users WHERE id = ?", [
      userId,
    ]);

    if (!rows || rows.length === 0) {
      return res.status(404).send("Không tìm thấy thông tin người dùng");
    }

    const currentUser = rows[0];
    res.render("user-info", { user: currentUser });
  } catch (error) {
    console.error(error);
    res.status(500).send("Lỗi server");
  }
});

module.exports = router;
