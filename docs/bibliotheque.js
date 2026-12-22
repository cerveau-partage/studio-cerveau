/* Kyodai Brain : effets en boucle (seulement quand on les voit) et dragons à faire tourner */
(function(){
'use strict';
var calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
var pause=calme,bouton=document.getElementById('b-pause');
var clips=[].slice.call(document.querySelectorAll('.b-vfx video')),vus=new Set();
function lire(v){if(!v.src)v.src=v.dataset.src;var p=v.play();if(p)p.catch(function(){})}
function regler(){clips.forEach(function(v){if(!pause&&vus.has(v))lire(v);else v.pause()});bouton.textContent=pause?'Relancer':'Mettre en pause'}
var oeil=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting)vus.add(e.target);else vus.delete(e.target)});regler()},{rootMargin:'120px'});
clips.forEach(function(v){oeil.observe(v)});
bouton.onclick=function(){pause=!pause;regler();marche()};regler();

/* dragons : la vidéo est un tour complet ; glisser change l'instant, donc l'angle */
var scene=document.getElementById('b-scene'),nom=scene.querySelector('b'),choix=[].slice.call(document.querySelectorAll('.b-choix button'));
var films={},actuel=null,visible=false,tire=null,but=null;
function film(b){
  var n=b.dataset.n;if(films[n])return films[n];
  var v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');
  v.preload='auto';v.poster='images/biblio/'+n+'.webp';v.src='images/biblio/'+n+'.mp4';
  v.addEventListener('seeked',function(){if(but!==null&&v===actuel){var t=but;but=null;v.currentTime=t}});
  scene.insertBefore(v,scene.firstChild);return films[n]=v}
function marche(){if(!actuel)return;if(visible&&!tire&&!pause){var p=actuel.play();if(p)p.catch(function(){})}else actuel.pause()}
function montrer(b){
  var v=film(b);if(actuel&&actuel!==v){actuel.pause();actuel.classList.remove('vu')}
  actuel=v;but=null;void v.offsetWidth;v.classList.add('vu');
  nom.textContent=b.dataset.nom;scene.style.setProperty('--c',b.style.getPropertyValue('--c'));
  scene.setAttribute('aria-label',b.dataset.nom+' en 3D. Flèches gauche et droite pour le faire tourner.');
  choix.forEach(function(x){x.setAttribute('aria-pressed',x===b)});marche()}
function aller(t){var d=actuel.duration;if(!d)return;t=((t%d)+d)%d;if(actuel.seeking)but=t;else actuel.currentTime=t}
choix.forEach(function(b){b.onclick=function(){montrer(b)}});
new IntersectionObserver(function(l){visible=l[l.length-1].isIntersecting;if(visible&&!actuel)montrer(choix[0]);else marche()},{rootMargin:'200px'}).observe(scene);
scene.addEventListener('pointerdown',function(e){if(!actuel||!actuel.duration||e.button)return;tire={x:e.clientX,t:actuel.currentTime};scene.setPointerCapture(e.pointerId);scene.classList.add('tire');marche()});
scene.addEventListener('pointermove',function(e){if(tire)aller(tire.t-(e.clientX-tire.x)/scene.clientWidth*actuel.duration*.9)});
function lacher(){if(!tire)return;tire=null;scene.classList.remove('tire');marche()}
scene.addEventListener('pointerup',lacher);scene.addEventListener('pointercancel',lacher);
scene.addEventListener('keydown',function(e){var s=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;if(!s||!actuel)return;e.preventDefault();actuel.pause();aller(actuel.currentTime+s*actuel.duration/24)});
})();
