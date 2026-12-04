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
    if (!btn || !btn.dataset.filter) return;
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

/* =====================================================================
   MOTION LAYER · parallax, progress, staggered reveals, image shuffle
   ===================================================================== */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Scroll progress bar */
const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.prepend(progress);

/* Hero scroll cue */
const heroSection = document.querySelector('.hero');
if (heroSection && !heroSection.querySelector('.scroll-cue')) {
  const cue = document.createElement('div');
  cue.className = 'scroll-cue';
  cue.setAttribute('aria-hidden', 'true');
  cue.innerHTML = '<span class="cue-mouse"></span><span>Scroll</span>';
  heroSection.appendChild(cue);
}

/* Random security image pool (all local, no third-party requests) */
const IMG = name => './images/' + name + '.png';
const SECURITY_POOL = {
  hero: ['slide1', 'slide2', 'slide3', 'service1', 'service2', 'service3', 'trained', 'leader', 'bank', 'it-park'],
  security: ['slide1', 'slide2', 'slide3', 'service1', 'service2', 'service3', 'trained', 'leader', 'bank', 'hospital', 'helthcare'],
  corporate: ['company', 'it-park', 'leader', 'bank', 'slide2', 'service2'],
  events: ['trained', 'slide3', 'shop', 'slide1', 'leader'],
  industrial: ['logistic', 'hospital', 'company', 'service3', 'shop', 'it-park']
};
SECURITY_POOL.all = [...new Set([...SECURITY_POOL.security, ...SECURITY_POOL.corporate, ...SECURITY_POOL.industrial])];

let lastPicked = '';
function pickImage(group, thumb = false) {
  const pool = SECURITY_POOL[group] || SECURITY_POOL.all;
  let choice = pool[Math.floor(Math.random() * pool.length)];
  if (pool.length > 1 && choice === lastPicked) {
    choice = pool[(pool.indexOf(choice) + 1) % pool.length];
  }
  lastPicked = choice;
  return thumb ? './images/thumbs/' + choice + '.webp' : IMG(choice);
}

/* Shuffle gallery photography while keeping category intent */
document.querySelectorAll('.gallery-item').forEach(item => {
  const img = item.querySelector('img');
  if (img && /picsum\.photos/.test(img.src)) {
    img.src = pickImage(item.dataset.cat || 'all', true);
  }
});

/* Shuffle testimonial portraits */
document.querySelectorAll('.testi > img').forEach(img => {
  if (/picsum\.photos/.test(img.src)) img.src = pickImage('security', true);
});

/* On-demand gallery shuffle */
const shuffleBtn = document.getElementById('shuffleBtn');
if (shuffleBtn) {
  shuffleBtn.addEventListener('click', () => {
    document.querySelectorAll('.gallery-item').forEach(item => {
      const img = item.querySelector('img');
      if (!img) return;
      item.classList.add('shuffling');
      img.onload = () => item.classList.remove('shuffling');
      img.src = pickImage(item.dataset.cat || 'all', true);
      setTimeout(() => item.classList.remove('shuffling'), 900);
    });
  });
}

/* Shuffle parallax showcase layers */
document.querySelectorAll('.parallax-panel').forEach(el => {
  el.style.backgroundImage = "url('" + pickImage('hero') + "')";
});

/* Stagger reveal children of grids */
document.querySelectorAll('.cards-3,.stats-grid,.values-grid,.mv-grid,.services-grid,.process-grid,.gallery-grid').forEach(grid => {
  [...grid.children].forEach((child, i) => child.style.setProperty('--d', ((i % 6) * 0.09).toFixed(2) + 's'));
});

/* Observe all reveal flavours */
const extraReveals = document.querySelectorAll('.reveal-left,.reveal-right,.reveal-zoom');
if (extraReveals.length) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.15 });
  extraReveals.forEach(el => obs.observe(el));
}

/* About section: play its rise animation on page load */
const riseUps = document.querySelectorAll('.rise-up');
if (riseUps.length) {
  const playRise = () => setTimeout(() => riseUps.forEach(el => el.classList.add('in')), 80);
  if (document.readyState === 'complete') playRise();
  else window.addEventListener('load', playRise);
}

/* Register parallax layers */
document.querySelectorAll('.hero-slide,.page-hero').forEach(el => el.setAttribute('data-parallax', '0.22'));
document.querySelectorAll('.about-media img,.map-band>img').forEach(el => el.setAttribute('data-parallax-img', '0.18'));

const parallaxLayers = [...document.querySelectorAll('[data-parallax]')].map(el => ({
  el,
  speed: parseFloat(el.dataset.parallax) || 0.2
}));
const parallaxImages = [...document.querySelectorAll('[data-parallax-img]')].map(el => ({
  el,
  speed: parseFloat(el.dataset.parallaxImg) || 0.18
}));

let ticking = false;
function onFrame() {
  const vh = window.innerHeight;
  const maxScroll = Math.max(document.documentElement.scrollHeight - vh, 1);
  progress.style.transform = 'scaleX(' + Math.min(window.scrollY / maxScroll, 1).toFixed(4) + ')';

  if (!reduceMotion) {
    parallaxLayers.forEach(({ el, speed }) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -150 || rect.top > vh + 150) return;
      const rel = (vh / 2 - (rect.top + rect.height / 2)) / (vh / 2 + rect.height / 2);
      const shift = Math.max(-1, Math.min(1, rel)) * speed * 150;
      el.style.setProperty('--py', shift.toFixed(1) + 'px');
    });
    parallaxImages.forEach(({ el, speed }) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -150 || rect.top > vh + 150) return;
      const rel = (vh / 2 - (rect.top + rect.height / 2)) / (vh / 2 + rect.height / 2);
      const shift = -Math.max(-1, Math.min(1, rel)) * speed * 80;
      el.style.transform = 'translate3d(0,' + shift.toFixed(1) + 'px,0) scale(1.1)';
    });
  }
  ticking = false;
}
function requestFrame() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(onFrame);
  }
}
window.addEventListener('scroll', requestFrame, { passive: true });
window.addEventListener('resize', requestFrame);
window.addEventListener('load', requestFrame);
requestFrame();
