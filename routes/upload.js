/*
   [Giang phụ trách phần Upload tài liệu]
   Sử dụng thư viện Multer để xử lý việc tải lên các tệp tin từ phía Client.
   Cài đặt thêm các bộ lọc về định dạng và kích thước file để hệ thống được an toàn ạ.
*/

const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const { db } = require("../config/db");
const { isAuthenticated } = require("../middleware/auth");

// CẤU HÌNH LƯU TRỮ (Storage)
// Tạo tên file theo kiểu Timestamp + Random để chắc chắn không bao giờ bị trùng tên trên server
const storage = multer.diskStorage({
  destination: "public/uploads/",
  filename: (req, file, cb) => {
    const safe = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, safe + path.extname(file.originalname));
  },
});

// BỘ LỌC FILE (Security Filter)
// Chỉ cho phép các định dạng tài liệu học tập phổ biến.
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = [".pdf", ".doc", ".docx", ".ppt", ".pptx"];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) return cb(null, true);
    cb(
      new Error("Nhóm em chỉ cho phép file PDF, DOC, DOCX, PPT, PPTX thôi ạ."),
    );
  },
  limits: { fileSize: 20 * 1024 * 1024 }, // Em giới hạn mỗi file tối đa 20MB cho nhẹ server ạ
});

// Hiển thị trang upload - Dùng middleware isAuthenticated để bắt đăng nhập trước khi vào /upload
router.get("/", isAuthenticated, (req, res) =>
  res.render("upload", { error: null, success: null }),
);

/**
 * Xử lý khi user bấm nút 'Tải lên' (POST)
 * Logic: Nhận file -> Lưu vào folder uploads -> Lưu thông tin vào DB.
 * Đặc biệt: Thiết lập status = 0 để bài đăng vào danh sách chờ, đợi admin duyệt mới hiện lên.
 */
router.post("/", isAuthenticated, (req, res) => {
  upload.single("file")(req, res, (err) => {
    if (err) return res.render("upload", { error: err.message, success: null });
    if (!req.file)
      return res.render("upload", {
        error: "Chưa chọn file tài liệu",
        success: null,
      });

    const { title, description, subject } = req.body;
    if (!title || !subject)
      return res.render("upload", {
        error: "Vui lòng nhập tiêu đề và chọn môn học",
        success: null,
      });

    try {
      // Logic phân luồng duyệt bài: Nếu chính Admin đăng thì không cần chờ duyệt.
      const userRole =
        req.session && req.session.user ? req.session.user.role : "user";
      const status = userRole === "admin" ? 1 : 0;

      const stmt = db.prepare(
        "INSERT INTO documents (title, description, subject, file_path, uploaded_by, status) VALUES (?, ?, ?, ?, ?, ?)",
      );

      stmt.run(
        title,
        description || "",
        subject,
        req.file.filename,
        req.session.user.id,
        status,
      );

      if (userRole === "admin") {
        res.redirect("/admin/documents");
      } else {
        res.render("upload", {
          error: null,
          success: "Tài liệu đã được đăng tải và đang chờ admin duyệt",
        });
      }
    } catch (dbError) {
      console.error(dbError);
      res.render("upload", {
        error: "Gặp lỗi khi lưu vào database",
        success: null,
      });
    }
  });
});

module.exports = router;
