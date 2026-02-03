const startBtn = document.querySelector('.start-btn');
const intro = document.querySelector('.intro');

startBtn.addEventListener('click', () => {
    intro.classList.add('exit');

    setTimeout(() => {
      window.location.href = 'home.html';
    }, 600); // match exit animation time
  });


  // Typing animation for credit
  document.addEventListener('DOMContentLoaded', () => {
    const creditEl = document.getElementById('creditText');
    const cursor = document.querySelector('.credit .cursor');
    if (!creditEl) return;

    const text = creditEl.getAttribute('data-text') || '';
    let i = 0;
    const speed = 80; // ms per character — adjust to taste

    function typeNext() {
      if (i <= text.length) {
        creditEl.textContent = text.slice(0, i);
        i++;
        setTimeout(typeNext, speed);
      } else {
        // finished — optionally hide cursor after a pause
        setTimeout(() => {
          if (cursor) cursor.style.opacity = '0.6';
        }, 400);
      }
    }

    // start typing after a short delay so page elements feel settled
    setTimeout(typeNext, 500);
  });

