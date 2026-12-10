/* ═════════════ Bachelor thesis: Season (crash recovery) ═════════════
   Beat 1: the gantry carries a container along the pipeline, "just build → just deploy". Beat 2: the power cuts
   out at copy and both "just" are struck through. Then three cards, each with its own small picture. */
const BapSeason = (() => {
  'use strict';
  const H = Harbour;
  const G = 250;   /* the dock */

  const crate = (x, y, w, h, fill = 'var(--teal)') => `<g transform="translate(${x} ${y})">
    <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="7" fill="${fill}" stroke="var(--ink)" stroke-width="4"/>
    <path d="M${-w / 4} ${-h + 9}V-9M0 ${-h + 9}V-9M${w / 4} ${-h + 9}V-9" stroke="var(--ink)" stroke-width="4" stroke-linecap="round" opacity=".4"/></g>`;
  const stage = (x, label) => `<g transform="translate(${x} ${G + 22})">
    <rect x="-70" y="-20" width="140" height="40" rx="8" fill="var(--night)"/>
    <text y="8" text-anchor="middle" font-size="24" fill="var(--cream)">${label}</text></g>`;

  const art = () => `<svg viewBox="0 -44 1600 372" preserveAspectRatio="xMidYMid meet">
    ${H.backdrop(170, 290)}
    ${H.ripples(290, 1600)}
    ${H.quay(60, 1540, G, 290)}
    <g transform="translate(1340 ${G + 12}) scale(.8)">${H.ship()}</g>
    <g stroke="var(--quay-top)" stroke-width="12" stroke-linecap="round" fill="none">
      <path d="M250 ${G}L270 50L290 ${G}M1090 ${G}L1110 50L1130 ${G}M250 50H1160"/></g>
    ${stage(390, 'clone')}${stage(620, 'build')}${stage(850, 'copy')}${stage(1340, 'go-live')}
    <path class="cable" stroke="var(--cream)" stroke-width="5" fill="none"/>
    <g class="load"><g class="hk-load">${H.hakkochi('hk', 130)}</g></g>
    <path class="bolt" d="M990 56L944 130H976L952 196L1028 100H990L1018 56Z" fill="var(--lamp)" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/>
    <g>
      <rect x="460" y="-36" width="480" height="48" rx="10" fill="var(--night)"/>
      <text x="700" y="-2" text-anchor="middle" font-size="30" fill="var(--cream)" xml:space="preserve">just build → just deploy</text>
      <path class="strike" d="M483 -12H555" stroke="var(--orange)" stroke-width="7" stroke-linecap="round"/>
      <path class="strike" d="M717 -12H789" stroke="var(--orange)" stroke-width="7" stroke-linecap="round"/>
    </g>
  </svg>`;

  /* the small pictures above the three cards */
  const frame = inner => `<svg viewBox="0 0 320 120"><path d="M16 108H304" stroke="var(--quay-top)" stroke-width="8" stroke-linecap="round"/>${inner}</svg>`;
  const pics = [
    () => frame(`<g transform="rotate(-10 70 104)">${crate(70, 104, 84, 54)}</g>
      <path d="M126 98c22 -52 40 22 20 4s18 -52 38 -18s-34 34 -10 18s32 -2 36 -2" fill="none" stroke="var(--orange)" stroke-width="5" stroke-linecap="round"/>
      ${crate(256, 104, 70, 42, '#a9834f')}<path d="M222 62l-18 -22M290 62l16 -24" stroke="#a9834f" stroke-width="8" stroke-linecap="round"/>`),
    () => frame(`<g class="ghost" opacity=".45">${crate(66, 74, 90, 52, 'var(--text-2)')}</g>
      <text x="66" y="57" text-anchor="middle" font-size="28" fill="var(--cream)">1</text>
      <path d="M160 22V104" stroke="var(--orange)" stroke-width="14" stroke-linecap="round"/>
      ${crate(244, 104, 90, 52)}<text x="244" y="87" text-anchor="middle" font-size="28" fill="var(--cream)">2</text>`),
    () => frame(`<g class="smoke" fill="none" stroke="var(--text-2)" stroke-width="5" stroke-linecap="round">
        <path d="M44 50q-11 -11 0 -21q11 -10 0 -21M122 50q-11 -11 0 -21q11 -10 0 -21M200 50q-11 -11 0 -21q11 -10 0 -21"/></g>
      ${crate(44, 104, 64, 46)}${crate(122, 104, 64, 46)}${crate(200, 104, 64, 46)}
      <rect x="248" y="14" width="68" height="46" rx="6" fill="var(--cream)"/>
      <text x="282" y="47" text-anchor="middle" font-size="28" fill="var(--ink)">2/2</text>`)
  ];

  let heading, newTL;
  const root = () => document.querySelector('#bap-season');

  const build = () => {
    const sc = root();
    sc.querySelector('.art').innerHTML = art();
    const one = s => sc.querySelector(s), all = s => [...sc.querySelectorAll(s)];
    all('.pic').forEach((p, i) => { p.innerHTML = pics[i](); });
    const tl = newTL();
    heading(tl, 'bap-season');

    const load = one('.load'), cable = one('.cable'), at = { x:390 };
    const place = () => {
      load.setAttribute('transform', `translate(${at.x} 214)`);
      cable.setAttribute('d', `M${at.x} 50V114`);
    };
    place();

    const rig = one('.hk .hkr');
    rig.dataset.mood = 'happy';
    const cards = all('.cards li'), note = one('.strip');
    gsap.set([one('.bolt'), ...all('.strike'), ...cards, note], { autoAlpha:0 });

    tl.to(at, { x:850, duration:2.4, ease:'power1.inOut', onUpdate:place }, 1.2)
      .to(one('.bolt'), { autoAlpha:1, duration:.08, repeat:4, yoyo:true }, 3.6)
      .set(rig, { attr:{ 'data-mood':'wow' } }, 3.6)
      .to(all('.strike'), { autoAlpha:1, duration:.25, stagger:.2 }, 4.1);
    cards.forEach((card, i) => tl.fromTo(card, { y:14, autoAlpha:0 }, { y:0, autoAlpha:1, duration:.45 }, 5.2 + i * 1.5));
    tl.to(one('.ghost'), { opacity:.15, duration:.18, repeat:5, yoyo:true }, 7.2)
      .fromTo(one('.smoke'), { y:10, autoAlpha:0 }, { y:0, autoAlpha:1, duration:.7 }, 8.7)
      .to(note, { autoAlpha:1, duration:.5 }, 9.6);
    return tl;
  };

  return {
    hold:18,
    init(api){ ({ heading, newTL } = api); },
    stale:() => false,
    build
  };
})();
