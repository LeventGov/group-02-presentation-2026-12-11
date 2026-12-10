/* ═════════════ Slide 1: What is Netlify? ═════════════
   A ship brings the code, the crane takes a copy, the workshop turns it into a container, the lighthouse shows
   its address. Then the harbour turns out to be one island: our version runs on one machine. */
const Slide1 = (() => {
  'use strict';
  const H = Harbour;

  /* two layouts of the same scene */
  const WIDE = {
    box:[1600, 660], horizon:330, water:540, ground:470,
    quay:[470, 1560], ext:3400, scaleAt:[1015, 600],
    ship:[245, 565], shipFrom:-620, shipEnd:150,
    jib:190, mast:610, jibFrom:170, shed:855, hk:1115, hkW:240, light:1440, lamp:78,
    plate:[620, 30, 700, 84, 30], sign:[505, 190, 60, 30], signX:[640, 855, 1110], island:[1015, 640, 36]
  };
  const TALL = {
    box:[900, 1300], horizon:520, water:900, ground:810,
    quay:[40, 860], ext:2200, scaleAt:[450, 940],
    ship:[235, 1090], shipFrom:-640, shipEnd:175,
    jib:430, mast:200, jibFrom:60, shed:400, hk:610, hkW:230, light:800, lamp:290,
    plate:[30, 70, 840, 110, 36], sign:[850, 230, 78, 38], signX:[200, 450, 700], island:[600, 1180, 38]
  };

  const art = L => {
    const [qa, qb] = L.quay, [px, py, pw, ph, pf] = L.plate, [sy, sw, sh, sf] = L.sign, g = L.ground;
    const sign = (cls, x, label) => H.sign(cls, x, sy, sw, sh, sf, label);
    const addr = (cls, text) => `<text class="${cls}" x="${px + pw / 2}" y="${py + ph / 2 + pf * .35}" text-anchor="middle" font-size="${pf}" fill="var(--night)">${text}</text>`;
    return `<svg viewBox="0 0 ${L.box[0]} ${L.box[1]}" preserveAspectRatio="xMidYMid meet">
      ${H.backdrop(L.horizon, L.water)}
      ${H.ripples(L.water, L.box[0])}
      <g class="port">
        <rect class="ext" x="${qb - 60}" y="${g}" width="${L.ext - qb}" height="${L.water - g + 24}" fill="var(--quay)"/>
        <rect class="ext" x="${qb - 60}" y="${g}" width="${L.ext - qb}" height="14" fill="var(--quay-top)"/>
        <rect x="${qa}" y="${g}" width="${qb - qa}" height="${L.water - g + 24}" rx="22" fill="var(--quay)"/>
        <rect x="${qa}" y="${g}" width="${qb - qa}" height="16" rx="8" fill="var(--quay-top)"/>

        <!-- lighthouse and its beam -->
        <path class="beam" d="M${L.light} ${L.lamp}L${px + pw - 20} ${py + 4}L${px + pw - 20} ${py + ph - 4}Z" fill="var(--lamp)" opacity=".38"/>
        ${H.lighthouse(L.light, g, L.lamp)}

        <!-- crane: mast on the quay, jib from the ship to the shed -->
        <path d="M${L.mast - 22} ${g}V${L.jib}M${L.mast + 22} ${g}V${L.jib}" stroke="var(--orange)" stroke-width="10"/>
        <path d="${Array.from({ length:Math.floor((g - L.jib) / 44) }, (_, i) => `M${L.mast - 22} ${L.jib + i * 44}l44 44`).join('')}" stroke="var(--orange)" stroke-width="5" fill="none"/>
        <rect x="${L.jibFrom}" y="${L.jib - 18}" width="${L.shed + 90 - L.jibFrom}" height="18" rx="6" fill="var(--orange)" stroke="var(--ink)" stroke-width="4"/>
        <rect x="${L.mast - 30}" y="${L.jib - 52}" width="60" height="36" rx="8" fill="var(--cream)" stroke="var(--ink)" stroke-width="5"/>
      </g>

      <g class="ship">${H.ship()}<g transform="translate(40 -56)">${H.code('original')}</g></g>

      <g class="port">
        <g class="trolley">
          <path class="cable" d="M0 0V60" stroke="var(--cream)" stroke-width="4"/>
          <rect x="-26" y="-6" width="52" height="20" rx="6" fill="var(--ink)" stroke="var(--cream)" stroke-width="3"/>
          <g class="hook"><path d="M-30 14L0 0L30 14" fill="none" stroke="var(--cream)" stroke-width="5" stroke-linejoin="round"/>
            <g transform="translate(0 112)">${H.code('copy')}</g></g>
        </g>
        <g class="shed" transform="translate(${L.shed} ${g})">
          ${H.workshop()}
        </g>
        <g transform="translate(${L.hk} ${g + 4})">${H.hakkochi('hk', L.hkW)}</g>
        <g class="signs">${sign('s-push', L.signX[0], '<tspan class="t-push">push</tspan>')}
          <g class="s-deploy">${sign('s-push2', L.signX[0], 'deploy')}</g>
          ${sign('s-build', L.signX[1], 'build')}${sign('s-live', L.signX[2], 'live')}</g>
        <g class="plate">
          <rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="${ph / 2}" fill="var(--cream)" stroke="var(--ink)" stroke-width="5"/>
          ${addr('a-nf', 'my-site.netlify.app')}${addr('a-us', 'my-site-&lt;suffix&gt;.platform.localhost')}
        </g>
      </g>
      <text class="island" x="${L.island[0]}" y="${L.island[1]}" text-anchor="middle" font-size="${L.island[2]}" fill="var(--teal-light)" stroke="var(--sea)" stroke-width="16" paint-order="stroke">our version: one machine</text>
    </svg>`;
  };

  let heading, newTL, built = null;
  const root = () => document.querySelector('#s1');
  const draw = () => {
    const L = H.portrait() ? TALL : WIDE, host = root().querySelector('.art');
    host.innerHTML = art(L);   /* a fresh drawing every time: nothing of an earlier run can linger */
    built = L;
    return L;
  };

  const build = () => {
    const L = draw(), sc = root();
    const one = s => sc.querySelector(s), all = s => [...sc.querySelectorAll(s)];
    const tl = newTL();
    heading(tl, 's1');

    const port = all('.port'), ship = one('.ship'), trolley = one('.trolley'), hook = one('.hook'), cable = one('.cable');
    const copy = one('.copy'), hk = one('.hk'), svg = one('.hkr');
    const q = s => svg.querySelector(s);
    const origin = L.scaleAt.join(' ');

    /* the hook hangs `d` below the jib; the cable grows with it */
    const rope = { d:40 };
    const place = () => { gsap.set(hook, { y:rope.d }); cable.setAttribute('d', `M0 0V${rope.d}`); };
    const lower = (d, t, dur) => tl.to(rope, { d, duration:dur, ease:'power1.inOut', onUpdate:place }, t);

    const pickX = L.ship[0] + 40;
    const pickD = L.ship[1] - 56 - L.jib - 112;
    const dropD = L.ground - L.jib - 112;

    /* start picture */
    rope.d = 40; place();
    gsap.set(port, { scale:1, svgOrigin:origin });
    gsap.set(all('.ext'), { autoAlpha:1, x:0 });
    gsap.set(ship, { x:L.shipFrom, y:L.ship[1] });
    gsap.set(trolley, { x:L.mast + 80, y:L.jib });
    gsap.set(copy, { autoAlpha:0 });
    gsap.set(hk, { autoAlpha:0, x:L.shed - L.hk, y:0, scale:.5, svgOrigin:'0 0' });
    gsap.set([q('.r-jump'), q('.r-hand-r')], { x:0, y:0, scale:1 });
    gsap.set(q('.r-jump'), { svgOrigin:'120 218' });
    svg.dataset.mood = 'neutral';
    gsap.set(one('.beam'), { scaleX:0, svgOrigin:`${L.light} ${L.lamp}` });
    gsap.set(one('.lamp'), { fill:'#64748b' });
    gsap.set(one('.plate'), { autoAlpha:0, y:-16 });
    gsap.set(one('.a-nf'), { autoAlpha:1 });
    gsap.set(one('.a-us'), { autoAlpha:0 });
    gsap.set(one('.island'), { autoAlpha:0, y:14 });
    gsap.set(one('.s-push'), { opacity:1 });
    gsap.set(one('.s-deploy'), { autoAlpha:0 });
    gsap.set(all('.bits rect'), { scale:0, transformOrigin:'50% 50%' });
    gsap.set(one('.shed-in'), { rotation:0 });
    gsap.set(one('.gear'), { rotation:0, svgOrigin:'0 0' });
    gsap.set(one('.door'), { fill:'#0a1220' });
    gsap.set(sc.querySelector('.line'), { autoAlpha:0, y:14 });
    all('.sign').forEach(s => s.setAttribute('data-on', 'off'));

    const sign = (cls, state, t) => tl.set(one(cls), { attr:{ 'data-on':state } }, t);

    /* the ship comes in */
    tl.to(ship, { x:L.ship[0], duration:1.9, ease:'power2.out' }, .4);

    /* push: the crane takes a copy, the original stays on board */
    sign('.s-push', 'on', 2.4);
    tl.to(trolley, { x:pickX, duration:.8, ease:'power2.inOut' }, 2.4);
    lower(pickD, 3.2, .7);
    tl.set(copy, { autoAlpha:1 }, 3.95);
    lower(34, 4.1, .8);
    tl.to(trolley, { x:L.shed, duration:1.2, ease:'power2.inOut' }, 4.7);
    lower(dropD, 5.9, .7);
    tl.set(copy, { autoAlpha:0 }, 6.6);
    lower(34, 6.7, .5);
    sign('.s-push', 'done', 6.6);

    /* build: the workshop works, then a finished container steps out */
    sign('.s-build', 'on', 6.7);
    tl.to(one('.shed-in'), { keyframes:{ rotation:[0, -1.5, 1.5, -1.2, 1.2, -.6, 0] }, svgOrigin:'0 0', duration:1.3, ease:'none' }, 6.7)
      .to(one('.gear'), { rotation:360, duration:1.6, ease:'power1.inOut' }, 6.7)
      .to(one('.door'), { fill:'#ffd876', duration:.3 }, 6.7)
      .to(one('.door'), { fill:'#0a1220', duration:.4 }, 9)
      .to(all('.bits rect'), { scale:1, duration:.25, stagger:.15, ease:'back.out(3)' }, 6.8)
      .to(all('.bits rect'), { scale:0, duration:.2, stagger:.08 }, 7.8);
    sign('.s-build', 'done', 8);
    tl.set(hk, { autoAlpha:1 }, 8)
      .to(hk, { x:0, scale:1, duration:.9, ease:'power1.inOut' }, 8)
      .to(hk, { y:-90, duration:.45, ease:'power2.out' }, 8)
      .to(hk, { y:0, duration:.45, ease:'power2.in' }, 8.45)
      .to(q('.r-jump'), { scaleY:.88, scaleX:1.08, duration:.12, repeat:1, yoyo:true }, 8.9);

    /* live: the lighthouse shows the address */
    sign('.s-live', 'on', 9.1);
    tl.set(svg, { attr:{ 'data-mood':'happy' } }, 9.1)
      .to(one('.lamp'), { fill:'#ffd876', duration:.2 }, 9.1)
      .to(one('.beam'), { scaleX:1, duration:.6, ease:'power2.out' }, 9.25)
      .to(one('.plate'), { autoAlpha:1, y:0, duration:.45, ease:'back.out(2)' }, 9.7);
    sign('.s-live', 'done', 10.6);

    /* our version: the harbour is one island, and you ask for the deployment yourself */
    tl.set(svg, { attr:{ 'data-mood':'wow' } }, 11.4)
      .to(all('.ext'), { x:500, autoAlpha:0, duration:.8, ease:'power2.in' }, 11.4)
      .to(port, { scale:.9, duration:1.1, ease:'power2.inOut' }, 11.7)
      .to(one('.island'), { autoAlpha:1, y:0, duration:.5 }, 12.5)
      .to(one('.a-nf'), { autoAlpha:0, duration:.25 }, 12.8)
      .to(one('.a-us'), { autoAlpha:1, duration:.4 }, 13.05)
      .to(one('.s-push'), { opacity:0, duration:.25 }, 13.2)
      .to(one('.s-deploy'), { autoAlpha:1, duration:.35 }, 13.35);
    sign('.s-push2', 'on', 13.4);
    sign('.s-push2', 'done', 14.2);

    /* the ship leaves with the code as it was */
    tl.to(ship, { x:L.shipEnd, duration:1.4, ease:'power2.inOut' }, 14.2)
      .to(sc.querySelector('.line'), { autoAlpha:1, y:0, duration:.5 }, 14.8)
      .set(svg, { attr:{ 'data-mood':'happy' } }, 15.2)
      .to(q('.r-hand-r'), { y:-52, x:6, duration:.2, ease:'power2.out' }, 15.3)
      .to(q('.r-hand-r'), { keyframes:{ x:[6, 20, -6, 20, -6, 6] }, duration:.8, ease:'none' }, 15.5)
      .to(q('.r-hand-r'), { y:0, x:0, duration:.25 }, 16.3);
    return tl;
  };

  return {
    hold:20,
    init(api){ ({ heading, newTL } = api); },
    /* true when the other layout is needed */
    stale:() => built !== (H.portrait() ? TALL : WIDE),
    build
  };
})();
