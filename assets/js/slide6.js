/* ═════════════ Slide 6: Node.js apps run too ═════════════
   An open container keeps running on the quay. The lighthouse checks it with GET /: it goes live once it answers,
   and after three checks without an answer a fresh container takes its place. The meter shows how little of the
   memory limit our app uses (peak of the reference app: 53.7 MiB of 512 MiB, isolation.md section 5.3). */
const Slide6 = (() => {
  'use strict';
  const H = Harbour;
  const USED = 54, LIMIT = 512;

  /* two layouts of the same scene; own = [x, ground, width, height, mascot], tower = [x, lamp], meter = [x, height] */
  const WIDE = {
    box:[1600, 660], horizon:330, water:540, quay:[90, 1540, 470, 540],
    own:[720, 470, 440, 300, 260], tower:[330, 190], meter:[1260, 300], mast:1050, jib:40, drop:110,
    signs:[[290, 492, 360], [700, 492, 420], [1220, 492, 580]], font:26
  };
  const TALL = {
    box:[900, 1300], horizon:520, water:1120, quay:[0, 900, 860, 1120],
    own:[410, 860, 420, 380, 310], tower:[90, 440], meter:[790, 340], mast:680, jib:220, drop:180,
    signs:[[450, 900, 820], [450, 972, 820], [450, 1044, 820]], font:30
  };

  /* closed eyes, drawn over the fixed figure inside its moving body */
  const LIDS = `<g class="lids">
    <circle cx="106" cy="118" r="13" fill="var(--cream)"/><circle cx="134" cy="118" r="13" fill="var(--cream)"/>
    <path d="M97 119q9 8 18 0M125 119q9 8 18 0" stroke="var(--ink)" stroke-width="5" stroke-linecap="round" fill="none"/></g>`;
  const app = (cls, w) => H.hakkochi(cls, w).replace(/<\/g>\s*<\/g>\s*<\/svg>/, `${LIDS}</g></g></svg>`);

  /* the container with its doors folded open */
  const container = ([x, g, w, h]) => {
    const l = x - w / 2, r = x + w / 2, top = g - h;
    const door = (a, b) => `<path d="M${a} ${top + 6}L${b} ${top + 30}V${g - 24}L${a} ${g - 6}Z" fill="var(--teal)" stroke="var(--teal-light)" stroke-width="7" stroke-linejoin="round"/>`;
    return `<rect x="${l}" y="${top}" width="${w}" height="${h}" rx="10" fill="var(--night)" stroke="var(--teal-light)" stroke-width="18"/>
      ${door(l - 8, l - 46)}${door(r + 8, r + 46)}`;
  };

  const pill = (cls, label, fill) => `<g class="${cls}"><rect x="-52" y="-24" width="104" height="48" rx="24" fill="${fill}"/>
    <text y="9" text-anchor="middle" font-size="24" fill="var(--ink)">${label}</text></g>`;

  const art = L => {
    const [x, g, w, h, m] = L.own, [a, b, qg, bottom] = L.quay, M = L.mast, j = L.jib, top = g - h;
    const [tx, lamp] = L.tower, [mx, mh] = L.meter, fill = mh * USED / LIMIT;
    return `<svg viewBox="0 0 ${L.box[0]} ${L.box[1]}" preserveAspectRatio="xMidYMid meet">
      ${H.backdrop(L.horizon, L.water)}
      ${H.ripples(L.water, L.box[0])}
      <g stroke="var(--quay-top)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M${M - 28} ${qg}L${M} ${j}L${M + 28} ${qg}M${M + 50} ${j}H${x - 40}"/>
        <path d="M${M} ${j - 34}L${x} ${j}M${M} ${j - 34}L${M + 50} ${j}M${M} ${j - 34}V${j}" stroke-width="5"/>
      </g>
      ${H.quay(a, b, qg, bottom)}
      ${H.lighthouse(tx, qg, lamp)}
      <g class="cell"><g class="box">
        ${container(L.own)}
        <g transform="translate(${x} ${g - 8})"><g class="tilt">${app('hk-app', m)}</g></g>
        <g class="badge" transform="translate(${x} ${top + 44})">
          <rect x="-62" y="-24" width="124" height="48" rx="10" fill="var(--green)"/>
          <text y="10" text-anchor="middle" font-size="28" fill="var(--ink)">LIVE</text></g>
        <g transform="translate(${x + m * .42} ${g - m * .78})"><g class="zzz" fill="var(--cream)">
          <text font-size="26">z</text><text x="22" y="-24" font-size="34">z</text><text x="50" y="-54" font-size="42">z</text></g></g>
      </g></g>
      <g class="again" transform="translate(${x} ${top + 36})">
        <g class="spin" fill="none" stroke="var(--lamp)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 -8A22 22 0 1 0 22 4M22 -22L20 -8L6 -11"/></g>
        <text y="46" text-anchor="middle" font-size="22" fill="var(--text-2)">new container</text></g>
      <g class="misses" transform="translate(${x} ${top + 40})">
        ${[-44, 0, 44].map((dx, i) => `<circle class="miss${i}" cx="${dx}" r="14" fill="var(--quay-top)"/>`).join('')}
        <text y="46" text-anchor="middle" font-size="22" fill="var(--text-2)">no answer</text></g>
      <path class="cable" stroke="var(--cream)" stroke-width="5" fill="none"/>
      ${pill('ping', 'GET /', 'var(--lamp)')}
      ${pill('pong', '200', 'var(--green)')}
      <g class="meter">
        <rect x="${mx - 60}" y="${g - mh}" width="120" height="${mh}" rx="10" fill="var(--night)" stroke="var(--cream)" stroke-width="5"/>
        <rect class="fill" x="${mx - 54}" y="${g - 5 - fill}" width="108" height="${fill}" rx="4" fill="var(--green)"/>
        <text class="used" x="${mx}" y="${g - fill - 22}" text-anchor="middle" font-size="26" fill="var(--cream)">0 MiB</text>
        <text x="${mx}" y="${g - mh - 18}" text-anchor="middle" font-size="26" fill="var(--text-2)">512 MiB</text></g>
      ${['live once it answers', 'restarted when unhealthy', 'limit 512 MiB, our app uses 54 MiB']
        .map((label, i) => { const [sx, sy, sw] = L.signs[i]; return H.sign(`step${i}`, sx, sy, sw, 56, L.font, label); }).join('')}
    </svg>`;
  };

  let heading, newTL, built = null;
  const root = () => document.querySelector('#s6');

  const build = () => {
    const L = H.portrait() ? TALL : WIDE, sc = root();
    sc.querySelector('.art').innerHTML = art(L);   /* a fresh drawing every time */
    built = L;
    const one = s => sc.querySelector(s), all = s => [...sc.querySelectorAll(s)];
    const tl = newTL();
    heading(tl, 's6');

    const [x, g, w, h, m] = L.own, top = g - h, [tx, lamp] = L.tower;
    const svg = one('.hk-app .hkr'), jump = svg.querySelector('.r-jump'), lids = svg.querySelector('.lids');
    const cell = one('.cell'), cable = one('.cable'), ping = one('.ping'), pong = one('.pong');

    /* the crane: `hang.up` lifts the container, `hang.hook` is where the cable ends */
    const hang = { up:L.drop, hook:top - L.drop };
    const place = () => {
      cell.setAttribute('transform', `translate(0 ${-hang.up})`);
      cable.setAttribute('d', `M${x} ${L.jib}V${hang.hook - 34}M${x - w * .3} ${hang.hook}L${x} ${hang.hook - 34}L${x + w * .3} ${hang.hook}`);
    };
    place();

    const from = { x:tx + 40, y:lamp }, to = { x:x - w * .28, y:g - m * .45 };
    svg.dataset.mood = 'neutral';
    gsap.set(jump, { svgOrigin:'120 218' });
    gsap.set([lids, ping, pong, one('.badge'), one('.zzz'), one('.misses'), one('.again'), one('.meter')], { autoAlpha:0 });
    gsap.set(one('.fill'), { scaleY:0, transformOrigin:'50% 100%' });
    gsap.set([ping, pong], { x:from.x, y:from.y });
    all('.sign').forEach(s => s.setAttribute('data-on', 'off'));

    const mood = (value, t) => tl.set(svg, { attr:{ 'data-mood':value } }, t);
    const show = (el, t) => tl.to(el, { autoAlpha:1, duration:.25 }, t);
    const hide = (el, t) => tl.to(el, { autoAlpha:0, duration:.25 }, t);
    const sign = (i, state, t) => tl.set(one(`.step${i}`), { attr:{ 'data-on':state } }, t);

    /* a health check: the lamp lights up and sends GET / to the app */
    const check = t => {
      tl.set(one('.lamp'), { attr:{ fill:'var(--lamp)' } }, t)
        .set(one('.lamp'), { attr:{ fill:'var(--quay-top)' } }, t + .4)
        .set(ping, { x:from.x, y:from.y, autoAlpha:1 }, t)
        .to(ping, { x:to.x, y:to.y, duration:.55, ease:'power1.in' }, t)
        .to(ping, { autoAlpha:0, duration:.15 }, t + .55);
    };
    /* the app answers, hops, and is live */
    const answer = t => {
      mood('happy', t);
      tl.to(jump, { y:-22, duration:.2, repeat:1, yoyo:true, ease:'power1.out' }, t)
        .set(pong, { x:to.x, y:to.y, autoAlpha:1 }, t + .15)
        .to(pong, { x:from.x, y:from.y, duration:.55, ease:'power1.out' }, t + .15)
        .to(pong, { autoAlpha:0, duration:.15 }, t + .7)
        .fromTo(one('.badge'), { autoAlpha:0 }, { autoAlpha:1, duration:.3, immediateRender:false }, t + .7);
    };
    /* 1 the app starts and answers its first check */
    /* the crane sets the container down and takes its cable away */
    show(cable, .9);
    tl.to(hang, { up:0, hook:top, duration:.9, ease:'power2.out', onUpdate:place }, .9);
    hide(cable, 1.9);
    sign(0, 'on', 2);
    check(2.2);
    answer(2.75);
    sign(0, 'done', 3.9);

    /* 2 it falls asleep: three checks stay without an answer */
    mood('neutral', 4.4);
    show(lids, 4.4);
    hide(one('.badge'), 4.4);
    show(one('.zzz'), 4.5);
    tl.to(one('.tilt'), { rotation:9, duration:.5, svgOrigin:'0 0' }, 4.4);
    sign(1, 'on', 4.6);
    show(one('.misses'), 4.9);
    [0, 1, 2].forEach(i => {
      check(5 + i);
      tl.set(one(`.miss${i}`), { attr:{ fill:'var(--orange)' } }, 5.65 + i);
    });

    /* 3 a fresh container takes its place, on the same spot, and answers */
    const box = one('.box'), origin = `${x} ${g}`;
    hide(one('.misses'), 8.2);
    show(one('.again'), 8.4);
    tl.to(one('.spin'), { rotation:-360, svgOrigin:'0 0', duration:1.2, ease:'power1.inOut' }, 8.4)
      .to(box, { scale:.6, autoAlpha:0, svgOrigin:origin, duration:.4, ease:'power2.in' }, 8.5)
      .set([lids, one('.zzz')], { autoAlpha:0 }, 8.9)
      .set(one('.tilt'), { rotation:0 }, 8.9)
      .to(box, { scale:1, autoAlpha:1, svgOrigin:origin, duration:.5, ease:'back.out(1.7)' }, 9);
    mood('neutral', 8.9);
    hide(one('.again'), 9.6);
    check(9.9);
    answer(10.45);
    sign(1, 'done', 11.4);

    /* 4 the memory it needs */
    sign(2, 'on', 11.8);
    show(one('.meter'), 11.8);
    const used = { v:0 };
    tl.to(one('.fill'), { scaleY:1, duration:1.1, ease:'power2.out' }, 12.1)
      .to(used, { v:USED, duration:1.1, ease:'power2.out', onUpdate:() => { one('.used').textContent = `${Math.round(used.v)} MiB`; } }, 12.1);
    sign(2, 'done', 13.7);
    return tl;
  };

  return {
    hold:17,
    init(api){ ({ heading, newTL } = api); },
    stale:() => built !== (H.portrait() ? TALL : WIDE),
    build
  };
})();
