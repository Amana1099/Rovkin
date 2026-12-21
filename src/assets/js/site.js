// Rovkin Robotics — progressive enhancement only. The site works without this file.
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');

  var EMAIL = 'sam@rovkinrobotics.com';
  var PHONE = '+15617048210';
  var PHONE_DISPLAY = '561.704.8210';

  // ---- Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.hidden = false;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        btn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        btn.focus();
      }
    });
  }

  var y = document.querySelector('[data-year]');
  if (y) y.textContent = String(new Date().getFullYear());

  // ---- Inquiry form
  var form = document.getElementById('inquiry-form');
  if (!form) return;

  var statusBox = form.querySelector('.form-status');
  var submitBtn = form.querySelector('button[type="submit"]');
  var configNote = document.querySelector('[data-config-note]');
  var deliveryConfigured = null; // null = unknown, true/false after status check
  form.elements.started.value = String(Date.now());

  function $(sel) { return Array.prototype.slice.call(form.querySelectorAll(sel)); }
  function val(name) { var el = form.elements[name]; return el ? String(el.value || '').trim() : ''; }
  function currentPath() { var c = form.querySelector('input[name="path"]:checked'); return c ? c.value : 'sales'; }
  function setHidden(el, hidden) {
    if (hidden) { el.setAttribute('data-hidden', ''); } else { el.removeAttribute('data-hidden'); }
    // Disable hidden inputs so they're skipped by keyboard, validation and submission.
    Array.prototype.forEach.call(el.querySelectorAll('input,select,textarea'), function (i) { i.disabled = hidden; });
    if (el.matches('input,select,textarea')) el.disabled = hidden;
  }

  function update() {
    var path = currentPath();
    var task = val('task');
    var need = val('need');
    $('[data-path]').forEach(function (g) { setHidden(g, g.getAttribute('data-path') !== path); });
    if (path === 'sales') {
      $('[data-path="sales"] [data-task-only]').forEach(function (el) {
        setHidden(el, el.getAttribute('data-task-only').split(' ').indexOf(task) === -1);
      });
      $('[data-path="sales"] [data-task-not]').forEach(function (el) {
        setHidden(el, el.getAttribute('data-task-not').split(' ').indexOf(task) !== -1);
      });
    } else {
      $('[data-need-only]').forEach(function (el) { setHidden(el, el.getAttribute('data-need-only') !== need); });
    }
    $('[data-label-for]').forEach(function (s) { s.hidden = s.getAttribute('data-label-for') !== path; });
    form.elements.make.required = path === 'service';
    form.elements.model.required = path === 'service';
  }

  // Preselect from URL: /contact/?path=sales&task=move#inquiry
  try {
    var q = new URLSearchParams(window.location.search);
    var p = q.get('path');
    if (p === 'sales' || p === 'service') form.querySelector('input[name="path"][value="' + p + '"]').checked = true;
    var t = q.get('task');
    if (t && form.elements.task.querySelector('option[value="' + CSS.escape(t) + '"]')) form.elements.task.value = t;
    var n = q.get('need');
    if (n && form.elements.need.querySelector('option[value="' + CSS.escape(n) + '"]')) form.elements.need.value = n;
  } catch (e) { /* ignore bad params */ }

  form.addEventListener('change', function (e) {
    if (e.target.name === 'path' || e.target.name === 'task' || e.target.name === 'need') update();
  });
  update();

  // Ask the server whether email delivery is configured, so we never pretend.
  fetch('/api/inquiry', { headers: { Accept: 'application/json' } })
    .then(function (r) { return r.ok ? r.json() : { configured: false }; })
    .then(function (d) { deliveryConfigured = !!d.configured; })
    .catch(function () { deliveryConfigured = false; })
    .then(function () {
      if (!deliveryConfigured && configNote) {
        configNote.hidden = false;
        configNote.textContent = 'Online sending isn’t switched on yet. When you press Send, we’ll open a pre-filled email in your email app instead, or you can call ' + PHONE_DISPLAY + '.';
        submitBtn.textContent = 'Continue in my email app';
      }
    });

  // ---- Validation (mirrors server rules; the server is the authority)
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function setErr(name, msg) {
    var input = form.elements[name];
    var box = document.getElementById('e-' + name);
    if (input) { if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
    if (box) { box.textContent = msg || ''; box.hidden = !msg; }
  }
  function validate() {
    var errs = {};
    var path = currentPath();
    if (!val('name')) errs.name = 'Enter your name.';
    var email = val('email'), phone = val('phone');
    if (!email && !phone) { errs.email = 'Enter an email address or a phone number.'; }
    if (email && !EMAIL_RE.test(email)) errs.email = 'Enter an email address like name@company.com.';
    if (phone && phone.replace(/\D/g, '').length < 10) errs.phone = 'Enter a phone number with area code.';
    if (!val('city')) errs.city = 'Enter your city.';
    if (path === 'service') {
      if (!val('make')) errs.make = 'Enter the manufacturer.';
      if (!val('model')) errs.model = 'Enter the model.';
    }
    if (val('message').length < 10) errs.message = 'Add a short description (at least a sentence).';
    ['name', 'email', 'phone', 'city', 'make', 'model', 'message'].forEach(function (k) { setErr(k, errs[k]); });
    return errs;
  }

  function showStatus(kind, html) {
    statusBox.className = 'form-status is-' + kind;
    statusBox.innerHTML = html;
    statusBox.hidden = false;
    statusBox.focus();
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function collect() {
    var data = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.disabled || el.type === 'submit') return;
      if (el.type === 'radio' && !el.checked) return;
      data[el.name] = String(el.value || '').trim();
    });
    return data;
  }

  var LABELS = { path: 'Request', name: 'Name', email: 'Email', phone: 'Phone', city: 'City', task: 'Task', company: 'Company', practice: 'Clinic or practice', facility: 'Facility type', what: 'What moves', weight: 'Weight', distance: 'Travel distance', aisle: 'Narrowest aisle', route: 'Inspection route', often: 'How often', budget: 'Budget', timeline: 'Timeline', need: 'Help needed', make: 'Make', model: 'Model', usage: 'Usage', fleet: 'Fleet size', message: 'Message' };

  function mailtoFor(data) {
    var subject = data.path === 'service' ? 'Service inquiry: ' + (data.make || '') + ' ' + (data.model || '') : 'Robot sales inquiry';
    var lines = [];
    Object.keys(LABELS).forEach(function (k) {
      if (!data[k]) return;
      var v = data[k];
      if (k === 'task') { var o = form.elements.task.querySelector('option[value="' + CSS.escape(v) + '"]'); v = o ? o.textContent : v; }
      if (k === 'need') { var o2 = form.elements.need.querySelector('option[value="' + CSS.escape(v) + '"]'); v = o2 ? o2.textContent : v; }
      if (k === 'path') v = v === 'service' ? 'Service for a robot I own' : 'Find a robot for my business';
      lines.push(LABELS[k] + ': ' + v);
    });
    var body = lines.join('\n');
    if (body.length > 1800) body = body.slice(0, 1800) + '…';
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject.trim()) + '&body=' + encodeURIComponent(body);
  }

  function fallback(data, reason) {
    var href = mailtoFor(data);
    showStatus('fallback',
      '<h3>Your message has not been sent yet.</h3>' +
      '<p>' + esc(reason) + ' Use one of these to reach Sam. Your details are kept in the form below.</p>' +
      '<div class="actions"><a class="btn btn-primary" href="' + esc(href) + '">Open a pre-filled email</a>' +
      '<a class="btn btn-secondary on-light" href="tel:' + PHONE + '">Call ' + PHONE_DISPLAY + '</a></div>' +
      '<p class="hint">Or email <a href="mailto:' + EMAIL + '">' + EMAIL + '</a> directly.</p>');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var errs = validate();
    var first = Object.keys(errs)[0];
    if (first) {
      showStatus('error', '<h3>Please check ' + (Object.keys(errs).length === 1 ? 'one field' : Object.keys(errs).length + ' fields') + '.</h3><p>' + Object.keys(errs).map(function (k) { return esc(errs[k]); }).join(' ') + '</p>');
      var el = form.elements[first];
      if (el) el.focus();
      return;
    }
    var data = collect();
    if (deliveryConfigured === false) {
      fallback(data, 'Online sending isn’t switched on yet.');
      return;
    }
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    fetch('/api/inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (b) { return { status: r.status, body: b }; }); })
      .then(function (res) {
        if (res.status === 200 && res.body.ok) {
          form.reset();
          form.elements.started.value = String(Date.now());
          update();
          showStatus('ok', '<h3>Thanks. Your inquiry was sent.</h3><p>Sam will reply within one business day using the contact details you gave. If it’s urgent, call <a href="tel:' + PHONE + '">' + PHONE_DISPLAY + '</a>.</p>');
        } else if (res.status === 422 && res.body.errors) {
          Object.keys(res.body.errors).forEach(function (k) { setErr(k, res.body.errors[k]); });
          showStatus('error', '<h3>Please check the highlighted fields.</h3><p>' + Object.keys(res.body.errors).map(function (k) { return esc(res.body.errors[k]); }).join(' ') + '</p>');
        } else if (res.status === 429) {
          fallback(data, 'Too many messages were sent from this connection in a short time.');
        } else if (res.status === 503) {
          deliveryConfigured = false;
          fallback(data, 'Online sending isn’t switched on yet.');
        } else {
          fallback(data, 'Something went wrong on our side.');
        }
      })
      .catch(function () { fallback(data, 'We couldn’t reach the server.'); })
      .then(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = deliveryConfigured === false ? 'Continue in my email app' : 'Send inquiry';
      });
  });
})();
