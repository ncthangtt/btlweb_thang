document.addEventListener('DOMContentLoaded', () => {
  // --- UI: Staggered Fade-in Animations ---
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add a slight delay based on index for staggered effect within a single batch
        setTimeout(() => {
          entry.target.classList.add('active');
        }, index * 100);
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.card-anim').forEach(el => revealObserver.observe(el));


  // --- UI: Mobile Menu Toggle (Simplified) ---
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mainNav = document.querySelector('[data-main-nav]');
  
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
      // Potential to add a CSS class to body to prevent scrolling if menu is full-screen
    });
  }


  // --- API: AJAX Comment Submission with Visual Feedback ---
  const commentForm = document.getElementById('commentForm');
  if (commentForm) {
    commentForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(commentForm);
      const data = Object.fromEntries(formData.entries());
      
      const submitBtn = commentForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      // visual feedback
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner"></span> Đang gửi...';

      try {
        const response = await fetch('/api/comments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });

        const result = await response.json();
        
        if (result.success) {
          commentForm.reset();
          
          const commentList = document.getElementById('commentList');
          const noComments = document.getElementById('noComments');
          if (noComments) noComments.remove();

          const newComment = document.createElement('div');
          newComment.className = 'comment-item card-anim active';
          newComment.style.borderTop = '1px solid #e2e8f0';
          newComment.style.padding = '1.5rem 0';
          
          newComment.innerHTML = `
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <strong style="font-weight: 700;">${result.comment.name}</strong>
              <span style="color: #fbbf24;">${'★'.repeat(result.comment.rating)}${'☆'.repeat(5 - result.comment.rating)}</span>
            </div>
            <p style="color: #64748b;">${result.comment.content}</p>
            <small style="color: #94a3b8; display: block; margin-top: 0.5rem;">Vừa xong</small>
          `;
          
          commentList.prepend(newComment);
        } else {
          alert(result.message || 'Có lỗi xảy ra.');
        }
      } catch (err) {
        console.error(err);
        alert('Không thể kết nối máy chủ.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    });
  }
});
