/* 
   [Thắng phụ trách] 
   Đoạn API này em dành riêng để xử lý các yêu cầu AJAX gửi từ phía Client.
   Em chọn cách này thay vì gửi Form truyền thống để trang web không phải load lại, 
   giúp trải nghiệm người dùng hiện đại và mượt mà hơn.
*/

const express = require("express");
const router = express.Router();
const pool = require("../config/db");

/**
 * [Luồng Request-Response của chức năng Bình luận]
 * 1. Request: Client gửi một gói tin JSON chứa nội dung bình luận qua fetch API.
 * 2. Xử lý: Em nhận dữ liệu, kiểm tra các trường bắt buộc và parse số sao đánh giá.
 * 3. Bảo mật: Em dùng Prepared Statement (?) để gán tham số, chống triệt để lỗi SQL Injection.
 * 4. Response: Sau khi insert thành công, em trả về đúng thông tin vừa lưu để JS phía Client hiển thị luôn.
 */
router.post("/comments", async (req, res) => {
  try {
    const { document_id, name, email, content, rating } = req.body;

    // Check sơ bộ dữ liệu đầu vào cho chắc chắn ạ
    if (!document_id || !name || !email || !content || !rating) {
      return res.json({
        success: false,
        message: "Vui lòng điền đầy đủ thông tin",
      });
    }

    const r = parseInt(rating);
    if (r < 1 || r > 5)
      return res.json({ success: false, message: "Đánh giá không hợp lệ" });

    // Đoạn này em dùng pool.execute để tương tác với DB nhanh và an toàn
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
    console.error("Lỗi API bình luận:", e);
    res.json({ success: false, message: "Lỗi server" });
  }
});

module.exports = router;

