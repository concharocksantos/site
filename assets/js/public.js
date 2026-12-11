(function () {
  'use strict';

  var navToggle = document.querySelector('[data-nav-toggle]');
  var siteNav = document.querySelector('[data-site-nav]');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      siteNav.classList.toggle('is-open', !expanded);
    });
  }

  var lightbox = document.querySelector('[data-lightbox]');
  if (!lightbox) return;

  var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-index]'));
  var imgEl = lightbox.querySelector('[data-lightbox-img]');
  var captionEl = lightbox.querySelector('[data-lightbox-caption]');
  var closeBtn = lightbox.querySelector('[data-lightbox-close]');
  var prevBtn = lightbox.querySelector('[data-lightbox-prev]');
  var nextBtn = lightbox.querySelector('[data-lightbox-next]');
  var currentIndex = 0;
  var lastFocused = null;
  var touchStartX = 0;

  function renderItem(index) {
    if (!triggers.length) return;
    currentIndex = (index + triggers.length) % triggers.length;
    var trigger = triggers[currentIndex];
    var src = trigger.getAttribute('data-full-src') || '';
    var alt = trigger.getAttribute('data-alt') || '';
    var caption = trigger.getAttribute('data-caption') || '';
    var credit = trigger.getAttribute('data-credit') || '';

    imgEl.src = src;
    imgEl.alt = alt;
    captionEl.textContent = [caption, credit ? 'Crédito: ' + credit : ''].filter(Boolean).join(' — ');
  }

  function openLightbox(index, sourceEl) {
    lastFocused = sourceEl || document.activeElement;
    renderItem(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    imgEl.src = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  triggers.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var idx = parseInt(btn.getAttribute('data-lightbox-index'), 10) || 0;
      openLightbox(idx, btn);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', function () { renderItem(currentIndex - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { renderItem(currentIndex + 1); });

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderItem(currentIndex - 1);
    if (e.key === 'ArrowRight') renderItem(currentIndex + 1);
  });

  lightbox.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', function (e) {
    var diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 40) {
      renderItem(diff > 0 ? currentIndex - 1 : currentIndex + 1);
    }
  }, { passive: true });
})();
