// Rovkin Robotics: progressive enhancement only. The site works without this file.
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var EMAIL = 'sam@rovkinrobotics.com';
  var PHONE = '+15617048210';
  var PHONE_DISPLAY = '561.704.8210';

  // ---- Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    var setMenu = function (open) {
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Close' : 'Menu';
      nav.classList.toggle('open', open);
    };
    btn.hidden = false;
    btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !e.defaultPrevented && btn.getAttribute('aria-expanded') === 'true') { setMenu(false); btn.focus(); }
    });
  }

  // ---- Mega menu: a panel under each main link. Opens by arrow button everywhere, and by mouse hover on wide screens.
  var wide = window.matchMedia('(min-width: 1261px)');
  var items = Array.prototype.map.call(document.querySelectorAll('.has-mega'), function (li) {
    var toggle = li.querySelector('.mega-btn');
    var timer, openedAt = 0;
    var set = function (open) {
      clearTimeout(timer);
      if (open) { items.forEach(function (o) { if (o.li !== li) o.set(false); }); openedAt = Date.now(); }
      li.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.hidden = false;
    toggle.addEventListener('click', function () {
      var open = li.classList.contains('open');
      if (open && wide.matches && Date.now() - openedAt < 500) return; // hover opened it a moment ago: keep it
      set(!open);
    });
    li.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse' || !wide.matches) return;
      clearTimeout(timer);
      timer = setTimeout(function () { set(true); }, 110);
    });
    li.addEventListener('pointerleave', function (e) {
      if (e.pointerType !== 'mouse' || !wide.matches) return;
      clearTimeout(timer);
      timer = setTimeout(function () { set(false); }, 220);
    });
    li.addEventListener('focusout', function (e) {
      if (wide.matches && e.relatedTarget && !li.contains(e.relatedTarget)) set(false);
    });
    li.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !li.classList.contains('open')) return;
      e.preventDefault();
      set(false);
      toggle.focus();
    });
    // A link to a section on the same page should not leave the menu open over it.
    li.querySelector('.mega').addEventListener('click', function (e) {
      if (e.target.closest('a')) { set(false); if (btn && !wide.matches) setMenu(false); }
    });
    return { li: li, set: set };
  });
  document.addEventListener('pointerdown', function (e) {
    if (wide.matches) items.forEach(function (o) { if (!o.li.contains(e.target)) o.set(false); });
  });

  // ---- Home page animation: the hand rises once, then a short movement repeats until paused.
  // The still picture stays for reduced motion, data saver, or when the browser refuses to autoplay.
  var stage = document.querySelector('[data-hero]');
  if (stage) {
    var toggleBtn = document.querySelector('.hero-toggle');
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    var saver = navigator.connection && navigator.connection.saveData;
    var clip = function (name) {
      var v = document.createElement('video');
      v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = 'auto';
      v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
      v.width = 960; v.height = 960;
      [['mp4', 'video/mp4'], ['webm', 'video/webm']].forEach(function (t) {
        var s = document.createElement('source');
        s.src = '/assets/video/hand-' + name + '.' + t[0]; s.type = t[1];
        v.appendChild(s);
      });
      return v;
    };
    var startHero = function () {
      var intro = clip('intro'), loop = clip('loop'), active = intro, paused = false, seen = true;
      loop.loop = true;
      stage.appendChild(loop); stage.appendChild(intro);
      // The movement only rests when someone pauses it, or when nobody can see it.
      var keepGoing = function () {
        if (paused || !seen || document.hidden) return;
        if (active.ended && active === loop) active.currentTime = 0;
        if (active.paused && !(active === intro && active.ended)) {
          active.play().then(function () {
            stage.classList.add('playing');
            toggleBtn.hidden = false;
          }).catch(function () { return null; });
        }
      };
      var label = function () { toggleBtn.textContent = paused ? 'Play animation' : 'Pause animation'; };
      intro.addEventListener('ended', function () {
        active = loop;
        loop.addEventListener('playing', function () { intro.remove(); }, { once: true });
        keepGoing();
      });
      // Phones and browsers can stop a video on their own, for example after switching apps.
      [intro, loop].forEach(function (v) {
        v.addEventListener('pause', function () { if (v === active) setTimeout(keepGoing, 250); });
      });
      loop.addEventListener('ended', keepGoing);
      document.addEventListener('visibilitychange', keepGoing);
      window.addEventListener('pageshow', keepGoing);
      // If autoplay is refused, the still picture stays until the first touch or click.
      window.addEventListener('pointerup', keepGoing);
      toggleBtn.addEventListener('click', function () {
        paused = !paused;
        if (paused) active.pause(); else keepGoing();
        label();
      });
      // Don't spend battery on a movement nobody can see.
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (e) {
          seen = e[e.length - 1].isIntersecting;
          if (seen) keepGoing(); else active.pause();
        }).observe(stage);
      }
      keepGoing();
    };
    if (!calm.matches && !saver) startHero();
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

  function each(sel, fn) { Array.prototype.forEach.call(form.querySelectorAll(sel), fn); }
  function val(name) { var el = form.elements[name]; return el ? String(el.value || '').trim() : ''; }
  function currentPath() { var c = form.querySelector('input[name="path"]:checked'); return c ? c.value : 'facility'; }

  // Show only the fields for the chosen path. Hidden fields are disabled, so they are skipped everywhere.
  function update() {
    var path = currentPath();
    each('[data-path]', function (g) { var off = g.getAttribute('data-path') !== path; g.hidden = off; g.disabled = off; });
    each('[data-label-for]', function (s) { s.hidden = s.getAttribute('data-label-for') !== path; });
  }

  // Preselect from URL: /contact/?path=facility&category=upper-limb#inquiry
  try {
    var q = new URLSearchParams(window.location.search);
    var p = q.get('path');
    if (p === 'facility' || p === 'manufacturer') form.querySelector('input[name="path"][value="' + p + '"]').checked = true;
    var c = q.get('category');
    var model = (q.get('model') || '').replace(/[^\p{L}\p{N} .,+&()/’'-]/gu, '').slice(0, 90);
    if (model && !form.elements.message.value) form.elements.message.value = 'We’d like to ask about the ' + model + '.\n';
    if (c && form.elements.category.querySelector('option[value="' + CSS.escape(c) + '"]')) form.elements.category.value = c;
  } catch (e) { /* ignore bad params */ }

  form.addEventListener('change', function (e) { if (e.target.name === 'path') update(); });
  update();

  // Ask the server whether email delivery is configured, so we never pretend.
  fetch('/api/inquiry', { headers: { Accept: 'application/json' } })
    .then(function (r) { return r.ok ? r.json() : { configured: false }; })
    .then(function (d) { deliveryConfigured = !!d.configured; })
    .catch(function () { deliveryConfigured = false; })
    .then(function () {
      if (!deliveryConfigured && configNote) {
        configNote.hidden = false;
        configNote.textContent = 'Online sending isn’t available right now. When you continue, we’ll open a pre-filled email in your email app, or you can call ' + PHONE_DISPLAY + '.';
        submitBtn.textContent = 'Continue in my email app';
      }
    });

  // ---- Validation (mirrors netlify/lib/inquiry-core.mjs; the server is the authority)
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PATIENT_DATA = [
    /\b\d{3}-\d{2}-\d{4}\b/,
    /\b(?:d\.?o\.?b\.?|date of birth|birth ?date)\b/i,
    /\b(?:mrn|medical record (?:number|no\.?|#)|patient id|member id)\b/i,
    /\bpatient(?:['’]s)? (?:full )?name\b|\bpatient (?:is )?named\b/i,
  ];
  var CHECKED = ['name', 'organization', 'email', 'phone', 'location', 'message', 'nophi'];

  function setErr(name, msg) {
    var input = form.elements[name];
    var box = document.getElementById('e-' + name);
    if (input && input.setAttribute) { if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
    if (box) { box.textContent = msg || ''; box.hidden = !msg; }
  }
  function validate() {
    var errs = {};
    if (!val('name')) errs.name = 'Enter your name.';
    if (!val('organization')) errs.organization = 'Enter your organization.';
    if (!val('email')) errs.email = 'Enter your business email.';
    else if (!EMAIL_RE.test(val('email'))) errs.email = 'Enter an email address like name@clinic.com.';
    if (val('phone') && val('phone').replace(/\D/g, '').length < 10) errs.phone = 'Enter a phone number with area code.';
    if (!val('location')) errs.location = 'Enter your city and state.';
    var text = val('message') + '\n' + val('quantity');
    if (val('message').length < 10) errs.message = 'Add a short description (at least a sentence).';
    else if (PATIENT_DATA.some(function (re) { return re.test(text); })) errs.message = 'This looks like it includes patient information. Please remove it and describe the need in general terms.';
    if (!form.elements.nophi.checked) errs.nophi = 'Please confirm there is no patient information.';
    CHECKED.forEach(function (k) { setErr(k, errs[k]); });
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
      if (!el.name || el.matches(':disabled') || el.type === 'submit') return;
      if ((el.type === 'radio' || el.type === 'checkbox') && !el.checked) return;
      data[el.name] = String(el.value || '').trim();
    });
    return data;
  }

  var LABELS = { path: 'Inquiry', name: 'Name', role: 'Role', organization: 'Organization', email: 'Email', phone: 'Phone', location: 'Location', facility: 'Facility type', category: 'Category', request: 'Request', timing: 'Timing', quantity: 'Quantity', website: 'Website', line: 'Product category', arrangement: 'Wants to discuss', message: 'Message' };

  function mailtoFor(data) {
    var subject = (data.path === 'manufacturer' ? 'Manufacturer partnership: ' : 'Facility inquiry: ') + data.organization;
    var body = Object.keys(LABELS).filter(function (k) { return data[k]; }).map(function (k) {
      var v = data[k];
      if (k === 'path') v = v === 'manufacturer' ? 'Manufacturer partnership' : 'Facility procurement';
      if (k === 'category' || k === 'line') { var o = form.elements[k].querySelector('option[value="' + CSS.escape(v) + '"]'); v = o ? o.textContent : v; }
      return LABELS[k] + ': ' + v;
    }).join('\n');
    if (body.length > 1800) body = body.slice(0, 1800) + '…';
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function fallback(data, reason) {
    showStatus('fallback',
      '<h3>Your message has not been sent yet</h3>' +
      '<p>' + esc(reason) + ' Use one of these to reach Sam. Your details are still in the form below.</p>' +
      '<div class="actions"><a class="btn btn-primary" href="' + esc(mailtoFor(data)) + '">Open a pre-filled email</a>' +
      '<a class="btn btn-secondary" href="tel:' + PHONE + '">Call ' + PHONE_DISPLAY + '</a></div>' +
      '<p class="hint">Or email <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.</p>');
  }
  function listErrors(errs) { return Object.keys(errs).map(function (k) { return esc(errs[k]); }).join(' '); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var errs = validate();
    var keys = Object.keys(errs);
    if (keys.length) {
      showStatus('error', '<h3>Please check ' + (keys.length === 1 ? 'one field' : keys.length + ' fields') + '</h3><p>' + listErrors(errs) + '</p>');
      form.elements[keys[0]].focus();
      return;
    }
    var data = collect();
    if (deliveryConfigured === false) { fallback(data, 'Online sending isn’t available right now.'); return; }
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
          showStatus('ok', '<h3>Thanks. Your inquiry was sent.</h3><p>Sam will reply within one business day. If it’s urgent, call <a href="tel:' + PHONE + '">' + PHONE_DISPLAY + '</a>.</p>');
        } else if (res.status === 422 && res.body.errors) {
          Object.keys(res.body.errors).forEach(function (k) { setErr(k, res.body.errors[k]); });
          showStatus('error', '<h3>Please check the highlighted fields</h3><p>' + listErrors(res.body.errors) + '</p>');
        } else if (res.status === 429) {
          fallback(data, 'Too many messages were sent from this connection in a short time.');
        } else if (res.status === 503) {
          deliveryConfigured = false;
          fallback(data, 'Online sending isn’t available right now.');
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
