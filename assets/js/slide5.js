/* ═════════════ Slide 5: A hostile build ═════════════
   Hakkochi as a pirate in the closed box tries five attacks, one at a time. Each one runs into its limit, which
   then shows on the board. After the last one the crane removes the whole box.
   The limits are the defaults of the build container (BuildContainerOptions, DockerSourceFetcher). */
const Slide5 = (() => {
  'use strict';
  const H = Harbour;
  const ATTACKS = [
    ['break out', 'no root, no Docker socket'],
    ['copy itself', 'max 256 processes'],
    ['hog the CPU', 'max 1 CPU'],
    ['blow up', 'memory 1 GiB, output 1 GiB'],
    ['never stops', 'removed after 300 s']
  ];
  const START = 1.4, EACH = 3.1;

  /* two layouts of the same scene; own = [x, ground, width, height, mascot], rows = [left, top, width, height, step, column] */
  const WIDE = {
    box:[1600, 660], horizon:330, water:540, quay:[90, 1540, 470, 540],
    own:[430, 470, 520, 340, 220], rows:[840, 80, 690, 62, 76, 230], font:24, mast:765, jib:40
  };
  const TALL = {
    box:[900, 1300], horizon:420, water:1160, quay:[20, 880, 640, 1160],
    own:[430, 640, 560, 420, 260], rows:[30, 690, 840, 80, 92, 280], font:30, mast:820, jib:90
  };

  /* the pirate outfit, drawn on top of the fixed figure in its own coordinates, inside its moving body so it grows along */
  const PIRATE = `
    <path d="M92 100L152 128" stroke="var(--night)" stroke-width="5"/>
    <circle cx="134" cy="118" r="14" fill="var(--night)" stroke="var(--cream)" stroke-width="3"/>
    <path d="M46 74C58 54 76 52 80 50C80 6 160 6 160 50C164 52 182 54 194 74C150 58 90 58 46 74Z" fill="var(--night)" stroke="var(--cream)" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="120" cy="33" r="9" fill="var(--cream)"/>
    <path d="M104 44L136 56M136 44L104 56" stroke="var(--cream)" stroke-width="5" stroke-linecap="round"/>`;
  const pirate = (cls, w) => H.hakkochi(cls, w).replace(/<\/g>\s*<\/g>\s*<\/svg>/, `${PIRATE}</g></g></svg>`);

  const burst = (cls, x, y) => `<g transform="translate(${x} ${y})"><path class="${cls}" d="M0 -22V-46M0 22V46M-22 0H-46M22 0H46M-16 -16l-17 -17M16 -16l17 -17M-16 16l-17 17M16 16l17 17"
    stroke="var(--orange)" stroke-width="8" stroke-linecap="round" fill="none"/></g>`;

  /* the box: dark inside, and a steel frame with see-through ribs */
  const back = ([x, g, w, h]) => `<rect x="${x - w / 2}" y="${g - h}" width="${w}" height="${h}" rx="10" fill="var(--night)"/>`;
  const front = ([x, g, w, h]) => {
    let bars = '';
    for (let k = 1; k < 8; k++) bars += `M${x - w / 2 + w * k / 8} ${g - h + 14}V${g - 14}`;
    return `<rect x="${x - w / 2}" y="${g - h}" width="${w}" height="${h}" fill="var(--teal-light)" opacity=".08"/>
      <path d="${bars}" stroke="var(--teal-light)" stroke-width="5" opacity=".22"/>
      <rect x="${x - w / 2}" y="${g - h}" width="${w}" height="${h}" rx="10" fill="none" stroke="var(--teal-light)" stroke-width="18"/>`;
  };

  /* copies of itself, filling the box left and right of the pirate */
  const copies = ([x, g, w, h]) => {
    let out = '';
    for (let row = 0; row < 3; row++)
      for (const side of [-.4, .4, -.25, .25])
        out += `<g transform="translate(${x + side * w} ${g - 12 - row * h * .26})"><g class="copy">${pirate('hk-copy', w * .17)}</g></g>`;
    return out;
  };

  /* the instruments in the top of the box: a process counter, a CPU dial and a stopwatch */
  const gauges = ([x, g, , h]) => {
    const y = g - h + 80;
    return `<g transform="translate(${x} ${y})">
      <g class="count"><text class="count-n" y="-14" text-anchor="middle" font-size="46" fill="var(--cream)">1</text>
        <text y="22" text-anchor="middle" font-size="22" fill="var(--text-2)">processes</text></g>
      <g class="dial" transform="translate(0 10)">
        <path d="M-64 0A64 64 0 0 1 64 0" fill="none" stroke="var(--quay-top)" stroke-width="14" stroke-linecap="round"/>
        <path d="M45 -45A64 64 0 0 1 64 0" fill="none" stroke="var(--orange)" stroke-width="14" stroke-linecap="round"/>
        <path class="needle" d="M0 0L-50 0" stroke="var(--cream)" stroke-width="7" stroke-linecap="round"/>
        <circle r="10" fill="var(--cream)"/>
        <text y="34" text-anchor="middle" font-size="22" fill="var(--text-2)">1 CPU</text></g>
      <g class="watch"><circle r="48" fill="none" stroke="var(--quay-top)" stroke-width="12"/>
        <circle class="watch-arc" r="48" fill="none" stroke="var(--orange)" stroke-width="12" pathLength="1" stroke-dasharray="1 1" transform="rotate(-90)"/>
        <text class="watch-n" y="9" text-anchor="middle" font-size="24" fill="var(--cream)">0 s</text></g>
    </g>`;
  };

  const board = ({ rows:[left, top, w, h, step, column], font }) => ATTACKS.map(([attack, limit], i) => `
    <g class="sign row${i}" transform="translate(${left} ${top + i * step})">
      <rect width="${w}" height="${h}" rx="10"/>
      <text x="22" y="${h / 2 + font * .35}" font-size="${font}">${attack}</text>
      <text class="limit" x="${column}" y="${h / 2 + font * .35}" font-size="${font}">${limit}</text></g>`).join('');

  const art = L => {
    const [x, g, w, h, m] = L.own, [a, b, qg, bottom] = L.quay, M = L.mast, j = L.jib;
    return `<svg viewBox="0 0 ${L.box[0]} ${L.box[1]}" preserveAspectRatio="xMidYMid meet">
      ${H.backdrop(L.horizon, L.water)}
      ${H.ripples(L.water, L.box[0])}
      <g stroke="var(--quay-top)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M${M - 28} ${qg}L${M} ${j}L${M + 28} ${qg}M${M + 50} ${j}H${x - 40}"/>
        <path d="M${M} ${j - 34}L${x} ${j}M${M} ${j - 34}L${M + 50} ${j}M${M} ${j - 34}V${j}" stroke-width="5"/>
      </g>
      ${H.quay(a, b, qg, bottom)}
      <g class="gone">
        <rect x="${x - w / 2}" y="${g - h}" width="${w}" height="${h}" rx="10" fill="none" stroke="var(--text-2)" stroke-width="5" stroke-dasharray="18 16"/>
        <text x="${x}" y="${g - h / 2 + 12}" text-anchor="middle" font-size="40" fill="var(--text-2)">removed</text></g>
      <g class="cell">
        ${back(L.own)}
        ${copies(L.own)}
        <g transform="translate(${x} ${g - 8})"><g class="walk">${pirate('hk-pirate', m)}</g></g>
        ${gauges(L.own)}
        <g class="walls">${front(L.own)}</g>
        ${burst('hit-side', x + w / 2 - 24, g - m * .4)}
        ${burst('hit-top', x, g - h + 26)}
      </g>
      <path class="cable" stroke="var(--cream)" stroke-width="5" fill="none"/>
      ${board(L)}
    </svg>`;
  };

  let heading, newTL, built = null;
  const root = () => document.querySelector('#s5');

  const build = () => {
    const L = H.portrait() ? TALL : WIDE, sc = root();
    sc.querySelector('.art').innerHTML = art(L);   /* a fresh drawing every time */
    built = L;
    const one = s => sc.querySelector(s), all = s => [...sc.querySelectorAll(s)];
    const tl = newTL();
    heading(tl, 's5');

    const [x, g, w, h, m] = L.own, top = g - h;
    const svg = one('.hk-pirate .hkr'), jump = svg.querySelector('.r-jump');
    const walk = one('.walk'), cell = one('.cell'), cable = one('.cable');

    /* the crane: `hang.up` lifts the box, `hang.hook` is where the cable ends */
    const hang = { up:0, hook:L.jib + 50 };
    const place = () => {
      cell.setAttribute('transform', `translate(0 ${-hang.up})`);
      cable.setAttribute('d', `M${x} ${L.jib}V${hang.hook - 34}M${x - w * .3} ${hang.hook}L${x} ${hang.hook - 34}L${x + w * .3} ${hang.hook}`);
    };
    place();

    svg.dataset.mood = 'neutral';
    all('.hk-copy .hkr').forEach(s => s.dataset.mood = 'neutral');
    gsap.set(jump, { svgOrigin:'120 218' });
    gsap.set(all('.copy'), { scale:0, svgOrigin:'0 0' });
    gsap.set([one('.count'), one('.dial'), one('.watch'), one('.gone'), cable], { autoAlpha:0 });
    gsap.set([one('.hit-side'), one('.hit-top')], { autoAlpha:0 });
    gsap.set(one('.needle'), { rotation:0, svgOrigin:'0 0' });
    gsap.set(one('.watch-arc'), { strokeDashoffset:1 });
    gsap.set(all('.limit'), { autoAlpha:0 });
    all('.sign').forEach(s => s.setAttribute('data-on', 'off'));

    const mood = (value, t) => tl.set(svg, { attr:{ 'data-mood':value } }, t);
    const show = (el, t) => tl.to(el, { autoAlpha:1, duration:.25 }, t);
    const hide = (el, t) => tl.to(el, { autoAlpha:0, duration:.25 }, t);
    const burst = (el, t) => tl.set(el, { autoAlpha:1 }, t).to(el, { autoAlpha:0, duration:.6, ease:'power1.in' }, t + .15);
    const number = (el, to, unit, t, duration) => {
      const n = { v:+el.textContent.split(' ')[0] };
      tl.to(n, { v:to, duration, ease:'power2.in', onUpdate:() => { el.textContent = `${Math.round(n.v)}${unit}`; } }, t);
    };
    /* every attack: its row lights up, and after the attempt the limit shows */
    const row = (i, t) => {
      const el = one(`.row${i}`);
      tl.set(el, { attr:{ 'data-on':'on' } }, t)
        .to(el.querySelector('.limit'), { autoAlpha:1, duration:.4 }, t + 1.9)
        .set(el, { attr:{ 'data-on':'done' } }, t + 2.7);
    };
    ATTACKS.forEach((_, i) => row(i, START + i * EACH));

    /* 1 break out: ram the wall and bounce back */
    let t = START;
    const reach = w / 2 - m * .4;
    mood('focus', t);
    tl.to(walk, { x:-40, duration:.4, ease:'power1.out' }, t + .1)
      .to(walk, { x:reach, duration:.45, ease:'power3.in' }, t + .55)
      .to(one('.walls'), { keyframes:{ x:[0, 9, -6, 3, 0] }, duration:.35 }, t + 1)
      .to(walk, { x:0, duration:.6, ease:'bounce.out' }, t + 1);
    burst(one('.hit-side'), t + 1);
    mood('wow', t + 1);
    mood('neutral', t + 2.2);

    /* 2 copy itself: copies fill the box until the counter stops at 256 */
    t += EACH;
    mood('happy', t);
    show(one('.count'), t);
    tl.to(all('.copy'), { scale:1, duration:.2, stagger:.13, ease:'back.out(2)' }, t + .2);
    number(one('.count-n'), 256, '', t + .2, 1.7);
    tl.set(one('.count-n'), { attr:{ fill:'var(--orange)' } }, t + 1.9);
    mood('wow', t + 1.9);
    tl.to(all('.copy'), { scale:0, duration:.2, stagger:.02 }, t + 2.7);
    hide(one('.count'), t + 2.8);

    /* 3 hog the CPU: the needle stops at one CPU */
    t += EACH;
    mood('focus', t);
    show(one('.dial'), t);
    tl.to(one('.needle'), { rotation:150, duration:1.2, ease:'power2.in' }, t + .3)
      .to(one('.needle'), { keyframes:{ rotation:[150, 138, 150, 143, 150] }, duration:.9, ease:'none' }, t + 1.5)
      .to(walk, { keyframes:{ x:[0, -5, 5, -5, 5, -4, 4, 0] }, duration:1.6, ease:'none' }, t + .4);
    mood('warn', t + 1.5);
    hide(one('.dial'), t + 2.8);

    /* 4 blow up: grows until the walls stop it, then shrinks */
    t += EACH;
    const grow = Math.min(1.75, (h - 40) / (m * .8));
    mood('focus', t);
    tl.to(jump, { scale:grow, duration:1.3, ease:'power1.in' }, t + .2)
      .to(one('.walls'), { keyframes:{ x:[0, -7, 7, -4, 0] }, duration:.35 }, t + 1.5)
      .to(jump, { scale:1, duration:.7, ease:'elastic.out(1,.5)' }, t + 1.7);
    burst(one('.hit-top'), t + 1.5);
    mood('wow', t + 1.5);
    mood('neutral', t + 2.6);

    /* 5 never stops: keeps hopping until the time is up, then the crane removes the box */
    t += EACH;
    mood('happy', t);
    show(one('.watch'), t);
    tl.to(walk, { y:-18, duration:.22, repeat:7, yoyo:true, ease:'power1.out' }, t + .1)
      .to(one('.watch-arc'), { strokeDashoffset:0, duration:1.8, ease:'power2.in' }, t + .1);
    number(one('.watch-n'), 300, ' s', t + .1, 1.8);
    mood('wow', t + 1.9);
    show(cable, t + 1.9);
    tl.to(hang, { hook:top, duration:.6, ease:'power2.out', onUpdate:place }, t + 2)
      .to(hang, { up:190, hook:top - 190, duration:1, ease:'power2.in', onUpdate:place }, t + 2.8)
      .to([cell, cable], { autoAlpha:0, duration:.5 }, t + 3.3)
      .to(one('.gone'), { autoAlpha:1, duration:.5 }, t + 3.5);
    return tl;
  };

  return {
    hold:22,
    init(api){ ({ heading, newTL } = api); },
    stale:() => built !== (H.portrait() ? TALL : WIDE),
    build
  };
})();
