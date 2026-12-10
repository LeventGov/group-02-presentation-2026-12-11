/* ═════════════ Bachelor thesis: Jonas (build isolation) ═════════════
   The quay in cross-section is the shared kernel. The same untrusted build four times: runc as it is today,
   then rootless Docker, gVisor and a Firecracker microVM, which are still to test. */
const BapJonas = (() => {
  'use strict';
  const H = Harbour;
  const TOP = 360, SEA = 440;

  const tag = (x, y, w, label, fill, ink = 'var(--ink)', font = 23) => `<g transform="translate(${x} ${y})">
    <rect x="${-w / 2}" y="-19" width="${w}" height="38" rx="9" fill="${fill}"/>
    <text y="${font * .35}" text-anchor="middle" font-size="${font}" fill="${ink}">${label}</text></g>`;
  const box = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="var(--night)" stroke="var(--cream)" stroke-width="6"/>`;
  const word = (x, y, label, size = 24) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="var(--cream)">${label}</text>`;
  /* a stopwatch; the cost is not measured yet, so every one gets the same sweep and a question mark */
  const watch = x => `<g class="watch" transform="translate(${x} 52)">
    <rect x="-6" y="-42" width="12" height="11" rx="3" fill="var(--cream)"/>
    <circle r="30" fill="var(--night)" stroke="var(--cream)" stroke-width="5"/>
    <circle class="sweep" r="13" fill="none" stroke="var(--lamp)" stroke-width="26" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90)"/>
    <text y="62" text-anchor="middle" font-size="22" fill="var(--cream)">build time +?</text></g>`;

  const FLAGS = ['--cap-drop ALL', 'no-new-privileges', '--pids-limit 256', '--memory 1g', 'no docker.sock'];

  const art = () => `<svg viewBox="0 0 1600 560" preserveAspectRatio="xMidYMid meet">
    <rect x="-2000" y="250" width="6000" height="${SEA - 250}" fill="var(--sky-low)"/>
    <rect x="-2000" y="${SEA}" width="6000" height="1400" fill="var(--sea)"/>
    <circle cx="1566" cy="244" r="36" fill="var(--lamp)"/>
    ${H.ripples(SEA, 1600)}
    <rect x="-600" y="${TOP}" width="1750" height="196" rx="22" fill="var(--quay)"/>
    <rect x="-600" y="${TOP}" width="1750" height="16" rx="8" fill="var(--quay-top)"/>

    ${box(40, 128, 440, 232)}
    <g transform="translate(136 ${TOP - 4})">${H.pirate('hk-pirate', 158)}</g>
    <rect x="236" y="140" width="232" height="210" rx="8" fill="var(--hull)" stroke="var(--cream)" stroke-width="4"/>
    <path class="bar" d="M176 268L240 236q14 -6 12 10" fill="none" stroke="var(--cream)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    ${FLAGS.map((f, i) => `<g class="flag">${tag(352, 164 + i * 40.5, 218, f, 'var(--green)', 'var(--ink)', 20)}</g>`).join('')}
    ${tag(130, 162, 130, 'runc', 'var(--cream)')}

    <g class="rootless">${box(520, 190, 250, 170)}${word(645, 255, 'build')}
      ${tag(645, 318, 220, 'daemon not root', 'var(--lamp)', 'var(--ink)', 19)}</g>
    <g class="rootless">${tag(645, 164, 224, 'rootless Docker', 'var(--lamp)', 'var(--ink)', 22)}</g>

    <g class="gvisor">${box(820, 190, 280, 170)}${word(960, 242, 'build')}
      <rect x="834" y="276" width="252" height="70" rx="8" fill="var(--lamp)"/>
      <text x="960" y="306" text-anchor="middle" font-size="21" fill="var(--ink)">own kernel</text>
      <text x="960" y="332" text-anchor="middle" font-size="21" fill="var(--ink)">in user space</text></g>
    <g class="gvisor">${tag(960, 164, 224, 'gVisor (runsc)', 'var(--lamp)', 'var(--ink)', 22)}</g>

    <g class="vm">
      <path d="M1200 430H1500L1472 486H1228Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/>
      ${box(1225, 190, 250, 240)}${word(1350, 262, 'build')}
      <rect x="1237" y="352" width="226" height="66" rx="8" fill="var(--lamp)"/>
      <text x="1350" y="393" text-anchor="middle" font-size="23" fill="var(--ink)">own kernel</text></g>
    <g class="vm-name">${tag(1350, 164, 290, 'Firecracker microVM', 'var(--lamp)', 'var(--ink)', 22)}</g>

    ${watch(645)}${watch(960)}${watch(1350)}
    <text x="50" y="500" font-size="34" fill="var(--cream)">shared kernel</text>
    <path class="crack" pathLength="100" d="M250 378l-10 30 18 24 -8 32M258 432L380 450 450 422 560 446 645 378M560 446L720 418 840 450 940 420 960 378" fill="none" stroke="var(--night)" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="100" stroke-dashoffset="100"/>
    <g class="reach">${tag(640, 506, 470, 'one kernel bug reaches every build', '#9aa8c0', 'var(--ink)', 21)}</g>
  </svg>`;

  let heading, newTL;
  const build = () => {
    const sc = document.querySelector('#bap-jonas');
    sc.querySelector('.art').innerHTML = art();
    const one = s => sc.querySelector(s), all = s => [...sc.querySelectorAll(s)];
    const tl = newTL();
    heading(tl, 'bap-jonas');
    const rig = one('.hk-pirate .hkr');
    rig.dataset.mood = 'neutral';
    gsap.set(rig.querySelector('.r-jump'), { svgOrigin:'120 218' });

    const note = one('.strip');
    gsap.set(note, { autoAlpha:0 });
    gsap.set(all('.flag,.reach,.rootless,.gvisor,.vm,.vm-name,.watch'), { autoAlpha:0 });
    const mood = (value, t) => tl.set(rig, { attr:{ 'data-mood':value } }, t);
    const show = (el, t) => tl.to(el, { autoAlpha:1, duration:.3 }, t);

    /* 1 the pirate pushes; each setting that holds today appears on the door */
    mood('focus', 1.3);
    tl.to(one('.bar'), { x:10, duration:.2, repeat:11, yoyo:true }, 1.5);
    tl.to(all('.flag'), { autoAlpha:1, duration:.25, stagger:.45 }, 1.7);
    /* 2 the way round the door goes through the quay */
    mood('happy', 4.4);
    tl.to(one('.crack'), { strokeDashoffset:0, duration:1.5, ease:'power1.inOut' }, 4.4);
    show(one('.reach'), 5.8);
    /* 3 the three stronger layers, one at a time, each with its unknown cost */
    mood('focus', 6.8);
    const watches = all('.watch');
    const price = (i, t) => {
      show(watches[i], t);
      tl.to(watches[i].querySelector('.sweep'), { attr:{ 'stroke-dasharray':'40 100' }, duration:.6 }, t + .2);
    };
    tl.fromTo(all('.rootless'), { autoAlpha:0, y:-24 }, { autoAlpha:1, y:0, duration:.5, immediateRender:false }, 6.8);
    price(0, 7.3);
    tl.fromTo(all('.gvisor'), { autoAlpha:0, y:-24 }, { autoAlpha:1, y:0, duration:.5, immediateRender:false }, 8.2);
    price(1, 8.7);
    tl.fromTo(one('.vm'), { autoAlpha:0, x:-240 }, { autoAlpha:1, x:0, duration:1.2, ease:'power2.out', immediateRender:false }, 9.6);
    show(one('.vm-name'), 10.6);
    price(2, 10.9);
    mood('wow', 9.8);
    show(note, 11.9);
    return tl;
  };

  return { hold:22, init(api){ ({ heading, newTL } = api); }, stale:() => false, build };
})();
