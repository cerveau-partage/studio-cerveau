/* Kyodai Brain : le Cerveau en points, comme dans le studio.
   Un point = une note. Les nombres par sujet sont ceux affichés sur la page « Cerveau ».
   Seuls les titres déjà publics sont écrits ; les autres points disent juste leur sorte et leur sujet. */
(function () {
  'use strict';
  var COUL = { 'Méthode': '#7aa2ff', 'Erreur résolue': '#ff6b6b', 'Règle': '#f5c451', 'Arbitrage': '#c084fc', 'Maîtrise': '#ffffff', 'Style': '#ff5fa2', 'Création': '#4fd1d9' };
  // sujet, méthodes, erreurs résolues (dans l'ordre du cercle, en partant du haut)
  var SUJETS = [['3D', 67, 28], ['Animation et caméra', 59, 24], ['Audio', 22, 7], ['Code', 42, 21], ['Sauvegardes', 14, 9], ['Économie', 23, 10], ['Game design', 48, 8], ['Cartes et décors', 41, 24],
    ['Outils', 30, 24], ['Performance', 20, 6], ['Publication', 31, 8], ['Réseau et sécurité', 20, 12], ['Tests', 42, 45], ['Interfaces', 78, 44], ['Effets visuels', 107, 67]];
  var TITRES = [['Animation et caméra', 'Méthode', 'Secousse et effets de caméra sans dérive'], ['Animation et caméra', 'Erreur résolue', 'Une caméra scriptée est remise à Custom'], ['3D', 'Erreur résolue', 'Couleurs de sommets trop sombres'],
    ['3D', 'Méthode', 'Formes lisibles : pierre, cristal, arche'], ['Cartes et décors', 'Méthode', "D'une carte en bande à une carte en cercle"], ['Tests', 'Erreur résolue', 'Play de test enchaîné sans vérifier le verrou'],
    ['Interfaces', 'Erreur résolue', 'Contour de texte 3D : pointes noires'], ['Effets visuels', 'Méthode', 'Viser pendant une charge'], ['Réseau et sécurité', 'Erreur résolue', "Pousser un joueur : son appareil a le dernier mot"],
    ['Code', 'Méthode', 'Brancher une animation en jeu'], ['Game design', 'Maîtrise', 'Game design et tutoriel'], ['Économie', 'Maîtrise', 'Économie et équilibrage'], ['Performance', 'Maîtrise', 'Performance'],
    ['Audio', 'Maîtrise', 'Audio'], ['Publication', 'Maîtrise', 'Publication et promotion'], ['Outils', 'Maîtrise', 'Outils et pipeline'], ['Sauvegardes', 'Maîtrise', 'Sauvegarde et données'], ['Interfaces', 'Maîtrise', 'Interface et mobile']];
  var AGENTS = [['Lead', '#f5c451'], ['Architecte', '#7aa2ff'], ['Éclaireur', '#a3e635'], ['Scenic', '#5fd38d'], ['Frame', '#c084fc'], ['VFX', '#ff5fa2'], ['Son', '#4fd1d9'], ['Builder', '#ff8a4c'], ['Playtest', '#facc15'], ['Publication', '#f97316'], ['Juge', '#e5e7eb']];
  var ICO = ["M5 16 3 5l5.5 5L12 4l3.5 6L21 5l-2 11zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14z", "M20 19.88V22l-1.8-1.17-4.79-9c.66-.21 1.26-.55 1.78-1zM15 7a3 3 0 0 1-3 3h-.44L5.8 20.83 4 22v-2.12L9.79 9c-1.1-1.23-1-3.13.24-4.24C10.57 4.28 11.27 4 12 4V2a1 1 0 0 1 1 1v1.18c1.2.42 2 1.55 2 2.82m-2 0a1 1 0 0 0-1-1 1 1 0 0 0-1 1 1 1 0 0 0 1 1 1 1 0 0 0 1-1", "m21.9 8.9-1.7 1-4-6.9 1.7-1zm-12.1-1 3 5.2 6.1-3.5-3-5.2zm1.6 4.8-2-3.5-4.3 2.5 2 3.5zm-9.3 1.9 1 1.7 2.6-1.5-1-1.7zm10-.6-.3-.4-4.3 2.5.3.4c.2.3.5.6.8.8L7 22h2l1.4-4.3h.1L12 22h2l-1.9-5.6c.5-.7.5-1.6 0-2.4", "m14 6-3.75 5 2.85 3.8-1.6 1.2C9.81 13.75 7 10 7 10l-6 8h22z", "M21 16V4H3v12zm0-14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-7v2h2v2H8v-2h2v-2H3a2 2 0 0 1-2-2V4c0-1.11.89-2 2-2zM5 6h9v5H5zm10 0h4v2h-4zm4 3v5h-4V9zM5 12h4v2H5zm5 0h4v2h-4z", "m19 1-1.26 2.75L15 5l2.74 1.26L19 9l1.25-2.74L23 5l-2.75-1.25M9 4 6.5 9.5 1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5M19 15l-1.26 2.74L15 19l2.74 1.25L19 23l1.25-2.75L23 19l-2.75-1.26", "M21 3v12.5a3.5 3.5 0 0 1-3.5 3.5 3.5 3.5 0 0 1-3.5-3.5 3.5 3.5 0 0 1 3.5-3.5c.54 0 1.05.12 1.5.34V6.47L9 8.6v8.9A3.5 3.5 0 0 1 5.5 21 3.5 3.5 0 0 1 2 17.5 3.5 3.5 0 0 1 5.5 14c.54 0 1.05.12 1.5.34V6z", "m13.78 15.3 6 6 2.11-2.16-6-6zm3.72-5.2c-.39 0-.81-.05-1.14-.19L4.97 21.25l-2.11-2.11 7.41-7.4L8.5 9.96l-.72.7-1.45-1.41v2.86l-.7.7-3.52-3.56.7-.7h2.81l-1.4-1.41 3.56-3.56a2.976 2.976 0 0 1 4.22 0L9.89 5.74l1.41 1.4-.71.71 1.79 1.78 1.82-1.88c-.14-.33-.2-.75-.2-1.12a3.49 3.49 0 0 1 3.5-3.52c.59 0 1.11.14 1.58.42L16.41 6.2l1.5 1.5 2.67-2.67c.28.47.42.97.42 1.6 0 1.92-1.55 3.47-3.5 3.47", "M7 6h10a6 6 0 0 1 6 6 6 6 0 0 1-6 6c-1.78 0-3.37-.77-4.47-2h-1.06c-1.1 1.23-2.69 2-4.47 2a6 6 0 0 1-6-6 6 6 0 0 1 6-6M6 9v2H4v2h2v2h2v-2h2v-2H8V9zm9.5 3a1.5 1.5 0 0 0-1.5 1.5 1.5 1.5 0 0 0 1.5 1.5 1.5 1.5 0 0 0 1.5-1.5 1.5 1.5 0 0 0-1.5-1.5m3-3a1.5 1.5 0 0 0-1.5 1.5 1.5 1.5 0 0 0 1.5 1.5 1.5 1.5 0 0 0 1.5-1.5A1.5 1.5 0 0 0 18.5 9", "m13.13 22.19-1.63-3.83c1.57-.58 3.04-1.36 4.4-2.27zM5.64 12.5l-3.83-1.63 6.1-2.77C7 9.46 6.22 10.93 5.64 12.5M21.61 2.39S16.66.269 11 5.93c-2.19 2.19-3.5 4.6-4.35 6.71-.28.75-.09 1.57.46 2.13l2.13 2.12c.55.56 1.37.74 2.12.46A19.1 19.1 0 0 0 18.07 13c5.66-5.66 3.54-10.61 3.54-10.61m-7.07 7.07c-.78-.78-.78-2.05 0-2.83s2.05-.78 2.83 0c.77.78.78 2.05 0 2.83s-2.05.78-2.83 0m-5.66 7.07-1.41-1.41zM6.24 22l3.64-3.64c-.34-.09-.67-.24-.97-.45L4.83 22zM2 22h1.41l4.77-4.76-1.42-1.41L2 20.59zm0-2.83 4.09-4.08c-.21-.3-.36-.62-.45-.97L2 17.76z", "M12 3c-1.27 0-2.4.8-2.82 2H3v2h1.95L2 14c-.47 2 1 3 3.5 3s4.06-1 3.5-3L6.05 7h3.12c.33.85.98 1.5 1.83 1.83V20H2v2h20v-2h-9V8.82c.85-.32 1.5-.97 1.82-1.82h3.13L15 14c-.47 2 1 3 3.5 3s4.06-1 3.5-3l-2.95-7H21V5h-6.17C14.4 3.8 13.27 3 12 3m0 2a1 1 0 0 1 1 1 1 1 0 0 1-1 1 1 1 0 0 1-1-1 1 1 0 0 1 1-1m-6.5 5.25L7 14H4zm13 0L20 14h-3z"];

  function hasard(g) { return function () { g |= 0; g = g + 0x6D2B79F5 | 0; var t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function rgba(h, a) { return 'rgba(' + parseInt(h.slice(1, 3), 16) + ',' + parseInt(h.slice(3, 5), 16) + ',' + parseInt(h.slice(5, 7), 16) + ',' + a + ')'; }

  // les 1 275 notes, toujours les mêmes à chaque visite
  var NOTES = (function () {
    var r = hasard(7), out = [];
    function mettre(s, sorte) { var i = out.length, a = r() * 6.2832; out.push({ s: s, sorte: sorte, a: a, r: Math.sqrt(r()), tw: r() * 6.28, titre: '', l: [] }); return i; }
    SUJETS.forEach(function (x, s) { mettre(s, 'Maîtrise'); for (var i = 0; i < x[1]; i++) mettre(s, 'Méthode'); for (i = 0; i < x[2]; i++) mettre(s, 'Erreur résolue'); });
    [['Règle', 52], ['Arbitrage', 52], ['Style', 50]].forEach(function (t) { for (var i = 0; i < t[1]; i++) mettre(r() < .3 ? -1 : Math.floor(r() * SUJETS.length), t[0]); });
    while (out.length < 1275) mettre(r() < .5 ? -1 : Math.floor(r() * SUJETS.length), r() < .5 ? 'Méthode' : 'Création');
    TITRES.forEach(function (t) { for (var i = 0; i < out.length; i++) { var n = out[i]; if (n.s >= 0 && SUJETS[n.s][0] === t[0] && n.sorte === t[1] && !n.titre) { n.titre = t[2]; return; } } });
    return out;
  })();
  var LIENS = (function () {
    var r = hasard(21), par = SUJETS.map(function () { return []; }), l = [];
    NOTES.forEach(function (n, i) { if (n.s >= 0) par[n.s].push(i); });
    function lier(i, j) { if (i === j) return; l.push([i, j]); NOTES[i].l.push(j); NOTES[j].l.push(i); }
    NOTES.forEach(function (n, i) {
      if (n.s >= 0 && r() < .6) lier(i, par[n.s][Math.floor(r() * par[n.s].length)]);
      if (r() < .34) lier(i, Math.floor(r() * NOTES.length));
      if (n.titre) for (var k = 0; k < 7; k++) lier(i, k < 4 && n.s >= 0 ? par[n.s][Math.floor(r() * par[n.s].length)] : Math.floor(r() * NOTES.length));
    });
    return l;
  })();

  function monter(cv, o) {
    o = o || {};
    var c = cv.getContext('2d'), W = 0, H = 0, d = 1, P = [], C = [], A = [], fond = null, points = null, halos = {}, vus = false, souris = null, choisi = -1, rayons = [], prochain = 0, tour = 0, dernier = 0, boucle = 0, temps = 0, noms = [], boites = [];
    var calme = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    function tailler() {
      var b = cv.getBoundingClientRect(); W = cv.offsetWidth || b.width; H = cv.offsetHeight || b.height; if (!W || !H) return false;
      d = Math.min(2, (window.devicePixelRatio || 1) * (o.nettete || 1)); cv.width = Math.round(W * d); cv.height = Math.round(H * d);
      var m = Math.min(W, H), etroit = W < 620;
      C = SUJETS.map(function (_, i) { var a = i / SUJETS.length * 6.2832 - 1.5708; return { x: W / 2 + Math.cos(a) * W * (etroit ? .34 : .335), y: H / 2 + Math.sin(a) * H * .345 }; });
      A = AGENTS.map(function (g, i) { var a = i / AGENTS.length * 6.2832 - 1.5708; return { x: W / 2 + Math.cos(a) * W * .465, y: H / 2 + Math.sin(a) * H * .455, c: g[1], nom: g[0], vif: 0 }; });
      P = NOTES.map(function (n) { var k = n.s < 0 ? { x: W / 2, y: H / 2 } : C[n.s], r = n.r * m * (n.s < 0 ? .17 : etroit ? .085 : .098) * (n.s >= 0 ? Math.max(.75, Math.min(1.5, Math.sqrt((SUJETS[n.s][1] + SUJETS[n.s][2]) / 75))) : 1);
        return { x: k.x + Math.cos(n.a) * r * (W > H ? 1.18 : 1), y: k.y + Math.sin(n.a) * r * .9 }; });
      placerNoms(); peindreFond(); return true;
    }
    function placerNoms() {
      noms = []; if (Math.min(W, H) < 300) return; noms.fs = W < 620 ? 10 : 12.5; c.font = '600 ' + noms.fs + 'px Inter,system-ui,sans-serif'; var m = Math.min(W, H), h = noms.fs + 5;
      SUJETS.map(function (x, k) { return k; }).sort(function (a, b) { return Math.abs(C[a].x - W / 2) - Math.abs(C[b].x - W / 2); }).forEach(function (k) {
        var q = C[k], l = c.measureText(SUJETS[k][0]).width + 12, bas = q.y > H / 2, n = { t: SUJETS[k][0], x: q.x - (q.x - W / 2) / (W * .335) * (m * .1 + l / 2), y: q.y + (bas ? -1 : 1) * m * .135 * Math.abs(q.y - H / 2) / (H * .345), l: l };
        for (var t = 0; t < 30 && noms.some(function (a) { return Math.abs(a.x - n.x) < (a.l + n.l) / 2 && Math.abs(a.y - n.y) < h; }); t++) n.y += bas ? -3 : 3;
        noms.push(n);
      });
    }
    function controle(a, b, k) { return { x: (a.x + b.x) / 2 - (b.y - a.y) * k, y: (a.y + b.y) / 2 + (b.x - a.x) * k }; }
    function sur(a, k, b, t) { var u = 1 - t; return { x: u * u * a.x + 2 * u * t * k.x + t * t * b.x, y: u * u * a.y + 2 * u * t * k.y + t * t * b.y }; }
    // ce qui ne bouge pas (brume, fils, noms) est peint une seule fois : la page reste légère
    function peindreFond() {
      fond = document.createElement('canvas'); fond.width = cv.width; fond.height = cv.height; var f = fond.getContext('2d'); f.scale(d, d);
      C.forEach(function (p, i) { var R = Math.min(W, H) * .2, g = f.createRadialGradient(p.x, p.y, 0, p.x, p.y, R), t = i % 3 === 0 ? '#7aa2ff' : i % 3 === 1 ? '#8f7cff' : '#f5c451'; g.addColorStop(0, rgba(t, .085)); g.addColorStop(1, rgba(t, 0)); f.fillStyle = g; f.fillRect(p.x - R, p.y - R, R * 2, R * 2); });
      f.lineWidth = .6; f.strokeStyle = 'rgba(190,205,255,.055)'; f.beginPath();
      LIENS.forEach(function (l) { var a = P[l[0]], b = P[l[1]], k = controle(a, b, .18); f.moveTo(a.x, a.y); f.quadraticCurveTo(k.x, k.y, b.x, b.y); }); f.stroke();
    }
    function halo(coul) { if (halos[coul]) return halos[coul]; var h = document.createElement('canvas'); h.width = h.height = 64; var x = h.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, rgba(coul, .9)); g.addColorStop(.25, rgba(coul, .35)); g.addColorStop(1, rgba(coul, 0)); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return halos[coul] = h; }
    function cadre(x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }
    function etiquette(p, titre, sous, coul, al) {
      if (Math.min(W, H) < 300) return; // trop petit pour du texte : les points suffisent
      var fs = o.petit ? 11 : 13; c.font = '600 ' + fs + 'px Inter,system-ui,sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
      var w = c.measureText(titre).width, h = fs + 13; if (sous) { c.font = '500 ' + (fs - 1.5) + 'px Inter,system-ui,sans-serif'; w = Math.max(w, c.measureText(sous).width); h += fs + 3; }
      w += 22; var x = p.x + 13, y = p.y - h / 2; if (x + w > W - 6) x = p.x - 13 - w; x = Math.max(6, x); y = Math.max(6, Math.min(H - h - 6, y)); boites.forEach(function (b) { if (x < b.x + b.w + 6 && x + w > b.x - 6 && y < b.y + b.h + 6 && y + h > b.y - 6) y = b.y + b.h + 8; }); boites.push({ x: x, y: y, w: w, h: h });
      c.globalAlpha = al; c.fillStyle = 'rgba(9,12,24,.93)'; cadre(x, y, w, h, 9); c.fill(); c.strokeStyle = rgba(coul, .55); c.lineWidth = 1; c.stroke();
      c.font = '600 ' + fs + 'px Inter,system-ui,sans-serif'; c.fillStyle = '#fff'; c.fillText(titre, x + 11, sous ? y + h / 2 - fs * .62 : y + h / 2 + .5);
      if (sous) { c.font = '500 ' + (fs - 1.5) + 'px Inter,system-ui,sans-serif'; c.fillStyle = '#a3abbd'; c.fillText(sous, x + 11, y + h / 2 + fs * .72); }
      c.globalAlpha = 1;
    }
    function dessiner(ts) {
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); c.drawImage(fond, 0, 0, W, H);
      var i, n, p, sv = choisi, voisins = sv >= 0 ? NOTES[sv].l : null, base = Math.max(Math.min(W, H) < 300 ? .7 : 1.25, Math.min(2.1, Math.min(W, H) / 330));
      if (sv >= 0) { p = P[sv]; voisins.forEach(function (j) { var q = P[j], k = controle(p, q, .18), g = c.createLinearGradient(p.x, p.y, q.x, q.y); g.addColorStop(0, 'rgba(255,227,161,.9)'); g.addColorStop(1, rgba(COUL[NOTES[j].sorte], .6)); c.strokeStyle = g; c.lineWidth = 1.2; c.beginPath(); c.moveTo(p.x, p.y); c.quadraticCurveTo(k.x, k.y, q.x, q.y); c.stroke(); }); }
      // les points scintillent doucement : leur couche est repeinte dix fois par seconde, pas à chaque image
      if (!points || points.width !== cv.width || points.height !== cv.height || points.sv !== sv || ts - points.ts > 100 || calme) {
        if (!points) points = document.createElement('canvas'); points.width = cv.width; points.height = cv.height; points.sv = sv; points.ts = ts;
        var f = points.getContext('2d'), groupes = {}; f.scale(d, d);
        for (i = 0; i < NOTES.length; i++) {
          n = NOTES[i]; p = P[i]; var lie = sv >= 0 && (i === sv || voisins.indexOf(i) >= 0), r = n.sorte === 'Maîtrise' ? base * 1.9 : base, al = sv >= 0 ? (lie ? 1 : .2) : Math.round((.42 + .5 * (.5 + .5 * Math.sin(ts / 900 + n.tw))) * 10) / 10;
          if (lie) r *= i === sv ? 2.4 : 1.6;
          if (n.sorte === 'Maîtrise' || lie) { f.globalAlpha = al; f.drawImage(halo(COUL[n.sorte]), p.x - r * 5, p.y - r * 5, r * 10, r * 10); }
          var g2 = al + COUL[n.sorte], ch = groupes[g2] || (groupes[g2] = { al: al, coul: COUL[n.sorte], t: new Path2D() }); ch.t.moveTo(p.x + r, p.y); ch.t.arc(p.x, p.y, r, 0, 6.2832);
        }
        for (var cle in groupes) { f.globalAlpha = groupes[cle].al; f.fillStyle = groupes[cle].coul; f.fill(groupes[cle].t); }
      }
      c.drawImage(points, 0, 0, W, H);
      c.globalAlpha = 1;
      c.font = '600 ' + noms.fs + 'px Inter,system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(205,211,226,.88)'; c.shadowColor = '#070a14'; c.shadowBlur = 6; noms.forEach(function (q) { c.fillText(q.t, q.x, q.y); }); c.shadowBlur = 0; boites = [];
      // un agent va lire une note : la lumière part de lui, la note s'allume, le savoir lui revient
      rayons.forEach(function (y) {
        var a = A[y.a], q = P[y.n], k = controle(a, q, .2), t = y.t, al = t < 6.2 ? 1 : Math.max(0, 1 - (t - 6.2) / 1.1), vers = Math.min(1, t / 1.1), e = 1 - Math.pow(1 - vers, 3), s, z;
        a.vif = Math.max(a.vif, al);
        c.strokeStyle = rgba(a.c, .5 * al); c.lineWidth = 1.2; c.beginPath(); c.moveTo(a.x, a.y); for (s = 1; s <= 24; s++) { z = sur(a, k, q, e * s / 24); c.lineTo(z.x, z.y); } c.stroke();
        if (vers < 1) { z = sur(a, k, q, e); c.drawImage(halo(a.c), z.x - 12, z.y - 12, 24, 24); }
        else { var R = base * (13 + 2 * Math.sin(ts / 260)); c.globalAlpha = al; c.drawImage(halo(a.c), q.x - R, q.y - R, R * 2, R * 2); c.fillStyle = '#fff'; c.beginPath(); c.arc(q.x, q.y, base * 2.3, 0, 6.2832); c.fill();
          if (t < 2) { c.globalAlpha = (2 - t) / .9 * .8; c.strokeStyle = a.c; c.lineWidth = 1.4; c.beginPath(); c.arc(q.x, q.y, 5 + (t - 1.1) * 34, 0, 6.2832); c.stroke(); }
          for (s = 0; s < 3; s++) { var u = (t - 1.4 - s * .22) / 1.5; if (u > 0 && u < 1) { z = sur(q, k, a, u); c.globalAlpha = al; c.drawImage(halo('#ffe3a1'), z.x - 8, z.y - 8, 16, 16); } } c.globalAlpha = 1; }
      });
      A.forEach(function (a, i) { var R = Math.max(Math.min(W, H) < 300 ? 6 : 10, Math.min(17, Math.min(W, H) / 36)); if (a.vif > .05) { c.globalAlpha = a.vif * .8; c.drawImage(halo(a.c), a.x - R * 2.6, a.y - R * 2.6, R * 5.2, R * 5.2); } c.globalAlpha = 1; c.fillStyle = '#0c1020'; c.strokeStyle = rgba(a.c, .55 + .45 * a.vif); c.lineWidth = 1.2 + a.vif; c.beginPath(); c.arc(a.x, a.y, R, 0, 6.2832); c.fill(); c.stroke();
        if (ICO[i]) { a.p = a.p || new Path2D(ICO[i]); c.save(); c.translate(a.x - R * .58, a.y - R * .58); c.scale(R * 1.16 / 24, R * 1.16 / 24); c.fillStyle = a.c; c.fill(a.p); c.restore(); } a.vif *= .9; });
      if (sv < 0) rayons.forEach(function (y) { if (y.t > 1.1) etiquette(P[y.n], NOTES[y.n].titre, o.petit ? '' : A[y.a].nom + ' lit cette note', A[y.a].c, Math.min(1, (y.t - 1.1) * 4) * (y.t < 6.2 ? 1 : Math.max(0, 1 - (y.t - 6.2) / 1.1))); });
      else { n = NOTES[sv]; etiquette(P[sv], n.titre || n.sorte, (n.titre ? n.sorte + ' · ' : '') + (n.s < 0 ? 'Général' : SUJETS[n.s][0]) + (n.l.length ? ' · reliée à ' + n.l.length + ' note' + (n.l.length > 1 ? 's' : '') : ''), COUL[n.sorte], 1); }
    }
    var titrees = NOTES.map(function (n, i) { return n.titre ? i : -1; }).filter(function (i) { return i >= 0; });
    function lancer(t0) { var n = titrees[(tour * 7 + 3) % titrees.length]; rayons.push({ a: (tour * 4) % AGENTS.length, n: n, t: t0 || 0 }); tour++; }
    function image(ts) {
      boucle = requestAnimationFrame(image); if (!vus || document.hidden) { dernier = ts; return; } if (ts - dernier < 30) return;
      var dt = Math.min(.1, (ts - dernier) / 1000); dernier = ts; temps += dt; rayons.forEach(function (r) { r.t += dt; }); rayons = rayons.filter(function (r) { return r.t < 7.3; });
      if (temps > prochain) { lancer(); prochain = temps + (o.petit ? 2.6 : 1.9); }
      dessiner(ts);
    }
    function pret() { if (!tailler()) return; if (calme) { rayons = []; tour = 0; lancer(3); lancer(3); lancer(3); dessiner(0); } else if (!boucle) { lancer(2.2); lancer(1.4); prochain = 1.2; boucle = requestAnimationFrame(image); } }
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { vus = e[e.length - 1].isIntersecting; }, { rootMargin: '80px' }).observe(cv); else vus = true;
    if (window.ResizeObserver) new ResizeObserver(function () { if (cv.offsetWidth !== W || cv.offsetHeight !== H) pret(); }).observe(cv); else window.addEventListener('resize', pret);
    if (o.toucher) {
      var viser = function (e) { var b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, best = -1, bd = e.pointerType === 'touch' ? 700 : 260; for (var i = 0; i < P.length; i++) { var q = (P[i].x - x) * (P[i].x - x) + (P[i].y - y) * (P[i].y - y); if (NOTES[i].titre) q *= .5; if (q < bd) { bd = q; best = i; } } if (best !== choisi) { choisi = best; cv.style.cursor = best >= 0 ? 'pointer' : ''; if (calme) dessiner(0); } };
      cv.addEventListener('pointermove', viser); cv.addEventListener('pointerdown', viser); cv.addEventListener('pointerleave', function (e) { if (e.pointerType === 'touch') return; choisi = -1; if (calme) dessiner(0); });
    }
    pret();
  }
  document.querySelectorAll('canvas[data-points]').forEach(function (cv) { monter(cv, { petit: cv.dataset.points === 'petit', sansNoms: false, toucher: cv.dataset.points !== 'petit' }); });
})();
