/* ═════════════ Hakkochi: the drawing ═════════════
   The fixed project mascot as one SVG with movable parts. The base figure and colours never change.
   data-mood picks the face (neutral, happy, warn, wow, focus), data-prop picks what it holds
   (hammer, lens, broom, point-l, point-r). */
const HAKKOCHI_SVG = (() => {
  'use strict';
  const INK = '#0f3b3f', CREAM = '#fbf3e2', TEAL = '#12898c', DEEP = '#0f6b6e', GREEN = '#6fcf97', ORANGE = '#f2813a';
  const hand = (cx, cls) => `<circle class="${cls}" cx="${cx}" cy="132" r="11" fill="${CREAM}" stroke="${INK}" stroke-width="4"/>`;
  const rays = (cls, color, d) => `<path class="${cls}" d="${d}" stroke="${color}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  return `<svg class="hkr" viewBox="-10 0 260 240" data-mood="neutral" data-prop="" aria-hidden="true">
  <ellipse class="r-shadow" cx="120" cy="224" rx="70" ry="8" fill="${INK}" opacity=".18"/>
  <g class="r-jump">
    <rect class="r-leg r-leg-l" x="78" y="196" width="26" height="22" rx="9" fill="${DEEP}"/>
    <rect class="r-leg r-leg-r" x="136" y="196" width="26" height="22" rx="9" fill="${DEEP}"/>
    <g class="r-top">
      <rect x="34" y="62" width="172" height="140" rx="16" fill="${TEAL}" stroke="${INK}" stroke-width="6"/>
      <path d="M56 78V186M76 78V186M164 78V186M184 78V186" stroke="${DEEP}" stroke-width="5" stroke-linecap="round"/>
      <rect x="92" y="78" width="56" height="108" rx="8" fill="${CREAM}" stroke="${INK}" stroke-width="5"/>
      <path d="M120 78V98M120 164V186" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <g class="r-face">
        <g class="r-eyes">
          <g class="e-open"><circle cx="106" cy="118" r="8" fill="${INK}"/><circle cx="134" cy="118" r="8" fill="${INK}"/>
            <circle cx="109" cy="115" r="2.8" fill="#fff"/><circle cx="137" cy="115" r="2.8" fill="#fff"/></g>
          <path class="e-happy" d="M97 122q9-13 18 0M125 122q9-13 18 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
          <g class="e-wide"><circle cx="106" cy="117" r="10.5" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle cx="134" cy="117" r="10.5" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
            <circle cx="106" cy="118" r="3.8" fill="${INK}"/><circle cx="134" cy="118" r="3.8" fill="${INK}"/></g>
        </g>
        <path class="mo-smile" d="M110 138q10 9 20 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path class="mo-open" d="M106 134q14 22 28 0z" fill="${INK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <ellipse class="mo-o" cx="120" cy="143" rx="5.5" ry="7" fill="${INK}"/>
        <path class="mo-flat" d="M112 141q8 2 16-1" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <g class="r-blush" fill="${ORANGE}" opacity=".45"><ellipse cx="99" cy="134" rx="6" ry="3.6"/><ellipse cx="141" cy="134" rx="6" ry="3.6"/></g>
      </g>
      <g class="b-ok"><circle cx="186" cy="184" r="14" fill="${GREEN}" stroke="${INK}" stroke-width="4"/><path d="M179 184l5 5 9-10" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g class="b-warn"><circle cx="186" cy="184" r="14" fill="${ORANGE}" stroke="${INK}" stroke-width="4"/><path d="M186 176v9" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="186" cy="192" r="2.4" fill="${INK}"/></g>
      <path class="r-sweat" d="M198 84q-7 10 0 15q7-5 0-15z" fill="#8fd3ee" stroke="${INK}" stroke-width="2.5"/>
      <path d="M120 62V40" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle class="r-glow" cx="120" cy="32" r="18" fill="${GREEN}" opacity=".25"/>
      ${rays('r-sparks', GREEN, 'M96 22l-9-6M144 22l9-6M93 35H80M147 35h13M106 12l-4-9M134 12l4-9')}
      ${rays('r-alert', ORANGE, 'M96 20l-8-7M144 20l8-7M93 33H81M147 33h12')}
      <circle class="r-led" cx="120" cy="32" r="10" fill="${GREEN}" stroke="${INK}" stroke-width="4"/>
      <g class="r-hand-l"><g class="r-swing-l">
        <g class="p-lens"><path d="M8 124L-4 104" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><circle cx="-14" cy="86" r="21" fill="#cdeef0" fill-opacity=".75" stroke="${INK}" stroke-width="6"/><path d="M-26 82q3-10 12-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>
        <g class="p-point-l"><path d="M10 128L-18 112" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M10 128L-18 112" stroke="${CREAM}" stroke-width="6" stroke-linecap="round"/></g>
        ${hand(14, 'h-l')}
      </g></g>
      <g class="r-hand-r"><g class="r-swing-r">
        <g class="p-hammer"><path d="M228 130L246 92" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><rect x="226" y="72" width="42" height="24" rx="6" transform="rotate(26 247 84)" fill="${ORANGE}" stroke="${INK}" stroke-width="4"/></g>
        <g class="p-broom"><path d="M220 104L248 188" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M236 186l24-8 14 34-42 12z" fill="#f4c95d" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M245 196l8 22M257 192l10 21" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>
        <g class="p-point-r"><path d="M230 128L258 112" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M230 128L258 112" stroke="${CREAM}" stroke-width="6" stroke-linecap="round"/></g>
        ${hand(226, 'h-r')}
      </g></g>
    </g>
  </g>
</svg>`;
})();
