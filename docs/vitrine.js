/* Kyodai Brain : le PC et le téléphone changent de page ensemble, et les images s'ouvrent en grand. */
(function () {
  'use strict';
  var calme = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var haut = document.querySelector('.v-haut');
  if (haut) {
    var onglets = [].slice.call(haut.querySelectorAll('[role=tab]')), ici = 0, visible = true, pause = false, fini = calme, minuteur = 0;
    var charger = function (n) { haut.querySelectorAll('[data-page="' + n + '"] img[data-src]').forEach(function (i) { if (i.dataset.srcset) i.srcset = i.dataset.srcset; i.src = i.dataset.src; i.removeAttribute('data-src'); }); };
    var montrer = function (k) {
      ici = (k + onglets.length) % onglets.length; var n = onglets[ici].dataset.onglet; charger(n);
      onglets.forEach(function (o, i) { o.setAttribute('aria-selected', i === ici); o.tabIndex = i === ici ? 0 : -1; });
      haut.querySelectorAll('[data-page]').forEach(function (p) { p.classList.toggle('vu', p.dataset.page === n); });
    };
    var suite = function () { clearInterval(minuteur); if (!fini) minuteur = setInterval(function () { if (visible && !pause && !document.hidden) montrer(ici + 1); }, 6500); };
    onglets.forEach(function (o, i) {
      o.addEventListener('click', function () { fini = true; suite(); montrer(i); });
      o.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); fini = true; suite(); montrer(ici + d); onglets[ici].focus(); });
    });
    var scene = haut.querySelector('.v-scene'), pc = haut.querySelector('.v-pc'), tel = haut.querySelector('.v-scene .v-tel');
    scene.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') pause = true; });
    scene.addEventListener('pointerleave', function () { pause = false; pc.style.cssText = tel.style.cssText = ''; });
    if (!calme) scene.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return; var b = scene.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
      pc.style.setProperty('--ry', (x * 3).toFixed(2) + 'deg'); pc.style.setProperty('--rx', (-y * 2).toFixed(2) + 'deg'); tel.style.setProperty('--tx', (-x * 16).toFixed(1) + 'px'); tel.style.setProperty('--ty', (-y * 10).toFixed(1) + 'px');
    });
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { visible = e[e.length - 1].isIntersecting; }, { threshold: .25 }).observe(scene);
    var reste = function () { onglets.forEach(function (o) { charger(o.dataset.onglet); }); };
    if (document.readyState === 'complete') setTimeout(reste, 600); else window.addEventListener('load', function () { setTimeout(reste, 600); });
    suite();
  }
  var loupe = document.querySelector('.v-loupe');
  if (loupe && loupe.showModal) {
    var grande = loupe.querySelector('img');
    document.querySelectorAll('[data-grand]').forEach(function (b) { b.addEventListener('click', function () { grande.src = b.dataset.grand; grande.alt = b.querySelector('img').alt; loupe.showModal(); }); });
    loupe.addEventListener('click', function () { loupe.close(); });
  }
})();
