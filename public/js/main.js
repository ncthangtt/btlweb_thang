// [Nhiệm vụ: Trần Thế Quang]
// Chức năng: Hamburger Menu (Responsive)
// Tiêu chí: Giao diện tương thích thiết bị di động (Mobile)
const hamburger = document.getElementById('hamburger');
const mainNav = document.getElementById('mainNav');

if (hamburger && mainNav) {
  hamburger.addEventListener('click', () => {
    // Toggle class để thay đổi icon hamburger thành dấu X và hiện Menu
    hamburger.classList.toggle('open');
    mainNav.classList.toggle('open');
  });
}

// [Nhiệm vụ: Vương Thị Quỳnh Giang]
// Chức năng: Nút cuộn lên đầu trang (Scroll to Top)
// Tiêu chí: Trải nghiệm người dùng và hiệu ứng Transition
const scrollBtn = document.getElementById('scrollTop');

if (scrollBtn) {
  window.addEventListener('scroll', () => {
    // Hiển thị nút khi cuộn xuống quá 300px
    if (window.scrollY > 300) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  });

  scrollBtn.addEventListener('click', () => {
    // Cuộn lên mượt mà bằng phương thức window.scrollTo
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// [Nhiệm vụ: Trần Thế Quang]
// Chức năng: Đánh dấu trang hiện tại trên Menu (Active Link)
const currentPath = window.location.pathname;
document.querySelectorAll('.main-nav a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPath || (href !== '/' && currentPath.startsWith(href))) {
    link.style.background = 'rgba(255,255,255,0.2)';
    link.style.color = '#fff';
  }
});

// [Nhiệm vụ: Vương Thị Quỳnh Giang]
// Chức năng: Xử lý kéo thả file (Drag and Drop)
// Tiêu chí: Trải nghiệm người dùng hiện đại
const fileArea = document.getElementById('fileArea');
if (fileArea) {
  fileArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    fileArea.style.borderColor = '#4f46e5';
    fileArea.style.background = '#f0f4ff';
  });
  fileArea.addEventListener('dragleave', () => {
    fileArea.style.borderColor = '#c7d2fe';
    fileArea.style.background = '#f8f9ff';
  });
  fileArea.addEventListener('drop', (e) => {
    e.preventDefault();
    const input = fileArea.querySelector('.file-input');
    if (input && e.dataTransfer.files.length) {
      // Gán file vừa thả vào input file thực tế
      input.files = e.dataTransfer.files;
      document.getElementById('fileName').textContent = e.dataTransfer.files[0].name;
    }
  });
}
