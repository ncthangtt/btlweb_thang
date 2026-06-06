const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");

const databaseDir = __dirname;
const uploadDir = path.join(__dirname, "..", "..", "public", "uploads");
fs.mkdirSync(databaseDir, { recursive: true });
fs.mkdirSync(uploadDir, { recursive: true });

const db = new Database(path.join(databaseDir, "astudy_mvp.db"));
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    subject TEXT NOT NULL,
    file_name TEXT NOT NULL,
    original_name TEXT NOT NULL,
    uploader TEXT NOT NULL,
    view_count INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
  );

  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    document_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    content TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
    created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
    FOREIGN KEY (document_id) REFERENCES documents(id) ON DELETE CASCADE
  );
`);

const count = db.prepare("SELECT COUNT(*) AS total FROM documents").get().total;
if (count === 0) {
  const insertDoc = db.prepare(`
    INSERT INTO documents (title, description, subject, file_name, original_name, uploader, view_count)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const seedDocs = [
    [
      "Tài liệu Giải tích 1",
      "Tổng hợp công thức, ví dụ và đề ôn tập Giải tích 1 cho sinh viên năm nhất.",
      "Toán cao cấp",
      "sample-giaitich1.pdf",
      "giaitich1.pdf",
      "Nhóm A+ Study",
      128
    ],
    [
      "Trọn bộ bài giảng Lập trình C",
      "Slide nhập môn lập trình C, biến, hàm, mảng, con trỏ và bài tập thực hành.",
      "Lập trình",
      "sample-laptrinhc.pdf",
      "LapTrinhC.pdf",
      "Nhóm A+ Study",
      96
    ],
    [
      "Cơ sở dữ liệu HUST",
      "Tóm tắt lý thuyết quan hệ, SQL, chuẩn hóa dữ liệu và đề luyện tập.",
      "Lập trình",
      "sample-cosodulieu.pdf",
      "cosodulieu.pdf",
      "Nhóm A+ Study",
      214
    ],
    [
      "Vật lý đại cương 1",
      "Tài liệu ôn tập động học, động lực học, công năng lượng và dao động cơ.",
      "Lý đại cương",
      "sample-vatly.pdf",
      "vatlydaicuong.pdf",
      "Nhóm A+ Study",
      73
    ]
  ];

  seedDocs.forEach((doc) => insertDoc.run(...doc));

  const insertComment = db.prepare(`
    INSERT INTO comments (document_id, name, content, rating)
    VALUES (?, ?, ?, ?)
  `);
  insertComment.run(1, "Nguyễn Công Thắng", "Tài liệu ngắn gọn, đủ ý để ôn kiểm tra.", 5);
  insertComment.run(3, "Vương Thị Quỳnh Giang", "Phần SQL có ví dụ dễ hiểu.", 4);
}

module.exports = db;