/* Intrax Club — interactions */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  root.classList.add('js');

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header state ---------- */
  var header = doc.querySelector('.site-header');
  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  onScrollHeader();

  /* ---------- Mobile menu ---------- */
  var nav = doc.getElementById('nav');
  var burger = doc.querySelector('.burger');

  function setMenu(open) {
    if (!nav || !burger) return;
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    doc.body.classList.toggle('no-scroll', open);
  }

  if (burger && nav) {
    var links = nav.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) links[i].style.setProperty('--i', i);

    burger.addEventListener('click', function () {
      setMenu(burger.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (e) {
      var target = e.target;
      if (target && target.closest && target.closest('a')) setMenu(false);
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        burger.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 980 && nav.classList.contains('is-open')) setMenu(false);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealItems = doc.querySelectorAll('[data-reveal]');
  if (revealItems.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      for (var r = 0; r < revealItems.length; r++) revealItems[r].classList.add('is-in');
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      revealItems.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- Subtle parallax ---------- */
  var pxItems = Array.prototype.slice.call(doc.querySelectorAll('[data-parallax]'));
  var ticking = false;

  function updateParallax() {
    ticking = false;
    var vh = window.innerHeight;
    for (var p = 0; p < pxItems.length; p++) {
      var el = pxItems[p];
      var host = el.parentElement || el;
      var rect = host.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > vh + 200) continue;
      var speed = parseFloat(el.getAttribute('data-parallax')) || 28;
      var progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      var shift = Math.max(-1, Math.min(1, progress)) * speed;
      el.style.transform = 'translate3d(0,' + shift.toFixed(2) + 'px,0)';
    }
  }

  function requestParallax() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateParallax);
    }
  }

  function initParallax() {
    if (reduced || window.innerWidth < 900) {
      pxItems.forEach(function (el) { el.style.transform = ''; });
      window.removeEventListener('scroll', requestParallax);
      window.removeEventListener('resize', requestParallax);
      return;
    }
    window.addEventListener('scroll', requestParallax, { passive: true });
    window.addEventListener('resize', requestParallax);
    requestParallax();
  }

  window.addEventListener('scroll', function () {
    onScrollHeader();
    requestParallax();
  }, { passive: true });
  initParallax();

  /* ---------- Year ---------- */
  var yearEls = doc.querySelectorAll('[data-year]');
  var year = new Date().getFullYear();
  for (var y = 0; y < yearEls.length; y++) yearEls[y].textContent = year;
})();
