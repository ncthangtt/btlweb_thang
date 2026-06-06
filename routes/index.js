/*
   [Phú phụ trách logic trang chủ]
   Đây là nơi điều hướng người dùng ngay khi vừa truy cập website.
   Thực hiện truy vấn để lấy ra các tài liệu 'Hot' và 'Mới nhất' để hiện lên trang chủ cho bắt mắt.
*/

const express = require("express");
const router = express.Router();
const { db } = require("../config/db");

router.get("/", (req, res) => {
  try {
    // 1. Tài liệu nổi bật (HOT)
    // Sắp xếp theo view_count giảm dần thấy được bài nhiều view nhất hiện lên đầu.
    const featured = db
      .prepare(
        "SELECT * FROM documents WHERE status = 1 ORDER BY view_count DESC LIMIT 6",
      )
      .all();

    // 2. Tài liệu mới nhất
    // Dựa vào thời gian tạo (created_at) để user cập nhật được các tài liệu vừa đăng
    const recent = db
      .prepare(
        "SELECT * FROM documents WHERE status = 1 ORDER BY created_at DESC LIMIT 6",
      )
      .all();

    // Sau khi có dữ liệu, render ra trang index.ejs
    res.render("index", { featured, recent });
  } catch (err) {
    console.error("Lỗi trang chủ:", err);
    res.status(500).send("Lỗi server khi tải trang chủ");
  }
});

module.exports = router;
