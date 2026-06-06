/*
   [Phú phụ trách cấu hình Database]
   Ban đầu nhóm em định dùng MySQL, nhưng sau khi bàn bạc, tụi em chuyển sang SQLite (better-sqlite3)
   để thầy có thể chạy đồ án ngay lập tức mà không cần cài đặt server DB phức tạp.
   Em đã viết thêm một hàm wrapper 'execute' để code vẫn tương thích với kiểu gọi cũ,
   đảm bảo tính linh hoạt của hệ thống.
*/

const Database = require("better-sqlite3");
const path = require("path");

// Kết nối tới file CSDL SQLite trong thư mục gốc
const db = new Database(path.join(__dirname, "../astudy.db"));

// Bật chế độ WAL và bật Khóa ngoại (Foreign Keys) để đảm bảo toàn vẹn dữ liệu
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

/**
 * Hàm execute: Giả lập API của mysql2
 * Lý do: Muốn dùng Prepared Statement cho mọi câu lệnh để chống SQL Injection.
 * Luồng: Nhận câu lệnh SQL -> Prepare -> Chạy (Run/All) -> Trả về kết quả kiểu mảng cho giống logic cũ.
 */
const execute = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    try {
      const type = sql.trim().toUpperCase().split(/\s+/)[0];
      const stmt = db.prepare(sql); // Chỗ này thực hiện chuẩn hóa câu lệnh
      if (type === "SELECT") {
        resolve([stmt.all(...params), []]);
      } else {
        const info = stmt.run(...params);
        resolve([
          { insertId: info.lastInsertRowid, affectedRows: info.changes },
          [],
        ]);
      }
    } catch (err) {
      reject(err);
    }
  });
};

const dbModule = execute;
dbModule.execute = execute;
dbModule.db = db; // Xuất thêm đối tượng gốc để dùng .prepare() ở trang Admin

module.exports = dbModule;
