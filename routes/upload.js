const express = require("express");
const router = express.Router();
const multer = require("multer"); // Thư viện dùng cho việc upload file
const path = require("path");
const { db } = require("../config/db");
const { isAuthenticated } = require("../middleware/auth");

// Lưu trữ/Hứng file vừa được upload
const storage = multer.diskStorage({
  destination: "public/uploads/",
  filename: (req, file, cb) => {
    const safe = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, safe + path.extname(file.originalname));
  },
});

// Điều kiện file được upload
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = [".pdf", ".doc", ".docx", ".ppt", ".pptx"];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) return cb(null, true);
    cb(new Error("Chỉ cho phép file PDF, DOC, DOCX, PPT, PPTX"));
  },
  limits: { fileSize: 20 * 1024 * 1024 },
});

// Vào upload lần đầu tiên
router.get("/", isAuthenticated, (req, res) =>
  res.render("upload", { error: null, success: null }),
);

// Sau khi upload xong thì lưu trữ vào database và thông báo
router.post("/", isAuthenticated, (req, res) => {
  upload.single("file")(req, res, (err) => {
    if (err) return res.render("upload", { error: err.message, success: null });
    if (!req.file)
      return res.render("upload", {
        error: "Vui lòng chọn file tài liệu",
        success: null,
      });

    const { title, description, subject } = req.body;
    if (!title || !subject)
      return res.render("upload", {
        error: "Vui lòng nhập tiêu đề và môn học",
        success: null,
      });

    try {
      // 1. TỰ ĐỘNG CHECK QUYỀN: Nếu là admin thì status = 1, ngược lại status = 0
      const userRole =
        req.session && req.session.user ? req.session.user.role : "user";
      const status = userRole === "admin" ? 1 : 0;

      // 2. Thêm cột status vào câu lệnh INSERT và truyền 6 dấu chấm hỏi (?) ứng với 6 tham số
      const stmt = db.prepare(
        "INSERT INTO documents (title, description, subject, file_path, uploaded_by, status) VALUES (?, ?, ?, ?, ?, ?)",
      );

      // 3. Chạy câu lệnh, truyền biến status động vừa check ở trên vào cuối
      stmt.run(
        title,
        description || "",
        subject,
        req.file.filename,
        req.session.user.id,
        status, // <--- Nhận giá trị status động (1 nếu là admin, 0 nếu là user)
      );

      // 4. PHÂN LUỒNG ĐIỀU HƯỚNG/THÔNG BÁO
      if (userRole === "admin") {
        // Nếu là Admin, đẩy thẳng về trang quản lý tài liệu đã duyệt luôn cho tiện
        res.redirect("/admin/documents");
      } else {
        // Nếu là User thường, render lại trang và thông báo chờ duyệt
        res.render("upload", {
          error: null,
          success: "Tải lên tài liệu thành công! Vui lòng chờ Admin phê duyệt.",
        });
      }
    } catch (dbError) {
      console.error(dbError);
      res.render("upload", {
        error: "Có lỗi xảy ra khi lưu vào database",
        success: null,
      });
    }
  });
});

// Xuất route ra ngoài
module.exports = router;
