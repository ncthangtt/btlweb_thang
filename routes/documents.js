/* 
   Phần xem và tìm kiếm tài liệu này em (Phú) phụ trách logic.
   Em cố gắng tối ưu các câu lệnh SQL để việc lọc môn học và tìm kiếm diễn ra nhanh nhất có thể ạ.
*/

const express = require("express");
const router = express.Router();
const { db } = require("../config/db");

/**
 * [Chức năng Tìm kiếm & Lọc môn học]
 * Em sử dụng phương thức GET để truyền tham số q (từ khóa) và subject (môn học).
 * Cách làm này giúp user có thể copy link đã lọc gửi cho bạn bè rất tiện ạ.
 * Logic SQL: Em nối chuỗi câu lệnh tùy theo user có nhập từ khóa hay chọn môn học không.
 */
router.get("/", (req, res) => {
  const { subject, q } = req.query;

  // Em quy định status = 1 là những bài đã được Admin duyệt, đảm bảo chất lượng tài liệu ạ
  let sql = "SELECT * FROM documents WHERE status = 1";
  const params = [];

  if (subject) {
    sql += " AND subject = ?";
    params.push(subject);
  }
  
  if (q) {
    // Em dùng LIKE %...% để tìm kiếm tương đối trong cả tiêu đề và mô tả ạ
    sql += " AND (title LIKE ? OR description LIKE ?)";
    params.push(`%${q}%`, `%${q}%`);
  }

  sql += " ORDER BY created_at DESC";

  try {
    const docs = db.prepare(sql).all(params);

    // Em lấy danh sách các môn học thực tế có trong DB để hiện lên thanh lọc cho chuẩn ạ
    const subjectsRows = db
      .prepare("SELECT DISTINCT subject FROM documents WHERE status = 1 AND subject IS NOT NULL ORDER BY subject")
      .all();
    const subjects = subjectsRows.map((row) => row.subject);

    res.render("documents", {
      docs,
      subjects,
      q: q || "",
      selectedSubject: subject || "",
    });
  } catch (err) {
    console.error("Lỗi lọc tài liệu:", err);
    res.status(500).send("Lỗi hệ thống khi tìm tài liệu ạ");
  }
});

/**
 * [Trang Chi tiết & Tăng lượt xem]
 * Cứ mỗi lần thầy bấm vào xem một tài liệu, em thực hiện lệnh UPDATE cộng thêm 1 vào view_count.
 * Đây là cách em làm để biết tài liệu nào đang được quan tâm nhiều nhất (Tài liệu HOT).
 */
router.get("/:id", (req, res) => {
  const docId = req.params.id;

  try {
    const doc = db
      .prepare(`
        SELECT d.*, u.username
        FROM documents d
        LEFT JOIN users u ON d.uploaded_by = u.id
        WHERE d.id = ? AND d.status = 1
      `)
      .get(docId);

    if (!doc) return res.status(404).render("404");

    // Lệnh tăng view ở đây ạ
    db.prepare("UPDATE documents SET view_count = view_count + 1 WHERE id = ?").run(docId);

    const comments = db.prepare("SELECT * FROM comments WHERE document_id = ? ORDER BY created_at DESC").all(docId);
    
    // Em lấy thêm 4 bài cùng chuyên mục để gợi ý cho người dùng xem tiếp ạ
    const related = db.prepare("SELECT * FROM documents WHERE subject = ? AND id != ? AND status = 1 LIMIT 4").all(doc.subject, docId);

    res.render("document", { doc, comments, related });
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi tải trang chi tiết tài liệu");
  }
});

module.exports = router;
