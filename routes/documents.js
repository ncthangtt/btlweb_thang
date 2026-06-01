const express = require("express");
const router = express.Router();
const { db } = require("../config/db");

// Trang danh sách tài liệu (Có bộ lọc môn học và tìm kiếm)
router.get("/", (req, res) => {
  // Bỏ chữ async
  const { subject, q } = req.query;

  // 1. Thêm điều kiện bắt buộc: status = 1 (Chỉ lấy tài liệu đã duyệt)
  let sql = "SELECT * FROM documents WHERE status = 1";
  const params = [];

  if (subject) {
    sql += " AND subject = ?";
    params.push(subject);
  }
  if (q) {
    sql += " AND (title LIKE ? OR description LIKE ?)";
    params.push(`%${q}%`, `%${q}%`);
  }

  sql += " ORDER BY created_at DESC";

  try {
    // Sửa lại cú pháp query của better-sqlite3
    const docs = db.prepare(sql).all(params);

    // Tiện thể lọc luôn danh sách môn học từ những tài liệu ĐÃ DUYỆT để giao diện chuẩn hơn
    const subjectsRows = db
      .prepare(
        "SELECT DISTINCT subject FROM documents WHERE status = 1 AND subject IS NOT NULL ORDER BY subject",
      )
      .all();

    // Biến đổi mảng object thành mảng string tên môn học cho giống logic cũ của m
    const subjects = subjectsRows.map((row) => row.subject);

    res.render("documents", {
      docs,
      subjects,
      q: q || "",
      selectedSubject: subject || "",
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server khi lấy danh sách tài liệu");
  }
});

// Trang chi tiết một tài liệu
router.get("/:id", (req, res) => {
  // Bỏ chữ async
  const docId = req.params.id;

  try {
    // 2. Chỉ cho phép xem chi tiết nếu tài liệu đó ĐÃ DUYỆT (status = 1)
    const doc = db
      .prepare(
        `
      SELECT d.*, u.username
      FROM documents d
      LEFT JOIN users u ON d.uploaded_by = u.id
      WHERE d.id = ? AND d.status = 1
    `,
      )
      .get(docId); // Dùng .get() để lấy ra 1 dòng duy nhất (thay cho rows[0])

    if (!doc) return res.status(404).render("404");

    // Tăng lượt xem (Tăng view_count)
    db.prepare(
      "UPDATE documents SET view_count = view_count + 1 WHERE id = ?",
    ).run(docId);

    // Lấy danh sách bình luận của tài liệu này
    const comments = db
      .prepare(
        "SELECT * FROM comments WHERE document_id = ? ORDER BY created_at DESC",
      )
      .all(docId);

    // Lấy tài liệu liên quan (Cùng môn học, khác id hiện tại và cũng phải ĐÃ DUYỆT)
    const related = db
      .prepare(
        "SELECT * FROM documents WHERE subject = ? AND id != ? AND status = 1 LIMIT 4",
      )
      .all(doc.subject, docId);

    res.render("document", { doc, comments, related });
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server khi tải chi tiết tài liệu");
  }
});

module.exports = router;
