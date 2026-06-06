/*
   [Giang phụ trách trang Giới thiệu & Liên hệ]
   Xây dựng trang này để giới thiệu về sứ mệnh của nhóm em và
   cung cấp một kênh để người dùng có thể gửi góp ý trực tiếp về cho nhóm.
*/

const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// TRANG GIỚI THIỆU
router.get("/", (req, res) =>
  res.render("about", { success: null, error: null }),
);

/**
 * Xử lý khi user gửi Form góp ý (POST)
 * Logic: Nhận thông tin -> Kiểm tra xem có bỏ trống trường nào không -> Lưu vào bảng 'contacts'.
 */
router.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.render("about", {
      error: "Vui lòng điền đầy đủ thông tin",
      success: null,
    });
  }

  // Thực hiện lưu góp ý vào DB
  await pool.execute(
    "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
    [name, email, message],
  );

  res.render("about", {
    success: "Đã gửi ý kiến thành công",
    error: null,
  });
});

module.exports = router;
