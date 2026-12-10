/* ═════════════ Bachelor thesis: Levent (modular monolith) ═════════════
   A black-sailed pirate ship with four holds, one per bounded context. The kraken is the coupling that creeps in:
   the first tentacle goes for the rum and is stopped at the bulkhead, two others get through, and then it shakes
   the whole ship. The captain's compass points at whatever is getting in. */
const BapLevent = (() => {
  'use strict';
  const H = Harbour;
  const BULKHEADS = [480, 780, 1080];

  const tag = (x, y, w, label, fill, ink = 'var(--ink)') => `<g transform="translate(${x} ${y})">
    <rect x="${-w / 2}" y="-22" width="${w}" height="44" rx="9" fill="${fill}"/>
    <text y="9" text-anchor="middle" font-size="24" fill="${ink}">${label}</text></g>`;
  const crate = (x, w) => `<rect x="${x}" y="262" width="${w}" height="44" rx="6" fill="var(--teal)" stroke="var(--ink)" stroke-width="4" opacity=".75"/>`;
  const skull = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">
    <path d="M-30 8L30 34M30 8L-30 34" stroke="var(--cream)" stroke-width="8" stroke-linecap="round"/>
    <path d="M-20 4C-30 -34 30 -34 20 4L12 8V18H-12V8Z" fill="var(--cream)"/>
    <circle cx="-8" cy="-8" r="6" fill="var(--sail)"/><circle cx="8" cy="-8" r="6" fill="var(--sail)"/></g>`;
  const sail = x => `<path d="M${x} -36V150" stroke="var(--leather)" stroke-width="11" stroke-linecap="round"/>
    <path class="sail" d="M${x - 92} -22H${x + 92}Q${x + 70} 24 ${x + 90} 76L${x + 56} 66L${x + 34} 80L${x + 4} 68L${x - 28} 82L${x - 52} 66L${x - 90} 76Q${x - 70} 24 ${x - 92} -22Z" fill="var(--sail)" stroke="var(--quay-top)" stroke-width="5" stroke-linejoin="round"/>
    <path d="M${x - 100} -22H${x + 100}" stroke="var(--leather)" stroke-width="9" stroke-linecap="round"/>`;
  const barrel = x => `<g transform="translate(${x} 306)">
    <path d="M-24 -56H24Q36 -28 24 0H-24Q-36 -28 -24 -56Z" fill="var(--leather)" stroke="var(--ink)" stroke-width="4"/>
    <path d="M-29 -44H29M-29 -12H29" stroke="var(--ink)" stroke-width="5"/>
    <text y="-20" text-anchor="middle" font-size="22" fill="var(--cream)">rum</text></g>`;

  /* the captain's looks, drawn over the fixed figure inside its moving body: beaded braids, red bandana,
     leather tricorn and a split goatee */
  const LOOKS = `
    <path d="M62 70C40 96 62 108 46 136S54 166 44 178M74 74C60 100 74 116 62 140M178 70C200 96 178 108 194 136S186 166 196 178M166 74C180 100 166 116 178 140" fill="none" stroke="var(--night)" stroke-width="10" stroke-linecap="round"/>
    <g stroke="var(--night)" stroke-width="3"><circle cx="46" cy="136" r="9" fill="var(--lamp)"/><circle cx="62" cy="140" r="8" fill="var(--green)"/>
      <circle cx="194" cy="136" r="9" fill="var(--cream)"/><circle cx="196" cy="177" r="8" fill="var(--lamp)"/></g>
    <path d="M58 56Q120 42 182 56L180 78Q120 64 60 78Z" fill="var(--hull)" stroke="var(--night)" stroke-width="4" stroke-linejoin="round"/>
    <path d="M60 68l-30 8M60 72l-18 28" stroke="var(--hull)" stroke-width="11" stroke-linecap="round"/>
    <path d="M30 62C30 42 34 26 44 16C52 36 66 44 78 42C86 -2 154 -2 162 42C174 44 188 36 196 16C206 26 210 42 210 62C150 40 90 40 30 62Z" fill="var(--leather)" stroke="var(--lamp)" stroke-width="5" stroke-linejoin="round"/>
    <path d="M108 160l-6 22M132 160l6 22" stroke="var(--night)" stroke-width="8" stroke-linecap="round"/>
    <circle cx="102" cy="183" r="5" fill="var(--lamp)"/><circle cx="138" cy="183" r="5" fill="var(--lamp)"/>`;
  const jack = (cls, w) => H.hakkochi(cls, w).replace(/<\/g>\s*<\/g>\s*<\/svg>/, `${LOOKS}</g></g></svg>`);

  const compass = (x, y) => `<g transform="translate(${x} ${y})">
    <circle r="40" fill="var(--cream)" stroke="var(--leather)" stroke-width="9"/>
    <path d="M0 -30V-24M0 24V30M-30 0H-24M24 0H30" stroke="var(--ink)" stroke-width="4"/></g>
    <g class="needle"><path d="M${x - 8} ${y}L${x} ${y - 30}L${x + 8} ${y}Z" fill="var(--orange)"/>
      <path d="M${x - 8} ${y}L${x} ${y + 30}L${x + 8} ${y}Z" fill="var(--ink)"/></g>
    <circle cx="${x}" cy="${y}" r="5" fill="var(--lamp)"/>`;
  const arm = (cls, d) => `<path class="arm ${cls}" d="${d}" pathLength="100" fill="none" stroke="var(--kraken)" stroke-width="24" stroke-linecap="round"/>`;

  const art = () => `<svg viewBox="0 -44 1600 494" preserveAspectRatio="xMidYMid meet">
    ${H.backdrop(190, 270)}
    ${H.ripples(270, 1600)}

    <g class="monster">
      <path d="M690 436Q690 340 780 340T870 436Z" fill="var(--kraken)"/>
      <path d="M652 438q32 -12 64 0t64 0t64 0t64 0" fill="none" stroke="var(--cream)" stroke-width="6" stroke-linecap="round" opacity=".5"/>
      <g class="eyes"><circle cx="750" cy="392" r="15" fill="var(--cream)"/><circle cx="810" cy="392" r="15" fill="var(--cream)"/>
        <circle cx="750" cy="394" r="6" fill="var(--ink)"/><circle cx="810" cy="394" r="6" fill="var(--ink)"/></g>
    </g>

    <g class="vessel">
      ${sail(630)}${sail(930)}${skull(930, 22, 1)}
      <path d="M292 90V-34" stroke="var(--leather)" stroke-width="9" stroke-linecap="round"/>
      <path d="M288 -32H190L208 -6L190 20H288Z" fill="var(--sail)" stroke="var(--quay-top)" stroke-width="4" stroke-linejoin="round"/>
      ${skull(244, -9, .6)}
      <g transform="translate(250 150)"><rect x="0" y="-62" width="84" height="62" rx="8" fill="var(--cream)"/>
        <rect x="12" y="-50" width="24" height="20" rx="3" fill="var(--night)"/><rect x="48" y="-50" width="24" height="20" rx="3" fill="var(--night)"/></g>
      <path d="M180 150H1420L1360 318H240Z" fill="var(--sail)" stroke="var(--cream)" stroke-width="7" stroke-linejoin="round"/>
      ${crate(250, 70)}${crate(328, 62)}${barrel(432)}${crate(530, 90)}${crate(880, 70)}${crate(1240, 80)}
      <g font-size="24" fill="var(--cream)" text-anchor="middle">
        <text x="332" y="188">Identity &amp; Access</text><text x="630" y="188">Projects</text>
        <text x="930" y="188">Deployments</text><text x="1215" y="188">Hosting</text></g>
      <path d="${BULKHEADS.map(x => `M${x} 154V314`).join('')}" stroke="var(--quay-top)" stroke-width="12"/>

      ${arm('a0', 'M730 380C660 370 640 320 600 296S540 276 502 280')}
      ${arm('a1', 'M810 372C830 320 900 300 880 252S800 210 724 226')}
      ${arm('a2', 'M850 410C960 400 1010 330 1010 280S1060 214 1160 232')}
      <path class="gate" d="M${BULKHEADS[0]} 160V310" stroke="var(--green)" stroke-width="22" stroke-linecap="round"/>

      <g transform="translate(1260 150)">${jack('hk-insp', 160)}</g>
      ${compass(1392, 96)}
      <g class="t0">${tag(BULKHEADS[0], 116, 130, 'caught', 'var(--green)')}</g>
      <g class="t1">${tag(BULKHEADS[1], 116, 100, 'SQL?', 'var(--lamp)')}</g>
      <g class="t2">${tag(BULKHEADS[2], 116, 180, 'reflection?', 'var(--lamp)')}</g>
    </g>
  </svg>`;

  let heading, newTL;
  const root = () => document.querySelector('#bap-levent');

  const build = () => {
    const sc = root();
    sc.querySelector('.art').innerHTML = art();
    const one = s => sc.querySelector(s), all = s => [...sc.querySelectorAll(s)];
    const tl = newTL();
    heading(tl, 'bap-levent');

    const rig = one('.hk-insp .hkr');
    rig.dataset.mood = 'happy';
    const cards = all('.cards li'), note = one('.strip'), vessel = one('.vessel');
    gsap.set([...cards, note, one('.gate'), one('.monster'), ...all('.t0,.t1,.t2')], { autoAlpha:0 });
    gsap.set(all('.arm'), { strokeDasharray:100, strokeDashoffset:100, autoAlpha:0 });
    gsap.set(vessel, { svgOrigin:'800 300' });
    const needle = one('.needle');
    gsap.set(needle, { svgOrigin:'1392 96', rotation:0 });
    const point = (angle, t, duration = .6) => tl.to(needle, { rotation:angle, duration, ease:'back.out(1.6)' }, t);
    const mood = (value, t) => tl.set(rig, { attr:{ 'data-mood':value } }, t);
    const reach = (arm, t) => tl.set(arm, { autoAlpha:1 }, t).to(arm, { strokeDashoffset:0, duration:1.1, ease:'power1.inOut' }, t);

    /* the monster surfaces */
    tl.fromTo(one('.monster'), { y:80, autoAlpha:0 }, { y:0, autoAlpha:1, duration:.9, ease:'power2.out' }, 1.4);
    mood('focus', 1.8);
    point(604, 1.6, 1.2);   /* a full turn, then onto the kraken */

    /* 1 an architecture test shuts the first bulkhead */
    reach(one('.a0'), 2.4);
    tl.fromTo(one('.gate'), { y:-50 }, { y:0, autoAlpha:1, duration:.4, ease:'bounce.out' }, 3.4)
      .to(one('.t0'), { autoAlpha:1, duration:.3 }, 3.6)
      .to(cards[0], { autoAlpha:1, duration:.4 }, 3.8);

    /* 2 other arms get past: still to test */
    reach(one('.a1'), 5.0);
    reach(one('.a2'), 5.6);
    point(619, 5.0);
    point(598, 5.8);
    mood('wow', 6.2);
    tl.to(one('.t1'), { autoAlpha:1, duration:.3 }, 6.2)
      .to(one('.t2'), { autoAlpha:1, duration:.3 }, 6.7)
      .to(cards[1], { autoAlpha:1, duration:.4 }, 6.8);

    /* 3 one process: the whole ship shakes */
    tl.to(vessel, { rotation:1.6, duration:.16, ease:'sine.inOut' }, 8.4)
      .to(vessel, { rotation:-1.6, duration:.22, repeat:5, yoyo:true, ease:'sine.inOut' }, 8.56)
      .to(vessel, { rotation:0, duration:.3, ease:'sine.out' }, 9.9)
      .to(cards[2], { autoAlpha:1, duration:.4 }, 9.0);
    point(964, 8.4, 1.6);
    mood('focus', 10.4);
    tl.to(note, { autoAlpha:1, duration:.5 }, 10.6);
    return tl;
  };

  return {
    hold:20,
    init(api){ ({ heading, newTL } = api); },
    stale:() => false,
    build
  };
})();
