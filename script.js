(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js'); // hidden-until-reveal styling applies only once this script is running
  var EMAIL = 'miroslavasemiachkina@gmail.com';

  /* ---------- language switch ---------- */
  var langBtns = document.querySelectorAll('.lang button');
  var titles = {
    en: 'Miroslava Yeşilalan | Translator · Russian, Turkish, English',
    tr: 'Miroslava Yeşilalan | Çevirmen · Rusça, Türkçe, İngilizce',
    ru: 'Мирослава Ешилалан | Переводчик · русский, турецкий, английский'
  };
  function setLang(l, save) {
    if (!titles[l]) l = 'en';
    root.setAttribute('data-ui', l);
    root.setAttribute('lang', l);
    document.title = titles[l];
    langBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-set') === l)); });
    if (save) { try { localStorage.setItem('ui-lang', l); } catch (e) {} }
  }
  var saved = null;
  try { saved = localStorage.getItem('ui-lang'); } catch (e) {}
  if (saved) setLang(saved, false);
  langBtns.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-set'), true); });
  });

  /* ---------- header & mobile nav ---------- */
  var header = document.getElementById('header');
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  function closeNav() { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

  /* ---------- service cards ---------- */
  document.querySelectorAll('.more').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      var d = document.getElementById(btn.getAttribute('aria-controls'));
      if (d) {
        d.style.display = 'grid';
        d.style.gridTemplateRows = open ? '0fr' : '1fr';
        d.classList.toggle('is-open', !open);
      }
    });
  });

  /* ---------- reveal on scroll ---------- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- contact form (opens the visitor's email app) ---------- */
  var form = document.getElementById('form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.name, msg = form.elements.message;
    var ok = true;
    [name, msg].forEach(function (f) {
      var bad = !f.value.trim();
      f.classList.toggle('invalid', bad);
      f.setAttribute('aria-invalid', String(bad));
      if (bad) ok = false;
    });
    if (!ok) { (name.value.trim() ? msg : name).focus(); return; }
    var subject = form.elements.service.value + ' (' + form.elements.pair.value + ')';
    var body = name.value.trim() + '\n\n' + msg.value.trim();
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
