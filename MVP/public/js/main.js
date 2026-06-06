document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mainNav = document.querySelector('[data-main-nav]');
  
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
    });
  }

  // AJAX Comment Submission
  const commentForm = document.getElementById('commentForm');
  if (commentForm) {
    commentForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(commentForm);
      const data = Object.fromEntries(formData.entries());
      
      const submitBtn = commentForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerText;
      submitBtn.disabled = true;
      submitBtn.innerText = 'Đang gửi...';

      try {
        const response = await fetch('/api/comments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });

        const result = await response.json();
        
        if (result.success) {
          // Reset form
          commentForm.reset();
          
          // Add comment to list
          const commentList = document.getElementById('commentList');
          const noComments = document.getElementById('noComments');
          if (noComments) noComments.remove();

          const newComment = document.createElement('div');
          newComment.className = 'comment-item';
          newComment.innerHTML = `
            <div class="comment-meta">
              <span class="comment-author">${result.comment.name}</span>
              <span class="comment-rating">${'★'.repeat(result.comment.rating)}${'☆'.repeat(5 - result.comment.rating)}</span>
            </div>
            <div class="comment-content">${result.comment.content}</div>
            <div class="comment-date" style="font-size: 0.8rem; color: #64748b; margin-top: 5px;">Vừa xong</div>
          `;
          
          commentList.prepend(newComment);
          alert('Bình luận thành công!');
        } else {
          alert(result.message || 'Có lỗi xảy ra.');
        }
      } catch (err) {
        console.error(err);
        alert('Không thể gửi bình luận. Vui lòng thử lại.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerText = originalText;
      }
    });
  }
});
