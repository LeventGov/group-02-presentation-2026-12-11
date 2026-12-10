/* ═════════════ Slide 3: Live demo ═════════════
   The lighthouse sweeps and stops on the old version, whose text then shows. The beam stays there while the
   workshop builds, then moves to the new version (v2) in one move and its text shows. The slide stands still afterwards, so the presenter can switch to the browser. */
const Slide3 = (() => {
  'use strict';
  const H = Harbour;
  const PLATE = { w:390, h:60, up:255, font:30 };

  /* two layouts of the same scene; quays are [from, to, ground, bottom], steps are [x, y, width] */
  const WIDE = {
    box:[1600, 660], horizon:330, water:540, quays:[[90, 1540, 470, 540]],
    old:[320, 470], neu:[760, 470], shed:[1140, 470], light:[1440, 470, 80],
    steps:[[405, 492, 230], [680, 492, 280], [910, 492, 140], [1075, 492, 150]],
    sweep:[[900, 20], [150, 430]]
  };
  const TALL = {
    box:[900, 1300], horizon:400, water:1090, quays:[[10, 890, 640, 706], [10, 890, 1000, 1090]],
    old:[230, 640], neu:[230, 1000], shed:[640, 1000], light:[800, 640, 190],
    steps:[[250, 1120, 380], [650, 1120, 380], [250, 1200, 380], [650, 1200, 380]],
    sweep:[[430, 60], [430, 640]]
  };
  const STEPS = ['spot the typo', 'fix it on GitHub', 'deploy', 'refresh'];

  /* a version: Hakkochi with its page text on a board; the underline marks the first word */
  const version = (cls, [x, g], word, mark, tag) => {
    const text = `${word} to our site`, y = g - PLATE.up, left = -text.length * PLATE.font * .3;
    return `<g class="${cls}">
      <g transform="translate(${x} ${g + 4})"><g class="walk-${cls}">${H.hakkochi(`hk-${cls}`, 220)}${tag ? `
        <rect x="26" y="-126" width="62" height="36" rx="18" fill="var(--green)" stroke="var(--ink)" stroke-width="5"/>
        <text x="57" y="-100" text-anchor="middle" font-size="24" fill="var(--night)">${tag}</text>` : ''}</g></g>
      <g class="board-${cls}" transform="translate(${x} ${y})">
        <rect x="${-PLATE.w / 2}" y="0" width="${PLATE.w}" height="${PLATE.h}" rx="12" fill="var(--cream)" stroke="var(--ink)" stroke-width="5"/>
        <text x="0" y="39" text-anchor="middle" font-size="${PLATE.font}" fill="var(--night)">${text}</text>
        <path class="mark-${cls}" pathLength="1" stroke-dasharray="1 1" d="M${left} 50h${word.length * PLATE.font * .6}" stroke="${mark}" stroke-width="6" stroke-linecap="round"/>
      </g>
    </g>`;
  };

  const art = L => {
    const [lx, lg, ly] = L.light, [sx, sg] = L.shed;
    return `<svg viewBox="0 0 ${L.box[0]} ${L.box[1]}" preserveAspectRatio="xMidYMid meet">
      ${H.backdrop(L.horizon, L.water)}
      ${H.ripples(L.water, L.box[0])}
      ${L.quays.map(([a, b, g, bottom]) => H.quay(a, b, g, bottom)).join('')}
      <path class="beam" fill="var(--lamp)" opacity=".38"/>
      ${H.lighthouse(lx, lg, ly, 'var(--lamp)')}
      <g transform="translate(${sx} ${sg})">${H.workshop()}</g>
      ${version('old', L.old, 'Welcom', 'var(--orange)')}
      ${version('neu', L.neu, 'Welcome', 'var(--green)', 'v2')}
      ${L.steps.map(([x, y, w], i) => H.sign(`step${i}`, x, y, w, 56, 26, STEPS[i])).join('')}
    </svg>`;
  };

  let heading, newTL, built = null;
  const root = () => document.querySelector('#s3');

  const build = () => {
    const L = H.portrait() ? TALL : WIDE, sc = root();
    sc.querySelector('.art').innerHTML = art(L);   /* a fresh drawing every time */
    built = L;
    const one = s => sc.querySelector(s), all = s => [...sc.querySelectorAll(s)];
    const tl = newTL();
    heading(tl, 's3');

    const oldSvg = one('.hk-old .hkr'), neuSvg = one('.hk-neu .hkr'), hk = one('.walk-neu');
    const jump = neuSvg.querySelector('.r-jump'), line = sc.querySelector('.line');

    /* the beam: from the lamp to the board it lights */
    const target = ([x, g]) => ({ x:x + PLATE.w / 2 - 14, y:g - PLATE.up + PLATE.h / 2 });
    const aim = { x:L.sweep[0][0], y:L.sweep[0][1] }, beam = one('.beam');
    const point = () => beam.setAttribute('d', `M${L.light[0]} ${L.light[2]}L${aim.x} ${aim.y - 34}L${aim.x} ${aim.y + 34}Z`);
    point();
    const turn = (to, t, dur) => tl.to(aim, { ...to, duration:dur, ease:'power2.inOut', onUpdate:point }, t);

    oldSvg.dataset.mood = 'neutral';
    neuSvg.dataset.mood = 'neutral';
    gsap.set(jump, { svgOrigin:'120 218' });
    gsap.set(hk, { autoAlpha:0, x:L.shed[0] - L.neu[0], y:0, scale:.5, svgOrigin:'0 0' });
    gsap.set([one('.board-old'), one('.board-neu')], { autoAlpha:0 });
    gsap.set([one('.mark-old'), one('.mark-neu')], { strokeDashoffset:1, autoAlpha:0 });
    gsap.set(all('.bits rect'), { scale:0, transformOrigin:'50% 50%' });
    gsap.set(line, { autoAlpha:0, y:14 });
    all('.sign').forEach(s => s.setAttribute('data-on', 'off'));
    const sign = (i, state, t) => tl.set(one(`.step${i}`), { attr:{ 'data-on':state } }, t);
    const underline = (el, t) => tl.set(el, { autoAlpha:1 }, t).to(el, { strokeDashoffset:0, duration:.4, ease:'none' }, t);

    /* the beam sweeps the harbour and stops on the old version; only then its text shows */
    turn({ x:L.sweep[1][0], y:L.sweep[1][1] }, .4, 1.2);
    turn(target(L.old), 1.6, .8);
    tl.to(one('.board-old'), { autoAlpha:1, duration:.4 }, 2.5);

    /* spot the typo */
    sign(0, 'on', 2.8);
    underline(one('.mark-old'), 3.2);
    sign(0, 'done', 4);

    /* fix it on GitHub (that happens in the browser) */
    sign(1, 'on', 4);
    sign(1, 'done', 5);

    /* deploy: the workshop works, the old version stays lit */
    sign(2, 'on', 5);
    tl.to(one('.shed-in'), { keyframes:{ rotation:[0, -1.5, 1.5, -1.2, 1.2, -.6, 0] }, svgOrigin:'0 0', duration:1.6, ease:'none' }, 5.2)
      .to(one('.gear'), { rotation:360, svgOrigin:'0 0', duration:2.4, ease:'power1.inOut' }, 5.2)
      .to(one('.door'), { fill:'#ffd876', duration:.3 }, 5.2)
      .to(all('.bits rect'), { scale:1, duration:.25, stagger:.15, ease:'back.out(3)' }, 5.3)
      .to(all('.bits rect'), { scale:0, duration:.2, stagger:.08 }, 6.6)
      .to(line, { autoAlpha:1, y:0, duration:.5 }, 5.6)
      .set(hk, { autoAlpha:1 }, 7.6)
      .to(hk, { x:0, scale:1, duration:.9, ease:'power1.inOut' }, 7.6)
      .to(hk, { y:-60, duration:.45, ease:'power2.out' }, 7.6)
      .to(hk, { y:0, duration:.45, ease:'power2.in' }, 8.05)
      .to(one('.door'), { fill:'#0a1220', duration:.4 }, 8.5);
    sign(2, 'done', 8.8);

    /* refresh: one move of the beam, it stops on v2 and the new text shows */
    sign(3, 'on', 8.8);
    turn(target(L.neu), 9, 1);
    tl.to(one('.old'), { opacity:.35, duration:.6 }, 9.4)
      .to(one('.board-neu'), { autoAlpha:1, duration:.4 }, 10.1)
      .set(neuSvg, { attr:{ 'data-mood':'happy' } }, 10.4)
      .to(jump, { scaleY:.88, scaleX:1.08, duration:.12, repeat:1, yoyo:true }, 10.5);
    underline(one('.mark-neu'), 10.5);
    sign(3, 'done', 11.2);
    return tl;
  };

  return {
    hold:15,
    init(api){ ({ heading, newTL } = api); },
    stale:() => built !== (H.portrait() ? TALL : WIDE),
    build
  };
})();
