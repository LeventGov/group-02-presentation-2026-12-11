/* ═════════════ Presentation engine ═════════════
   Same controls as the previous deck: arrows, Space, C (cinema), A (animation on/off), R (replay), Home, End.
   Every slide plays once and then stands still. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
let anim = true;
const still = () => RM || !anim;

/* split the titles into words, so they can rise one by one */
function splitWords(el){
  const t = el.textContent.trim(); el.textContent = ''; el.setAttribute('aria-label', t);
  return t.split(/\s+/).map((w, i, arr) => {
    const m = document.createElement('span'); m.className = 'wm'; m.setAttribute('aria-hidden', 'true');
    const s = document.createElement('span'); s.className = 'w'; s.textContent = w;
    m.appendChild(s); el.appendChild(m); if (i < arr.length - 1) el.appendChild(document.createTextNode(' '));
    return s;
  });
}
const scenes = $$('.scene');
const N = scenes.length;
const words = {};
scenes.forEach(sc => { words[sc.id] = splitWords($('.h', sc)); });

const newTL = () => gsap.timeline({ defaults:{ ease:'power3.out' } });
const heading = (tl, id) => { gsap.set(words[id], { yPercent:118, rotation:6 }); tl.to(words[id], { yPercent:0, rotation:0, duration:1, stagger:.06 }, 0); };

const SCENES = { s1:Slide1, s2:Slide2, s3:Slide3, s4:Slide4, s5:Slide5, s6:Slide6, s7:Slide7, s8:Slide8,
  'bap-season':BapSeason, 'bap-victoria':BapVictoria, 'bap-levent':BapLevent, 'bap-jonas':BapJonas, 'finale':Finale };
Object.values(SCENES).forEach(s => s.init({ newTL, heading }));

let cur = -1, playing = true, auto = false, tl = null, holdCall = null;
$('#c-tot').textContent = String(N).padStart(2, '0');
gsap.set('#bar', { scaleX:0 });

/* contents: one entry per slide, taken from its title */
const toc = $('#toc');
const entries = scenes.map((sc, i) => {
  const b = document.createElement('button'), nr = document.createElement('span');
  nr.textContent = String(i + 1).padStart(2, '0');
  b.append(nr, $('.h', sc).getAttribute('aria-label'));
  b.addEventListener('click', () => { showToc(false); goTo(i); });
  const li = document.createElement('li'); li.appendChild(b); $('ol', toc).appendChild(li);
  return b;
});
function showToc(open){
  toc.hidden = !open;
  $('#b-toc').setAttribute('aria-expanded', open);
  entries.forEach((b, i) => b.setAttribute('aria-current', i === cur));
  if (open) entries[cur].focus();
  else if (toc.contains(document.activeElement)) $('#b-toc').focus();
}

const stopHold =() => { if (holdCall) { holdCall.kill(); holdCall = null; } };
function scheduleHold(){
  stopHold();
  if (auto && cur < N - 1) holdCall = gsap.delayedCall(SCENES[scenes[cur].id].hold, () => goTo(cur + 1));
}
function setPlaying(p){
  playing = p; document.body.classList.toggle('paused', !p);
  gsap.globalTimeline.paused(!p);
  $('#b-play').setAttribute('aria-label', p ? 'Pause (Space)' : 'Play (Space)');
}
/* builds the current slide and plays it, or shows its end picture */
function run(delay){
  stopHold();
  if (tl) tl.kill();
  if (!playing) setPlaying(true);
  tl = SCENES[scenes[cur].id].build();
  tl.eventCallback('onComplete', scheduleHold);
  if (still()) { tl.progress(1); scheduleHold(); }
  else if (delay) tl.delay(delay);
}
function goTo(n){
  if (n < 0 || n >= N || n === cur) return;
  const prev = cur;
  cur = n;
  scenes.forEach((o, i) => { gsap.killTweensOf(o); if (i !== n && i !== prev) gsap.set(o, { autoAlpha:0 }); });
  const dur = still() ? 0 : .5;
  if (prev >= 0) gsap.to(scenes[prev], { autoAlpha:0, duration:dur });
  gsap.to(scenes[n], { autoAlpha:1, duration:dur });
  $('#c-cur').textContent = String(n + 1).padStart(2, '0');
  gsap.to('#bar', { scaleX:(n + 1) / N, duration:still() ? 0 : .9, ease:'expo.inOut', overwrite:true });
  history.replaceState(null, '', '#' + (n + 1));
  run(prev < 0 ? .3 : .45);
}
const next = () => goTo(cur + 1), back = () => goTo(cur - 1);
const replay = () => { if (cur >= 0) run(0); };
function toggleAuto(){
  auto = !auto;
  document.body.classList.toggle('cinema', auto);
  $('#b-auto').setAttribute('aria-pressed', auto);
  if (auto) { if (tl && tl.progress() === 1) scheduleHold(); } else stopHold();
}
function toggleAnim(){
  anim = !anim;
  if (!anim && tl) { tl.progress(1); scheduleHold(); }
}

$('#b-next').addEventListener('click', next);
$('#b-prev').addEventListener('click', back);
$('#b-play').addEventListener('click', () => setPlaying(!playing));
$('#b-auto').addEventListener('click', toggleAuto);
$('#b-replay').addEventListener('click', replay);
$('#b-toc').addEventListener('click', () => showToc(toc.hidden));
addEventListener('click', e => { if (!toc.hidden && !toc.contains(e.target) && !$('#b-toc').contains(e.target)) showToc(false); });
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  switch (e.key) {
    case 't': case 'T': showToc(toc.hidden); break;
    case 'Escape':     showToc(false); break;
    case 'ArrowRight': case 'PageDown': e.preventDefault(); next(); break;
    case 'ArrowLeft':  case 'PageUp':   e.preventDefault(); back(); break;
    case ' ':          e.preventDefault(); setPlaying(!playing); break;
    case 'Home':       goTo(0); break;
    case 'End':        goTo(N - 1); break;
    case 'c': case 'C': toggleAuto(); break;
    case 'a': case 'A': toggleAnim(); break;
    case 'r': case 'R': replay(); break;
  }
});
addEventListener('keyup', e => { if (e.key === ' ') e.preventDefault(); });
/* the screen turned: redraw the slide in the other layout and show its end picture */
addEventListener('resize', () => {
  const s = cur >= 0 && SCENES[scenes[cur].id];
  if (s && s.stale()) { run(0); tl.progress(1); }
});
let uiTimer;
addEventListener('mousemove', () => {
  document.body.classList.add('show-ui'); clearTimeout(uiTimer);
  uiTimer = setTimeout(() => document.body.classList.remove('show-ui'), 2500);
});

window.Deck = { get cur(){ return cur; }, get timeline(){ return tl; }, goTo, replay, N };

(document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]) : Promise.resolve())
  .then(() => goTo(Math.min(N, Math.max(1, parseInt(location.hash.slice(1), 10) || 1)) - 1));   // a refresh stays on the same slide
})();
