// ============================================
// BODICE COUTURE FASHION — MAIN JS
// ============================================

// --- Nav scroll effect ---
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.style.padding = '12px 60px';
  } else {
    nav.style.padding = '';
  }
});

// --- Mobile nav toggle ---
const toggle = document.querySelector('.nav__toggle');
const navLinks = document.querySelector('.nav__links');
const navIG = document.querySelector('.nav__instagram');

if (toggle) {
  toggle.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    navLinks.style.display = open ? '' : 'flex';
    navLinks.style.flexDirection = open ? '' : 'column';
    navLinks.style.position = open ? '' : 'absolute';
    navLinks.style.top = open ? '' : '100%';
    navLinks.style.left = open ? '' : '0';
    navLinks.style.right = open ? '' : '0';
    navLinks.style.background = open ? '' : 'rgba(249,245,240,0.97)';
    navLinks.style.padding = open ? '' : '20px 24px';
    navLinks.style.gap = open ? '' : '16px';
  });
}

// --- Close mobile nav on link click ---
document.querySelectorAll('.nav__links a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      navLinks.style.display = '';
    }
  });
});

// --- Intersection Observer for fade-in animations ---
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add fade-in to key elements
const fadeEls = document.querySelectorAll(
  '.collection-card, .process__step, .lookbook__item, .about__text, .about__image'
);

fadeEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
  observer.observe(el);
});

// Add visible class styles via JS
document.head.insertAdjacentHTML('beforeend', `
  <style>
    .visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  </style>
`);

// --- Contact form ---
function handleSubmit(e) {
  e.preventDefault();
  const note = document.getElementById('form-note');
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  // Simulate submission
  setTimeout(() => {
    note.textContent = 'Thank you! We\'ll be in touch soon.';
    e.target.reset();
    btn.textContent = 'Send Message';
    btn.disabled = false;
  }, 1200);
}
