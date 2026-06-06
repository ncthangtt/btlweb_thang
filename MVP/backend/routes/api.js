const express = require("express");
const db = require("../database/db");

const router = express.Router();
const blockedWords = ["spam", "hack", "xxx", "cheat", "lừa đảo", "quảng cáo"];

router.post("/comments", (req, res) => {
  const documentId = Number(req.body.document_id);
  const name = (req.body.name || "").trim();
  const content = (req.body.content || "").trim();
  const rating = Number(req.body.rating);

  if (!documentId || !name || !content || !rating) {
    return res.status(400).json({ success: false, message: "Vui lòng nhập đủ tên, nội dung và đánh giá." });
  }

  if (rating < 1 || rating > 5) {
    return res.status(400).json({ success: false, message: "Đánh giá phải nằm trong khoảng 1 đến 5 sao." });
  }

  const lowerContent = content.toLowerCase();
  if (blockedWords.some((word) => lowerContent.includes(word))) {
    return res.status(400).json({ success: false, message: "Bình luận chứa từ khóa không phù hợp." });
  }

  const doc = db.prepare("SELECT id FROM documents WHERE id = ?").get(documentId);
  if (!doc) return res.status(404).json({ success: false, message: "Tài liệu không tồn tại." });

  const result = db.prepare(`
    INSERT INTO comments (document_id, name, content, rating)
    VALUES (?, ?, ?, ?)
  `).run(documentId, name, content, rating);

  const comment = db.prepare("SELECT * FROM comments WHERE id = ?").get(result.lastInsertRowid);
  res.json({ success: true, comment });
});

module.exports = router;