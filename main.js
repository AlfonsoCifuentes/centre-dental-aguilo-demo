// Centre Dental Aguiló — main.js

// ── NAV SCROLL ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── MOBILE MENU ──
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  mobileMenu.classList.remove('open');
}

// Close on outside click
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target)) closeMobile();
});

// ── STICKY CTA (show after hero) ──
const stickyCta = document.getElementById('stickyCta');
if (stickyCta) {
  const hero = document.querySelector('.hero');
  const observer = new IntersectionObserver(([entry]) => {
    if (window.innerWidth <= 640) {
      stickyCta.style.display = entry.isIntersecting ? 'none' : 'block';
    }
  }, { threshold: 0.1 });
  if (hero) observer.observe(hero);
}

// ── FORM SUBMIT ──
function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const success = document.getElementById('formSuccess');
  form.style.display = 'none';
  success.style.display = 'block';
  // In production: send to backend / CRM here
}

// ── SMOOTH ACTIVE NAV ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__links a, .nav__mobile a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}` ? 'var(--blue-800)' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── ANIMATE ON SCROLL (lightweight) ──
const animItems = document.querySelectorAll('.service-card, .review-card, .trust-item, .gallery-item');
const animObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      animObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

animItems.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
  animObserver.observe(el);
});
