/* 
   [Phú phụ trách cấu hình Database]
   Ban đầu nhóm em định dùng MySQL, nhưng sau khi bàn bạc, tụi em chuyển sang SQLite (better-sqlite3) 
   để thầy có thể chạy đồ án ngay lập tức mà không cần cài đặt server DB phức tạp.
   Em đã viết thêm một hàm wrapper 'execute' để code vẫn tương thích với kiểu gọi cũ, 
   đảm bảo tính linh hoạt của hệ thống ạ.
*/

const Database = require('better-sqlite3');
const path = require('path');

// Kết nối tới file CSDL SQLite trong thư mục gốc
const db = new Database(path.join(__dirname, '../astudy.db'));

// Em bật chế độ WAL và bật Khóa ngoại (Foreign Keys) để đảm bảo toàn vẹn dữ liệu đúng chuẩn môn học ạ
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

/**
 * Hàm execute: Giả lập API của mysql2
 * Lý do: Em muốn dùng Prepared Statement cho mọi câu lệnh để chống SQL Injection.
 * Luồng: Nhận câu lệnh SQL -> Prepare -> Chạy (Run/All) -> Trả về kết quả kiểu mảng cho giống logic cũ ạ.
 */
const execute = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    try {
      const type = sql.trim().toUpperCase().split(/\s+/)[0];
      const stmt = db.prepare(sql); // Chỗ này em thực hiện chuẩn hóa câu lệnh ạ
      if (type === 'SELECT') {
        resolve([stmt.all(...params), []]);
      } else {
        const info = stmt.run(...params);
        resolve([{ insertId: info.lastInsertRowid, affectedRows: info.changes }, []]);
      }
    } catch (err) {
      reject(err);
    }
  });
};

const dbModule = execute;
dbModule.execute = execute;
dbModule.db = db; // Em xuất thêm đối tượng gốc để Thắng dùng .prepare() ở trang Admin cho tiện ạ

module.exports = dbModule;