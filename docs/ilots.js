/* Studio Cerveau — fait vivre la démonstration animée de la page d'accueil.
   Petit moteur maison : lit un gabarit ({{valeur}}, sc-if, sc-for), le remplit avec la logique de la page,
   puis met à jour la page sans tout redessiner (les animations et les clics restent fluides). */
(function () {
  'use strict';
  var VIDES = { img: 1, br: 1, hr: 1, input: 1, meta: 1, link: 1, source: 1, wbr: 1, area: 1, col: 1, embed: 1, track: 1 };
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function valeur(expr, portee) {
    expr = expr.trim();
    if (/^[A-Za-z_$][\w$]*(\.[\w$]+)*$/.test(expr)) {
      var bouts = expr.split('.'), v = portee[bouts[0]];
      for (var i = 1; i < bouts.length && v != null; i++) v = v[bouts[i]];
      return v;
    }
    if (expr === 'true') return true; if (expr === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    return '';
  }
  function remplir(txt, portee) { return txt.replace(/\{\{([^}]*)\}\}/g, function (_, e) { var v = valeur(e, portee); return v == null ? '' : v; }); }
  function seule(txt) { var m = /^\s*\{\{([^}]*)\}\}\s*$/.exec(txt || ''); return m ? m[1] : null; }

  function dessiner(noeud, portee, rappels) {
    if (noeud.nodeType === 3) return esc(remplir(noeud.nodeValue, portee));
    if (noeud.nodeType !== 1) return '';
    var nom = noeud.localName, i, html = '';
    function enfants(p) { var s = ''; for (var k = 0; k < noeud.childNodes.length; k++) s += dessiner(noeud.childNodes[k], p, rappels); return s; }
    if (nom === 'sc-if') { var e = seule(noeud.getAttribute('value')); return (e != null ? valeur(e, portee) : false) ? enfants(portee) : ''; }
    if (nom === 'sc-for') {
      var liste = valeur(seule(noeud.getAttribute('list')) || '', portee) || [], comme = noeud.getAttribute('as') || 'item';
      for (i = 0; i < liste.length; i++) { var p = Object.create(portee); p[comme] = liste[i]; html += enfants(p); }
      return html;
    }
    html = '<' + nom;
    for (i = 0; i < noeud.attributes.length; i++) {
      var a = noeud.attributes[i], n = a.name;
      if (n.indexOf('hint-') === 0) continue;
      if (n === 'data-gd') n = 'd'; // tracé SVG gardé à l'abri dans le gabarit, rendu ici
      if (/^on/i.test(n)) {
        var f = valeur(seule(a.value) || '', portee);
        if (typeof f === 'function') html += ' data-ev-' + n.slice(2).toLowerCase() + '="' + (rappels.push(f) - 1) + '"';
        continue;
      }
      html += ' ' + n + '="' + esc(remplir(a.value, portee)) + '"';
    }
    html += '>';
    if (VIDES[nom]) return html;
    return html + enfants(portee) + '</' + nom + '>';
  }

  function accorder(vieux, neuf) {
    var i, a;
    for (i = vieux.attributes.length - 1; i >= 0; i--) { a = vieux.attributes[i]; if (!neuf.hasAttribute(a.name)) vieux.removeAttribute(a.name); }
    for (i = 0; i < neuf.attributes.length; i++) { a = neuf.attributes[i]; if (vieux.getAttribute(a.name) !== a.value) vieux.setAttribute(a.name, a.value); }
    accorderEnfants(vieux, neuf);
  }
  function accorderEnfants(vieux, neuf) {
    var av = Array.prototype.slice.call(vieux.childNodes), nv = Array.prototype.slice.call(neuf.childNodes), i;
    for (i = 0; i < nv.length; i++) {
      var x = av[i], y = nv[i];
      if (!x) { vieux.appendChild(document.importNode(y, true)); continue; }
      if (x.nodeType !== y.nodeType || (x.nodeType === 1 && x.nodeName !== y.nodeName)) { vieux.replaceChild(document.importNode(y, true), x); continue; }
      if (x.nodeType !== 1) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; continue; }
      accorder(x, y);
    }
    for (i = av.length - 1; i >= nv.length; i--) vieux.removeChild(av[i]);
  }

  function DCLogic() { this.state = {}; }
  DCLogic.prototype.setState = function (p) {
    var s = typeof p === 'function' ? p(this.state) : p;
    for (var k in s) this.state[k] = s[k];
    if (this._planifier) this._planifier();
  };

  function demarrer(ilot) {
    var gabarit = ilot.querySelector('template[data-gabarit]'), code = document.getElementById(ilot.getAttribute('data-logique'));
    if (!gabarit || !code) return;
    var Composant = new Function('DCLogic', code.textContent + '\n;return Component;')(DCLogic);
    var c = new Composant(), racine = document.createElement('div'), rappels = [], prevu = false;
    racine.className = 'ilot-racine'; ilot.appendChild(racine);
    function rendre() {
      prevu = false; rappels = [];
      var vals = c.renderVals ? c.renderVals() : {}, html = '', t = document.createElement('template');
      for (var k = 0; k < gabarit.content.childNodes.length; k++) html += dessiner(gabarit.content.childNodes[k], vals, rappels);
      t.innerHTML = html;
      accorderEnfants(racine, t.content);
    }
    c._planifier = function () { if (!prevu) { prevu = true; (window.requestAnimationFrame || setTimeout)(rendre); } };
    function appeler(el, quoi) { var f = rappels[+el.getAttribute('data-ev-' + quoi)]; if (f) f(); }
    racine.addEventListener('click', function (e) { var el = e.target.closest('[data-ev-click]'); if (el) appeler(el, 'click'); });
    racine.addEventListener('mouseover', function (e) { var el = e.target.closest('[data-ev-mouseenter]'); if (el && !el.contains(e.relatedTarget)) appeler(el, 'mouseenter'); });
    racine.addEventListener('mouseout', function (e) { var el = e.target.closest('[data-ev-mouseleave]'); if (el && !el.contains(e.relatedTarget)) appeler(el, 'mouseleave'); });
    rendre();
    if (c.componentDidMount) c.componentDidMount();
  }
  function tout() { document.querySelectorAll('[data-ilot]').forEach(demarrer); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tout); else tout();
})();
