/* ═════════════ Slide 7: Who owns what ═════════════
   Two containers with a name: yours and theirs. Yours knocks on theirs and gets 404, because a project only exists
   for its owner. The harbour master (the admin) blocks the other user, which takes that site offline, and then
   deletes it. Yours stays live. */
const Slide7 = (() => {
  'use strict';
  const H = Harbour;

  /* two layouts of the same scene; yours/theirs = x of the container, box = [ground, width, height, mascot] */
  const WIDE = {
    box:[1600, 660], horizon:330, water:540, quay:[90, 1540, 470, 540],
    yours:390, theirs:920, own:[470, 360, 270, 210], master:[1400, 230], mast:1170, jib:40, drop:100,
    signs:[[390, 492, 400], [830, 492, 400], [1230, 492, 320]], font:26
  };
  const TALL = {
    box:[900, 1300], horizon:520, water:1120, quay:[0, 900, 860, 1120],
    yours:180, theirs:510, own:[860, 300, 320, 200], master:[815, 170], mast:710, jib:360, drop:150,
    signs:[[450, 900, 820], [450, 972, 820], [450, 1044, 820]], font:30
  };

  /* the captain's cap of the harbour master, drawn over the fixed figure inside its moving body */
  const CAP = `
    <path d="M60 66C46 22 84 14 120 14S194 22 180 66Z" fill="var(--cream)" stroke="var(--night)" stroke-width="5" stroke-linejoin="round"/>
    <rect x="62" y="50" width="116" height="20" rx="6" fill="var(--night)"/>
    <path d="M70 70Q120 90 170 70" fill="none" stroke="var(--night)" stroke-width="11" stroke-linecap="round"/>
    <circle cx="120" cy="52" r="12" fill="var(--lamp)" stroke="var(--night)" stroke-width="4"/>`;
  const captain = (cls, w) => H.hakkochi(cls, w).replace(/<\/g>\s*<\/g>\s*<\/svg>/, `${CAP}</g></g></svg>`);

  const plate = (x, y, label, fill = 'var(--cream)', ink = 'var(--ink)') => `<g transform="translate(${x} ${y})">
    <rect x="-80" y="-23" width="160" height="46" rx="10" fill="${fill}" stroke="var(--night)" stroke-width="4"/>
    <text y="9" text-anchor="middle" font-size="26" fill="${ink}">${label}</text></g>`;

  const shell = (x, [g, w, h]) => `<rect x="${x - w / 2}" y="${g - h}" width="${w}" height="${h}" rx="10" fill="var(--night)" stroke="var(--teal-light)" stroke-width="16"/>`;
  const badge = (x, y, cls, label, fill) => `<g class="${cls}" transform="translate(${x} ${y})">
    <rect x="-58" y="-20" width="116" height="40" rx="9" fill="${fill}"/>
    <text y="8" text-anchor="middle" font-size="23" fill="var(--ink)">${label}</text></g>`;

  const art = L => {
    const [g, w, h, m] = L.own, [a, b, qg, bottom] = L.quay, M = L.mast, j = L.jib, top = g - h;
    const A = L.yours, B = L.theirs, [mx, mw] = L.master, left = B - w / 2;
    const stripes = [...Array(5)].map((_, i) => `<rect x="${(w + 10) * (i * 2 + 1) / 10}" y="-11" width="${(w + 10) / 10}" height="22" fill="var(--hull)"/>`).join('');
    return `<svg viewBox="0 0 ${L.box[0]} ${L.box[1]}" preserveAspectRatio="xMidYMid meet">
      ${H.backdrop(L.horizon, L.water)}
      ${H.ripples(L.water, L.box[0])}
      <g stroke="var(--quay-top)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M${M - 28} ${qg}L${M} ${j}L${M + 28} ${qg}M${M + 50} ${j}H${B - 40}"/>
        <path d="M${M} ${j - 34}L${B} ${j}M${M} ${j - 34}L${M + 50} ${j}M${M} ${j - 34}V${j}" stroke-width="5"/>
      </g>
      ${H.quay(a, b, qg, bottom)}
      <g class="gone">
        <rect x="${left}" y="${top}" width="${w}" height="${h}" rx="10" fill="none" stroke="var(--text-2)" stroke-width="5" stroke-dasharray="18 16"/>
        <text x="${B}" y="${top + h / 2 + 12}" text-anchor="middle" font-size="36" fill="var(--text-2)">deleted</text></g>
      <g class="their">
        ${shell(B, L.own)}
        <g transform="translate(${B} ${g - 8})">${H.hakkochi('hk-their', m)}</g>
        ${badge(B, top + 52, 'their-live', 'LIVE', 'var(--green)')}
        ${badge(B, top + 52, 'their-off', 'offline', 'var(--text-2)')}
        ${plate(B, top, 'theirs')}
      </g>
      <path class="cable" stroke="var(--cream)" stroke-width="5" fill="none"/>
      <g class="gate">
        <rect x="${left - 40}" y="${g - 90}" width="20" height="90" rx="6" fill="var(--cream)" stroke="var(--night)" stroke-width="4"/>
        <g transform="translate(${left - 30} ${g - 78})"><g class="boom">
          <rect x="-12" y="-11" width="${w + 22}" height="22" rx="8" fill="var(--cream)"/>${stripes}
          <circle r="9" fill="var(--night)"/></g></g></g>
      ${shell(A, L.own)}
      ${plate(A, top, 'yours')}
      ${badge(A, top + 52, 'your-live', 'LIVE', 'var(--green)')}
      <g transform="translate(${A} ${g - 8})"><g class="walk">${H.hakkochi('hk-your', m)}</g></g>
      <g class="refused">${badge(left - 62, top + 70, 'r404', '404', 'var(--orange)')}</g>
      <g transform="translate(${mx} ${qg})">${captain('hk-master', mw)}</g>
      ${plate(mx, qg - mw - 40, 'admin', 'var(--lamp)')}
      ${['your projects are yours', 'admin can block a user', 'admin can delete']
        .map((label, i) => { const [sx, sy, sw] = L.signs[i]; return H.sign(`step${i}`, sx, sy, sw, 56, L.font, label); }).join('')}
    </svg>`;
  };

  let heading, newTL, built = null;
  const root = () => document.querySelector('#s7');

  const build = () => {
    const L = H.portrait() ? TALL : WIDE, sc = root();
    sc.querySelector('.art').innerHTML = art(L);   /* a fresh drawing every time */
    built = L;
    const one = s => sc.querySelector(s), all = s => [...sc.querySelectorAll(s)];
    const tl = newTL();
    heading(tl, 's7');

    const [g, w, h, m] = L.own, top = g - h, A = L.yours, B = L.theirs;
    const rig = cls => one(`.${cls} .hkr`), mine = rig('hk-your'), other = rig('hk-their'), boss = rig('hk-master');
    const their = one('.their'), cable = one('.cable'), walk = one('.walk'), gate = one('.gate'), boom = one('.boom');

    /* the crane: `hang.up` lifts their container, `hang.hook` is where the cable ends */
    const hang = { up:0, hook:L.jib + 50 };
    const place = () => {
      their.setAttribute('transform', `translate(0 ${-hang.up})`);
      cable.setAttribute('d', `M${B} ${L.jib}V${hang.hook - 34}M${B - w * .3} ${hang.hook}L${B} ${hang.hook - 34}L${B + w * .3} ${hang.hook}`);
    };
    place();

    mine.dataset.mood = 'happy';
    other.dataset.mood = 'happy';
    boss.dataset.mood = 'neutral';
    all('.hkr .r-jump').forEach(j => gsap.set(j, { svgOrigin:'120 218' }));
    gsap.set([cable, gate, one('.gone'), one('.their-off'), one('.refused')], { autoAlpha:0 });
    gsap.set(boom, { rotation:-80, svgOrigin:'0 0' });
    all('.sign').forEach(s => s.setAttribute('data-on', 'off'));

    const mood = (el, value, t) => tl.set(el, { attr:{ 'data-mood':value } }, t);
    const show = (el, t) => tl.to(el, { autoAlpha:1, duration:.25 }, t);
    const hide = (el, t) => tl.to(el, { autoAlpha:0, duration:.25 }, t);
    const sign = (i, state, t) => tl.set(one(`.step${i}`), { attr:{ 'data-on':state } }, t);
    const hop = (el, t) => tl.to(el.querySelector('.r-jump'), { y:-24, duration:.2, repeat:1, yoyo:true, ease:'power1.out' }, t);

    /* 1 yours knocks on theirs and gets 404 */
    const reach = B - w / 2 - m * .36 - A;
    sign(0, 'on', 1.4);
    mood(mine, 'focus', 1.5);
    tl.to(walk, { x:reach, duration:1, ease:'power1.inOut' }, 1.5)
      .to(walk, { keyframes:{ x:[reach, reach + 16, reach, reach + 16, reach] }, duration:.5, ease:'none' }, 2.6);
    mood(mine, 'wow', 3.1);
    show(one('.refused'), 3.1);
    hide(one('.refused'), 4.2);
    mood(mine, 'neutral', 4.2);
    tl.to(walk, { x:0, duration:.9, ease:'power1.inOut' }, 4.2);
    mood(mine, 'happy', 5.1);
    sign(0, 'done', 5.1);

    /* 2 the admin blocks the other user: the gate closes and the site goes offline */
    sign(1, 'on', 5.7);
    mood(boss, 'focus', 5.7);
    hop(boss, 5.8);
    show(gate, 6.1);
    tl.to(boom, { rotation:0, duration:.9, ease:'bounce.out' }, 6.3);
    hide(one('.their-live'), 7.1);
    show(one('.their-off'), 7.2);
    mood(other, 'warn', 7.1);
    sign(1, 'done', 8.2);

    /* 3 the admin deletes: the crane takes that container away, yours stays live */
    sign(2, 'on', 8.7);
    hop(boss, 8.8);
    tl.to(boom, { rotation:-80, duration:.5, ease:'power2.in' }, 8.9);
    hide(gate, 9.4);
    show(cable, 9.4);
    tl.to(hang, { hook:top, duration:.5, ease:'power2.out', onUpdate:place }, 9.4)
      .to(hang, { up:L.drop, hook:top - L.drop, duration:.9, ease:'power2.in', onUpdate:place }, 10)
      .to([their, cable], { autoAlpha:0, duration:.4 }, 10.5)
      .to(one('.gone'), { autoAlpha:1, duration:.4 }, 10.8);
    mood(boss, 'happy', 11.2);
    hop(mine, 11.3);
    sign(2, 'done', 11.7);
    return tl;
  };

  return {
    hold:15,
    init(api){ ({ heading, newTL } = api); },
    stale:() => built !== (H.portrait() ? TALL : WIDE),
    build
  };
})();
