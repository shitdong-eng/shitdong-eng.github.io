/* ============================================================
   个人主页脚本  script.js
   作者：吕乐东  2024040731083
   功能：深浅色主题切换、滚动进场动画、导航高亮、页脚年份
   ============================================================ */

(function () {
  'use strict';

  /* ---------- 1. 深浅色主题 ---------- */
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');

  // 读取上次选择；没有就用系统偏好
  var saved = localStorage.getItem('theme');
  var systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  // 允许用 ?theme=light / ?theme=dark 强制指定主题（便于分享与截图）
  var forced = /[?&]theme=(light|dark)/.exec(location.search);
  var theme = (forced && forced[1]) || saved || (systemDark ? 'dark' : 'light');

  function applyTheme(name) {
    root.setAttribute('data-theme', name);
    if (toggle) {
      toggle.textContent = name === 'dark' ? '☀' : '🌙';
      toggle.setAttribute('aria-label', name === 'dark' ? '切换到浅色主题' : '切换到深色主题');
    }
  }

  applyTheme(theme);

  if (toggle) {
    toggle.addEventListener('click', function () {
      theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(theme);
      localStorage.setItem('theme', theme);
    });
  }

  /* ---------- 2. 滚动进场动画 ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    // 老浏览器直接显示
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 3. 导航高亮（滚动到哪个区块就亮哪一项） ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  function highlight() {
    var pos = window.scrollY + 120;
    var current = null;
    sections.forEach(function (sec) {
      if (sec.offsetTop <= pos) { current = sec.id; }
    });
    links.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', highlight, { passive: true });
  highlight();

  /* ---------- 4. 页脚年份 ---------- */
  var year = document.getElementById('year');
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
