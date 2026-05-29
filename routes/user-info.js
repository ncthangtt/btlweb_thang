const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const { isAuthenticated } = require("../middleware/auth");

// Tìm thông tin người dùng
router.get("/", isAuthenticated, async (req, res) => {
  try {
    const userId = req.session.user ? req.session.user.id : 1;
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

// Xuất router
module.exports = router;
