// =============================================================
// 3D TILT — signature hero glass terminal responds to the mouse
// =============================================================
(function () {
  const card = document.getElementById('tiltCard');
  const wrap = card ? card.closest('.tilt-wrap') : null;
  if (!card || !wrap) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const maxTilt = 12;

  wrap.addEventListener('mousemove', (e) => {
    const rect = wrap.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;  // 0 -> 1
    const y = (e.clientY - rect.top) / rect.height;   // 0 -> 1
    const rotateY = (x - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - y) * maxTilt * 2;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  wrap.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(6deg) rotateY(-10deg)';
  });
})();

// =============================================================
// SCROLL REVEAL — fade/rise elements into view via IntersectionObserver
// =============================================================
(function () {
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((el) => observer.observe(el));
})();

// =============================================================
// CONTACT FORM — placeholder submit handler (no backend wired up)
// =============================================================
(function () {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = 'Message sent <i class="bi bi-check2"></i>';
    setTimeout(() => {
      btn.innerHTML = original;
      form.reset();
    }, 2200);
  });
})();
