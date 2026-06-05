/* 
   [Phú phụ trách phần Profile]
   Em xây dựng trang này để người dùng có thể xem lại thông tin cá nhân của mình.
   Em sử dụng middleware 'isAuthenticated' để đảm bảo chỉ chủ nhân tài khoản mới xem được thông tin này ạ.
*/

const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const { isAuthenticated } = require("../middleware/auth");

router.get("/", isAuthenticated, async (req, res) => {
  try {
    // Em lấy ID từ session của người đang đăng nhập hiện tại ạ
    const userId = req.session.user ? req.session.user.id : 1;
    
    // Truy vấn lấy đủ thông tin để hiện lên giao diện Profile cá nhân hóa
    const [rows] = await pool.execute("SELECT * FROM users WHERE id = ?", [userId]);
    
    if (!rows || rows.length === 0) {
      return res.status(404).send("Em không tìm thấy thông tin của thầy trong hệ thống ạ.");
    }
    
    const currentUser = rows[0];
    res.render("user-info", { user: currentUser });
  } catch (error) {
    console.error(error);
    res.status(500).send("Gặp lỗi server khi lấy thông tin cá nhân rồi ạ.");
  }
});

module.exports = router;
