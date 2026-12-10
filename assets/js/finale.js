/* ═════════════ The last slide ═════════════
   On the deck of the black ship: Hakkochi, a pirate with an eyepatch and a wooden leg, dances in with a jar
   of dirt. Then a parrot flies in, lands on the shoulder, and everything stands still. */
const Finale = (() => {
  'use strict';
  const H = Harbour;
  const DECK = 560, W = 330, K = W / 260;
  const AT = { x:800, y:DECK - 26 * K };                       /* where the figure's own ground point goes */
  const PERCH = { x:AT.x + (46 - 120) * K, y:AT.y + (72 - 218) * K };

  const skull = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">
    <path d="M-30 8L30 34M30 8L-30 34" stroke="var(--cream)" stroke-width="8" stroke-linecap="round"/>
    <path d="M-20 4C-30 -34 30 -34 20 4L12 8V18H-12V8Z" fill="var(--cream)"/>
    <circle cx="-8" cy="-8" r="6" fill="var(--sail)"/><circle cx="8" cy="-8" r="6" fill="var(--sail)"/></g>`;
  const sail = (x, top, w, h) => `<path d="M${x} -40V${DECK}" stroke="var(--leather)" stroke-width="20" stroke-linecap="round"/>
    <path d="M${x - w} ${top}H${x + w}Q${x + w - 34} ${top + h / 2} ${x + w - 4} ${top + h}L${x + w * .55} ${top + h - 22}L${x + w * .3} ${top + h + 6}L${x} ${top + h - 18}L${x - w * .35} ${top + h + 8}L${x - w * .6} ${top + h - 20}L${x - w + 4} ${top + h}Q${x - w + 34} ${top + h / 2} ${x - w} ${top}Z" fill="var(--sail)" stroke="var(--quay-top)" stroke-width="6" stroke-linejoin="round"/>
    <path d="M${x - w - 20} ${top}H${x + w + 20}" stroke="var(--leather)" stroke-width="14" stroke-linecap="round"/>`;

  /* a peg for the right leg and a booted left one, drawn over the fixed figure */
  const LEGS = `
    <path d="M80 200H104V232H108Q116 232 116 244H74V232H80Z" fill="var(--night)" stroke="var(--cream)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M136 200H162L158 212H154L151 244H146L144 212H140Z" fill="var(--leather)" stroke="var(--cream)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M138 206H160" stroke="var(--lamp)" stroke-width="5"/>`;
  /* the jar of dirt, held up in the right hand */
  const JAR = `<g class="jar">
    <path d="M214 72H250Q262 80 262 92V124Q262 134 252 134H212Q202 134 202 124V92Q202 80 214 72Z" fill="#cdeef0" fill-opacity=".45" stroke="var(--cream)" stroke-width="4" stroke-linejoin="round"/>
    <path d="M205 102Q218 92 230 100T259 98V124Q259 131 252 131H212Q205 131 205 124Z" fill="#8a5a33"/>
    <circle cx="219" cy="115" r="3" fill="var(--night)"/><circle cx="240" cy="108" r="2.5" fill="var(--night)"/><circle cx="247" cy="122" r="3" fill="var(--night)"/>
    <rect x="212" y="60" width="40" height="14" rx="4" fill="var(--leather)" stroke="var(--cream)" stroke-width="3"/>
    <circle cx="228" cy="134" r="11" fill="var(--cream)" stroke="var(--night)" stroke-width="4"/></g>`;
  const captain = () => H.pirate('hk-end', W).replace(/<\/g>\s*<\/g>\s*<\/svg>/, `${LEGS}${JAR}</g></g></svg>`);

  /* the parrot; (0,0) is between its feet, looking right */
  const parrot = () => `<g class="parrot">
    <path d="M-30 -34Q-62 6 -66 52L-48 40L-42 56Q-30 6 -12 -18Z" fill="#2f7fd1" stroke="var(--night)" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-8 -6V6M10 -6V6" stroke="var(--lamp)" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="-4" cy="-38" rx="28" ry="38" transform="rotate(24 -4 -38)" fill="#e2483d" stroke="var(--night)" stroke-width="4"/>
    <circle cx="12" cy="-80" r="26" fill="#e2483d" stroke="var(--night)" stroke-width="4"/>
    <circle cx="19" cy="-84" r="11" fill="var(--cream)"/><circle cx="21" cy="-84" r="5" fill="var(--night)"/>
    <path d="M33 -92Q64 -88 52 -62Q50 -74 36 -72Z" fill="var(--lamp)" stroke="var(--night)" stroke-width="4" stroke-linejoin="round"/>
    <path class="folded" d="M-4 -58Q22 -36 -10 -10Q-30 -2 -42 10Q-36 -40 -4 -58Z" fill="#35a85a" stroke="var(--night)" stroke-width="4" stroke-linejoin="round"/>
    <path class="wing" d="M4 -50Q-30 -118 -96 -112Q-70 -96 -80 -84Q-54 -80 -62 -66Q-34 -66 -14 -30Z" fill="#35a85a" stroke="var(--night)" stroke-width="4" stroke-linejoin="round"/>
  </g>`;

  const art = () => {
    let stars = '', planks = '', rail = '';
    for (let k = 0; k < 34; k++) stars += `<circle cx="${(k * 197) % 1600}" cy="${(k * 71) % 300}" r="${2 + k % 3}" fill="var(--cream)" opacity=".6"/>`;
    for (let y = DECK + 26; y < DECK + 200; y += 30) planks += `M-2000 ${y}H4000`;
    for (let x = -400; x <= 2000; x += 80) rail += `M${x} 462V${DECK}`;
    built = H.portrait();
    return `<svg viewBox="${built ? '520 150 560 520' : '0 0 1600 640'}" preserveAspectRatio="xMidYMid meet">
    ${stars}
    <circle cx="1470" cy="120" r="58" fill="var(--cream)"/><circle cx="1446" cy="104" r="52" fill="var(--night)" opacity=".18"/>
    <rect x="-2000" y="420" width="6000" height="${DECK - 420}" fill="var(--sea)"/>
    ${H.ripples(420, 1600)}
    ${sail(360, 70, 170, 230)}${sail(1190, 40, 220, 290)}${skull(1190, 170, 2.3)}
    <path d="M360 0L40 462M360 0L640 462M1190 0L920 462M1190 0L1520 462" stroke="var(--quay-top)" stroke-width="4" fill="none" opacity=".7"/>
    <path d="${rail}" stroke="var(--leather)" stroke-width="16"/>
    <path d="M-2000 462H4000" stroke="var(--leather)" stroke-width="22"/>
    <rect x="-2000" y="${DECK}" width="6000" height="1400" fill="#4a2f1c"/>
    <path d="${planks}" stroke="var(--night)" stroke-width="4" opacity=".55"/>
    <path d="M-2000 ${DECK}H4000" stroke="var(--leather)" stroke-width="10"/>
    <g transform="translate(1030 ${DECK + 6})"><path d="M-46 -108H46Q68 -54 46 0H-46Q-68 -54 -46 -108Z" fill="var(--leather)" stroke="var(--night)" stroke-width="6"/>
      <path d="M-55 -84H55M-55 -24H55" stroke="var(--night)" stroke-width="8"/><text y="-44" text-anchor="middle" font-size="34" fill="var(--cream)">rum</text></g>
    <g transform="translate(800 ${DECK + 52})"><rect x="-132" y="-26" width="264" height="52" rx="10" fill="var(--night)" stroke="var(--lamp)" stroke-width="4"/>
      <text y="10" text-anchor="middle" font-size="28" fill="var(--lamp)">The Black Pearl</text></g>
    <g transform="translate(${AT.x} ${AT.y})"><g class="dance">${captain()}</g></g>
    <g class="bird">${parrot()}</g>
  </svg>`;
  };

  let heading, newTL, built;
  const build = () => {
    const sc = document.querySelector('#finale');
    sc.querySelector('.art').innerHTML = art();
    const one = s => sc.querySelector(s);
    const tl = newTL();
    heading(tl, 'finale');
    const rig = one('.hk-end .hkr'), jump = rig.querySelector('.r-jump');
    rig.dataset.mood = 'neutral';
    gsap.set(jump, { svgOrigin:'120 244' });

    const bird = one('.bird'), wing = one('.wing'), folded = one('.folded');
    const p = { x:-160, y:90 };
    const place = () => bird.setAttribute('transform', `translate(${p.x} ${p.y})`);
    place();
    gsap.set(wing, { svgOrigin:'-4 -42' });
    gsap.set(folded, { autoAlpha:0 });
    const mood = (value, t) => tl.set(rig, { attr:{ 'data-mood':value } }, t);

    /* 1 Hakkochi dances in from the right, hopping and swaying, shaking the jar */
    const dance = one('.dance'), jar = one('.jar');
    gsap.set(dance, { x:built ? 520 : 1000, autoAlpha:0, svgOrigin:'0 33' });
    gsap.set(jar, { svgOrigin:'230 134' });
    mood('happy', .8);
    tl.set(dance, { autoAlpha:1 }, 1)
      .to(dance, { x:0, duration:3.6, ease:'none' }, 1)
      .to(dance, { y:-46, duration:.3, ease:'sine.out', repeat:11, yoyo:true }, 1)
      .fromTo(dance, { rotation:-10 }, { rotation:10, duration:.6, ease:'sine.inOut', repeat:5, yoyo:true, immediateRender:false }, 1)
      .fromTo(jar, { rotation:-16 }, { rotation:16, duration:.3, ease:'sine.inOut', repeat:11, yoyo:true, immediateRender:false }, 1)
      .to([dance, jar], { rotation:0, duration:.35 }, 4.6);
    mood('neutral', 4.8);

    /* 2 the parrot comes in flapping, dips, climbs and settles on the shoulder */
    tl.to(p, { x:PERCH.x, duration:3.4, ease:'power1.out', onUpdate:place }, 5)
      .to(p, { y:340, duration:1.3, ease:'sine.inOut', onUpdate:place }, 5)
      .to(p, { y:PERCH.y - 90, duration:1.3, ease:'sine.inOut', onUpdate:place }, 6.3)
      .to(p, { y:PERCH.y, duration:.8, ease:'power2.in', onUpdate:place }, 7.6)
      .fromTo(wing, { scaleY:1 }, { scaleY:-.55, duration:.17, ease:'sine.inOut', repeat:19, yoyo:true }, 5);
    mood('wow', 7);
    tl.set(wing, { autoAlpha:0 }, 8.4).set(folded, { autoAlpha:1 }, 8.4)
      .to(jump, { scaleY:.95, duration:.14, repeat:1, yoyo:true }, 8.4);
    mood('happy', 8.6);
    return tl;
  };

  return { hold:14, init(api){ ({ heading, newTL } = api); }, stale:() => built !== H.portrait(), build };
})();
