const startBtn = document.querySelector('.start-btn');
const intro = document.querySelector('.intro');

startBtn.addEventListener('click', () => {
    intro.classList.add('exit');

    setTimeout(() => {
      window.location.href = 'home.html';
    }, 600); // match exit animation time
  });

