/*
   [Phú phụ trách khởi tạo hệ thống]
   File này cực kỳ quan trọng, nó tự động tạo bảng và chèn dữ liệu mẫu cho đồ án.
   Nhóm em thiết kế Schema gồm 4 bảng chính: users, documents, comments và contacts
   với các mối quan hệ khóa ngoại chặt chẽ ạ.
*/

const Database = require("better-sqlite3");
const path = require("path");
const bcrypt = require("bcryptjs");

const db = new Database(path.join(__dirname, "../astudy.db"));
db.pragma("foreign_keys = ON");

// KHỞI TẠO CẤU TRÚC BẢNG (DDL)
// Lưu ý của nhóm em: Đoạn DROP TABLE này giúp reset lại môi trường mỗi khi khởi động server,
// đảm bảo dữ liệu test luôn đúng theo Seed data ban đầu.
db.exec(`
  DROP TABLE IF EXISTS users;
  DROP TABLE IF EXISTS comments;
  DROP TABLE IF EXISTS documents;

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    role TEXT DEFAULT 'user' CHECK(role IN ('admin','user')),
    created_at TEXT DEFAULT (datetime('now','localtime'))
  );

  CREATE TABLE IF NOT EXISTS documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    subject TEXT,
    file_path TEXT NOT NULL,
    uploaded_by INTEGER,
    view_count INTEGER DEFAULT 0,
    status INTEGER, -- 0: Chờ duyệt, 1: Đã duyệt
    created_at TEXT DEFAULT (datetime('now','localtime')),
    updated_at TEXT DEFAULT (datetime('now','localtime')),
    FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    document_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    content TEXT NOT NULL,
    rating INTEGER CHECK(rating BETWEEN 1 AND 5),
    created_at TEXT DEFAULT (datetime('now','localtime')),
    FOREIGN KEY (document_id) REFERENCES documents(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now','localtime'))
  );
`);

// CHÈN DỮ LIỆU MẪU (SEED DATA)
const adminExists = db
  .prepare("SELECT id FROM users WHERE username = 'admin'")
  .get();
if (!adminExists) {
  // Tài khoản Admin: admin / mật khẩu: admin123
  // Băm mật khẩu ngay từ lúc seed để đảm bảo tính bảo mật
  const hash = bcrypt.hashSync("admin123", 10);
  db.prepare(
    "INSERT INTO users (username, password, email, role) VALUES (?, ?, ?, ?)",
  ).run("admin", hash, "admin@study.vn", "admin");

  // Khởi tạo tài liệu mẫu
  const docs = [
    [
      "Tài liệu Giải tích 1",
      "Tổng hợp tài liệu Giải tích 1 đầy đủ: giáo trình, bài giảng, đề thi,...",
      "Toán cao cấp",
      "giaitich1.pdf",
      1,
      120,
      1,
    ],
    [
      "Trọn bộ bài giảng Lập trình C",
      "Slide bài giảng lập trình C cơ bản đến nâng cao",
      "Lập trình",
      "LapTrinhC.pdf",
      1,
      95,
      1,
    ],
    [
      "Ebook Vật Lý đại cương 1",
      "Tài liệu Vật lý đại cương cho sinh viên",
      "Lý đại cương",
      "ebookvldc1.pdf",
      1,
      78,
      1,
    ],
    [
      "Tài liệu môn Cơ sở dữ liệu HUST",
      "Tổng hợp các file tài liệu môn cơ sở dữ liệu",
      "Lập trình",
      "cosodulieu.pdf",
      1,
      210,
      1,
    ],
    [
      "Giáo trình triết học Mác - Lênin",
      "Tổng hợp lý thuyết triết học",
      "Triết học",
      "trietmac.pdf",
      1,
      55,
      1,
    ],
    [
      "Tổng hợp tài liệu môn Hóa đại cương (nhiều nhóm ngành)",
      "Dưới đây là tổng hợp các file tài liệu Hóa đại cương mà mình sưu tầm được",
      "Hóa đại cương",
      "hoadaicuong.pdf",
      1,
      42,
      1,
    ],
    [
      "Xác suất thống kê - Tổng hợp lý thuyết",
      "Toàn bộ lý thuyết xác suất kèm ví dụ minh họa.",
      "Toán cao cấp",
      "xacsuat.pdf",
      1,
      88,
      1,
    ],
    [
      "Lập trình Python cho người mới bắt đầu",
      "Học Python từ zero, phù hợp cho sinh viên không có nền tảng lập trình.",
      "Lập trình",
      "python.pdf",
      1,
      145,
      1,
    ],
  ];

  const insertDoc = db.prepare(
    "INSERT INTO documents (title, description, subject, file_path, uploaded_by, view_count, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
  );
  docs.forEach((d) => insertDoc.run(...d));

  // Khởi tạo bình luận mẫu
  db.prepare(
    "INSERT INTO comments (document_id, name, email, content, rating) VALUES (1, 'Nguyễn Công Thắng', 'nct@gmail.com', 'Tài liệu rất hay và dễ hiểu, cảm ơn bạn!', 5)",
  ).run();
  db.prepare(
    "INSERT INTO comments (document_id, name, email, content, rating) VALUES (3, 'Vương Thị Quỳnh Giang', 'vtqg@gmail.com', 'Nội dung đầy đủ, phù hợp cho ôn thi.', 4)",
  ).run();
  db.prepare(
    "INSERT INTO comments (document_id, name, email, content, rating) VALUES (4, 'Hoàng Mạc Gia Phú', 'hmgp@gmail.com', 'Bài tập có giải chi tiết rất hữu ích!', 5)",
  ).run();
  db.prepare(
    "INSERT INTO comments (document_id, name, email, content, rating) VALUES (8, 'Nguyễn Việt Tùng', 'nvt@gmail.com', 'Tài liệu vô cùng bổ ích', 5)",
  ).run();

  console.log("✅ Database đã được khởi tạo");
}

module.exports = db;
