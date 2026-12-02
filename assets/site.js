(function () {
  'use strict';

  // Mobile menu
  var burger = document.getElementById('burger');
  var panel = document.getElementById('mobile-panel');
  if (burger && panel) {
    burger.addEventListener('click', function () {
      var open = panel.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    panel.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        panel.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        burger.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // Active nav link
  var links = document.querySelectorAll('.nav-links a');
  var sections = Array.prototype.map.call(links, function (a) { return document.querySelector(a.getAttribute('href')); });
  if ('IntersectionObserver' in window) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { if (s) navIo.observe(s); });
  }

  // Sentinel screenshot switcher
  var main = document.getElementById('sentinel-main');
  var original = main ? { src: main.getAttribute('src'), alt: main.getAttribute('alt') } : null;
  document.querySelectorAll('.thumbs button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var pressed = btn.getAttribute('aria-pressed') === 'true';
      document.querySelectorAll('.thumbs button').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      if (pressed) {
        main.src = original.src; main.alt = original.alt;
      } else {
        btn.setAttribute('aria-pressed', 'true');
        main.src = btn.dataset.src; main.alt = btn.dataset.alt;
      }
    });
  });

  // Copy email
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () { btn.textContent = 'copied'; setTimeout(function () { btn.textContent = 'copy'; }, 1800); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { window.prompt('Copy this email address:', text); });
      } else {
        window.prompt('Copy this email address:', text);
      }
    });
  });

  // Contact form: compose an email in the visitor's email app
  var form = document.getElementById('contact-form');
  var statusEl = document.getElementById('form-status');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var subject = form.subject.value.trim() || 'Internship opportunity';
      var message = form.message.value.trim();
      if (!name || !email || !message || !form.email.checkValidity()) {
        statusEl.style.color = '#F5B451';
        statusEl.textContent = 'Please add your name, a valid email address and a message.';
        return;
      }
      var body = 'From: ' + name + ' (' + email + ')\n\n' + message;
      var href = 'mailto:shyakanrleonce@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      statusEl.style.color = '';
      statusEl.textContent = 'Opening your email app. If nothing happens, email shyakanrleonce@gmail.com directly.';
      window.location.href = href;
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
