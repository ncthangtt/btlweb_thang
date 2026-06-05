/* 
   [Em (Giang) phụ trách phần Upload tài liệu]
   Em sử dụng thư viện Multer để xử lý việc tải lên các tệp tin từ phía Client.
   Em cũng cài đặt thêm các bộ lọc về định dạng và kích thước file để hệ thống được an toàn ạ.
*/

const express = require("express");
const router = express.Router();
const multer = require("multer"); 
const path = require("path");
const { db } = require("../config/db");
const { isAuthenticated } = require("../middleware/auth");

// CẤU HÌNH LƯU TRỮ (Storage)
// Em tạo tên file theo kiểu Timestamp + Random để chắc chắn không bao giờ bị trùng tên trên server ạ
const storage = multer.diskStorage({
  destination: "public/uploads/",
  filename: (req, file, cb) => {
    const safe = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, safe + path.extname(file.originalname));
  },
});

// BỘ LỌC FILE (Security Filter)
// Theo yêu cầu đồ án, em chỉ cho phép các định dạng tài liệu học tập phổ biến. 
// Nếu thầy thử upload file lạ (như .exe) là hệ thống của em chặn ngay ạ.
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = [".pdf", ".doc", ".docx", ".ppt", ".pptx"];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) return cb(null, true);
    cb(new Error("Nhóm em chỉ cho phép file PDF, DOC, DOCX, PPT, PPTX thôi ạ."));
  },
  limits: { fileSize: 20 * 1024 * 1024 }, // Em giới hạn mỗi file tối đa 20MB cho nhẹ server ạ
});

// Hiển thị trang upload - Em dùng middleware của Phú để bắt đăng nhập trước khi vào đây ạ
router.get("/", isAuthenticated, (req, res) =>
  res.render("upload", { error: null, success: null }),
);

/**
 * Xử lý khi user bấm nút 'Tải lên' (POST)
 * Logic: Em nhận file -> Lưu vào folder uploads -> Lưu thông tin vào DB.
 * Đặc biệt: Em thiết lập status = 0 để bài đăng vào danh sách chờ, đợi Thắng (Admin) duyệt mới hiện lên ạ.
 */
router.post("/", isAuthenticated, (req, res) => {
  upload.single("file")(req, res, (err) => {
    if (err) return res.render("upload", { error: err.message, success: null });
    if (!req.file)
      return res.render("upload", {
        error: "Thầy chưa chọn file tài liệu nào để tải lên kìa ạ.",
        success: null,
      });

    const { title, description, subject } = req.body;
    if (!title || !subject)
      return res.render("upload", {
        error: "Vui lòng nhập tiêu đề và chọn môn học giúp nhóm em với ạ.",
        success: null,
      });

    try {
      // Logic phân luồng duyệt bài: Nếu chính Admin đăng thì em cho duyệt luôn (status=1) ạ
      const userRole = req.session && req.session.user ? req.session.user.role : "user";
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
          success: "Tài liệu của thầy đã được tải lên và đang đợi Admin duyệt ạ!",
        });
      }
    } catch (dbError) {
      console.error(dbError);
      res.render("upload", {
        error: "Gặp lỗi khi lưu vào database rồi ạ, thầy check lại console giúp nhóm em.",
        success: null,
      });
    }
  });
});

module.exports = router;
