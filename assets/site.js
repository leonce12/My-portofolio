(function () {
  'use strict';
  var EMAIL = 'leonceshyaka7@gmail.com';

  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });

  // Sentinel screenshot switcher
  var main = document.getElementById('sentinel-main');
  var original = { src: main.getAttribute('src'), alt: main.alt };
  var thumbs = document.querySelectorAll('.thumbs button');
  thumbs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var pressed = btn.getAttribute('aria-pressed') === 'true';
      thumbs.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', String(!pressed));
      main.src = pressed ? original.src : btn.dataset.src;
      main.alt = pressed ? original.alt : btn.dataset.alt;
    });
  });

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.dataset.copy;
      var fallback = function () { window.prompt('Copy this email address:', text); };
      if (!navigator.clipboard) return fallback();
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1800);
      }, fallback);
    });
  });

  // Contact form: send through FormSubmit without leaving the page
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  var send = form.querySelector('[type="submit"]');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      message: form.elements.message.value.trim(),
      _subject: 'Portfolio: ' + (form.elements.subject.value.trim() || 'Internship opportunity'),
      _honey: form.elements._honey.value
    };
    send.disabled = true;
    status.textContent = 'Sending...';
    fetch('https://formsubmit.co/ajax/' + EMAIL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (String(res.success) !== 'true') throw new Error('not sent');
        form.reset();
        status.textContent = 'Thank you. Your message has been sent.';
      })
      .catch(function () {
        status.textContent = 'Sorry, that did not send. ';
        var link = document.createElement('a');
        link.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(data._subject) + '&body=' + encodeURIComponent(data.message);
        link.textContent = 'Email me instead';
        status.appendChild(link);
      })
      .then(function () { send.disabled = false; });
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
