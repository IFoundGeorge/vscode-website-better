window.onload = function () {
    const typingEl = document.getElementById("typing");

    // DEBUG CHECK (important)
    if (!typingEl) {
        console.error("Typing element NOT FOUND");
        return;
    }

    const code = `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>VS Code</title>
  </head>

  <body>
    <!-- Hello World -->
    <h1>Hello VS Code</h1>
  </body>
</html>`;

    let index = 0;
    let isDeleting = false;

    function loop() {
        if (!isDeleting) {
            typingEl.textContent = code.slice(0, index);
            index++;

            if (index > code.length) {
                isDeleting = true;
                setTimeout(loop, 1200);
                return;
            }
        } else {
            typingEl.textContent = code.slice(0, index);
            index--;

            if (index < 0) {
                isDeleting = false;
                index = 0;
            }
        }

        setTimeout(loop, isDeleting ? 20 : 40);
    }

    loop();
};

const reveals = document.querySelectorAll('.scroll-reveal');

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

reveals.forEach(el => observer.observe(el));

const track = document.getElementById("langTrack");
const cards = Array.from(track.children);
const prevBtn = document.querySelector(".arrow.left");
const nextBtn = document.querySelector(".arrow.right");

let index = 0;
const cardWidth = cards[0].offsetWidth + 30; // width + gap

/* 🔁 CLONE for infinite loop */
cards.forEach(card => {
    const clone = card.cloneNode(true);
    track.appendChild(clone);
});

function updateCarousel(animate = true) {
    track.style.transition = animate
        ? "transform 0.6s cubic-bezier(0.16,1,0.3,1)"
        : "none";

    track.style.transform = `translateX(${-index * cardWidth}px)`;
}

/* 👉 NEXT */
nextBtn.addEventListener("click", () => {
    index++;
    updateCarousel();

    if (index >= cards.length) {
        setTimeout(() => {
            index = 0;
            updateCarousel(false);
        }, 600);
    }
});

/* 👈 PREV */
prevBtn.addEventListener("click", () => {
    if (index === 0) {
        index = cards.length;
        updateCarousel(false);
    }

    requestAnimationFrame(() => {
        index--;
        updateCarousel();
    });
});

/* 🚀 INIT */
updateCarousel(false);

/* ===== Stats Count-Up ===== */
(() => {
    const statsSection = document.querySelector('.stats');
    if (!statsSection) return;

    const counts = Array.from(statsSection.querySelectorAll('.count'));
    let started = false;

    function formatCompact(n) {
        if (n >= 1000000) return Math.round(n / 1000000) + 'M+';
        if (n >= 1000) return Math.round(n / 1000) + 'K+';
        return Math.round(n).toString();
    }

    function animateCount(el, target, duration = 900, format, suffix) {
        const start = performance.now();
        function step(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // easeOutQuad
            const eased = 1 - (1 - progress) * (1 - progress);
            const current = Math.floor(eased * target);

            if (format === 'compact') {
                el.textContent = formatCompact(current);
            } else {
                el.textContent = current + (suffix || '');
            }

            if (progress < 1) requestAnimationFrame(step);
            else {
                // ensure final value exact
                if (format === 'compact') el.textContent = formatCompact(target);
                else el.textContent = target + (suffix || '');
            }
        }

        requestAnimationFrame(step);
    }

    const statsObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !started) {
                started = true;
                counts.forEach(el => {
                    const raw = Number(el.getAttribute('data-target')) || 0;
                    const fmt = el.getAttribute('data-format');
                    const suffix = el.getAttribute('data-suffix') || '';
                    // Slightly slower so counts are more readable
                    const duration = raw >= 1000000 ? 2200 : raw >= 1000 ? 1500 : 1000;
                    animateCount(el, raw, duration, fmt, suffix);
                });
                statsObserver.unobserve(statsSection);
            }
        });
    }, { threshold: 0.25 });

    statsObserver.observe(statsSection);
})();

