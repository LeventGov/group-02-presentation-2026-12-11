/* ═════════════ Slide 8: Next week ═════════════
   A departure board with what is planned next. Its lines flap open one by one, a cargo plane picks up a
   container and leaves, and Hakkochi waves it off. */
const Slide8 = (() => {
  'use strict';
  const H = Harbour;
  const ROWS = ['create and delete projects in the dashboard', 'admin panel', 'deploy from an uploaded source archive'];

  /* two layouts: board = [left, top, width, header, row], cargo = x, plane = [height while loading, entry height] */
  const WIDE = {
    box:[1600, 660], horizon:330, water:540, quay:[90, 1540, 470, 540],
    board:[110, 170, 980, 62, 70], cargo:1250, plane:[130, 90], mascot:[1445, 220], font:26, stacked:false
  };
  const TALL = {
    box:[900, 1300], horizon:520, water:1120, quay:[0, 900, 860, 1120],
    board:[20, 892, 860, 62, 108], cargo:370, plane:[440, 330], mascot:[690, 270], font:30, stacked:true
  };
  const CARGO = [200, 116];   /* width and height of the container the plane takes */

  /* cargo plane seen from the side, flying to the right; (0,0) is the middle of its belly */
  const plane = () => `
    <path d="M-128 -58L-162 -138H-116L-66 -72Z" fill="var(--hull)" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/>
    <path d="M-140 -58Q-136 -78 -104 -78H80Q146 -72 158 -36Q148 0 84 0H-70Q-122 -10 -140 -58Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/>
    <path d="M-118 -30H150" stroke="var(--orange)" stroke-width="9"/>
    <path d="M104 -66Q132 -60 142 -46H104Z" fill="var(--sky-low)" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-24 -40L-86 22H-40L48 -40Z" fill="var(--teal)" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/>
    <rect x="-52" y="-6" width="52" height="24" rx="11" fill="var(--ink)"/>`;

  /* a closed container; (0,0) is the middle of its bottom edge */
  const box = () => {
    const [w, h] = CARGO;
    const ribs = [1, 2, 3, 4, 5, 6].map(i => `M${-w / 2 + i * w / 7} ${-h + 14}V-14`).join('');
    return `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="10" fill="var(--teal)" stroke="var(--ink)" stroke-width="6"/>
      <path d="${ribs}" stroke="var(--ink)" stroke-width="6" stroke-linecap="round" opacity=".45"/>`;
  };

  const board = L => {
    const [x, y, w, head, row] = L.board, total = head + row * ROWS.length + 10;
    const status = i => {
      const sx = L.stacked ? x + 24 : x + w - 168, sy = y + head + row * i + (L.stacked ? 56 : 14);
      return `<g class="st st${i}" transform="translate(${sx} ${sy})">
        <rect width="144" height="40" rx="8" fill="var(--lamp)"/>
        <text x="72" y="28" text-anchor="middle" font-size="24" fill="var(--ink)">planned</text></g>`;
    };
    const lines = ROWS.map((label, i) => {
      const ry = y + head + row * i;
      return `<rect x="${x + 10}" y="${ry + 4}" width="${w - 20}" height="${row - 8}" rx="8" fill="var(--sky)"/>
        <text class="dep dep${i}" x="${x + 24}" y="${ry + (L.stacked ? 42 : row / 2 + L.font * .35)}" font-size="${L.font}" fill="var(--cream)" xml:space="preserve">${label}</text>
        ${status(i)}`;
    }).join('');
    const posts = L.stacked ? '' : `<path d="M${x + 90} ${y + total}V${L.quay[2]}M${x + w - 90} ${y + total}V${L.quay[2]}" stroke="var(--quay-top)" stroke-width="18"/>`;
    return `${posts}
      <rect x="${x}" y="${y}" width="${w}" height="${total}" rx="16" fill="var(--night)" stroke="var(--quay-top)" stroke-width="8"/>
      <text x="${x + 24}" y="${y + 41}" font-size="28" fill="var(--lamp)">departures</text>
      ${L.stacked ? '' : `<text x="${x + w - 96}" y="${y + 41}" text-anchor="middle" font-size="22" fill="var(--text-2)">status</text>`}
      ${lines}`;
  };

  const art = L => {
    const [a, b, qg, bottom] = L.quay, [mx, mw] = L.mascot;
    return `<svg viewBox="0 0 ${L.box[0]} ${L.box[1]}" preserveAspectRatio="xMidYMid meet">
      ${H.backdrop(L.horizon, L.water)}
      ${H.ripples(L.water, L.box[0])}
      ${H.quay(a, b, qg, bottom)}
      ${board(L)}
      <g transform="translate(${mx} ${qg})">${H.hakkochi('hk', mw)}</g>
      <g class="cargo" transform="translate(${L.cargo} ${qg})">${box()}</g>
      <path class="cable" stroke="var(--cream)" stroke-width="5" fill="none"/>
      <g class="plane">${plane()}</g>
    </svg>`;
  };

  let heading, newTL, built = null;
  const root = () => document.querySelector('#s8');

  const build = () => {
    const L = H.portrait() ? TALL : WIDE, sc = root();
    sc.querySelector('.art').innerHTML = art(L);   /* a fresh drawing every time */
    built = L;
    const one = s => sc.querySelector(s);
    const tl = newTL();
    heading(tl, 's8');

    const qg = L.quay[2], [w, h] = CARGO, [load, entry] = L.plane;
    const rig = one('.hk .hkr'), arm = rig.querySelector('.r-swing-r');
    const craft = one('.plane'), cable = one('.cable'), cargo = one('.cargo');

    /* the plane flies at (x, y); `len` is how far the hook hangs below it; `held` ties the container to it */
    const air = { x:-260, y:entry, len:30, held:0 };
    const place = () => {
      const hook = air.y + air.len;
      craft.setAttribute('transform', `translate(${air.x} ${air.y})`);
      cable.setAttribute('d', `M${air.x} ${air.y}V${hook - 34}M${air.x - w * .36} ${hook}L${air.x} ${hook - 34}L${air.x + w * .36} ${hook}`);
      cargo.setAttribute('transform', air.held ? `translate(${air.x} ${hook + h})` : `translate(${L.cargo} ${qg})`);
    };
    place();

    rig.dataset.mood = 'happy';
    gsap.set(rig.querySelector('.r-jump'), { svgOrigin:'120 218' });
    gsap.set([craft, cable], { autoAlpha:0 });
    gsap.set(sc.querySelectorAll('.st'), { autoAlpha:0 });

    const mood = (value, t) => tl.set(rig, { attr:{ 'data-mood':value } }, t);

    /* 1 the lines of the board flap open one by one */
    ROWS.forEach((label, i) => {
      const el = one(`.dep${i}`), flap = { n:0 };
      const letters = 'abcdefghijklmnopqrstuvwxyz';
      const write = () => {
        const n = Math.floor(flap.n);
        const loose = [...label.slice(n, n + 5)].map((c, k) => c === ' ' ? ' ' : letters[(n * 7 + k * 11) % 26]).join('');
        el.textContent = label.slice(0, n) + (flap.n > 0 ? loose : '');
      };
      write();
      const at = 1.3 + i * 1.05;
      tl.to(flap, { n:label.length, duration:.9, ease:'none', onUpdate:write }, at)
        .to(one(`.st${i}`), { autoAlpha:1, duration:.25 }, at + .9);
    });

    /* 2 the cargo plane arrives and lowers its hook onto the container */
    tl.to([craft, cable], { autoAlpha:1, duration:.4 }, 4.8)
      .to(air, { x:L.cargo, y:load, duration:2, ease:'power2.out', onUpdate:place }, 4.8)
      .to(air, { len:qg - h - load, duration:.6, ease:'power1.inOut', onUpdate:place }, 6.9)
      .set(air, { held:1 }, 7.6)

    /* 3 it takes off with the container and Hakkochi waves */
      .to(air, { len:load < 200 ? 90 : 140, duration:.8, ease:'power1.inOut', onUpdate:place }, 7.7)
      .to(air, { x:L.box[0] + 420, y:load - 190, duration:2.3, ease:'power2.in', onUpdate:place }, 8.6)
      .to([craft, cable, cargo], { autoAlpha:0, duration:.4 }, 10.5)
      .to(arm, { y:-62, x:14, duration:.3, ease:'power1.out' }, 8.5)
      .to(arm, { x:-12, duration:.24, repeat:9, yoyo:true, ease:'sine.inOut' }, 8.8);
    mood('wow', 6.9);
    mood('happy', 8.5);
    return tl;
  };

  return {
    hold:14,
    init(api){ ({ heading, newTL } = api); },
    stale:() => built !== (H.portrait() ? TALL : WIDE),
    build
  };
})();
