const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, '../astudy.db'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Hàm wrapper giả lập mysql2 API cũ để cứu các file như auth.js
const execute = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    try {
      const type = sql.trim().toUpperCase().split(/\s+/)[0];
      const stmt = db.prepare(sql);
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

// ĐÓNG GÓI LAI (HYBRID) - Chấp mọi kiểu import từ file cũ đến file mới
const dbModule = execute;       // Khi gọi dạng hàm: pool.execute() vẫn chạy ngon
dbModule.execute = execute;     // Phòng trường hợp gọi pool.execute() dạng đối tượng
dbModule.db = db;              // Cung cấp bộ lõi db gốc cho trang admin dùng .prepare()

module.exports = dbModule;