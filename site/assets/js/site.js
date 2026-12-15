// Interactions du site Stellie : menu mobile, FAQ, filtre de l'agenda, formulaires.
(function () {
  // Adresse d'un service de formulaires (Formspree, Getform, Basin...). Vide = ouverture de la messagerie.
  var FORM_ENDPOINT = '';
  var CONTACT_EMAIL = 'stelliecoach@icloud.com';

  function toggleMenu() {
    var menus = document.querySelectorAll('.js-menu');
    menus.forEach(function (m) { m.classList.toggle('is-hidden'); });
    var open = menus.length && !menus[0].classList.contains('is-hidden');
    document.querySelectorAll('button[data-action="menu"]').forEach(function (b) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
  }

  function toggleFaq(btn) {
    var item = btn.closest('[data-collapse-item]');
    if (!item) return;
    var willOpen = btn.getAttribute('aria-expanded') !== 'true';
    item.parentElement.querySelectorAll('[data-collapse-item]').forEach(function (it) {
      var open = it === item && willOpen;
      var b = it.querySelector('[data-action="collapse"]');
      var body = it.querySelector('.js-collapse');
      var icon = b && b.querySelector('span[aria-hidden="true"]');
      if (b) b.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (body) body.classList.toggle('is-hidden', !open);
      if (icon) icon.textContent = open ? '−' : '+';
    });
  }

  function filterEvents(chip) {
    var id = chip.getAttribute('data-filter');
    document.querySelectorAll('[data-action="filter"]').forEach(function (c) {
      var on = c === chip;
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
      c.style.background = on ? '#552565' : '#fff';
      c.style.color = on ? '#fff' : '#24142b';
    });
    var visible = 0;
    document.querySelectorAll('[data-cat]').forEach(function (e) {
      var show = id === 'all' || e.getAttribute('data-cat') === id;
      e.classList.toggle('is-hidden', !show);
      if (show) visible++;
    });
    document.querySelectorAll('.js-empty').forEach(function (e) { e.classList.toggle('is-hidden', visible > 0); });
  }

  function labelOf(field) {
    var label = field.closest('label');
    if (label) {
      for (var i = 0; i < label.childNodes.length; i++) {
        var t = label.childNodes[i].textContent.trim();
        if (t && label.childNodes[i].nodeType === 3) return t;
      }
    }
    return field.getAttribute('aria-label') || field.name || field.type;
  }

  function sendForm(btn) {
    var box = btn.closest('.js-form-fields') || btn.closest('section');
    var scope = box.closest('section') || document;
    var fields = box.querySelectorAll('input, select, textarea');
    var data = {}, lines = [], ok = true, email = '';
    fields.forEach(function (f) {
      f.classList.remove('field-error');
      var label = labelOf(f);
      var value = (f.value || '').trim();
      if (f.type === 'email') {
        email = value;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) { f.classList.add('field-error'); ok = false; }
      }
      if (f.tagName === 'TEXTAREA' && !value) { f.classList.add('field-error'); ok = false; }
      data[label] = value;
      if (value) lines.push(label + ' : ' + value);
    });
    if (!ok) { var bad = box.querySelector('.field-error'); if (bad) bad.focus(); return; }
    var subject = 'Site Stellie : ' + (document.title.split('·').pop() || '').trim();

    var done = function () {
      scope.querySelectorAll('.js-form-fields').forEach(function (e) { e.classList.add('is-hidden'); });
      scope.querySelectorAll('.js-form-sent').forEach(function (e) { e.classList.remove('is-hidden'); });
    };

    if (FORM_ENDPOINT) {
      btn.disabled = true;
      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.assign({ _subject: subject, _replyto: email }, data))
      }).then(function (r) { if (!r.ok) throw new Error(r.status); done(); })
        .catch(function () { btn.disabled = false; alertMail(subject, lines); });
    } else {
      alertMail(subject, lines);
    }
  }

  function alertMail(subject, lines) {
    window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-action]');
    if (!t) return;
    var a = t.getAttribute('data-action');
    if (a === 'menu') toggleMenu();
    else if (a === 'collapse') toggleFaq(t);
    else if (a === 'filter') filterEvents(t);
    else if (a === 'send') { e.preventDefault(); sendForm(t); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var m = document.querySelector('.js-menu');
    if (m && !m.classList.contains('is-hidden')) toggleMenu();
  });

  document.querySelectorAll('button[data-action="menu"][aria-label]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
})();
