/* ═════════════ The harbour: drawing parts shared by the slides ═════════════
   Every part is an SVG string in its own coordinates; a slide places it. Colours come from style.css. */
const Harbour = (() => {
  'use strict';
  const portrait = () => matchMedia('(max-aspect-ratio:1/1)').matches;

  /* sky band and sea, far past the edges so they fill the whole slide */
  const backdrop = (horizon, water) => `
    <rect x="-2000" y="${horizon}" width="6000" height="${water - horizon}" fill="var(--sky-low)"/>
    <rect x="-2000" y="${water}" width="6000" height="1400" fill="var(--sea)"/>`;
  const ripples = (water, width) => {
    let d = '';
    for (let k = 0; k < 16; k++) d += `M${(k * 233) % width} ${water + 22 + (k % 4) * 24}h${34 + (k % 3) * 18}`;
    return `<path d="${d}" stroke="var(--sea-line)" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  };

  /* your repo as an editor window with lines of code; (0,0) is the middle of its bottom edge */
  const code = cls => `<g class="${cls}">
    <rect x="-70" y="-100" width="140" height="100" rx="9" fill="var(--night)" stroke="var(--cream)" stroke-width="4"/>
    <path d="M-68 -72H68" stroke="var(--cream)" stroke-width="3"/>
    <text x="0" y="-79" text-anchor="middle" font-size="17" fill="var(--cream)">your repo</text>
    <g stroke-width="7" stroke-linecap="round" fill="none">
      <path d="M-52 -55h26M-30 -23h18" stroke="var(--orange)"/>
      <path d="M-14 -55h46M-36 -39h34" stroke="var(--teal-light)"/>
      <path d="M12 -39h30M-52 -9h20M0 -23h40" stroke="var(--green)"/>
    </g></g>`;

  /* ship seen from the side; (0,0) is the middle of the waterline */
  const ship = () => `
    <path d="M-190 -56H200L162 18H-158Z" fill="var(--hull)" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/>
    <path d="M-174 -30H182" stroke="var(--cream)" stroke-width="7"/>
    <rect x="-176" y="-132" width="84" height="76" rx="8" fill="var(--cream)" stroke="var(--ink)" stroke-width="5"/>
    <rect x="-162" y="-118" width="22" height="20" rx="4" fill="var(--sky-low)"/><rect x="-130" y="-118" width="22" height="20" rx="4" fill="var(--sky-low)"/>
    <rect x="-150" y="-164" width="26" height="32" fill="var(--ink)"/>`;

  /* Hakkochi is the container: the fixed drawing, nothing added.
     (0,0) is the ground between the feet; w is the width of the drawing. */
  const hakkochi = (cls, w) => {
    const k = w / 260;
    return `<g class="${cls}">${HAKKOCHI_SVG.replace('<svg ', `<svg x="${-130 * k}" y="${-218 * k}" width="${w}" height="${240 * k}" overflow="visible" `)}</g>`;
  };

  /* Hakkochi with a captain's cap, drawn over the fixed figure inside its moving body */
  const CAP = `
    <path d="M60 66C46 22 84 14 120 14S194 22 180 66Z" fill="var(--cream)" stroke="var(--night)" stroke-width="5" stroke-linejoin="round"/>
    <rect x="62" y="50" width="116" height="20" rx="6" fill="var(--night)"/>
    <path d="M70 70Q120 90 170 70" fill="none" stroke="var(--night)" stroke-width="11" stroke-linecap="round"/>
    <circle cx="120" cy="52" r="12" fill="var(--lamp)" stroke="var(--night)" stroke-width="4"/>`;
  const captain = (cls, w) => hakkochi(cls, w).replace(/<\/g>\s*<\/g>\s*<\/svg>/, `${CAP}</g></g></svg>`);

  /* the pirate outfit, drawn on top of the fixed figure in its own coordinates, inside its moving body so it grows along */
  const PIRATE = `
    <path d="M92 100L152 128" stroke="var(--night)" stroke-width="5"/>
    <circle cx="134" cy="118" r="14" fill="var(--night)" stroke="var(--cream)" stroke-width="3"/>
    <path d="M46 74C58 54 76 52 80 50C80 6 160 6 160 50C164 52 182 54 194 74C150 58 90 58 46 74Z" fill="var(--night)" stroke="var(--cream)" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="120" cy="33" r="9" fill="var(--cream)"/>
    <path d="M104 44L136 56M136 44L104 56" stroke="var(--cream)" stroke-width="5" stroke-linecap="round"/>`;
  const pirate = (cls, w) => hakkochi(cls, w).replace(/<\/g>\s*<\/g>\s*<\/svg>/, `${PIRATE}</g></g></svg>`);

  /* a stretch of quay from x = a to x = b, with its top at `ground` */
  const quay = (a, b, ground, water) => `
    <rect x="${a}" y="${ground}" width="${b - a}" height="${water - ground + 24}" rx="22" fill="var(--quay)"/>
    <rect x="${a}" y="${ground}" width="${b - a}" height="16" rx="8" fill="var(--quay-top)"/>`;

  /* lighthouse standing on the ground at x, with its lamp at height `lamp` */
  const lighthouse = (x, ground, lamp, light = 'var(--quay-top)') => `
    <path d="M${x - 46} ${ground}L${x - 26} ${lamp + 28}H${x + 26}L${x + 46} ${ground}Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/>
    <path d="M${x - 34} ${ground - 90}H${x + 34}M${x - 30} ${ground - 180}H${x + 30}" stroke="var(--hull)" stroke-width="26"/>
    <rect x="${x - 36}" y="${lamp + 18}" width="72" height="12" rx="4" fill="var(--ink)"/>
    <rect class="lamp" x="${x - 24}" y="${lamp - 22}" width="48" height="40" rx="6" fill="${light}" stroke="var(--ink)" stroke-width="5"/>
    <path d="M${x - 30} ${lamp - 22}L${x} ${lamp - 50}L${x + 30} ${lamp - 22}Z" fill="var(--hull)" stroke="var(--ink)" stroke-width="5" stroke-linejoin="round"/>`;

  /* a step sign on the quay wall; data-on (off, on, done) colours it */
  const sign = (cls, x, y, w, h, font, label) => `<g class="sign ${cls}" transform="translate(${x} ${y})">
    <rect x="${-w / 2}" y="0" width="${w}" height="${h}" rx="10"/>
    <text x="0" y="${h / 2 + font * .35}" text-anchor="middle" font-size="${font}">${label}</text></g>`;

  /* the workshop that builds a site; (0,0) is the ground under its middle */
  const workshop = () => `
          <g class="shed-in">
            <rect x="58" y="-206" width="28" height="70" fill="var(--hull)" stroke="var(--ink)" stroke-width="5"/>
            <path d="M-108 0V-132L-36 -172V-132L36 -172V-132L108 -172V0Z" fill="#9aabc6" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/>
            <path class="door" d="M-50 0V-64Q-50 -76 -38 -76H38Q50 -76 50 -64V0Z" fill="#0a1220" stroke="var(--ink)" stroke-width="5"/>
            <g transform="translate(0 -108)"><g class="gear">
              <circle r="20" fill="none" stroke="var(--ink)" stroke-width="13" stroke-dasharray="9 6.7"/>
              <circle r="15" fill="var(--lamp)" stroke="var(--ink)" stroke-width="4"/>
              <path d="M-10 0H10M0 -10V10" stroke="var(--ink)" stroke-width="4"/>
            </g></g>
            <g class="bits" fill="var(--lamp)">
              <rect x="-132" y="-120" width="16" height="16" rx="3"/><rect x="118" y="-90" width="16" height="16" rx="3"/>
              <rect x="-126" y="-54" width="12" height="12" rx="3"/><rect x="122" y="-136" width="12" height="12" rx="3"/>
            </g>
          </g>`;

  return { portrait, backdrop, ripples, code, ship, hakkochi, captain, pirate, quay, lighthouse, sign, workshop };
})();
