CREATE DATABASE IF NOT EXISTS astudy CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE astudy;
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  role ENUM('admin', 'user') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE documents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  subject VARCHAR(100),
  file_path VARCHAR(255) NOT NULL,
  uploaded_by INT,
  view_count INT DEFAULT 0,
  status INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE
  SET NULL
);
CREATE TABLE comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  document_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  content TEXT NOT NULL,
  rating TINYINT CHECK (
    rating BETWEEN 1 AND 5
  ),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (document_id) REFERENCES documents(id) ON DELETE CASCADE
);
CREATE TABLE contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Tài khoản admin mặc định (password: admin123)
INSERT INTO users (username, password, email, role)
VALUES (
    'admin',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    'admin@hoctap.vn',
    'admin'
  );
-- Dữ liệu mẫu
INSERT INTO documents (
    title,
    description,
    subject,
    file_path,
    uploaded_by,
    view_count
  )
VALUES (
    'Tài liệu Giải tích 1',
    'Tổng hợp tài liệu Giải tích 1 đầy đủ: giáo trình, bài giảng, đề thi,...',
    'Toán cao cấp',
    'giaitich1.pdf',
    1,
    120,
    1
  ),
  (
    ' Trọn bộ bài giảng Lập trình C ',
    ' Slide bài giảng lập trình C cơ bản đến nâng cao ',
    ' Lập trình ',
    ' LapTrinhC.pdf',
    1,
    95,
    1
  ),
  (
    ' Ebook Vật Lý đại cương 1 ',
    ' Tài liệu Vật lý đại cương cho sinh viên ',
    ' Lý đại cương ',
    ' ebookvldc.pdf ',
    1,
    78,
    1
  ),
  (
    ' Tài liệu môn Cơ sở dữ liệu HUST ',
    ' Tổng hợp các file tài liệu môn cơ sở dữ liệu ',
    ' Lập trình ',
    ' cosodulieu.pdf ',
    1,
    210,
    1
  ),
  (
    ' Giáo trình triết học Mác - Lênin ',
    ' Tổng hợp lý thuyết triết học ',
    ' Triết học ',
    ' trietmac.pptx ',
    1,
    55,
    1
  ),
  (
    ' Tổng hợp tài liệu môn Hóa đại cương (nhiều nhóm ngành) ',
    ' Dưới đây là tổng hợp các file tài liệu Hóa đại cương mà mình sưu tầm được ',
    ' Hóa đại cương ',
    ' hoadaicuong.pdf ',
    1,
    42,
    1
  );