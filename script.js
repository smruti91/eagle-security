/* Header scroll state */
const header = document.getElementById('header');
if (header) {
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* Mobile nav */
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
if (nav && navToggle) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.classList.toggle('active', open);
    document.body.classList.toggle('menu-open', open);
  });

  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle.classList.remove('active');
    document.body.classList.remove('menu-open');
  }));
}

/* Hero fade slider */
const slides = [...document.querySelectorAll('.hero-slide')];
const dots = [...document.querySelectorAll('.hero-dot')];
let current = 0, heroTimer;

function showSlide(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle('active', n === current));
  dots.forEach((d, n) => d.classList.toggle('active', n === current));
}
function startHero() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => showSlide(current + 1), 6500);
}
if (slides.length) {
  dots.forEach((d, n) => d.addEventListener('click', () => { showSlide(n); startHero(); }));
  startHero();
}

/* Reveal on scroll */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add('in');
      revealObserver.unobserve(en.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* Count-up numbers */
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    countObserver.unobserve(el);
    const target = Number(el.dataset.count) || 0;
    const duration = 1600;
    let startTime = null;

    const step = ts => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString('en-IN');
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));

/* Industries carousel arrows */
const track = document.getElementById('indTrack');
const indPrev = document.getElementById('indPrev');
const indNext = document.getElementById('indNext');
if (track && indPrev && indNext) {
  indPrev.addEventListener('click', () => track.scrollBy({ left: -324, behavior: 'smooth' }));
  indNext.addEventListener('click', () => track.scrollBy({ left: 324, behavior: 'smooth' }));
}

/* Testimonials rotation */
const testis = [...document.querySelectorAll('.testi')];
let tIndex = 0;
if (testis.length > 1) {
  setInterval(() => {
    testis[tIndex].classList.remove('active');
    tIndex = (tIndex + 1) % testis.length;
    testis[tIndex].classList.add('active');
  }, 6000);
}

/* Gallery filter */
const filterBar = document.getElementById('filterBar');
const galleryItems = [...document.querySelectorAll('.gallery-item')];
if (filterBar) {
  filterBar.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    galleryItems.forEach(item => {
      item.classList.toggle('hide', cat !== 'all' && item.dataset.cat !== cat);
    });
  });
}

/* Gallery lightbox */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
if (lightbox && lightboxImg) {
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  };
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
}

/* Contact form */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const note = document.getElementById('formNote');
    if (note) note.hidden = false;
    contactForm.reset();
  });
}
