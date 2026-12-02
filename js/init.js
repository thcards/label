/* ============================================================
   nvx — init.js
   Lightbox bindings, smooth scroll, mobile menu, startup.
   Loaded after data.js and main.js.
   ============================================================ */

const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');

function openLightbox() {
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
}

function initLightboxBindings() {
  const grid = document.getElementById('colecaoGrid');
  grid.addEventListener('click', (e) => {
    const a = e.target.closest('.work-item');
    if (!a) return;
    e.preventDefault();
    lbImg.src = a.href;
    lbCaption.textContent = a.dataset.title + ' — ' + a.dataset.cat + ' / 20' + a.dataset.year;
    openLightbox();
  });
  const close = document.getElementById('lbClose');
  close.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.hidden && e.key === 'Escape') closeLightbox();
  });
}

function initSmoothScroll() {
  document.querySelectorAll('[data-scroll]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const href = el.getAttribute('href');
      if (!href || href.charAt(0) !== '#') return;
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('navDrawer');
  if (!toggle || !drawer) return;

  function setMenu(open) {
    drawer.classList.toggle('open', open);
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  }
  function closeMenu() { setMenu(false); }

  toggle.addEventListener('click', () => {
    setMenu(!drawer.classList.contains('open'));
  });
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', (e) => {
    if (!drawer.classList.contains('open')) return;
    if (!e.target.closest('.nav-drawer') && !e.target.closest('.menu-toggle')) closeMenu();
  });
}

function navOnScroll() {
  document.addEventListener('scroll', () => {
    const nav = document.getElementById('nav');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
  });
}

function initLangSwitch() {
  document.querySelectorAll('.lang-switch [data-lang]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      applyLang(a.dataset.lang);
    });
  });
}

function boot() {
  initLangSwitch();
  applyLang(CURRENT_LANG);
  tick();
  setInterval(tick, 1000);
  marquee();
  observeReveals();
  cursorFollow();
  initLightboxBindings();
  initSmoothScroll();
  initMobileMenu();
  navOnScroll();
}

boot();