const express = require("express");
const router = express.Router();
const { db } = require("../config/db");

// Tìm kiếm tài liệu hot nhất và mới nhất trong cơ sở dữ liệu (Chỉ lấy bài đã duyệt)
router.get("/", (req, res) => {
  // Bỏ chữ async
  try {
    // 1. Chỉ lấy 6 tài liệu HOT NHẤT đã được duyệt (status = 1)
    const featured = db
      .prepare(
        "SELECT * FROM documents WHERE status = 1 ORDER BY view_count DESC LIMIT 6",
      )
      .all();

    // 2. Chỉ lấy 6 tài liệu MỚI NHẤT đã được duyệt (status = 1)
    const recent = db
      .prepare(
        "SELECT * FROM documents WHERE status = 1 ORDER BY created_at DESC LIMIT 6",
      )
      .all();

    res.render("index", { featured, recent });
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server khi tải trang chủ");
  }
});

// Xuất route ra ngoài
module.exports = router;
