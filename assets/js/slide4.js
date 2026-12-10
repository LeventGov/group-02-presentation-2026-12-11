/* ═════════════ Slide 4: What is a container? ═════════════
   A crane lowers a box around Hakkochi and the doors close. A call to the left and one to the right stop at the
   wall, while the other apps next door notice nothing. */
const Slide4 = (() => {
  'use strict';
  const H = Harbour;
  const TEXT = ['a closed box on our machine', 'no neighbours: cannot reach the other apps'];

  /* two layouts of the same scene; own = [x, ground, width, height, mascot], signs are [x, y, width] */
  const WIDE = {
    box:[1600, 660], horizon:330, water:540, quay:[90, 1540, 470, 540],
    own:[800, 470, 440, 320, 200], other:[[300, 470, 280, 240, 170], [1300, 470, 280, 240, 170]],
    mast:1090, jib:40, signs:[[440, 492, 470], [1045, 492, 700]], font:26, drop:170
  };
  const TALL = {
    box:[900, 1300], horizon:560, water:1090, quay:[0, 900, 900, 1090],
    own:[450, 900, 460, 420, 240], other:[[105, 900, 190, 190, 140], [795, 900, 190, 190, 140]],
    mast:800, jib:240, signs:[[450, 940, 800], [450, 1012, 800]], font:30, drop:200
  };

  /* inside of a box, and its steel frame with two see-through doors; (x, g) is the ground under its middle */
  const back = ([x, g, w, h]) => `<rect x="${x - w / 2}" y="${g - h}" width="${w}" height="${h}" rx="10" fill="var(--night)"/>`;
  const door = (cls, x, y, w, h, color) => {
    let bars = '';
    for (let k = 1; k < 4; k++) bars += `M${x + w * k / 4} ${y + 14}V${y + h - 14}`;
    return `<g class="${cls}">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" opacity=".16"/>
      <path d="${bars}" stroke="${color}" stroke-width="5" opacity=".4"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${color}" stroke-width="5"/></g>`;
  };
  const front = ([x, g, w, h], color) => `
    ${door('door-l', x - w / 2, g - h, w / 2, h, color)}
    ${door('door-r', x, g - h, w / 2, h, color)}
    <rect x="${x - w / 2}" y="${g - h}" width="${w}" height="${h}" rx="10" fill="none" stroke="${color}" stroke-width="18"/>`;

  /* the neighbours dress up, so they read as other apps: a cook and a music fan.
     Drawn on top of the fixed figure, in its own coordinates. */
  const OUTFITS = [
    `<g stroke="var(--ink)" stroke-width="5" stroke-linejoin="round">
       <path d="M82 46C54 44 56 4 88 12C92 -14 148 -14 152 12C184 4 186 44 158 46Z" fill="var(--cream)"/>
       <rect x="80" y="44" width="80" height="26" rx="6" fill="var(--cream)"/>
       <path d="M120 175L94 162V188ZM120 175L146 162V188Z" fill="var(--hull)"/>
       <circle cx="120" cy="175" r="7" fill="var(--hull)"/></g>`,
    `<path d="M30 108C30 -14 210 -14 210 108" stroke="var(--ink)" stroke-width="18" fill="none"/>
     <path d="M30 108C30 -14 210 -14 210 108" stroke="var(--lamp)" stroke-width="8" fill="none"/>
     <g fill="var(--lamp)" stroke="var(--ink)" stroke-width="5">
       <rect x="14" y="86" width="34" height="58" rx="15"/><rect x="192" y="86" width="34" height="58" rx="15"/></g>`
  ];

  const neighbour = (n, i) => {
    const [x, g, w, h, m] = n;
    return `<g class="other">
      ${back(n)}
      <g transform="translate(${x} ${g - 8})">${H.hakkochi('hk-other', m).replace('</svg>', `${OUTFITS[i]}</svg>`)}</g>
      ${front(n, 'var(--text-2)')}
      <text x="${x}" y="${g - h - 24}" text-anchor="middle" font-size="26" fill="var(--text-2)">other app</text>
    </g>`;
  };

  /* a call from Hakkochi towards a wall (side -1 or 1), and the burst where it stops */
  const call = (cls, [x, g, w, , m], side) => {
    const y = g - m * .36, from = x + side * m * .46, wall = x + side * (w / 2 - 16);
    return `<g class="ping-${cls}" transform="translate(${from} ${y})"><g class="dot-${cls}" data-reach="${wall - from}">
        <circle r="15" fill="var(--teal-light)"/><circle cx="${-side * 26}" r="9" fill="var(--teal-light)" opacity=".6"/>
        <circle cx="${-side * 44}" r="5" fill="var(--teal-light)" opacity=".35"/></g></g>
      <g transform="translate(${wall} ${y})"><path class="hit-${cls}" d="M0 -22V-42M0 22V42M${-side * 16} -16l${-side * 15} -15M${-side * 16} 16l${-side * 15} 15M${-side * 22} 0h${-side * 20}"
        stroke="var(--orange)" stroke-width="8" stroke-linecap="round" fill="none"/></g>`;
  };

  const art = L => {
    const [x, g, , h, m] = L.own, [a, b, qg, bottom] = L.quay, M = L.mast, j = L.jib;
    return `<svg viewBox="0 0 ${L.box[0]} ${L.box[1]}" preserveAspectRatio="xMidYMid meet">
      ${H.backdrop(L.horizon, L.water)}
      ${H.ripples(L.water, L.box[0])}
      <g class="crane" stroke="var(--quay-top)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M${M - 28} ${qg}L${M} ${j}L${M + 28} ${qg}M${M + 70} ${j}H${x - 40}"/>
        <path d="M${M} ${j - 34}L${x} ${j}M${M} ${j - 34}L${M + 70} ${j}M${M} ${j - 34}V${j}" stroke-width="5"/>
      </g>
      ${H.quay(a, b, qg, bottom)}
      ${L.other.map(neighbour).join('')}
      <g class="own-back">${back(L.own)}</g>
      <g transform="translate(${x} ${g - 8})">${H.hakkochi('hk-own', m)}</g>
      <g class="own-front">${front(L.own, 'var(--teal-light)')}</g>
      <path class="cable" stroke="var(--cream)" stroke-width="5" fill="none"/>
      ${call('l', L.own, -1)}
      ${call('r', L.own, 1)}
      ${L.signs.map(([sx, sy, w], i) => H.sign(`say${i}`, sx, sy, w, 56, L.font, TEXT[i])).join('')}
    </svg>`;
  };

  let heading, newTL, built = null;
  const root = () => document.querySelector('#s4');

  const build = () => {
    const L = H.portrait() ? TALL : WIDE, sc = root();
    sc.querySelector('.art').innerHTML = art(L);   /* a fresh drawing every time */
    built = L;
    const one = s => sc.querySelector(s), all = s => [...sc.querySelectorAll(s)];
    const tl = newTL();
    heading(tl, 's4');

    const own = one('.hk-own .hkr'), jump = own.querySelector('.r-jump');
    const [x, g, w, h] = L.own, top = g - h;

    /* the box hangs on the cable: `hang.up` is how far above the quay it still is */
    const hang = { up:L.drop, hook:top - L.drop };
    const parts = [one('.own-back'), one('.own-front')], cable = one('.cable');
    const place = () => {
      parts.forEach(p => p.setAttribute('transform', `translate(0 ${-hang.up})`));
      cable.setAttribute('d', `M${x} ${L.jib}V${hang.hook - 34}M${x - w * .3} ${hang.hook}L${x} ${hang.hook - 34}L${x + w * .3} ${hang.hook}`);
    };
    place();

    own.dataset.mood = 'neutral';
    all('.hk-other .hkr').forEach(s => s.dataset.mood = 'happy');
    gsap.set(jump, { svgOrigin:'120 218' });
    gsap.set([...parts, cable], { autoAlpha:0 });
    gsap.set(all('.other'), { autoAlpha:0, y:24 });
    gsap.set(one('.own-front .door-l'), { scaleX:0, svgOrigin:`${x - w / 2} ${g}` });
    gsap.set(one('.own-front .door-r'), { scaleX:0, svgOrigin:`${x + w / 2} ${g}` });
    gsap.set([one('.dot-l'), one('.dot-r'), one('.hit-l'), one('.hit-r')], { autoAlpha:0 });
    gsap.set([one('.say0'), one('.say1')], { autoAlpha:0 });
    all('.sign').forEach(s => s.setAttribute('data-on', 'off'));
    const say = (i, t) => tl.set(one(`.say${i}`), { attr:{ 'data-on':'on' } }, t)
      .to(one(`.say${i}`), { autoAlpha:1, duration:.4 }, t)
      .set(one(`.say${i}`), { attr:{ 'data-on':'done' } }, t + 1.4);

    /* the other apps are already there */
    tl.to(all('.other'), { autoAlpha:1, y:0, duration:.6, stagger:.2 }, .4);

    /* the crane lowers a box around Hakkochi, lets go, and the doors close */
    tl.to([...parts, cable], { autoAlpha:1, duration:.4 }, 1.2)
      .to(hang, { up:0, hook:top, duration:1.5, ease:'power2.inOut', onUpdate:place }, 1.4)
      .to(hang, { hook:L.jib + 50, duration:.7, ease:'power2.in', onUpdate:place }, 3.1)
      .to(cable, { autoAlpha:0, duration:.3 }, 3.6)
      .to(all('.own-front .door-l, .own-front .door-r'), { scaleX:1, duration:.8, ease:'power2.inOut' }, 3.7);
    say(0, 4.6);

    /* a call to each side stops at the wall */
    const knock = (s, t) => {
      const dot = one(`.dot-${s}`), hit = one(`.hit-${s}`);
      tl.set(dot, { autoAlpha:1 }, t)
        .to(dot, { x:+dot.dataset.reach, duration:.8, ease:'power1.in' }, t)
        .set(dot, { autoAlpha:0 }, t + .8)
        .set(hit, { autoAlpha:1 }, t + .8)
        .to(hit, { autoAlpha:0, duration:.7, ease:'power1.in' }, t + .9)
        .set(own, { attr:{ 'data-mood':'wow' } }, t + .8)
        .set(own, { attr:{ 'data-mood':'neutral' } }, t + 1.4);
    };
    knock('l', 6.2);
    knock('r', 7.9);

    /* next door nothing happened */
    say(1, 9.5);
    tl.set(own, { attr:{ 'data-mood':'happy' } }, 9.8)
      .to(jump, { scaleY:.88, scaleX:1.08, duration:.12, repeat:1, yoyo:true }, 9.9);
    return tl;
  };

  return {
    hold:14,
    init(api){ ({ heading, newTL } = api); },
    stale:() => built !== (H.portrait() ? TALL : WIDE),
    build
  };
})();
