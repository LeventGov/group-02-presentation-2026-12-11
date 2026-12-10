/* ═════════════ Slide 2: It has a face now ═════════════
   The harbour office has a big window (the dashboard) and a small terminal (the CLI), both wired to one API.
   Log lines are drawn as bars, so no made-up log text appears on screen. */
const Slide2 = (() => {
  'use strict';
  const H = Harbour;

  /* two layouts of the same scene; `screen` and `term` are [x, y, scale] */
  const WIDE = {
    box:[1600, 660], horizon:330, water:540, ground:470, quay:[70, 1560],
    office:[330, 100, 670], screen:[360, 132, 1], term:[1050, 205, 1], post:true,
    hk:195, hkW:200, light:1480, lamp:140,
    sign:[505, 60, 28], signs:[[430, 150], [600, 150], [840, 290]],
    cables:['M1000 440H1060V574', 'M1250 405V574'], api:[1000, 574, 420, 60, 30]
  };
  const TALL = {
    box:[900, 1300], horizon:520, water:900, ground:810, quay:[10, 890],
    office:[30, 320, 610], screen:[53, 372, .925], term:[198, 915, 1.4], post:false,
    hk:716, hkW:170, light:840, lamp:330,
    sign:[838, 66, 30], signs:[[140, 160], [320, 160], [570, 300]],
    cables:['M44 808V1262H232', 'M450 1195V1230'], api:[230, 1230, 440, 64, 34]
  };

  /* every character its own tspan, so it can be typed */
  const chars = (cls, text) => [...text].map(c => `<tspan class="${cls}">${c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === ' ' ? '&#160;' : c}</tspan>`).join('');

  const dashboard = () => `
    <rect class="glass" width="610" height="308" rx="12" fill="#050a12" stroke="var(--ink)" stroke-width="8"/>
    <g class="login">
      <text x="305" y="48" text-anchor="middle" font-size="28" fill="var(--cream)">dashboard</text>
      <rect x="155" y="74" width="300" height="46" rx="8" fill="none" stroke="var(--text-2)" stroke-width="3"/>
      <path d="M176 97h120" stroke="var(--text-2)" stroke-width="10" stroke-linecap="round"/>
      <rect x="155" y="138" width="300" height="46" rx="8" fill="none" stroke="var(--text-2)" stroke-width="3"/>
      <g fill="var(--cream)">${Array.from({ length:8 }, (_, i) => `<circle class="dot" cx="${184 + i * 30}" cy="161" r="8"/>`).join('')}</g>
      <g class="enter"><rect x="155" y="208" width="300" height="54" rx="8" fill="var(--teal)"/>
        <text x="305" y="244" text-anchor="middle" font-size="28" fill="var(--night)">log in</text></g>
    </g>
    <g class="project">
      <text x="30" y="58" font-size="34" fill="var(--cream)">my-site</text>
      <g class="chip"><rect x="262" y="24" width="124" height="48" rx="24" fill="var(--green)"/>
        <text x="324" y="57" text-anchor="middle" font-size="28" fill="var(--night)">live</text></g>
      <g class="button"><rect x="420" y="22" width="162" height="52" rx="8" fill="var(--teal)"/>
        <text x="501" y="58" text-anchor="middle" font-size="28" fill="var(--night)">Deploy</text></g>
      <path d="M30 96H580" stroke="var(--quay)" stroke-width="3"/>
      <g stroke="var(--text-2)" stroke-width="14" stroke-linecap="round">
        ${[310, 420, 250, 480, 360].map((w, i) => `<path class="log" d="M40 ${132 + i * 36}h${w}"/>`).join('')}
      </g>
      <g class="cursor"><path d="M0 0V34L9 26L16 42L24 38L17 23H29Z" fill="var(--cream)" stroke="var(--night)" stroke-width="3" stroke-linejoin="round"/></g>
    </g>`;

  const terminal = () => `
    <rect width="360" height="200" rx="10" fill="#050a12" stroke="var(--cream)" stroke-width="4"/>
    <path d="M2 36H358" stroke="var(--cream)" stroke-width="3"/>
    <text x="180" y="27" text-anchor="middle" font-size="20" fill="var(--cream)">terminal</text>
    <g font-size="21">
      <text x="18" y="66" fill="var(--teal-light)">${chars('k k1', '> login')}</text>
      <text x="18" y="94" fill="var(--teal-light)">${chars('k k2', '> projects')}</text>
      <g class="out" fill="var(--cream)">
        <text x="18" y="126">my-site</text>
        <text x="18" y="156">http://my-site-&lt;suffix&gt;</text>
        <text x="18" y="182">.platform.localhost</text>
      </g>
    </g>`;

  const art = L => {
    const [qa, qb] = L.quay, g = L.ground, [ox, oy, ow] = L.office, [sy, sh, sf] = L.sign, [ax, ay, aw, ah, af] = L.api;
    const place = ([x, y, k]) => `translate(${x} ${y}) scale(${k})`;
    const labels = [['s-login', 'log in'], ['s-deploy2', 'deploy'], ['s-log', 'follow the log']];
    return `<svg viewBox="0 0 ${L.box[0]} ${L.box[1]}" preserveAspectRatio="xMidYMid meet">
      ${H.backdrop(L.horizon, L.water)}
      ${H.ripples(L.water, L.box[0])}
      ${H.quay(qa, qb, g, L.water)}
      ${H.lighthouse(L.light, g, L.lamp, 'var(--lamp)')}

      <!-- harbour office around the big window -->
      <path d="M${ox - 22} ${oy}L${ox + ow / 2} ${oy - 62}L${ox + ow + 22} ${oy}Z" fill="var(--hull)" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/>
      <rect x="${ox}" y="${oy}" width="${ow}" height="${g - oy}" fill="#9aabc6" stroke="var(--ink)" stroke-width="6"/>
      <g transform="${place(L.screen)}">${dashboard()}</g>

      ${L.post ? `<path d="M${L.term[0] + 180} ${L.term[1] + 200}V${g}" stroke="var(--quay-top)" stroke-width="18"/>` : ''}
      <g class="wires" fill="none" stroke="var(--teal-light)" stroke-width="7" stroke-linejoin="round">
        ${L.cables.map(d => `<path class="wire" pathLength="1" stroke-dasharray="1 1" d="${d}"/>`).join('')}
      </g>
      <g class="term" transform="${place(L.term)}">${terminal()}</g>

      <g transform="translate(${L.hk} ${g + 4})">${H.hakkochi('hk', L.hkW)}</g>
      ${labels.map(([cls, text], i) => H.sign(cls, L.signs[i][0], sy, L.signs[i][1], sh, sf, text)).join('')}
      <g class="api">
        <rect x="${ax}" y="${ay}" width="${aw}" height="${ah}" rx="${ah / 2}" fill="var(--night)" stroke="var(--teal-light)" stroke-width="5"/>
        <text x="${ax + aw / 2}" y="${ay + ah / 2 + af * .35}" text-anchor="middle" font-size="${af}" fill="var(--teal-light)">one API behind both</text>
      </g>
    </svg>`;
  };

  let heading, newTL, built = null;
  const root = () => document.querySelector('#s2');

  const build = () => {
    const L = H.portrait() ? TALL : WIDE, sc = root();
    sc.querySelector('.art').innerHTML = art(L);   /* a fresh drawing every time */
    built = L;
    const one = s => sc.querySelector(s), all = s => [...sc.querySelectorAll(s)];
    const tl = newTL();
    heading(tl, 's2');

    const svg = one('.hkr'), jump = svg.querySelector('.r-jump');
    gsap.set(jump, { svgOrigin:'120 218' });
    gsap.set([one('.login'), one('.project'), one('.chip'), one('.out'), one('.api')], { autoAlpha:0 });
    gsap.set(all('.dot'), { autoAlpha:0 });
    gsap.set(all('.k'), { opacity:0 });
    gsap.set(all('.log'), { autoAlpha:0, scaleX:0, transformOrigin:'0% 50%' });
    gsap.set(all('.wire'), { strokeDashoffset:1, autoAlpha:0 });
    gsap.set(one('.term'), { opacity:.35 });
    gsap.set(one('.cursor'), { x:380, y:260 });
    all('.sign').forEach(s => s.setAttribute('data-on', 'off'));
    const sign = (cls, state, t) => tl.set(one(cls), { attr:{ 'data-on':state } }, t);

    /* log in */
    sign('.s-login', 'on', 1.2);
    tl.to(one('.glass'), { fill:'#0a1220', duration:.4 }, 1.2)
      .to(one('.login'), { autoAlpha:1, duration:.4 }, 1.3)
      .to(all('.dot'), { autoAlpha:1, duration:.05, stagger:.15 }, 1.9)
      .to(one('.enter'), { scale:.94, transformOrigin:'50% 50%', duration:.15, repeat:1, yoyo:true }, 3.3)
      .to(one('.login'), { autoAlpha:0, duration:.3 }, 3.7)
      .to(one('.project'), { autoAlpha:1, duration:.4 }, 4);
    sign('.s-login', 'done', 3.7);

    /* deploy */
    sign('.s-deploy2', 'on', 4.4);
    tl.to(one('.cursor'), { x:505, y:46, duration:.9, ease:'power2.inOut' }, 4.4)
      .to(one('.button'), { scale:.9, transformOrigin:'50% 50%', duration:.15, repeat:1, yoyo:true }, 5.4);
    sign('.s-deploy2', 'done', 5.7);

    /* follow the log until the version is live */
    sign('.s-log', 'on', 5.8);
    tl.to(one('.cursor'), { autoAlpha:0, duration:.3 }, 5.8)
      .to(all('.log'), { autoAlpha:1, scaleX:1, duration:.4, stagger:.45, ease:'none' }, 5.9)
      .to(one('.chip'), { autoAlpha:1, duration:.3 }, 8.3);
    sign('.s-log', 'done', 8.3);
    tl.set(svg, { attr:{ 'data-mood':'happy' } }, 8.4)
      .to(jump, { y:-55, duration:.35, ease:'power2.out' }, 8.4)
      .to(jump, { y:0, duration:.35, ease:'power2.in' }, 8.75)
      .to(jump, { scaleY:.88, scaleX:1.08, duration:.12, repeat:1, yoyo:true }, 9.1);

    /* the same platform from the terminal */
    tl.to(one('.term'), { opacity:1, duration:.4 }, 9.6)
      .to(all('.k1'), { opacity:1, duration:.01, stagger:.08 }, 10)
      .to(all('.k2'), { opacity:1, duration:.01, stagger:.08 }, 11)
      .to(one('.out'), { autoAlpha:1, duration:.4 }, 12.1);

    /* one API behind both */
    tl.set(all('.wire'), { autoAlpha:1 }, 13)
      .to(all('.wire'), { strokeDashoffset:0, duration:.8, ease:'power1.inOut' }, 13)
      .to(one('.api'), { autoAlpha:1, duration:.4 }, 13.7);
    return tl;
  };

  return {
    hold:17,
    init(api){ ({ heading, newTL } = api); },
    stale:() => built !== (H.portrait() ? TALL : WIDE),
    build
  };
})();
