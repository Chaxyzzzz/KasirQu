/**
 * KasirQu Public Website — Editorial Reveal, Interactive Product Stage, Guide Filter, Accordion & Lightbox
 */
(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initScrollReveal() {
    var els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    function revealVisibleOrPassed() {
      var thresholdY = window.innerHeight * 0.98;
      els.forEach(function (el) {
        if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top <= thresholdY) {
          el.classList.add('is-visible');
        }
      });
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: '0px 0px -10px 0px' });

    els.forEach(function (el) { obs.observe(el); });
    revealVisibleOrPassed();
    window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });
    window.addEventListener('hashchange', revealVisibleOrPassed);
  }

  function initSubtleHeroParallax() {
    if (prefersReduced) return;
    var word = document.querySelector('.hero-backdrop-word');
    if (!word) return;

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var shift = Math.min(window.scrollY * 0.14, 72);
        word.style.setProperty('--parallax-y', shift.toFixed(1) + 'px');
        ticking = false;
      });
    }, { passive: true });
  }

  function initWorkflowCards() {
    var cards = document.querySelectorAll('[data-wf-card]');
    if (!cards.length) return;

    function setCardState(card, expanded) {
      card.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      card.classList.toggle('is-expanded', expanded);
    }

    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        var isAlreadyOpen = card.getAttribute('aria-expanded') === 'true';
        cards.forEach(function (other) {
          if (other !== card) setCardState(other, false);
        });
        setCardState(card, !isAlreadyOpen);
      });

      card.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape' && card.getAttribute('aria-expanded') === 'true') {
          setCardState(card, false);
        }
      });
    });
  }

  function initAccordions() {
    document.querySelectorAll('.accordion-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('aria-controls');
        var panel = id ? document.getElementById(id) : null;
        if (!panel) return;
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        if (expanded) panel.setAttribute('hidden', 'hidden');
        else panel.removeAttribute('hidden');
      });
    });
  }

  function initGuideFilter() {
    var input = document.querySelector('[data-guide-search]');
    var clearBtn = document.querySelector('[data-guide-clear]');
    var kbdHint = document.querySelector('[data-guide-kbd]');
    var railBtns = document.querySelectorAll('[data-rail-cat]');
    var entries = document.querySelectorAll('[data-guide-entry], [data-guide-card]');
    var chapters = document.querySelectorAll('[data-guide-chapter]');
    var countEl = document.querySelector('[data-guide-count]');
    var emptyEl = document.querySelector('[data-guide-empty]');
    var resetBtn = document.querySelector('[data-guide-reset]');
    if (!entries.length || (!input && !railBtns.length)) return;

    var activeCat = 'all';
    var totalEntries = entries.length;

    function syncControlsUI() {
      var hasQuery = Boolean(input && input.value.trim().length > 0);
      if (clearBtn) clearBtn.hidden = !hasQuery;
      if (kbdHint) kbdHint.hidden = hasQuery;
    }

    function applyFilter(animateReveal) {
      var q = input ? input.value.trim().toLowerCase() : '';
      var visible = 0;

      entries.forEach(function (entry, idx) {
        var cat = (entry.getAttribute('data-category') || '').toLowerCase();
        var kw = (entry.getAttribute('data-keywords') || entry.textContent || '').toLowerCase();
        var show = (activeCat === 'all' || cat === activeCat) && (!q || kw.indexOf(q) !== -1);
        entry.hidden = !show;
        entry.classList.remove('is-filtering-in');
        if (show) {
          visible++;
          if (animateReveal && !prefersReduced && entry.classList.contains('guide-entry')) {
            void entry.offsetWidth;
            entry.style.animationDelay = Math.min(idx * 16, 150) + 'ms';
            entry.classList.add('is-filtering-in');
          }
        }
      });

      chapters.forEach(function (ch) {
        var anyVisible = Array.prototype.some.call(ch.querySelectorAll('[data-guide-entry]'), function (el) {
          return !el.hidden;
        });
        ch.hidden = !anyVisible;
      });

      if (countEl) {
        countEl.textContent = (q || activeCat !== 'all')
          ? ('Menampilkan ' + visible + ' dari ' + totalEntries + ' topik panduan')
          : ('Menampilkan ' + totalEntries + ' topik panduan terstruktur');
      }

      if (emptyEl) emptyEl.hidden = visible > 0;
      syncControlsUI();
    }

    function setCategory(cat, animateReveal) {
      activeCat = (cat || 'all').toLowerCase();
      railBtns.forEach(function (btn) {
        var sel = (btn.getAttribute('data-rail-cat') || 'all').toLowerCase() === activeCat;
        btn.classList.toggle('is-active', sel);
        btn.setAttribute('aria-pressed', sel ? 'true' : 'false');
      });
      applyFilter(animateReveal);
    }

    if (input) {
      input.addEventListener('input', function () { applyFilter(false); });
      input.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape' && input.value) {
          input.value = '';
          applyFilter(true);
        }
      });
    }

    if (clearBtn && input) {
      clearBtn.addEventListener('click', function () {
        input.value = '';
        applyFilter(true);
        input.focus();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (input) input.value = '';
        setCategory('all', true);
        if (input) input.focus();
      });
    }

    railBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setCategory(btn.getAttribute('data-rail-cat'), true);
      });
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === '/' && input && document.activeElement !== input) {
        var tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
          ev.preventDefault();
          input.focus();
        }
      }
    });

    syncControlsUI();
  }

  function initDocsPage() {
    var article = document.querySelector('.docs-article--editorial');
    if (!article) return;

    // 1. Mobile documentation sidebar accordion
    var navToggle = document.querySelector('[data-docs-nav-toggle]');
    var sidebar = document.querySelector('.docs-sidebar--editorial');
    if (navToggle && sidebar) {
      navToggle.addEventListener('click', function () {
        var open = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', open ? 'false' : 'true');
        sidebar.classList.toggle('is-open', !open);
      });
    }

    // 2. Reading Progress Bar
    var progressBar = document.querySelector('[data-docs-progress]');
    if (progressBar && !prefersReduced) {
      var ticking = false;
      function updateProgress() {
        var rect = article.getBoundingClientRect();
        var topAbs = rect.top + window.scrollY;
        var maxDist = Math.max(article.offsetHeight - window.innerHeight * 0.55, 160);
        var ratio = Math.min(Math.max((window.scrollY - topAbs + 140) / maxDist, 0), 1);
        progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
        ticking = false;
      }
      window.addEventListener('scroll', function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateProgress);
        }
      }, { passive: true });
      updateProgress();
    }

    // 3. Contextual Table of Contents
    var layout = document.querySelector('.docs-layout--editorial');
    var tocWrap = document.querySelector('[data-docs-toc]');
    var tocList = document.querySelector('[data-docs-toc-list]');
    if (tocWrap && tocList) {
      var selector = 'h2, h3, .accordion-trigger span';
      var nodes = article.querySelectorAll(selector);
      var links = [];
      var usedIds = {};

      nodes.forEach(function (node, idx) {
        if (node.closest('.docs-pager') || node.closest('.docs-related')) return;
        var rawText = (node.textContent || '').replace(/:$/, '').trim();
        if (!rawText || rawText.length > 78) return;
        var anchorEl = node.closest('li.step-card') || node;
        if (!anchorEl.id) {
          var slug = rawText.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('bagian-' + (idx + 1));
          if (usedIds[slug]) slug = slug + '-' + (idx + 1);
          usedIds[slug] = true;
          anchorEl.id = slug;
        }
        anchorEl.style.scrollMarginTop = '104px';
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + anchorEl.id;
        a.textContent = rawText;
        a.className = 'docs-toc__link' + (node.tagName === 'H2' ? '' : ' docs-toc__link--sub');
        li.appendChild(a);
        tocList.appendChild(li);
        links.push({ target: anchorEl, link: a });
      });

      if (links.length >= 2) {
        tocWrap.removeAttribute('hidden');
        if (layout) layout.classList.remove('docs-layout--no-toc');
        if ('IntersectionObserver' in window) {
          var tocObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              if (en.isIntersecting) {
                links.forEach(function (pair) {
                  pair.link.classList.toggle('is-active', pair.target === en.target);
                });
              }
            });
          }, { rootMargin: '-96px 0px -65% 0px', threshold: 0 });
          links.forEach(function (pair) { tocObs.observe(pair.target); });
        }
      } else if (layout) {
        layout.classList.add('docs-layout--no-toc');
      }
    }

    // 4. Subtle once-only scroll reveal for article sections, steps & figures
    var revealNodes = article.querySelectorAll('.app-frame, h2, .step-card, .docs-note, .docs-related');
    if (revealNodes.length) {
      if (prefersReduced || !('IntersectionObserver' in window)) {
        revealNodes.forEach(function (el) {
          el.setAttribute('data-doc-reveal', '');
          el.classList.add('is-revealed');
        });
      } else {
        revealNodes.forEach(function (el) {
          el.setAttribute('data-doc-reveal', '');
          if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) {
            el.classList.add('is-revealed');
          }
        });
        var docObs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
              entry.target.classList.add('is-revealed');
              docObs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.02, rootMargin: '0px 0px -12px 0px' });
        revealNodes.forEach(function (el) {
          if (!el.classList.contains('is-revealed')) docObs.observe(el);
        });
      }
    }
  }

  function initLightbox() {
    var triggers = document.querySelectorAll('[data-lightbox-src]');
    if (!triggers.length) return;

    var EMPTY_LB_IMG = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
    var modal = document.createElement('div');
    modal.className = 'lightbox-backdrop';
    modal.setAttribute('hidden', 'hidden');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Pratinjau Layar Aplikasi KasirQu');
    modal.innerHTML =
      '<div class="lightbox-dialog">' +
      '  <div class="lightbox-head">' +
      '    <strong data-lb-title>Pratinjau KasirQu</strong>' +
      '    <button type="button" class="btn btn--outline btn--sm" data-lb-close>Tutup (Esc)</button>' +
      '  </div>' +
      '  <div class="lightbox-body"><img src="' + EMPTY_LB_IMG + '" data-lb-img alt=""></div>' +
      '</div>';
    document.body.appendChild(modal);

    var titleNode = modal.querySelector('[data-lb-title]');
    var imgNode = modal.querySelector('[data-lb-img]');
    var closeBtn = modal.querySelector('[data-lb-close]');
    var prevFocus = null;

    function openLb(src, title, alt) {
      prevFocus = document.activeElement;
      imgNode.src = src;
      imgNode.alt = alt || title || 'Layar Aplikasi KasirQu';
      titleNode.textContent = title || 'Pratinjau KasirQu';
      modal.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeLb() {
      modal.setAttribute('hidden', 'hidden');
      imgNode.src = EMPTY_LB_IMG;
      document.body.style.overflow = '';
      if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
    }

    triggers.forEach(function (el) {
      el.addEventListener('click', function () {
        var src = el.getAttribute('data-lightbox-src');
        var title = el.getAttribute('data-lightbox-title') || '';
        var img = el.querySelector('img');
        if (src) openLb(src, title, img ? img.getAttribute('alt') : title);
      });
    });

    closeBtn.addEventListener('click', closeLb);
    modal.addEventListener('click', function (ev) { if (ev.target === modal) closeLb(); });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !modal.hasAttribute('hidden')) closeLb();
    });
  }

  function initPricingReveal() {
    var reveals = document.querySelectorAll('[data-pricing-reveal]');
    if (!reveals.length) return;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('is-revealed'); });
      return;
    }

    function checkReveal() {
      var limit = window.innerHeight * 1.05;
      reveals.forEach(function (el) {
        if (!el.classList.contains('is-revealed') && el.getBoundingClientRect().top <= limit) {
          el.classList.add('is-revealed');
        }
      });
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -10px 0px' });

    reveals.forEach(function (el) { obs.observe(el); });
    checkReveal();
    window.addEventListener('scroll', checkReveal, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initScrollReveal();
    initSubtleHeroParallax();
    initWorkflowCards();
    initAccordions();
    initGuideFilter();
    initDocsPage();
    initLightbox();
    initPricingReveal();
  });
})();
