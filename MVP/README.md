# MVP - Website chia sẻ tài liệu học tập A+ Study

Thư mục này chứa bộ tài liệu tập trung cho bản MVP (Minimum Viable Product) của dự án **A+ Study**. Nội dung được rút gọn từ `README.md`, `Bao_cao_BTL_Web.md` và cấu trúc mã nguồn hiện có, nhằm trình bày phần cốt lõi nhất của hệ thống để phục vụ báo cáo và đánh giá môn Lập trình Web.

## Mục tiêu MVP

Xây dựng một website cho phép sinh viên:

- Tìm kiếm, lọc và xem tài liệu học tập.
- Tải lên tài liệu mới để chia sẻ cho cộng đồng.
- Bình luận và đánh giá tài liệu trực tiếp trên trang chi tiết.

Các chức năng đăng ký, đăng nhập, đăng xuất và phân quyền được xem là chức năng nền tảng hỗ trợ hệ thống, không tính vào nhóm chức năng chính của MVP theo yêu cầu bài tập.

## Danh sách tài liệu trong thư mục MVP

| Tệp | Nội dung |
| --- | --- |
| `01-chuc-nang-chinh.md` | Liệt kê 3 chức năng cốt lõi của MVP |
| `02-cau-truc-thu-muc.md` | Đề xuất cấu trúc cây thư mục khoa học cho dự án |
| `03-thiet-ke-giao-dien.md` | Mô tả tối đa 4 giao diện chính và thành phần trên từng giao diện |
| `04-luong-xu-ly-chuc-nang.md` | Mô tả luồng xử lý Client - Server - Database cho từng chức năng chính |
| `05-thiet-ke-csdl.md` | Thiết kế cơ sở dữ liệu tối thiểu dưới dạng bảng quan hệ |

## Phạm vi MVP

MVP ưu tiên các chức năng trực tiếp tạo giá trị cho người dùng cuối. Các chức năng quản trị như dashboard thống kê, duyệt bài, sửa/xóa tài liệu và quản lý bình luận vẫn quan trọng, nhưng được xem là phần mở rộng hoặc phần hỗ trợ vận hành sau khi MVP hoạt động ổn định.

## Hướng dẫn chạy MVP

1. Di chuyển vào thư mục `MVP`: `cd MVP`
2. Cài đặt thư viện: `npm install`
3. Chạy ứng dụng: `npm start`
4. Truy cập website tại: `http://localhost:8090`

**Lưu ý:** Cơ sở dữ liệu SQLite sẽ tự động được khởi tạo và chèn dữ liệu mẫu khi bạn chạy ứng dụng lần đầu tiên. Các file tài liệu mẫu cũng đã được chuẩn bị sẵn trong thư mục `public/uploads`.