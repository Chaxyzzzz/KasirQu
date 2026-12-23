/**
 * KasirQu Public Website — Header Scroll Transition, Subpath-Safe Active Links & Mobile Drawer
 */
(function () {
  'use strict';

  function normalizeRouteName(pathname) {
    var clean = String(pathname || '/').split('?')[0].split('#')[0];
    var parts = clean.split('/').filter(Boolean);
    if (parts.length === 0) return 'index.html';
    if (parts.indexOf('guides') !== -1) return 'guide.html';
    var last = parts[parts.length - 1];
    if (last.indexOf('.html') === -1) return 'index.html';
    return last.toLowerCase();
  }

  function highlightActiveNav() {
    var current = normalizeRouteName(window.location.pathname);
    document.querySelectorAll('[data-nav-key]').forEach(function (el) {
      var match = (el.getAttribute('data-nav-key') || '').toLowerCase() === current;
      el.classList.toggle('is-active', match);
      if (match) {
        el.setAttribute('aria-current', 'page');
      } else {
        el.removeAttribute('aria-current');
      }
    });
  }

  function initHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    function update() {
      header.classList.toggle('is-scrolled', window.scrollY > 14);
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  function initMobileDrawer() {
    var openBtn = document.querySelector('[data-nav-open]');
    var closeBtn = document.querySelector('[data-nav-close]');
    var drawer = document.querySelector('[data-mobile-drawer]');
    var backdrop = document.querySelector('[data-mobile-backdrop]');
    if (!openBtn || !drawer || !backdrop) return;

    var lastFocused = null;

    function openDrawer() {
      lastFocused = document.activeElement;
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.removeAttribute('aria-hidden');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }

    openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    highlightActiveNav();
    initHeaderScroll();
    initMobileDrawer();
  });
})();
