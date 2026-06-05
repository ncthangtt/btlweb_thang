// [Nhiệm vụ: Nguyễn Công Thắng]
// Chức năng: Quản trị hệ thống (Admin Panel)
// Tiêu chí: Trang Quản trị, Thống kê dữ liệu và CRUD

const express = require("express");
const router = express.Router();
const { db } = require("../config/db");
const { isAdmin } = require("../middleware/auth");

// Áp dụng Middleware isAdmin để bảo vệ toàn bộ các route trong file này
router.use(isAdmin);

/**
 * Route: GET /admin
 * Chức năng: Dashboard thống kê tổng quan
 * Kỹ thuật: Sử dụng các hàm Aggregate (SUM, COUNT) trong SQL để lấy số liệu thực tế
 */
router.get("/", (req, res) => {
  try {
    const viewsRow = db.prepare("SELECT COALESCE(SUM(view_count), 0) as totalViews FROM documents WHERE status = 1").get();
    const docsRow = db.prepare("SELECT COUNT(*) as totalDocs FROM documents WHERE status = 1").get();
    const usersRow = db.prepare("SELECT COUNT(*) as totalUsers FROM users WHERE role = 'user'").get();
    const commentsRow = db.prepare("SELECT COUNT(*) as totalComments FROM comments").get();

    const totalViews = viewsRow ? viewsRow.totalViews : 0;
    const totalDocs = docsRow ? docsRow.totalDocs : 0;
    const totalUsers = usersRow ? usersRow.totalUsers : 0;
    const totalComments = commentsRow ? commentsRow.totalComments : 0;

    // Lấy danh sách 5 tài liệu mới nhất để hiển thị nhanh
    const recentDocs = db.prepare(`
      SELECT d.*, u.username
      FROM documents d
      LEFT JOIN users u ON d.uploaded_by = u.id
      WHERE d.status = 1
      ORDER BY d.created_at DESC LIMIT 5
    `).all();

    res.render("admin/index", {
      totalViews, totalDocs, totalUsers, totalComments, recentDocs,
    });
  } catch (err) {
    console.error("Lỗi tại trang tổng quan admin:", err);
    res.status(500).send("Lỗi server hiển thị tổng quan");
  }
});

/**
 * Route: POST /admin/documents/delete/:id
 * Chức năng: Xóa tài liệu khỏi hệ thống (CRUD - Delete)
 * [Nhiệm vụ: Nguyễn Công Thắng]
 */
router.post("/documents/delete/:id", (req, res) => {
  try {
    db.prepare("DELETE FROM documents WHERE id = ?").run(req.params.id);
    res.redirect("/admin/documents");
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi khi xóa tài liệu");
  }
});

// ... (Các route khác tương tự)
module.exports = router;
