/* 
   Tệp tin JavaScript chính của nhóm em.
   Em (Quang) và Giang phối hợp viết các hiệu ứng tương tác trực tiếp với người dùng.
   Tất cả code ở đây nhóm em viết thuần (Vanilla JS), không dùng thư viện ngoài để đảm bảo tính tự làm cao nhất ạ.
*/

// --- XỬ LÝ MENU MOBILE ---
// Phần này em (Quang) xử lý: Khi màn hình nhỏ hơn 800px, em cho hiện nút Hamburger.
// Em dùng class 'open' để toggle trạng thái hiển thị, giúp web chuẩn Responsive.
const hamburger = document.getElementById('hamburger');
const mainNav = document.getElementById('mainNav');

if (hamburger && mainNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mainNav.classList.toggle('open');
  });
}

// --- NÚT CUỘN LÊN ĐẦU TRANG (SCROLL TO TOP) ---
// Giang phụ trách: Em thêm tính năng này để người dùng không phải kéo chuột mỏi tay khi xem tài liệu dài.
// Em bắt sự kiện 'scroll', nếu kéo quá 300px thì nút mới hiện ra với hiệu ứng transition mượt mà.
const scrollBtn = document.getElementById('scrollTop');

if (scrollBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  });

  scrollBtn.addEventListener('click', () => {
    // Em dùng behavior 'smooth' để trang web cuộn từ từ lên trên, trông chuyên nghiệp hơn ạ
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// --- ĐÁNH DẤU TRANG HIỆN TẠI (ACTIVE LINK) ---
// Em (Quang) viết thêm đoạn này để người dùng biết mình đang ở trang nào trên Menu.
// Em lấy đường dẫn hiện tại rồi so sánh với các thẻ 'a' trong navigation.
const currentPath = window.location.pathname;
document.querySelectorAll('.main-nav a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPath || (href !== '/' && currentPath.startsWith(href))) {
    link.style.background = 'rgba(255,255,255,0.2)'; // Em cho sáng lên một chút để phân biệt ạ
    link.style.color = '#fff';
  }
});

// --- HIỆU ỨNG KÉO THẢ FILE (DRAG AND DROP) ---
// [Giang phụ trách] Em cài đặt tính năng này để trang Upload trông hiện đại hơn.
// Em lắng nghe các sự kiện dragover/dragleave để đổi màu khung viền, giúp user biết mình đã kéo file đúng chỗ chưa.
const fileArea = document.getElementById('fileArea');
if (fileArea) {
  fileArea.addEventListener('dragover', (e) => {
    e.preventDefault(); // Phải ngăn chặn hành vi mặc định thì mới thả file vào được ạ
    fileArea.style.borderColor = '#4f46e5';
    fileArea.style.background = '#f0f4ff';
  });
  fileArea.addEventListener('dragleave', () => {
    // Khi kéo file ra ngoài thì em trả về màu cũ
    fileArea.style.borderColor = '#c7d2fe';
    fileArea.style.background = '#f8f9ff';
  });
  fileArea.addEventListener('drop', (e) => {
    e.preventDefault();
    const input = fileArea.querySelector('.file-input');
    if (input && e.dataTransfer.files.length) {
      // Em gán file vừa thả vào input ẩn để gửi lên server khi submit form
      input.files = e.dataTransfer.files;
      document.getElementById('fileName').textContent = e.dataTransfer.files[0].name;
    }
  });
}
