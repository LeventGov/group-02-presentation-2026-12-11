/* ═════════════ Bachelor thesis: Victoria (routing) ═════════════
   Caddy is the lighthouse; its beam moves from pier v1 to pier v2, which is the switch by config reload.
   Boats are requests. Hakkochi is the keeper: pulls the lever, then checks the stopwatch. */
const BapVictoria = (() => {
  'use strict';
  const H = Harbour;
  const SEA = 330, LAMP = 96;

  /* a small boat; (0,0) is the middle of its waterline */
  const boat = () => `
    <path d="M-50 -22H50L34 6H-34Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="5" stroke-linejoin="round"/>
    <path d="M-6 -22V-66" stroke="var(--cream)" stroke-width="5" stroke-linecap="round"/>
    <path d="M0 -62L30 -30H0Z" fill="var(--orange)"/>`;
  const tag = (x, y, w, label, fill, ink = 'var(--ink)') => `<g transform="translate(${x} ${y})">
    <rect x="${-w / 2}" y="-22" width="${w}" height="44" rx="9" fill="${fill}"/>
    <text y="9" text-anchor="middle" font-size="24" fill="${ink}">${label}</text></g>`;
  const pier = (a, b, label) => `${H.quay(a, b, 270, SEA)}${tag((a + b) / 2, 312, 90, label, 'var(--night)', 'var(--cream)')}`;

  const art = () => `<svg viewBox="0 0 1600 420" preserveAspectRatio="xMidYMid meet">
    ${H.backdrop(230, SEA)}
    ${H.ripples(SEA, 1600)}
    <path class="beam" fill="var(--lamp)" opacity=".28"/>
    ${pier(60, 470, 'v1')}
    ${pier(1130, 1540, 'v2')}
    <g class="crane" stroke="var(--quay-top)" stroke-width="10" stroke-linecap="round" fill="none">
      <path d="M110 270L132 130L154 270M132 130H260"/><path d="M240 130V180" stroke-width="5"/></g>
    ${H.lighthouse(800, 340, LAMP, 'var(--lamp)')}
    <rect x="736" y="${LAMP + 18}" width="224" height="12" rx="4" fill="var(--ink)"/>
    <g transform="translate(912 ${LAMP + 20})">${H.captain('hk-keeper', 96)}</g>
    <g transform="translate(752 ${LAMP + 18})"><path class="lever" d="M0 0V-42" stroke="var(--cream)" stroke-width="8" stroke-linecap="round"/><circle class="lever" cy="-46" r="9" fill="var(--orange)"/></g>
    ${tag(800, 368, 120, 'Caddy', 'var(--cream)')}

    <g class="watch" transform="translate(1012 78)">
      <rect x="-6" y="-48" width="12" height="12" rx="3" fill="var(--cream)"/>
      <circle r="36" fill="var(--night)" stroke="var(--cream)" stroke-width="6"/>
      <path class="needle" d="M0 0V-24" stroke="var(--orange)" stroke-width="5" stroke-linecap="round"/>
      <text class="secs" x="52" y="10" font-size="30" fill="var(--cream)">30 s</text></g>

    <g class="rope rope0" fill="none" stroke="var(--text-2)" stroke-width="5" stroke-linecap="round"><path class="whole" d="M470 290Q540 380 610 372"/><path class="cut" d="M470 290q22 30 28 66M610 372q-30 8 -62 22"/></g>
    <g class="rope rope1" fill="none" stroke="var(--text-2)" stroke-width="5" stroke-linecap="round"><path class="whole" d="M1130 290Q1060 380 990 372"/><path class="cut" d="M1130 290q-22 30 -28 66M990 372q30 8 62 22"/></g>
    <g transform="translate(630 392)">${boat()}</g>
    <g transform="translate(970 392)">${boat()}</g>

    <g class="b1">${boat()}</g>
    <g class="b2">${boat()}</g>
    <g class="b3">${boat()}
      <g transform="translate(26 -78)"><rect x="0" y="0" width="34" height="44" rx="4" fill="var(--cream)" stroke="var(--ink)" stroke-width="4"/><path d="M8 12h18M8 22h18M8 32h12" stroke="var(--ink)" stroke-width="3"/></g></g>
    <g class="ok">${tag(120, 215, 110, 'done', 'var(--green)')}</g>
    <g class="drop">${tag(630, 262, 190, 'no response', 'var(--green)')}</g>
    <g class="skew">${tag(400, 215, 90, '404?', 'var(--lamp)')}</g>
  </svg>`;

  let heading, newTL;
  const root = () => document.querySelector('#bap-victoria');

  const build = () => {
    const sc = root();
    sc.querySelector('.art').innerHTML = art();
    const one = s => sc.querySelector(s), all = s => [...sc.querySelectorAll(s)];
    const tl = newTL();
    heading(tl, 'bap-victoria');

    /* the beam ends at x on the piers */
    const beam = { x:265 };
    const shine = () => one('.beam').setAttribute('d', `M800 ${LAMP}L${beam.x - 190} 272H${beam.x + 190}Z`);
    shine();

    const rig = one('.hk-keeper .hkr');
    rig.dataset.mood = 'neutral';
    gsap.set(rig.querySelector('.r-jump'), { svgOrigin:'120 218' });
    const b1 = one('.b1'), b2 = one('.b2'), b3 = one('.b3');
    const move = (el, x, y, rot = 0) => el.setAttribute('transform', `translate(${x} ${y}) rotate(${rot})`);
    const p1 = { x:390, y:352 }, p2 = { x:640, y:340, r:0 }, p3 = { x:-90, y:352 };
    const m1 = () => move(b1, p1.x, p1.y), m2 = () => move(b2, p2.x, p2.y, p2.r), m3 = () => move(b3, p3.x, p3.y);
    m1(); m2(); m3();

    const cards = all('.cards li'), note = one('.strip');
    gsap.set([...cards, note], { autoAlpha:0 });
    gsap.set(all('.ok,.drop,.skew,.watch,.cut'), { autoAlpha:0 });
    gsap.set(all('.lever'), { svgOrigin:'0 0', rotation:-35 });
    const mood = (value, t) => tl.set(rig, { attr:{ 'data-mood':value } }, t);
    const show = (el, t) => tl.to(el, { autoAlpha:1, duration:.3 }, t);

    /* the lever: the beam swings from v1 to v2 */
    mood('focus', 1.3);
    tl.to(all('.lever'), { rotation:35, duration:.4, ease:'power2.in' }, 1.4)
      .to(beam, { x:1335, duration:1.8, ease:'power1.inOut', onUpdate:shine }, 1.8);

    /* 1 the request at v1 finishes and leaves during the swing */
    tl.to(p1, { x:120, duration:1.8, ease:'power1.inOut', onUpdate:m1 }, 1.9);
    show(one('.ok'), 3.5);
    show(cards[0], 3.5);

    /* 2 the request that arrives exactly during the swing finds no light */
    tl.to(p2, { x:700, y:356, duration:1, ease:'none', onUpdate:m2 }, 1.8)
      .to(p2, { y:440, r:34, duration:1.2, ease:'power2.in', onUpdate:m2 }, 4.2)
      .to(b2, { autoAlpha:0, duration:.4 }, 5.1);
    mood('wow', 4.3);
    show(one('.drop'), 4.9);
    show(cards[1], 5);

    /* 3 v1 loses its crane; a request with an old cargo list sails there */
    tl.to(one('.crane'), { autoAlpha:0, y:-30, duration:.6 }, 6)
      .to(b1, { autoAlpha:0, duration:.4 }, 6)
      .to(p3, { x:400, duration:1.4, ease:'power1.out', onUpdate:m3 }, 6.4);
    show(one('.skew'), 7.8);
    show(cards[2], 7.9);

    /* 4 the stopwatch runs to 30 s and the long ropes snap */
    mood('focus', 8.8);
    show(one('.watch'), 8.8);
    gsap.set(one('.needle'), { svgOrigin:'0 0' });
    tl.fromTo(one('.needle'), { rotation:0 }, { rotation:180, duration:1.2, ease:'none' }, 9);
    tl.to(all('.whole'), { autoAlpha:0, duration:.1 }, 10.2);
    tl.to(all('.cut'), { autoAlpha:1, duration:.1 }, 10.2);
    mood('wow', 10.2);
    show(cards[3], 10.3);
    show(note, 11.4);
    return tl;
  };

  return {
    hold:25,
    init(api){ ({ heading, newTL } = api); },
    stale:() => false,
    build
  };
})();
