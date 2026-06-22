// ── NAVBAR SHADOW ON SCROLL ───────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 20);
});

// ── SCROLL REVEAL ANIMATION ───────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.service-card, .step-card, .testi-card, .pricing-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .55s ease, transform .55s ease';
  revealObserver.observe(el);
});

// ── LAZY IMAGE LOADING WITH FALLBACK ─────────────────────────────────────
document.querySelectorAll('img[data-src]').forEach(img => {
  const loader = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        obs.disconnect();
      }
    });
  });
  loader.observe(img);
});

// ── SMOOTH ACTIVE NAV LINK HIGHLIGHT ─────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--forest)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── BOOK NOW BUTTON FEEDBACK ──────────────────────────────────────────────
document.querySelectorAll('.btn-plan').forEach(btn => {
  btn.addEventListener('click', function () {
    const original = this.textContent;
    this.textContent = '✓ Redirecting…';
    this.style.opacity = '0.75';
    setTimeout(() => {
      this.textContent = original;
      this.style.opacity = '';
    }, 1800);
  });
});
