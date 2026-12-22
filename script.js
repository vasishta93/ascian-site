// Generated from src/scripts/site.js by `npm run build`. Do not edit directly.
(function () {
  'use strict';
// Site behaviour: mobile nav, FAQ accordion, scroll reveal, tabs, engagement board.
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

  initTabs(root);
  initBoard(root);
  initHeadline(root);
}

// Hero headline: wrap each word so CSS can rise them in one after another.
function initHeadline(root) {
  var h = root.querySelector('.hero-head');
  if (!h || h.querySelector('.w') || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var i = 0;
  h.classList.add('is-sheen');
  setTimeout(function () { h.classList.remove('is-sheen'); }, 4800);
  (function wrap(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 1) return wrap(n);
      if (n.nodeType !== 3) return;
      var f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(function (t) {
        if (!t) return;
        if (/^\s+$/.test(t)) return f.appendChild(document.createTextNode(t));
        var s = document.createElement('span');
        s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = t;
        f.appendChild(s);
      });
      n.parentNode.replaceChild(f, n);
    });
  })(h);
}

// Tabs ([data-tabs]: results console, offer picker). Click or arrow keys; panels are server-rendered.
function initTabs(root) {
  root.querySelectorAll('[data-tabs]').forEach(function (box) {
    var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab, panel = box.querySelector('#' + t.getAttribute('aria-controls'));
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (panel) { panel.hidden = !on; panel.classList.remove('is-on'); if (on) { void panel.offsetWidth; panel.classList.add('is-on'); } }
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = tabs.length, j = null;
        if (k === 'ArrowDown' || k === 'ArrowRight') j = (i + 1) % n;
        if (k === 'ArrowUp' || k === 'ArrowLeft') j = (i - 1 + n) % n;
        if (k === 'Home') j = 0;
        if (k === 'End') j = n - 1;
        if (j !== null) { e.preventDefault(); select(tabs[j], true); }
      });
    });
  });
}

// Engagement board: one card walks the columns; text, week, rail and outputs follow the step data.
// Counters ([data-count]) anywhere in root count up once.
function initBoard(root, opts) {
  var still = opts && opts.still;
  var reduce = still || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  root.querySelectorAll('[data-count]').forEach(function (el) {
    if (reduce) return;
    var to = +el.getAttribute('data-count'), from = +el.getAttribute('data-count-from'), suf = el.getAttribute('data-count-suffix') || '', t0 = null;
    function f(t) { if (t0 === null) t0 = t; var p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(from + (to - from) * e) + suf; if (p < 1) requestAnimationFrame(f); }
    el.textContent = from + suf;
    setTimeout(function () { requestAnimationFrame(f); }, 400);
  });
  root.querySelectorAll('[data-eb-steps]').forEach(function (board) {
    var steps = JSON.parse(board.getAttribute('data-eb-steps') || '[]'), hot = board.querySelector('[data-eb-hot]');
    if (reduce || !hot || steps.length < 2) return;
    var cols = Array.prototype.slice.call(board.querySelectorAll('.eboard-col')), keys = cols.map(function (c) { return c.getAttribute('data-col'); });
    var rail = board.querySelectorAll('.eboard-rail i'), outs = board.querySelectorAll('.eboard-out li');
    var txt = hot.querySelector('[data-eb-text]'), st = hot.querySelector('[data-eb-state]'), week = board.querySelector('[data-eb-week]');
    var i = +board.getAttribute('data-eb-start') || 0;
    function paint(s) {
      var at = keys.indexOf(s.col);
      cols.forEach(function (c, k) { c.classList.toggle('is-here', k === at); });
      rail.forEach(function (r, k) { r.classList.toggle('on', k <= at); });
      outs.forEach(function (o, k) { o.classList.toggle('on', k < s.done); });
      week.textContent = s.week;
      hot.classList.add('is-swap');
      setTimeout(function () { txt.textContent = s.text; st.textContent = s.state; hot.classList.remove('is-swap'); }, 300);
    }
    function move(col) {
      var r0 = hot.getBoundingClientRect();
      col.appendChild(hot);
      var r1 = hot.getBoundingClientRect();
      hot.style.transition = 'none';
      hot.style.transform = 'translate(' + (r0.left - r1.left) + 'px,' + (r0.top - r1.top) + 'px)';
      requestAnimationFrame(function () { requestAnimationFrame(function () { hot.style.transition = ''; hot.style.transform = ''; }); });
    }
    setInterval(function () {
      var next = (i + 1) % steps.length, s = steps[next], col = cols[keys.indexOf(s.col)];
      if (!col) return;
      if (next === 0) {
        // Loop: fade out at the end, reappear at the start rather than sliding backwards.
        hot.classList.add('is-out');
        setTimeout(function () { col.appendChild(hot); paint(s); hot.classList.remove('is-out'); }, 400);
      } else {
        if (col !== hot.parentNode) move(col);
        paint(s);
      }
      i = next;
    }, 2800);
  });
}

  initSite(document);
})();
