// Rovkin Robotics: progressive enhancement only. The site works without this file.
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var PHONE = '+15617048210';
  var PHONE_DISPLAY = '561.704.8210';

  var root = document.documentElement;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var canWatch = 'IntersectionObserver' in window;

  // ---- Header: slimmer once the page is scrolled
  var onScroll = function () { root.classList.toggle('scrolled', window.scrollY > 12); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Full-screen menu on phones and tablets
  var wide = window.matchMedia('(min-width: 1240px)');
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  var setMenu = function () { return null; };
  if (btn && nav) {
    var closeBtn = nav.querySelector('.menu-close');
    // Everything behind the drawer: not clickable, not reachable with Tab, silent for screen readers.
    var behind = Array.prototype.filter.call(document.body.children, function (el) { return !el.contains(nav) && el.tagName !== 'SCRIPT'; })
      .concat(Array.prototype.filter.call(nav.parentNode.children, function (el) { return el !== nav; }));
    setMenu = function (open, keepFocus) {
      if (open === nav.classList.contains('open')) return;
      nav.classList.toggle('open', open);
      root.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', String(open));
      behind.forEach(function (el) { el.inert = open; });
      if (open) closeBtn.focus({ preventScroll: true }); else if (!keepFocus) btn.focus({ preventScroll: true });
    };
    btn.hidden = false;
    btn.addEventListener('click', function () { setMenu(true); });
    closeBtn.addEventListener('click', function () { setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !e.defaultPrevented && nav.classList.contains('open')) setMenu(false);
    });
    // A link to a section of the same page should not leave the menu open over it.
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false, true); });
    wide.addEventListener('change', function () { setMenu(false, true); });
  }

  // ---- Panels under the main links. Open by arrow button everywhere, and by mouse hover on wide screens.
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
      if (e.key !== 'Escape' || !wide.matches || !li.classList.contains('open')) return;
      e.preventDefault();
      set(false);
      toggle.focus();
    });
    li.querySelector('.mega').addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    return { li: li, set: set };
  });
  document.addEventListener('pointerdown', function (e) {
    if (wide.matches) items.forEach(function (o) { if (!o.li.contains(e.target)) o.set(false); });
  });

  // ---- Moving band of makers. It stands still, and scrolls by hand, for anyone who asked for less motion.
  var band = document.querySelector('[data-marquee]');
  if (band) {
    var bandBtn = document.querySelector('.marquee-toggle');
    var label = bandBtn.firstChild;
    var move = function () {
      band.classList.toggle('moves', !calm.matches);
      bandBtn.hidden = calm.matches;
      if (!calm.matches) band.scrollLeft = 0;
    };
    bandBtn.addEventListener('click', function () {
      label.nodeValue = band.classList.toggle('paused') ? 'Play' : 'Pause';
    });
    calm.addEventListener('change', move);
    move();
  }

  // ---- Phone bar: only between the top of the page and its closing section, so two sets of buttons never show at once
  var bar = document.querySelector('.action-bar');
  if (bar && canWatch) {
    var inView = new Set();
    var ends = document.querySelectorAll('main .hero, main .page-hero, main .band, .site-footer');
    bar.hidden = false;
    var watchEnds = new IntersectionObserver(function (list) {
      list.forEach(function (e) { if (e.isIntersecting) inView.add(e.target); else inView.delete(e.target); });
      bar.classList.toggle('show', !inView.size);
    });
    Array.prototype.forEach.call(ends, function (el) { watchEnds.observe(el); });
  }

  // ---- Sections below the first screen rise once as they come into view
  if (canWatch && !calm.matches) {
    var watchRise = new IntersectionObserver(function (list) {
      list.forEach(function (e) {
        if (!e.isIntersecting) return;
        watchRise.unobserve(e.target);
        e.target.classList.add('in');
        setTimeout(function () { e.target.classList.remove('rise', 'in'); }, 700);
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    Array.prototype.forEach.call(document.querySelectorAll('main .section > .wrap'), function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add('rise');
      watchRise.observe(el);
    });
  }

  // ---- Home page film: plays without sound and repeats until paused.
  // The still picture stays for reduced motion, data saver, or when the browser refuses to autoplay.
  var stage = document.querySelector('[data-hero]');
  if (stage) {
    var toggleBtn = document.querySelector('.hero-toggle');
    var saver = navigator.connection && navigator.connection.saveData;
    var startHero = function () {
      var small = window.matchMedia('(max-width: 760px)').matches;
      var film = document.createElement('video');
      film.muted = true; film.defaultMuted = true; film.playsInline = true; film.loop = true; film.preload = 'auto';
      film.setAttribute('playsinline', ''); film.setAttribute('aria-hidden', 'true'); film.tabIndex = -1;
      film.width = small ? 960 : 1920; film.height = small ? 720 : 1080;
      film.poster = '/assets/video/life-back-' + (small ? 'phone' : 'desktop') + '.webp';
      film.src = '/assets/video/life-back-' + (small ? 'phone' : 'desktop') + '.mp4';
      var paused = false, seen = true;
      stage.appendChild(film);
      // The film only rests when someone pauses it, or when nobody can see it.
      var keepGoing = function () {
        if (paused || !seen || document.hidden) return;
        if (film.ended) film.currentTime = 0;
        if (film.paused) film.play().catch(function () { return null; });
      };
      film.addEventListener('playing', function () {
        stage.classList.add('playing');
        toggleBtn.hidden = false;
      });
      // Phones and browsers can stop a video on their own, for example after switching apps.
      film.addEventListener('pause', function () { setTimeout(keepGoing, 250); });
      film.addEventListener('ended', keepGoing);
      document.addEventListener('visibilitychange', keepGoing);
      window.addEventListener('pageshow', keepGoing);
      // If autoplay is refused, the still picture stays until the first touch or click.
      window.addEventListener('pointerup', keepGoing);
      toggleBtn.addEventListener('click', function () {
        paused = !paused;
        if (paused) film.pause(); else keepGoing();
        toggleBtn.textContent = paused ? 'Play video' : 'Pause video';
      });
      // Don't spend battery on a film nobody can see.
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (e) {
          seen = e[e.length - 1].isIntersecting;
          if (seen) keepGoing(); else film.pause();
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
  var sending = false;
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
    if (p === 'facility' || p === 'manufacturer' || p === 'general') form.querySelector('input[name="path"][value="' + p + '"]').checked = true;
    var c = q.get('category');
    var model = (q.get('model') || '').replace(/[^\p{L}\p{N} .,+&()/’'-]/gu, '').slice(0, 90);
    if (model && !form.elements.message.value) form.elements.message.value = (q.get('request') === 'quote' ? 'We’d like pricing and availability for the ' : 'We’d like to ask about the ') + model + '.\n';
    if (c && form.elements.category.querySelector('option[value="' + CSS.escape(c) + '"]')) form.elements.category.value = c;
    var ask = form.elements.request.querySelector('option[data-key="' + CSS.escape(q.get('request') || '') + '"]');
    if (ask) ask.selected = true;
    // Which of our own pages led here. Never another site, and never the query string.
    var ref = new URL(document.referrer);
    if (ref.origin === location.origin && ref.pathname !== location.pathname) form.elements.from.value = ref.pathname;
  } catch (e) { /* ignore bad params */ }

  form.addEventListener('change', function (e) { if (e.target.name === 'path') update(); });
  update();

  // Say so up front if the server reports that sending isn't set up.
  fetch('/api/inquiry', { headers: { Accept: 'application/json' } })
    .then(function (r) { return r.ok ? r.json() : {}; })
    .then(function (d) {
      if (d.configured !== false || !configNote) return;
      configNote.textContent = 'Online sending isn’t available right now. Please call ' + PHONE_DISPLAY + '.';
      configNote.hidden = false;
    })
    .catch(function () { /* the form still works, and reports its own errors */ });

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

  // Nothing typed is lost: the form keeps its entries until the server confirms delivery.
  // `final`: the server won't send this inquiry again, so calling is the only useful next step.
  function problem(title, text, ref, final) {
    var call = '<a class="btn btn-' + (final ? 'primary' : 'secondary') + '" href="tel:' + PHONE + '">Call ' + PHONE_DISPLAY + '</a>';
    showStatus('problem',
      '<h3>' + title + '</h3><p>' + text + ' Your details are still in the form below.</p>' +
      (ref ? '<p>If you call, mention reference <strong>' + esc(ref) + '</strong>.</p>' : '') +
      '<div class="actions">' + (final ? '' : '<button class="btn btn-primary" type="button" data-retry>Try again</button>') + call + '</div>');
  }
  var NOT_SENT = 'Your inquiry was not sent';
  var UNSURE = 'We couldn’t confirm your inquiry arrived';
  function busy(on) {
    sending = on;
    submitBtn.disabled = on;
    submitBtn.textContent = on ? 'Sending…' : 'Send inquiry';
    form.setAttribute('aria-busy', String(on));
  }

  function listErrors(errs) { return Object.keys(errs).map(function (k) { return esc(errs[k]); }).join(' '); }

  statusBox.addEventListener('click', function (e) { if (e.target.hasAttribute('data-retry')) submitBtn.click(); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (sending) return;
    var errs = validate();
    var keys = Object.keys(errs);
    if (keys.length) {
      showStatus('error', '<h3>Please check ' + (keys.length === 1 ? 'one field' : keys.length + ' fields') + '</h3><p>' + listErrors(errs) + '</p>');
      form.elements[keys[0]].focus();
      return;
    }
    var stop = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (stop) stop.abort(); }, 25000);
    var options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(collect()),
    };
    if (stop) options.signal = stop.signal;
    busy(true);
    showStatus('sending', '<p>Sending your inquiry. This usually takes a few seconds.</p>');
    fetch('/api/inquiry', options)
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (b) { return { status: r.status, body: b || {} }; }); })
      .then(function (res) {
        var b = res.body;
        if (res.status === 200 && b.ok === true) {
          form.reset();
          form.elements.started.value = String(Date.now());
          update();
          showStatus('ok', '<h3>Thanks. Your inquiry was sent.</h3><p>Sam will reply within one business day. If it’s urgent, call <a href="tel:' + PHONE + '">' + PHONE_DISPLAY + '</a>.</p>' +
            (b.reference ? '<p>Your reference is <strong>' + esc(b.reference) + '</strong>.</p>' : ''));
        } else if (res.status === 422 && b.errors) {
          Object.keys(b.errors).forEach(function (k) { setErr(k, b.errors[k]); });
          showStatus('error', '<h3>Please check the highlighted fields</h3><p>' + listErrors(b.errors) + '</p>');
        } else if (res.status === 429) {
          problem(NOT_SENT, 'There were too many attempts from this connection. Wait a few minutes, then try again, or call us.');
        } else if (b.reason === 'unavailable') {
          problem(NOT_SENT, 'Online sending isn’t available right now. Please call us.');
        } else if (b.reason === 'failed' || (res.status >= 400 && res.status < 500)) {
          problem(NOT_SENT, 'Something went wrong while sending it. Try again, or call us.', b.reference);
        } else if (b.reason === 'unconfirmed') {
          problem(UNSURE, 'It may have reached us, but we didn’t get an answer in time. Please call to check. To avoid duplicates, we don’t send the same inquiry again today.', b.reference, true);
        } else {
          problem(UNSURE, 'It may have reached us. You can try again safely: the same inquiry is never delivered twice. Or call us.', b.reference);
        }
      })
      .catch(function () { problem(UNSURE, 'The connection was lost before we got an answer. You can try again safely: the same inquiry is never delivered twice. Or call us.'); })
      .then(function () { clearTimeout(timer); busy(false); });
  });
})();
