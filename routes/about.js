/* 
   [Em (Giang) phụ trách trang Giới thiệu & Liên hệ]
   Em xây dựng trang này để giới thiệu về sứ mệnh của nhóm em và 
   cung cấp một kênh để người dùng có thể gửi góp ý trực tiếp về cho nhóm ạ.
*/

const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// TRANG GIỚI THIỆU
router.get("/", (req, res) =>
  res.render("about", { success: null, error: null }),
);

/**
 * Xử lý khi thầy gửi Form góp ý (POST)
 * Logic: Em nhận thông tin -> Kiểm tra xem thầy có bỏ trống trường nào không -> Lưu vào bảng 'contacts' ạ.
 */
router.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;
  
  if (!name || !email || !message) {
    return res.render("about", {
      error: "Thầy vui lòng điền đầy đủ thông tin để em dễ phản hồi lại ạ.",
      success: null,
    });
  }
  
  // Em thực hiện lưu góp ý vào DB để nhóm em có thể đọc được sau này ạ
  await pool.execute(
    "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
    [name, email, message],
  );
  
  res.render("about", {
    success: "Em đã nhận được ý kiến của thầy rồi ạ! Cảm ơn thầy đã góp ý cho nhóm em.",
    error: null,
  });
});

module.exports = router;
