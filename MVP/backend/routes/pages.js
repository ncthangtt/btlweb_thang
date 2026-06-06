const express = require("express");
const fs = require("fs");
const path = require("path");
const db = require("../database/db");
const upload = require("../utils/upload");

const router = express.Router();
const uploadDir = path.join(__dirname, "..", "..", "public", "uploads");

function getSubjects() {
  return db.prepare("SELECT DISTINCT subject FROM documents ORDER BY subject").all().map((row) => row.subject);
}

function getStats() {
  return {
    totalDocs: db.prepare("SELECT COUNT(*) AS value FROM documents").get().value,
    totalComments: db.prepare("SELECT COUNT(*) AS value FROM comments").get().value,
    totalViews: db.prepare("SELECT COALESCE(SUM(view_count), 0) AS value FROM documents").get().value
  };
}

router.get("/", (req, res) => {
  const featured = db.prepare("SELECT * FROM documents ORDER BY view_count DESC, created_at DESC LIMIT 6").all();
  const recent = db.prepare("SELECT * FROM documents ORDER BY created_at DESC LIMIT 6").all();
  res.render("home", { title: "Trang chủ", featured, recent, stats: getStats() });
});

router.get("/documents", (req, res) => {
  const q = (req.query.q || "").trim();
  const subject = (req.query.subject || "").trim();
  const params = [];
  let sql = "SELECT * FROM documents WHERE 1 = 1";

  if (q) {
    sql += " AND (title LIKE ? OR description LIKE ?)";
    params.push(`%${q}%`, `%${q}%`);
  }

  if (subject) {
    sql += " AND subject = ?";
    params.push(subject);
  }

  sql += " ORDER BY created_at DESC";
  const docs = db.prepare(sql).all(...params);
  res.render("documents", { title: "Kho tài liệu", docs, subjects: getSubjects(), q, selectedSubject: subject });
});

router.get("/documents/:id", (req, res) => {
  const id = Number(req.params.id);
  const doc = db.prepare("SELECT * FROM documents WHERE id = ?").get(id);
  if (!doc) return res.status(404).render("404", { title: "Không tìm thấy tài liệu" });

  db.prepare("UPDATE documents SET view_count = view_count + 1 WHERE id = ?").run(id);
  doc.view_count += 1;

  const comments = db.prepare("SELECT * FROM comments WHERE document_id = ? ORDER BY created_at DESC").all(id);
  const related = db.prepare("SELECT * FROM documents WHERE subject = ? AND id != ? ORDER BY view_count DESC LIMIT 4").all(doc.subject, id);
  res.render("detail", { title: doc.title, doc, comments, related });
});

router.get("/manage", (req, res) => {
  const docs = db.prepare("SELECT * FROM documents ORDER BY created_at DESC").all();
  res.render("manage", {
    title: "Quản lý MVP",
    docs,
    subjects: getSubjects(),
    success: req.query.success || "",
    error: req.query.error || ""
  });
});

router.post("/manage/upload", (req, res) => {
  upload.single("file")(req, res, (err) => {
    if (err) return res.redirect(`/manage?error=${encodeURIComponent(err.message)}`);

    const title = (req.body.title || "").trim();
    const description = (req.body.description || "").trim();
    const subject = (req.body.subject || "").trim();
    const uploader = (req.body.uploader || "Sinh viên ẩn danh").trim();

    if (!title || !description || !subject || !req.file) {
      return res.redirect(`/manage?error=${encodeURIComponent("Vui lòng nhập đủ tiêu đề, mô tả, môn học và chọn file.")}`);
    }

    db.prepare(`
      INSERT INTO documents (title, description, subject, file_name, original_name, uploader)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(title, description, subject, req.file.filename, req.file.originalname, uploader);

    res.redirect(`/manage?success=${encodeURIComponent("Tải tài liệu thành công. Tài liệu đã xuất hiện trong kho MVP.")}`);
  });
});

router.post("/manage/delete/:id", (req, res) => {
  const id = Number(req.params.id);
  const doc = db.prepare("SELECT file_name FROM documents WHERE id = ?").get(id);
  if (doc) {
    db.prepare("DELETE FROM documents WHERE id = ?").run(id);
    const filePath = path.join(uploadDir, doc.file_name);
    if (fs.existsSync(filePath) && !doc.file_name.startsWith("sample-")) fs.unlinkSync(filePath);
  }
  res.redirect(`/manage?success=${encodeURIComponent("Đã xóa tài liệu khỏi bản MVP.")}`);
});

module.exports = router;