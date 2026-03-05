/* ═══════════════════════════════════════
   MAISON OK — main.js
   ═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── SCROLL REVEAL ─── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 90);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* ─── SMOOTH SCROLL ─── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ─── NAV SHADOW ON SCROLL ─── */
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.12)';
    } else {
      nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.06)';
    }
  });

  /* ─── NEWSLETTER FORM ─── */
  const form = document.querySelector('.newsletter-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input.value) {
        input.value = '';
        const btn = form.querySelector('button');
        btn.textContent = 'Merci ! ✓';
        btn.style.background = '#3d8f4e';
        setTimeout(() => {
          btn.textContent = "S'inscrire";
          btn.style.background = '';
        }, 3000);
      }
    });
  }

});