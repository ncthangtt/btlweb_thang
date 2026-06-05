/* 
   [Phú phụ trách logic trang chủ]
   Đây là nơi em điều hướng người dùng ngay khi vừa truy cập website.
   Em thực hiện truy vấn để lấy ra các tài liệu 'Hot' và 'Mới nhất' để hiện lên trang chủ cho bắt mắt ạ.
*/

const express = require("express");
const router = express.Router();
const { db } = require("../config/db");

router.get("/", (req, res) => {
  try {
    // 1. Tiêu chí: Tài liệu nổi bật (HOT)
    // Em sắp xếp theo view_count giảm dần để thầy thấy bài nào được xem nhiều nhất hiện lên đầu ạ.
    const featured = db
      .prepare("SELECT * FROM documents WHERE status = 1 ORDER BY view_count DESC LIMIT 6")
      .all();

    // 2. Tiêu chí: Tài liệu mới nhất
    // Em dựa vào thời gian tạo (created_at) để user cập nhật được các tài liệu vừa đăng ạ.
    const recent = db
      .prepare("SELECT * FROM documents WHERE status = 1 ORDER BY created_at DESC LIMIT 6")
      .all();

    // Sau khi có dữ liệu, em render ra trang index.ejs ạ
    res.render("index", { featured, recent });
  } catch (err) {
    console.error("Lỗi trang chủ:", err);
    res.status(500).send("Lỗi server khi tải trang chủ rồi ạ, thầy thông cảm cho nhóm em.");
  }
});

module.exports = router;
