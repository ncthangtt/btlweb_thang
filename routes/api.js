// [Nhiệm vụ: Nguyễn Công Thắng]
// Chức năng: API xử lý các tác vụ không đồng bộ (AJAX)
// Tiêu chí: Hệ thống Bình luận & Đánh giá sử dụng AJAX/fetch

const express = require("express");
const router = express.Router();
const pool = require("../config/db");

/**
 * Route: POST /api/comments
 * Vai trò: Tiếp nhận và lưu bình luận mới từ Client gửi qua fetch API.
 * Luồng Request-Response:
 * 1. Nhận dữ liệu JSON từ body (document_id, name, content, rating).
 * 2. Kiểm tra tính hợp lệ của dữ liệu.
 * 3. Thực hiện SQL INSERT vào bảng comments.
 * 4. Trả về JSON chứa thông tin bình luận vừa tạo để Client hiển thị ngay lập tức (không load trang).
 */
router.post("/comments", async (req, res) => {
  try {
    const { document_id, name, email, content, rating } = req.body;
    if (!document_id || !name || !email || !content || !rating) {
      return res.json({
        success: false,
        message: "Vui lòng điền đầy đủ thông tin",
      });
    }
    const r = parseInt(rating);
    if (r < 1 || r > 5)
      return res.json({ success: false, message: "Đánh giá không hợp lệ" });

    // Sử dụng Prepared Statement để chống tấn công SQL Injection
    const [result] = await pool.execute(
      "INSERT INTO comments (document_id, name, email, content, rating) VALUES (?, ?, ?, ?, ?)",
      [document_id, name, email, content, r],
    );

    const now = new Date();
    res.json({
      success: true,
      comment: {
        id: result.insertId,
        name,
        email,
        content,
        rating: r,
        created_at: now.toLocaleString("vi-VN"),
      },
    });
  } catch (e) {
    res.json({ success: false, message: "Lỗi server" });
  }
});

module.exports = router;
