// Generated from src/scripts/site.js by `npm run build`. Do not edit directly.
(function () {
  'use strict';
// Site behaviour: mobile nav, FAQ accordion, scroll reveal.
// Written once; the build wraps it into /script.js and Storybook calls it per story.
function initSite(root, { revealAll = false } = {}) {
  // Mobile nav
  var toggle = root.querySelector('.nav-toggle');
  var links = root.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }

  // FAQ accordion
  root.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('open');
      root.querySelectorAll('.faq-item').forEach(function (i) { i.classList.remove('open'); });
      root.querySelectorAll('.faq-q').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Scroll reveal
  var reveals = root.querySelectorAll('.reveal');
  if (!revealAll && 'IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
}

  initSite(document);
})();
