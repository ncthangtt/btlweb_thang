const express = require("express");
const router = express.Router();
const { db } = require("../config/db"); // Lấy chính xác thuộc tính db ra
const { isAdmin } = require("../middleware/auth");

router.use(isAdmin);

// 1. Trang Tổng quan (Dashboard chính)
router.get("/", (req, res) => {
  try {
    // Lấy object kết quả trước, tránh destructuring trực tiếp từ giá trị có thể undefined
    const viewsRow = db
      .prepare(
        "SELECT COALESCE(SUM(view_count), 0) as totalViews FROM documents WHERE status = 1",
      )
      .get();
    const docsRow = db
      .prepare("SELECT COUNT(*) as totalDocs FROM documents WHERE status = 1")
      .get();
    const usersRow = db
      .prepare("SELECT COUNT(*) as totalUsers FROM users WHERE role = 'user'")
      .get();
    const commentsRow = db
      .prepare("SELECT COUNT(*) as totalComments FROM comments")
      .get();

    // Gán giá trị an toàn
    const totalViews = viewsRow ? viewsRow.totalViews : 0;
    const totalDocs = docsRow ? docsRow.totalDocs : 0;
    const totalUsers = usersRow ? usersRow.totalUsers : 0;
    const totalComments = commentsRow ? commentsRow.totalComments : 0;

    // Lấy 5 tài liệu mới nhất
    const recentDocs = db
      .prepare(
        `
      SELECT d.*, u.username
      FROM documents d
      LEFT JOIN users u ON d.uploaded_by = u.id
      WHERE d.status = 1
      ORDER BY d.created_at DESC LIMIT 5
    `,
      )
      .all();

    res.render("admin/index", {
      totalViews,
      totalDocs,
      totalUsers,
      totalComments,
      recentDocs,
    });
  } catch (err) {
    console.error("Lỗi tại trang tổng quan admin:", err);
    res.status(500).send("Lỗi server hiển thị tổng quan");
  }
});

// 2. Trang quản lý duyệt tài liệu
router.get("/documents", (req, res) => {
  try {
    // Lôi TOÀN BỘ tài liệu trong DB ra (bất kể status nào để admin quản lý)
    const docs = db
      .prepare(
        `
      SELECT d.*, u.username
      FROM documents d
      LEFT JOIN users u ON d.uploaded_by = u.id
      WHERE d.status = 1
      ORDER BY d.created_at DESC
    `,
      )
      .all();

    // Render ra file EJS quản lý tất cả tài liệu
    res.render("admin/documents", { docs });
  } catch (err) {
    console.error("Lỗi tải trang tất cả tài liệu:", err);
    res.status(500).send("Lỗi server tải danh sách tài liệu");
  }
});

// 3. Xử lý chức năng DUYỆT tài liệu (Chuyển status sang 1)
router.post("/documents/approve/:id", (req, res) => {
  try {
    db.prepare("UPDATE documents SET status = 1 WHERE id = ?").run(
      req.params.id,
    );
    res.redirect("/admin/documents");
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi khi duyệt tài liệu");
  }
});

// 4. Xử lý chức năng TỪ CHỐI / XÓA tài liệu
router.post("/documents/delete/:id", (req, res) => {
  try {
    db.prepare("DELETE FROM documents WHERE id = ?").run(req.params.id);
    res.redirect("/admin/documents");
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi khi xóa tài liệu");
  }
});

// 5. Xem cụ thể từng tài liệu để sửa trước khi duyệt
router.get("/documents/edit/:id", (req, res) => {
  try {
    const doc = db
      .prepare("SELECT * FROM documents WHERE id = ?")
      .get(req.params.id);
    if (!doc) return res.redirect("/admin/documents");
    res.render("admin/edit-document", { doc, error: null, success: null });
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server");
  }
});

// 6. Chức năng sửa tài liệu
router.post("/documents/edit/:id", (req, res) => {
  const { title, description, subject } = req.body;
  try {
    db.prepare(
      "UPDATE documents SET title=?, description=?, subject=? WHERE id=?",
    ).run(title, description, subject, req.params.id);
    res.redirect("/admin/documents");
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi cập nhật tài liệu");
  }
});

// 7. Xem tất cả bình luận
router.get("/comments", (req, res) => {
  try {
    const comments = db
      .prepare(
        `
      SELECT c.*, d.title as doc_title
      FROM comments c
      JOIN documents d ON c.document_id = d.id
      ORDER BY c.created_at DESC
    `,
      )
      .all();
    res.render("admin/comments", { comments });
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi tải bình luận");
  }
});

// 8. Xóa bình luận
router.post("/comments/delete/:id", (req, res) => {
  try {
    db.prepare("DELETE FROM comments WHERE id = ?").run(req.params.id);
    res.redirect("/admin/comments");
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi xóa bình luận");
  }
});
// 9. Trang duyệt tài liệu
router.get("/pending-document", (req, res) => {
  try {
    // CHỈ lôi những tài liệu có status = 0 (Chờ duyệt)
    const docs = db
      .prepare(
        `
      SELECT d.*, u.username
      FROM documents d
      LEFT JOIN users u ON d.uploaded_by = u.id
      WHERE d.status = 0
      ORDER BY d.created_at DESC
    `,
      )
      .all();

    // Render chuẩn ra file giao diện duyệt
    res.render("admin/pending-documents", { docs });
  } catch (err) {
    console.error("Lỗi tải trang chờ duyệt:", err);
    res.status(500).send("Lỗi server tải danh sách chờ duyệt");
  }
});

module.exports = router;
