/* ============================================================
   KKN Temu Rasa 2026 — Interactions
   Vanilla JS, tanpa library.
   ============================================================ */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;

  /* ---------- Loader ---------- */
  var hideLoader = function () { doc.body.classList.add('loaded'); };
  window.addEventListener('load', hideLoader);
  setTimeout(hideLoader, 1800); // fallback kalau window.load lambat

  /* ---------- Theme toggle ---------- */
  var themeBtn = doc.getElementById('theme-toggle');
  function syncThemeLabel() {
    var dark = root.getAttribute('data-theme') === 'dark';
    themeBtn.setAttribute('aria-label', dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
    themeBtn.setAttribute('aria-pressed', String(dark));
  }
  syncThemeLabel();
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('kkn-theme', next); } catch (e) {}
    syncThemeLabel();
  });

  /* ---------- Navbar shadow on scroll ---------- */
  var navbar = doc.getElementById('navbar');
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var burger = doc.getElementById('nav-burger');
  var navLinks = doc.getElementById('nav-links');

  function closeNav() {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }

  burger.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  });

  navLinks.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeNav();
  });

  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 860) closeNav();
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = [].slice.call(doc.querySelectorAll('[data-reveal]'));

  revealEls.forEach(function (el) {
    var delay = el.getAttribute('data-delay');
    if (delay) el.style.setProperty('--reveal-delay', delay + 'ms');
  });

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Active nav link ---------- */
  var sections = [].slice.call(doc.querySelectorAll('main section[id]'));
  var navAnchors = [].slice.call(navLinks.querySelectorAll('a'));
  var linkBySection = {};
  navAnchors.forEach(function (a) {
    linkBySection[a.getAttribute('href').slice(1)] = a;
  });

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navAnchors.forEach(function (a) { a.classList.remove('active'); });
        var active = linkBySection[entry.target.id];
        if (active) active.classList.add('active');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Lightbox ---------- */
  var galleryItems = [].slice.call(doc.querySelectorAll('[data-lightbox]'));
  var lightbox = doc.getElementById('lightbox');
  var lbImg = doc.getElementById('lightbox-img');
  var lbCaption = doc.getElementById('lightbox-caption');
  var lbClose = doc.getElementById('lightbox-close');
  var lbPrev = doc.getElementById('lightbox-prev');
  var lbNext = doc.getElementById('lightbox-next');
  var lbIndex = 0;
  var lastFocus = null;

  function renderLightbox() {
    var item = galleryItems[lbIndex];
    var img = item.querySelector('img');
    var caption = item.getAttribute('data-caption') || '';
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.getAttribute('alt') || '';
    lbCaption.textContent = caption + ' · ' + (lbIndex + 1) + ' / ' + galleryItems.length;
  }

  function openLightbox(i) {
    lbIndex = i;
    lastFocus = doc.activeElement;
    renderLightbox();
    lightbox.hidden = false;
    doc.body.classList.add('no-scroll');
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    doc.body.classList.remove('no-scroll');
    if (lastFocus) lastFocus.focus();
  }

  function stepLightbox(dir) {
    lbIndex = (lbIndex + dir + galleryItems.length) % galleryItems.length;
    renderLightbox();
  }

  galleryItems.forEach(function (item, i) {
    item.addEventListener('click', function () { openLightbox(i); });
  });

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', function () { stepLightbox(-1); });
  lbNext.addEventListener('click', function () { stepLightbox(1); });

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  doc.addEventListener('keydown', function (e) {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') stepLightbox(-1);
    else if (e.key === 'ArrowRight') stepLightbox(1);
  });

  /* ---------- Footer year ---------- */
  var yearEl = doc.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
