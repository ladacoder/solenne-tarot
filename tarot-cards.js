/* ==========================================================================
   BESPOKE SVG TAROT DECK — "Solenne" line-art Major Arcana
   14 hand-built vector Major Arcana cards + ornate card back.
   Pure vector shapes (no external assets, no shared SVG ids -> safe to repeat).
   Exposed globally as window.TAROT_DECK and window.TarotArt (also CommonJS-safe).
   ========================================================================== */
(function (root) {
  "use strict";

  const G = "#d4af6a";   // antique gold
  const LG = "#f1d598";  // light gold
  const C = "#f6f0e4";   // warm cream
  const R = "#c9755c";   // terracotta rose
  const S = "#8db8a8";   // soft sage / water
  const B = "#4b3d78";   // twilight violet
  const DB = "#1b122e";  // card field

  const rad = (d) => (d * Math.PI) / 180;
  const xy = (cx, cy, r, deg) => {
    const a = rad(deg);
    return [+(cx + r * Math.cos(a)).toFixed(2), +(cy + r * Math.sin(a)).toFixed(2)];
  };
  const line = (x1, y1, x2, y2) => `M${x1} ${y1}L${x2} ${y2}`;

  // Straight or wavy sun rays inside a bounded radius
  function rays(cx, cy, r1, r2, count, offset = -90, wavy = false, stroke = G, width = 1.4) {
    let d = "";
    for (let i = 0; i < count; i++) {
      const deg = offset + (360 / count) * i;
      const [x1, y1] = xy(cx, cy, r1, deg);
      if (wavy && i % 2 === 1) {
        const [xm, ym] = xy(cx, cy, (r1 + r2) / 2, deg + 4);
        const [x2, y2] = xy(cx, cy, r2, deg);
        d += `M${x1} ${y1}Q${xm} ${ym} ${x2} ${y2}`;
      } else {
        const [x2, y2] = xy(cx, cy, i % 2 ? (r1 + r2) / 2 + 3 : r2, deg);
        d += line(x1, y1, x2, y2);
      }
    }
    return `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="none" stroke-linecap="round"/>`;
  }

  // Multi-point star polygon (4, 8, 16 points)
  function star(cx, cy, rOut, rIn, points = 8, rot = -90, fill = LG, stroke = G, sw = 1.1) {
    const pts = [];
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? rOut : rIn;
      pts.push(xy(cx, cy, r, rot + (180 / points) * i).join(" "));
    }
    return `<polygon points="${pts.join(",")}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  }

  function circleDots(cx, cy, r, count, dotR, startDeg = -90, fill = G) {
    let out = "";
    for (let i = 0; i < count; i++) {
      const [x, y] = xy(cx, cy, r, startDeg + (360 / count) * i);
      out += `<circle cx="${x}" cy="${y}" r="${dotR}" fill="${fill}"/>`;
    }
    return out;
  }

  function sparkle(x, y, r = 5, fill = LG) {
    return star(x, y, r, r * 0.32, 4, -90, fill, "none", 0);
  }

  function cloud(x, y, s = 1, fill = DB) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-28 10 Q-34 -4 -20 -6 Q-18 -22 -2 -18 Q8 -28 20 -16 Q34 -16 30 4 Q32 12 20 12 L-20 12 Q-28 12 -28 10Z"
        fill="${fill}" stroke="${G}" stroke-width="1.5"/>
    </g>`;
  }

  const sunFace = (cx, cy, r, raysR, wavy = true) => `
    <g>
      ${rays(cx, cy, r + 3, raysR, 24, -90, wavy, G, 1.5)}
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${LG}" stroke="${G}" stroke-width="2"/>
      <circle cx="${cx - r * 0.3}" cy="${cy - r * 0.12}" r="1.8" fill="${DB}"/>
      <circle cx="${cx + r * 0.3}" cy="${cy - r * 0.12}" r="1.8" fill="${DB}"/>
      <path d="M${cx - r * 0.32} ${cy - r * 0.28}Q${cx - r * 0.3} ${cy - r * 0.38} ${cx - r * 0.14} ${cy - r * 0.3}
               M${cx + r * 0.14} ${cy - r * 0.3}Q${cx + r * 0.3} ${cy - r * 0.38} ${cx + r * 0.32} ${cy - r * 0.28}
               M${cx} ${cy - r * 0.1}L${cx - 2} ${cy + r * 0.18}L${cx + 2} ${cy + r * 0.2}
               M${cx - r * 0.26} ${cy + r * 0.38}Q${cx} ${cy + r * 0.55} ${cx + r * 0.26} ${cy + r * 0.38}"
        fill="none" stroke="${DB}" stroke-width="1.5" stroke-linecap="round"/>
    </g>`;

  const lemniscate = (cx, cy, rx = 26, ry = 11) => `
    <path d="M${cx} ${cy}
             C${cx - rx * 0.35} ${cy - ry * 1.6} ${cx - rx * 1.3} ${cy - ry * 1.5} ${cx - rx * 1.3} ${cy}
             C${cx - rx * 1.3} ${cy + ry * 1.5} ${cx - rx * 0.35} ${cy + ry * 1.6} ${cx} ${cy}
             C${cx + rx * 0.35} ${cy - ry * 1.6} ${cx + rx * 1.3} ${cy - ry * 1.5} ${cx + rx * 1.3} ${cy}
             C${cx + rx * 1.3} ${cy + ry * 1.5} ${cx + rx * 0.35} ${cy + ry * 1.6} ${cx} ${cy}Z"
      fill="none" stroke="${LG}" stroke-width="2.4" stroke-linecap="round"/>`;

  // --- Individual card scenes (all coordinates inside arch x:22..178, y:52..270) ---

  const scenes = {
    fool: `
      ${sunFace(64, 90, 14, 27, false)}
      ${star(146, 84, 5, 2, 4)}
      <!-- distant snow peaks -->
      <path d="M22 232 L56 190 L82 220 L112 184 L150 226 L178 206 L178 270 L22 270Z" fill="${B}" stroke="${G}" stroke-width="1.4"/>
      <path d="M48 200 L56 190 L65 202 L56 199Z M104 196 L112 184 L121 197 L112 193Z" fill="${C}" opacity="0.9"/>
      <!-- cliff -->
      <path d="M106 256 L118 228 L150 224 L178 218 L178 270 L96 270Z" fill="${R}" stroke="${G}" stroke-width="1.8"/>
      <path d="M118 228 L126 244 L146 224 M136 252 L162 232" stroke="${DB}" stroke-width="1.4" fill="none"/>
      <!-- bindle on staff -->
      <path d="M84 116 L124 174" stroke="${LG}" stroke-width="3" stroke-linecap="round"/>
      <path d="M79 112 Q72 98 84 96 Q98 96 94 112 Q88 120 79 112Z" fill="${R}" stroke="${G}" stroke-width="1.5"/>
      <!-- figure leaning forward toward the leap -->
      <circle cx="96" cy="132" r="10" fill="${C}" stroke="${G}" stroke-width="1.6"/>
      <path d="M89 127 Q92 118 103 123 L107 128" fill="none" stroke="${G}" stroke-width="3" stroke-linecap="round"/>
      <path d="M88 144 L108 142 L118 190 L82 190Z" fill="${G}" stroke="${LG}" stroke-width="1.4"/>
      <path d="M88 146 Q76 152 78 164" stroke="${G}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M107 146 Q118 136 114 120" stroke="${G}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <!-- rose in left hand -->
      <path d="M114 120 L118 112" stroke="${S}" stroke-width="1.8"/>
      <circle cx="119" cy="109" r="4.5" fill="${C}" stroke="${R}" stroke-width="1.3"/>
      <!-- leggings & stepping boots -->
      <path d="M90 190 L82 222 L76 234 M108 190 L112 220 L124 228" stroke="${LG}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M70 236 L80 234 M122 228 L131 232" stroke="${DB}" stroke-width="4" stroke-linecap="round"/>
      <!-- feather on tunic -->
      <path d="M96 152 Q106 160 96 170 Q90 160 96 152Z" fill="${R}"/>
      <!-- little dog jumping -->
      <g stroke="${G}" stroke-width="1.5">
        <path d="M42 244 Q38 232 50 230 L64 234 L68 226 L72 232 L68 238 L56 246Z" fill="${C}"/>
        <path d="M44 244 L40 253 M52 246 L52 254 M62 240 L66 248 M43 236 Q34 232 36 226" fill="none" stroke="${C}" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <circle cx="67" cy="230" r="1.1" fill="${DB}"/>
    `,

    magician: `
      ${lemniscate(100, 74, 22, 9)}
      <!-- roses overhead & lilies below -->
      ${[36, 54, 146, 164].map((x, i) => `<circle cx="${x}" cy="${88 + (i % 2) * 8}" r="4.5" fill="${R}" stroke="${G}" stroke-width="1.2"/>`).join("")}
      <!-- infinity-draped figure -->
      <circle cx="100" cy="122" r="12" fill="${C}" stroke="${G}" stroke-width="1.6"/>
      <path d="M90 116 Q96 106 108 114 L112 120" fill="none" stroke="${R}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M92 110 Q98 106 104 110" stroke="${LG}" stroke-width="1.5" fill="none"/>
      <!-- red outer robe & white inner robe -->
      <path d="M84 138 L116 138 L130 226 L70 226Z" fill="${R}" stroke="${G}" stroke-width="1.8"/>
      <path d="M94 138 L106 138 L112 226 L88 226Z" fill="${C}" stroke="${G}" stroke-width="1.2"/>
      <path d="M84 160 Q100 172 116 160" stroke="${S}" stroke-width="4" fill="none"/>
      <!-- right arm raising wand, left arm pointing down -->
      <path d="M88 144 Q74 132 78 106" stroke="${R}" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M78 106 L78 92" stroke="${C}" stroke-width="3" stroke-linecap="round"/>
      <path d="M78 76 L78 96" stroke="${LG}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M112 144 Q126 158 124 186" stroke="${R}" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M124 186 L124 196 M120 193 L128 193" stroke="${C}" stroke-width="2.6" stroke-linecap="round"/>
      <!-- table of tools -->
      <path d="M42 226 L158 226 L158 236 L42 236Z" fill="${B}" stroke="${G}" stroke-width="1.8"/>
      <path d="M50 236 L48 266 M150 236 L152 266" stroke="${G}" stroke-width="3"/>
      <!-- cup, sword, pentacle, wand -->
      <path d="M60 212 L72 212 L70 224 L62 224Z M66 224 L66 226 M61 226 L71 226" fill="${LG}" stroke="${DB}" stroke-width="1"/>
      <path d="M88 213 L112 222 M88 216 L90 211 M92 219 L86 222" stroke="${C}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="122" cy="216" r="6.5" fill="${LG}" stroke="${DB}" stroke-width="1"/>
      <path d="M122 211 L122 221 M117 216 L127 216" stroke="${DB}" stroke-width="1.2"/>
      <!-- lilies & roses garden -->
      <path d="M22 266 Q60 252 100 262 Q140 252 178 266 L178 270 L22 270Z" fill="${S}" opacity="0.85"/>
      ${[38, 58, 140, 160].map((x, i) => `
        <path d="M${x} 266 L${x} ${248 - (i % 2) * 6}" stroke="${S}" stroke-width="1.6"/>
        <circle cx="${x}" cy="${246 - (i % 2) * 6}" r="4" fill="${i % 2 ? C : R}" stroke="${G}" stroke-width="1"/>
      `).join("")}
    `,

    priestess: `
      <!-- veil with pomegranates -->
      <path d="M64 66 L136 66 L136 222 L64 222Z" fill="${B}" opacity="0.55"/>
      <path d="M74 66 Q100 90 126 66 L126 190 L74 190Z" fill="${B}" opacity="0.65" stroke="${G}" stroke-width="1"/>
      ${[76, 124].map((x) => [86, 110, 134, 158].map((y, i) => `
        <circle cx="${x + (i % 2 ? 4 : -4)}" cy="${y}" r="3.4" fill="${R}" stroke="${G}" stroke-width="1"/>
      `).join("")).join("")}
      <!-- pillars B (dark) & J (light) -->
      <rect x="30" y="64" width="22" height="184" fill="${DB}" stroke="${G}" stroke-width="1.8"/>
      <rect x="26" y="56" width="30" height="10" fill="${B}" stroke="${G}" stroke-width="1.5"/>
      <rect x="26" y="246" width="30" height="10" fill="${B}" stroke="${G}" stroke-width="1.5"/>
      <text x="41" y="158" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="${G}">B</text>
      <rect x="148" y="64" width="22" height="184" fill="${C}" stroke="${G}" stroke-width="1.8"/>
      <rect x="144" y="56" width="30" height="10" fill="${C}" stroke="${G}" stroke-width="1.5"/>
      <rect x="144" y="246" width="30" height="10" fill="${C}" stroke="${G}" stroke-width="1.5"/>
      <text x="159" y="158" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="${DB}">J</text>
      <!-- horned crown & face -->
      <path d="M86 108 A15 15 0 0 1 114 108 M83 105 Q80 92 90 96 M117 105 Q120 92 110 96" fill="none" stroke="${LG}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="100" cy="100" r="3.5" fill="${LG}"/>
      <circle cx="100" cy="121" r="12" fill="${C}" stroke="${G}" stroke-width="1.5"/>
      <path d="M88 120 Q86 142 90 158 M112 120 Q114 142 110 158" stroke="${G}" stroke-width="2.5" fill="none"/>
      <!-- flowing blue robe & cross -->
      <path d="M82 136 L118 136 L132 238 L68 238Z" fill="${B}" stroke="${G}" stroke-width="1.8"/>
      <path d="M90 136 Q100 176 84 238 L72 238 Q82 176 84 136Z" fill="#6c5ca6" opacity="0.7"/>
      <path d="M100 146 L100 166 M92 154 L108 154" stroke="${LG}" stroke-width="2.6" stroke-linecap="round"/>
      <!-- scroll (TORA) -->
      <path d="M88 194 L114 190 L116 208 L90 212Z" fill="${C}" stroke="${G}" stroke-width="1.4"/>
      <circle cx="88" cy="196" r="2.5" fill="${LG}" stroke="${G}" stroke-width="1"/>
      <circle cx="115" cy="204" r="2.5" fill="${LG}" stroke="${G}" stroke-width="1"/>
      <!-- crescent at feet -->
      <path d="M114 246 A11 11 0 1 0 124 264 A8 8 0 1 1 114 246Z" fill="${LG}" stroke="${G}" stroke-width="1.2"/>
      <!-- water & shore -->
      <path d="M22 254 Q50 248 80 254 T138 254 T178 254" stroke="${S}" stroke-width="1.5" fill="none"/>
    `,

    empress: `
      <!-- lush forest & flowing stream -->
      <path d="M22 176 Q45 160 66 174 T120 170 T178 174 L178 270 L22 270Z" fill="${B}" opacity="0.45"/>
      ${[32, 48, 152, 168].map((x) => `<path d="M${x - 10} 170 Q${x} 128 ${x + 10} 170Z" fill="${S}" opacity="0.5" stroke="${G}" stroke-width="1.2"/><path d="M${x} 166 L${x} 184" stroke="${G}" stroke-width="2"/>`).join("")}
      <!-- crown of stars -->
      ${star(100, 68, 8, 3.2, 8)}
      ${[84, 116].map((x) => star(x, 75, 5, 2, 8)).join("")}
      <!-- cushion throne -->
      <path d="M62 132 Q100 124 138 132 L146 226 Q100 238 54 226Z" fill="${R}" stroke="${G}" stroke-width="1.8"/>
      <!-- face & flowing hair -->
      <path d="M84 112 Q80 144 90 158 M116 112 Q120 144 110 158" stroke="${LG}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="100" cy="120" r="12" fill="${C}" stroke="${G}" stroke-width="1.5"/>
      <path d="M88 112 Q100 102 112 112" stroke="${LG}" stroke-width="3.5" fill="none"/>
      <!-- pomegranate-patterned gown -->
      <path d="M84 136 Q100 130 116 136 L132 236 Q100 248 68 236Z" fill="${C}" stroke="${G}" stroke-width="1.8"/>
      ${[[92, 158], [108, 158], [100, 176], [88, 194], [112, 194], [100, 214], [84, 222], [116, 222]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${R}" stroke="${G}" stroke-width="0.9"/>`).join("")}
      <!-- scepter -->
      <path d="M126 210 L130 96" stroke="${LG}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="130" cy="92" r="6" fill="none" stroke="${LG}" stroke-width="2.2"/>
      <circle cx="130" cy="92" r="2.4" fill="${LG}"/>
      <!-- wheat field & Venus shield -->
      ${[28, 38, 48, 152, 162, 172].map((x, i) => `
        <path d="M${x} 270 Q${x + (i % 2 ? 4 : -4)} 240 ${x + 2} 224" stroke="${LG}" stroke-width="1.8" fill="none"/>
        <path d="M${x + 2} 224 L${x - 2} 230 M${x + 2} 228 L${x + 7} 233" stroke="${LG}" stroke-width="1.6"/>
      `).join("")}
      <path d="M58 232 C44 220 34 230 40 242 L58 262 L76 242 C82 230 72 220 58 232Z" fill="${R}" stroke="${G}" stroke-width="1.6" transform="rotate(-12 58 244)"/>
      <path d="M58 238 L58 254 M52 244 L64 244" stroke="${C}" stroke-width="1.8" stroke-linecap="round" transform="rotate(-12 58 244)"/>
    `,

    lovers: `
      ${sunFace(100, 92, 19, 35, true)}
      <!-- angel above with wings -->
      <path d="M86 116 Q62 108 58 124 Q70 130 88 126 M114 116 Q138 108 142 124 Q130 130 112 126" fill="${C}" stroke="${G}" stroke-width="1.5"/>
      <circle cx="100" cy="116" r="8" fill="${C}" stroke="${G}" stroke-width="1.3"/>
      <path d="M88 128 Q100 120 112 128 L110 140 L90 140Z" fill="${C}" stroke="${G}" stroke-width="1.3"/>
      <!-- mountain & landscape -->
      <path d="M22 226 L64 166 L96 216 L134 176 L178 226 L178 270 L22 270Z" fill="${B}" opacity="0.75" stroke="${G}" stroke-width="1.3"/>
      <path d="M22 240 Q100 228 178 240 L178 270 L22 270Z" fill="${S}" opacity="0.5"/>
      <!-- left tree of life (flames) & right tree of knowledge (fruit/serpent) -->
      <path d="M42 238 L42 186 M32 196 Q42 186 52 196" stroke="${G}" stroke-width="2" fill="none"/>
      ${[0, 1, 2, 3, 4].map((i) => `<circle cx="${30 + i * 6}" cy="${176 - (i % 2) * 8}" r="3.2" fill="${R}"/>`).join("")}
      <path d="M158 238 L158 184 M146 192 Q158 178 170 192" stroke="${G}" stroke-width="2" fill="none"/>
      ${[[148, 182], [158, 174], [168, 182], [152, 194], [164, 194]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${R}" stroke="${LG}" stroke-width="1"/>`).join("")}
      <!-- two figures turned toward each other -->
      <circle cx="76" cy="204" r="8" fill="${C}" stroke="${G}" stroke-width="1.4"/>
      <path d="M68 214 Q76 210 84 214 L86 242 L66 242Z" fill="${C}" stroke="${G}" stroke-width="1.5"/>
      <path d="M84 220 Q90 216 94 218" stroke="${C}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="124" cy="204" r="8" fill="${C}" stroke="${G}" stroke-width="1.4"/>
      <path d="M116 214 Q124 210 132 214 L134 242 L114 242Z" fill="${C}" stroke="${G}" stroke-width="1.5"/>
      <path d="M116 220 Q110 216 106 218" stroke="${C}" stroke-width="3" stroke-linecap="round"/>
      <path d="M22 254 Q100 248 178 254" stroke="${G}" stroke-width="1.4" fill="none"/>
    `,

    chariot: `
      <!-- starry canopy -->
      <path d="M40 56 L160 56 L166 104 L34 104Z" fill="${B}" stroke="${G}" stroke-width="1.8"/>
      ${[[50, 74], [72, 68], [94, 78], [118, 68], [142, 76], [62, 92], [100, 94], [136, 92]].map(([x, y]) => star(x, y, 4, 1.6, 4, -90, LG, "none", 0)).join("")}
      <path d="M38 104 L38 176 M162 104 L162 176" stroke="${G}" stroke-width="2.5"/>
      <!-- crescent shoulders & star crown -->
      <path d="M88 118 A14 14 0 0 1 112 118" fill="none" stroke="${LG}" stroke-width="2.6"/>
      <circle cx="89" cy="114" r="3.5" fill="${LG}"/><circle cx="111" cy="114" r="3.5" fill="${LG}"/>
      <circle cx="100" cy="132" r="11" fill="${C}" stroke="${G}" stroke-width="1.5"/>
      <!-- charioteer body with square breastplate -->
      <path d="M82 144 L118 144 L122 190 L78 190Z" fill="${B}" stroke="${G}" stroke-width="1.8"/>
      <rect x="89" y="152" width="22" height="22" fill="${G}" stroke="${LG}" stroke-width="1.4"/>
      <!-- two moons on shoulders -->
      <path d="M72 144 A6 6 0 1 0 78 154 A4.5 4.5 0 1 1 72 144Z" fill="${LG}"/>
      <path d="M128 144 A6 6 0 1 0 122 154 A4.5 4.5 0 1 1 128 144Z" fill="${LG}" transform="rotate(180 125 149)"/>
      <!-- chariot box & winged disc -->
      <path d="M52 184 L148 184 L142 224 L58 224Z" fill="${G}" stroke="${LG}" stroke-width="1.6"/>
      <circle cx="100" cy="200" r="7" fill="${R}" stroke="${DB}" stroke-width="1.4"/>
      <path d="M92 199 Q76 190 66 196 Q78 202 92 203 M108 199 Q124 190 134 196 Q122 202 108 203" fill="${C}" stroke="${DB}" stroke-width="1.2"/>
      <!-- two sphinxes (light & dark) -->
      <g stroke="${G}" stroke-width="1.6">
        <path d="M56 224 Q48 208 60 204 Q64 194 74 202 L80 224Z" fill="${DB}"/>
        <path d="M144 224 Q152 208 140 204 Q136 194 126 202 L120 224Z" fill="${C}"/>
      </g>
      <circle cx="67" cy="204" r="1.4" fill="${LG}"/><circle cx="133" cy="204" r="1.4" fill="${DB}"/>
      <!-- ground lines -->
      <path d="M22 246 L178 246 M30 256 L170 256 M22 264 L178 264" stroke="${G}" stroke-width="1.2" opacity="0.65"/>
    `,

    strength: `
      ${lemniscate(100, 74, 22, 9)}
      <!-- mountain & sky -->
      <path d="M22 218 L58 158 L86 196 L128 150 L178 216 L178 270 L22 270Z" fill="${B}" opacity="0.45" stroke="${G}" stroke-width="1.2"/>
      <!-- lion body & mane -->
      <path d="M98 216 Q112 174 146 186 Q168 196 164 242 L158 260 L146 260 L146 236 L114 238 L108 260 L96 260Z" fill="${R}" stroke="${G}" stroke-width="1.8"/>
      <path d="M164 240 Q174 224 168 214" stroke="${R}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="126" cy="188" r="23" fill="${R}" stroke="${G}" stroke-width="2"/>
      ${circleDots(126, 188, 17, 10, 1.5, 0, G)}
      <circle cx="130" cy="184" r="12" fill="${LG}" stroke="${G}" stroke-width="1.4"/>
      <circle cx="134" cy="182" r="1.6" fill="${DB}"/>
      <path d="M136 188 Q142 190 140 194" stroke="${DB}" stroke-width="1.5" fill="none"/>
      <!-- gentle figure in white, wreath of roses -->
      <circle cx="88" cy="122" r="11.5" fill="${C}" stroke="${G}" stroke-width="1.5"/>
      <path d="M77 114 Q88 104 99 114" stroke="${R}" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${[80, 87, 94].map((x) => `<circle cx="${x}" cy="110" r="2.6" fill="${R}"/>`).join("")}
      <path d="M76 136 L100 136 L112 244 L64 244Z" fill="${C}" stroke="${G}" stroke-width="1.8"/>
      <path d="M76 140 Q94 148 114 176" stroke="${C}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M100 140 Q118 152 128 178" stroke="${C}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <circle cx="115" cy="177" r="3.2" fill="${C}" stroke="${G}" stroke-width="1"/>
      <circle cx="128" cy="178" r="3.2" fill="${C}" stroke="${G}" stroke-width="1"/>
      <!-- garland linking waist to lion -->
      <path d="M74 182 Q108 206 128 202" stroke="${R}" stroke-width="3" fill="none" stroke-dasharray="2 4" stroke-linecap="round"/>
      <!-- foreground roses -->
      ${[32, 46, 158, 172].map((x, i) => `<path d="M${x} 266 L${x} 250" stroke="${S}" stroke-width="1.6"/><circle cx="${x}" cy="247" r="4.2" fill="${R}" stroke="${G}" stroke-width="1"/>`).join("")}
      <path d="M22 264 L178 264" stroke="${S}" stroke-width="2"/>
    `,

    hermit: `
      <!-- stars in the night sky -->
      ${star(52, 78, 5, 2, 8)}
      ${star(148, 70, 4, 1.6, 8)}
      ${star(136, 104, 3.5, 1.4, 4)}
      ${star(44, 122, 3, 1.2, 4)}
      <!-- distant mountains -->
      <path d="M22 236 L56 182 L86 216 L122 174 L178 232 L178 270 L22 270Z" fill="${B}" opacity="0.55" stroke="${G}" stroke-width="1.3"/>
      <!-- snow peak -->
      <path d="M22 270 L88 208 L156 270Z" fill="${C}" stroke="${G}" stroke-width="1.8"/>
      <!-- tall staff -->
      <path d="M132 136 L126 252" stroke="${LG}" stroke-width="3" stroke-linecap="round"/>
      <!-- grey hooded cloak -->
      <path d="M80 128 Q96 114 110 130 L120 166 L114 236 L70 236 L74 166Z" fill="#7c709c" stroke="${G}" stroke-width="1.8"/>
      <path d="M80 128 Q92 116 108 128 L104 146 Q92 140 82 146Z" fill="${B}" stroke="${G}" stroke-width="1.4"/>
      <!-- shadowed face & white beard -->
      <path d="M86 134 Q96 128 103 135 L101 146 Q94 152 88 146Z" fill="${DB}"/>
      <path d="M87 141 Q96 138 102 142 L96 162Z" fill="${C}" stroke="${G}" stroke-width="1"/>
      <!-- raised arm holding lantern -->
      <path d="M78 150 Q64 144 62 126" stroke="#7c709c" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M62 126 L56 112" stroke="${C}" stroke-width="3.4" stroke-linecap="round"/>
      <!-- lantern glow & lantern -->
      <circle cx="52" cy="102" r="22" fill="${LG}" opacity="0.12"/>
      <circle cx="52" cy="102" r="15" fill="${LG}" opacity="0.18"/>
      ${rays(52, 102, 14, 22, 8, -90, false, LG, 1.1)}
      <path d="M44 88 L60 88 L62 114 L42 114Z" fill="${LG}" stroke="${C}" stroke-width="1.6"/>
      ${star(52, 101, 7, 2.8, 6, -90, R, DB, 1)}
      <path d="M46 88 Q52 80 58 88" fill="none" stroke="${LG}" stroke-width="1.6"/>
      <!-- cloak fold lines -->
      <path d="M90 166 L86 230 M100 166 L104 230" stroke="${G}" stroke-width="1.1" opacity="0.7"/>
    `,

    wheel: `
      ${cloud(44, 76, 0.65)}
      ${cloud(156, 76, 0.65)}
      <!-- sphinx on top with sword -->
      <path d="M100 62 L100 84 M94 68 L106 68" stroke="${LG}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="100" cy="90" r="7" fill="${C}" stroke="${G}" stroke-width="1.5"/>
      <path d="M88 104 Q100 94 112 104 L114 110 L86 110Z" fill="${C}" stroke="${G}" stroke-width="1.4"/>
      <!-- serpent descending (left) -->
      <path d="M62 112 Q44 140 50 172 Q56 204 42 228" fill="none" stroke="${R}" stroke-width="7" stroke-linecap="round"/>
      <path d="M62 112 Q44 140 50 172 Q56 204 42 228" fill="none" stroke="${G}" stroke-width="1.4" stroke-dasharray="2 5"/>
      <circle cx="62" cy="112" r="5" fill="${R}" stroke="${G}" stroke-width="1.2"/>
      <!-- jackal ascending (right) -->
      <path d="M138 228 Q148 204 138 178 Q130 154 144 130" fill="none" stroke="${G}" stroke-width="8" stroke-linecap="round"/>
      <path d="M138 228 Q148 204 138 178 Q130 154 144 130" fill="none" stroke="${LG}" stroke-width="2" stroke-dasharray="3 5"/>
      <path d="M144 130 L152 116 L156 126 L152 132Z" fill="${G}"/>
      <!-- great wheel -->
      <circle cx="100" cy="170" r="60" fill="${B}" stroke="${G}" stroke-width="2.4"/>
      <circle cx="100" cy="170" r="49" fill="${DB}" stroke="${G}" stroke-width="1.6"/>
      <circle cx="100" cy="170" r="24" fill="${B}" stroke="${G}" stroke-width="1.6"/>
      <circle cx="100" cy="170" r="8" fill="${LG}" stroke="${G}" stroke-width="1.4"/>
      ${[0, 30, 60, 90, 120, 150].map((deg) => {
        const [x1, y1] = xy(100, 170, 8, deg);
        const [x2, y2] = xy(100, 170, 49, deg);
        return `<path d="${line(x1, y1, x2, y2)} ${line(...xy(100, 170, 8, deg + 180), ...xy(100, 170, 49, deg + 180))}" stroke="${G}" stroke-width="1.5"/>`;
      }).join("")}
      ${["T", "A", "R", "O"].map((ch, i) => {
        const [x, y] = xy(100, 170, 38, -90 + i * 90);
        return `<text x="${x}" y="${+y + 4}" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="${LG}">${ch}</text>`;
      }).join("")}
      <!-- four corner clouds with creatures -->
      ${cloud(46, 248, 0.7)}
      ${cloud(154, 248, 0.7)}
      <circle cx="46" cy="246" r="5" fill="${R}"/>
      <circle cx="154" cy="246" r="5" fill="${LG}"/>
    `,

    temperance: `
      ${sunFace(100, 66, 7, 14, false)}
      <!-- distant crown on mountain peak -->
      <path d="M64 226 L100 172 L136 226Z" fill="${B}" stroke="${G}" stroke-width="1.4"/>
      <path d="M93 172 L94 162 L100 167 L106 162 L107 172Z" fill="${LG}" stroke="${G}" stroke-width="1.2"/>
      <!-- pool & land -->
      <path d="M22 238 Q60 230 98 238 L98 270 L22 270Z" fill="${S}" opacity="0.65"/>
      <path d="M22 238 L98 238 M22 248 L98 248 M22 258 L98 258" stroke="${G}" stroke-width="1" opacity="0.6"/>
      <path d="M98 236 L178 232 L178 270 L98 270Z" fill="${S}" opacity="0.3"/>
      <!-- great wings behind -->
      <path d="M86 122 Q52 108 44 150 Q62 158 84 152 M114 122 Q148 108 156 150 Q138 158 116 152" fill="${C}" stroke="${G}" stroke-width="1.8"/>
      <path d="M80 128 Q62 126 54 144 M120 128 Q138 126 146 144" stroke="${G}" stroke-width="1.2" fill="none"/>
      <!-- glowing triangle in square on chest -->
      <path d="M80 118 L120 118 L124 218 L74 218Z" fill="${C}" stroke="${G}" stroke-width="1.8"/>
      <path d="M82 126 L90 168 M118 126 L110 168" stroke="${G}" stroke-width="1.2"/>
      <rect x="89" y="132" width="22" height="22" fill="none" stroke="${G}" stroke-width="1.4"/>
      <path d="M100 135 L109 152 L91 152Z" fill="${G}"/>
      <!-- head & halo -->
      <circle cx="100" cy="102" r="12" fill="${C}" stroke="${G}" stroke-width="1.5"/>
      <circle cx="100" cy="102" r="15.5" fill="none" stroke="${LG}" stroke-width="1" stroke-dasharray="2 3"/>
      <!-- one foot in water, one on land -->
      <path d="M88 218 L84 246 M112 218 L118 240" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <path d="M78 247 L90 247 M114 240 L126 240" stroke="${LG}" stroke-width="3" stroke-linecap="round"/>
      <!-- pouring between two chalices -->
      <path d="M66 170 L80 166 L82 176 L68 180Z" fill="${LG}" stroke="${G}" stroke-width="1.2"/>
      <path d="M74 179 Q86 188 104 194" stroke="${S}" stroke-width="2.6" fill="none" stroke-dasharray="3 2"/>
      <path d="M102 192 L116 192 L114 206 L104 206Z M109 206 L109 214 M103 214 L115 214" fill="${LG}" stroke="${G}" stroke-width="1.2"/>
      <!-- irises -->
      <path d="M36 266 L38 246 M44 266 L46 250 M148 266 L150 248" stroke="${S}" stroke-width="2"/>
      <path d="M38 246 L34 240 L38 242 L42 240Z M150 248 L146 242 L150 244 L154 242Z" fill="${B}" stroke="${LG}" stroke-width="1"/>
    `,

    star: `
      <!-- seven small stars around the great star -->
      ${[[48, 92], [74, 72], [128, 72], [152, 92], [42, 130], [158, 130], [100, 62]].map(([x, y], i) => star(x, y, i === 6 ? 8 : 7, 2.6, 8)).join("")}
      <!-- central eight-pointed star -->
      ${star(100, 106, 22, 8, 8, -90, LG, LG, 1.5)}
      <!-- rolling hills & tree with bird -->
      <path d="M22 214 Q58 190 96 208 T178 204 L178 270 L22 270Z" fill="${B}" opacity="0.5" stroke="${G}" stroke-width="1.3"/>
      <path d="M40 200 L40 164 M40 172 Q28 166 26 154 Q38 154 40 166 M40 174 Q52 164 56 152 Q44 152 40 166" fill="${S}" stroke="${G}" stroke-width="1.3"/>
      <path d="M34 146 L46 146 L44 141 L38 140Z" fill="${C}" stroke="${G}" stroke-width="1.2"/>
      <!-- pool -->
      <path d="M104 244 Q144 234 178 242 L178 270 L104 270Z" fill="${S}" opacity="0.7"/>
      <path d="M118 254 Q142 250 166 254 M126 262 Q146 259 164 262" stroke="${C}" stroke-width="1.2" fill="none"/>
      <!-- kneeling figure pouring two jugs -->
      <circle cx="94" cy="174" r="9" fill="${C}" stroke="${G}" stroke-width="1.4"/>
      <path d="M84 182 Q94 178 104 186 L104 216 L74 232 L68 224 L88 210Z" fill="${C}" stroke="${G}" stroke-width="1.5"/>
      <path d="M88 188 Q74 192 66 200 M102 190 Q114 202 116 216" stroke="${C}" stroke-width="3.6" stroke-linecap="round"/>
      <!-- jugs & water streams -->
      <ellipse cx="64" cy="204" rx="6" ry="5" fill="${G}" transform="rotate(-30 64 204)"/>
      <path d="M58 208 Q48 224 48 254" stroke="${S}" stroke-width="2.4" fill="none"/>
      <path d="M44 254 L52 254 M40 260 L56 260" stroke="${S}" stroke-width="1.4"/>
      <ellipse cx="118" cy="220" rx="6" ry="5" fill="${G}" transform="rotate(30 118 220)"/>
      <path d="M122 225 Q126 236 128 248" stroke="${C}" stroke-width="2.4" fill="none"/>
      <!-- grass tufts -->
      <path d="M26 258 L28 248 M32 258 L36 250 M74 258 L76 250 M84 262 L88 252" stroke="${S}" stroke-width="1.5"/>
    `,

    moon: `
      <!-- moon with crescent & profile + rays & droplets -->
      <circle cx="100" cy="96" r="26" fill="${LG}" stroke="${G}" stroke-width="1.8"/>
      <path d="M100 70 A26 26 0 0 0 100 122 A19 19 0 0 1 100 70Z" fill="${C}"/>
      <path d="M106 84 Q98 92 104 98 L101 104 Q106 108 108 110" fill="none" stroke="${DB}" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="109" cy="92" r="1.5" fill="${DB}"/>
      ${rays(100, 96, 29, 40, 20, -90, false, G, 1.3)}
      ${[[56, 122], [68, 136], [132, 136], [144, 122], [86, 144], [114, 144]].map(([x, y]) => `<path d="M${x} ${y} L${x} ${y + 5}" stroke="${LG}" stroke-width="1.8" stroke-linecap="round"/>`).join("")}
      <!-- two towers -->
      <g stroke="${G}" stroke-width="1.6">
        <path d="M34 238 L34 178 L60 178 L60 238Z" fill="${B}"/>
        <path d="M32 178 L32 170 L38 170 L38 175 L43 175 L43 170 L49 170 L49 175 L55 175 L55 170 L62 170 L62 178Z" fill="${B}"/>
        <path d="M140 238 L140 178 L166 178 L166 238Z" fill="${B}"/>
        <path d="M138 178 L138 170 L144 170 L144 175 L149 175 L149 170 L155 170 L155 175 L161 175 L161 170 L168 170 L168 178Z" fill="${B}"/>
        <path d="M44 198 L50 198 L50 210 L44 210Z M150 198 L156 198 L156 210 L150 210Z" fill="${DB}"/>
      </g>
      <!-- winding path to distant hills -->
      <path d="M22 236 Q52 222 78 232 T178 230 L178 270 L22 270Z" fill="${B}" opacity="0.4"/>
      <path d="M92 270 Q84 250 98 234 Q110 222 104 214 L96 214 Q90 226 78 238 Q62 254 64 270Z" fill="${C}" opacity="0.85"/>
      <!-- dog (left) & wolf (right) baying -->
      <g stroke="${G}" stroke-width="1.4">
        <path d="M40 254 L48 238 L58 234 L64 226 L66 234 L60 240 L62 256 L56 256 L54 246 L46 256Z" fill="${C}"/>
        <path d="M136 254 L130 236 L138 228 L146 224 L144 234 L150 242 L148 256 L142 256 L140 246Z" fill="#8d82a8"/>
      </g>
      <!-- crayfish from pool -->
      <path d="M22 258 Q40 254 62 260 L62 270 L22 270Z" fill="${S}" opacity="0.8"/>
      <ellipse cx="40" cy="261" rx="6" ry="3.5" fill="${R}" stroke="${G}" stroke-width="1"/>
      <path d="M35 259 L31 255 M45 259 L49 255 M34 263 L30 266 M46 263 L50 266" stroke="${R}" stroke-width="1.8" stroke-linecap="round"/>
    `,

    sun: `
      ${sunFace(100, 100, 30, 52, true)}
      <!-- garden wall -->
      <path d="M22 212 L178 212 L178 234 L22 234Z" fill="${R}" stroke="${G}" stroke-width="1.6"/>
      <path d="M22 222 L178 222 M42 212 L42 222 M68 212 L68 222 M96 212 L96 222 M124 212 L124 222 M152 212 L152 222" stroke="${DB}" stroke-width="1.2"/>
      <!-- sunflowers rising over wall -->
      ${[[38, 184], [64, 176], [140, 176], [164, 186]].map(([x, y]) => `
        <path d="M${x} 212 L${x} ${y}" stroke="${S}" stroke-width="2.4"/>
        <path d="M${x} 198 Q${x - 10} 192 ${x - 12} 198 Q${x - 6} 204 ${x} 202" fill="${S}"/>
        ${circleDots(x, y, 10, 12, 3.4, 0, LG)}
        <circle cx="${x}" cy="${y}" r="7" fill="${DB}" stroke="${G}" stroke-width="1.4"/>
      `).join("")}
      <!-- white horse & joyful child -->
      <path d="M62 258 Q56 238 74 232 L112 230 Q124 222 130 212 L142 218 L138 228 L128 234 L124 262 L118 262 L116 244 L82 246 L78 262 L72 262 L70 246Z" fill="${C}" stroke="${G}" stroke-width="1.7"/>
      <path d="M62 236 Q52 238 52 252" stroke="${C}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M130 212 Q122 206 120 214" stroke="${LG}" stroke-width="4" fill="none"/>
      <!-- child -->
      <circle cx="100" cy="192" r="9" fill="${C}" stroke="${G}" stroke-width="1.4"/>
      ${[94, 98, 103, 107].map((x) => `<circle cx="${x}" cy="183" r="2" fill="${R}"/>`).join("")}
      <path d="M94 202 Q100 198 106 202 L108 226 L92 226Z" fill="${C}" stroke="${G}" stroke-width="1.4"/>
      <path d="M105 206 L118 192" stroke="${C}" stroke-width="3.4" stroke-linecap="round"/>
      <!-- flowing banner -->
      <path d="M118 166 L118 194" stroke="${G}" stroke-width="2"/>
      <path d="M118 166 Q136 158 156 168 L152 186 Q136 176 118 184Z" fill="${R}" stroke="${G}" stroke-width="1.4"/>
    `,

    world: `
      <!-- laurel wreath oval -->
      <ellipse cx="100" cy="166" rx="48" ry="82" fill="none" stroke="${G}" stroke-width="3"/>
      ${Array.from({ length: 28 }, (_, i) => {
        const deg = -90 + (360 / 28) * i;
        const [x, y] = xy(100, 166, 48, deg);
        const yy = 166 + (y - 166) * (82 / 48);
        return `<ellipse cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" rx="5" ry="3" fill="${S}" stroke="${G}" stroke-width="1" transform="rotate(${deg + 35} ${x.toFixed(1)} ${yy.toFixed(1)})"/>`;
      }).join("")}
      <!-- red ribbons tying wreath -->
      <path d="M92 84 L100 90 L108 84 L106 96 L100 92 L94 96Z" fill="${R}" stroke="${G}" stroke-width="1.2"/>
      <path d="M92 248 L100 242 L108 248 L106 236 L100 240 L94 236Z" fill="${R}" stroke="${G}" stroke-width="1.2"/>
      <!-- four corner figures in clouds -->
      ${cloud(36, 64, 0.48)}${cloud(164, 64, 0.48)}${cloud(36, 260, 0.48)}${cloud(164, 260, 0.48)}
      <circle cx="36" cy="62" r="5" fill="${C}"/>
      <path d="M158 60 L170 64 L164 68Z" fill="${LG}"/>
      <circle cx="36" cy="258" r="5" fill="${R}"/>
      <path d="M160 262 A5 5 0 1 1 168 260" fill="none" stroke="${G}" stroke-width="2"/>
      <!-- dancing figure with flowing scarf & two wands -->
      <circle cx="100" cy="118" r="9.5" fill="${C}" stroke="${G}" stroke-width="1.4"/>
      <path d="M90 112 Q100 102 110 112" stroke="${R}" stroke-width="2.6" fill="none"/>
      <!-- purple sash swirling -->
      <path d="M88 130 Q116 136 110 162 Q102 178 96 164 Q104 148 92 144Z" fill="${B}" stroke="${G}" stroke-width="1.3"/>
      <!-- torso & limbs in dance -->
      <path d="M92 130 Q100 126 108 130 L106 158 L94 158Z" fill="${C}" stroke="${G}" stroke-width="1.5"/>
      <path d="M93 134 L78 124 M107 134 L122 122" stroke="${C}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M95 158 L88 188 L100 198 M105 158 L110 182" stroke="${C}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <!-- two wands -->
      <path d="M72 112 L84 136 M128 110 L116 134" stroke="${LG}" stroke-width="2.4" stroke-linecap="round"/>
    `
  };

  function wrapCard(num, title, inner) {
    return `<svg viewBox="0 0 200 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${num} — ${title}" preserveAspectRatio="xMidYMid meet">
      <rect x="2" y="2" width="196" height="336" rx="14" fill="#160e26" stroke="${G}" stroke-width="2.5"/>
      <rect x="8.5" y="8.5" width="183" height="323" rx="9.5" fill="none" stroke="${G}" stroke-width="0.9" opacity="0.75"/>
      <path d="M22 270 L22 130 A78 78 0 0 1 178 130 L178 270 Z" fill="${DB}" stroke="${G}" stroke-width="1.6"/>
      ${inner}
      <path d="M24 276 L176 276" stroke="${G}" stroke-width="1" opacity="0.6"/>
      <text x="100" y="37" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-weight="600" font-size="19" letter-spacing="2.5" fill="${LG}">${num}</text>
      <text x="100" y="305" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-weight="600" font-size="${title.length > 16 ? 13.5 : 15.5}" letter-spacing="1.4" fill="${LG}">${title}</text>
      <g fill="${G}">
        <path d="M100 316 L103 320 L100 324 L97 320Z"/>
        <circle cx="88" cy="320" r="1.2"/><circle cx="112" cy="320" r="1.2"/>
      </g>
      <g fill="${G}" opacity="0.8">
        <path d="M18 20 L19.5 23.5 L23 25 L19.5 26.5 L18 30 L16.5 26.5 L13 25 L16.5 23.5Z"/>
        <path d="M182 20 L183.5 23.5 L187 25 L183.5 26.5 L182 30 L180.5 26.5 L177 25 L180.5 23.5Z"/>
      </g>
    </svg>`;
  }

  // Ornate symmetrical card back — classic gold-on-midnight mandala
  function cardBack() {
    let petals = "";
    for (let i = 0; i < 16; i++) {
      petals += `<path d="M100 170 C88 136 88 108 100 86 C112 108 112 136 100 170Z" transform="rotate(${i * 22.5} 100 170)" fill="none" stroke="${G}" stroke-width="1" opacity="0.8"/>`;
    }
    let diamondGrid = "";
    for (let y = 30; y <= 310; y += 20) {
      for (let x = 28; x <= 172; x += 20) {
        if (Math.hypot(x - 100, (y - 170) * 0.85) < 88) continue;
        diamondGrid += `<rect x="${x - 2}" y="${y - 2}" width="4" height="4" transform="rotate(45 ${x} ${y})" fill="${G}" opacity="0.45"/>`;
      }
    }
    return `<svg viewBox="0 0 200 340" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <rect x="2" y="2" width="196" height="336" rx="14" fill="#140c24" stroke="${G}" stroke-width="2.5"/>
      <rect x="9" y="9" width="182" height="322" rx="9" fill="none" stroke="${G}" stroke-width="1.2"/>
      <rect x="14" y="14" width="172" height="312" rx="6" fill="#1b1130" stroke="${G}" stroke-width="0.8"/>
      ${diamondGrid}
      <circle cx="100" cy="170" r="86" fill="#140c24" stroke="${G}" stroke-width="1.6"/>
      <circle cx="100" cy="170" r="80" fill="none" stroke="${G}" stroke-width="0.8" stroke-dasharray="2 3"/>
      ${petals}
      <circle cx="100" cy="170" r="42" fill="#1b1130" stroke="${G}" stroke-width="1.4"/>
      ${star(100, 170, 34, 13, 8, -90, G, LG, 1)}
      <circle cx="100" cy="170" r="12" fill="#140c24" stroke="${LG}" stroke-width="1.4"/>
      <path d="M105 163 A8 8 0 1 0 105 177 A6 6 0 1 1 105 163Z" fill="${LG}"/>
      <g fill="none" stroke="${G}" stroke-width="1.2">
        <path d="M30 32 A18 18 0 0 0 48 50"/>
        <path d="M170 32 A18 18 0 0 1 152 50"/>
        <path d="M30 308 A18 18 0 0 1 48 290"/>
        <path d="M170 308 A18 18 0 0 0 152 290"/>
      </g>
      ${star(36, 38, 5, 2, 8)}
      ${star(164, 38, 5, 2, 8)}
      ${star(36, 302, 5, 2, 8)}
      ${star(164, 302, 5, 2, 8)}
    </svg>`;
  }

  const CARDS = [
    {
      id: "fool", num: "0", name: "The Fool", theme: "new beginnings",
      art: scenes.fool,
      upright: {
        keywords: ["Fresh start", "Leap of faith", "Possibility"],
        meaning: "You're standing closer to the edge of something new than you think. The Fool isn't reckless — he's unburdened. This card often shows up when your heart already knows it's time to try, even if your head is asking for one more guarantee.",
        prompt: "If I trusted that I could handle what happens next, what would I try first?",
        step: "Take one small, real-world step toward the new thing this week — before you feel 'ready'."
      },
      reversed: {
        keywords: ["Hesitation", "Leap before looking", "Self-doubt"],
        meaning: "Something in you is ready to begin, but fear of looking foolish — or jumping without a net — is holding you at the cliff's edge. Sometimes reversed Fool asks you to pause and pack a bag; more often, it asks which fear is actually driving.",
        prompt: "Am I waiting for a guarantee that life never actually gives?",
        step: "Shrink the leap. Find a version of the change you can test safely in the next 7 days."
      }
    },
    {
      id: "magician", num: "I", name: "The Magician", theme: "career & action",
      art: scenes.magician,
      upright: {
        keywords: ["Resourcefulness", "Momentum", "Skill"],
        meaning: "You have more of what this situation requires than you've been giving yourself credit for. The tools on the Magician's table are already yours — talent, people, experience, timing. What's missing isn't ability; it's a clear decision to begin using them.",
        prompt: "What am I treating as 'out of reach' that I already have the first tool for?",
        step: "Pick the single skill or contact most relevant to your goal and put it to work today."
      },
      reversed: {
        keywords: ["Scattered energy", "Second-guessing", "Untapped talent"],
        meaning: "When the Magician turns, energy leaks in ten directions instead of one. You may be spinning in research, waiting for the perfect plan, or quietly talking yourself out of your own capability. Bring your focus back to one channel.",
        prompt: "Where am I confusing preparation with progress?",
        step: "Choose one priority for the next two weeks and deliberately say 'not yet' to the rest."
      }
    },
    {
      id: "priestess", num: "II", name: "The High Priestess", theme: "intuition & clarity",
      art: scenes.priestess,
      upright: {
        keywords: ["Inner knowing", "Stillness", "What lies beneath"],
        meaning: "Part of you already knows the answer — it's just quieter than everyone else's opinion. The High Priestess invites you to stop outsourcing your certainty and listen beneath the noise. Not everything needs to be forced into the light this week.",
        prompt: "What do I know in my body that I keep talking myself out of in my head?",
        step: "Give yourself ten quiet minutes without input — no feeds, no advice — and notice what surfaces."
      },
      reversed: {
        keywords: ["Inner static", "Outside noise", "Disconnected intuition"],
        meaning: "Too many voices — well-meaning friends, social media, worst-case scenarios — are drowning out your own. Reversed Priestess gently asks you to come back to your own counsel before making a promise or a decision.",
        prompt: "Whose voice am I hearing loudest, and is it actually mine?",
        step: "Pause big decisions for 48 hours and revisit how your first instinct felt."
      }
    },
    {
      id: "empress", num: "III", name: "The Empress", theme: "abundance & care",
      art: scenes.empress,
      upright: {
        keywords: ["Abundance", "Nurturing", "Creative bloom"],
        meaning: "Something in your life wants to grow — a relationship, a creative project, a business, or you yourself. The Empress reminds you that growth responds to nourishment, not pressure. Tend what's alive instead of criticizing what isn't finished.",
        prompt: "What in my life would flourish if I gave it consistent care instead of urgency?",
        step: "Do one genuinely nourishing thing today — for your body, your craft, or someone you love."
      },
      reversed: {
        keywords: ["Depletion", "Overgiving", "Creative block"],
        meaning: "You've been pouring from a cup nobody has been refilling. Reversed Empress often appears for givers — the ones holding everything together for everyone else. Receiving is not selfish; it's maintenance.",
        prompt: "Where am I giving out of guilt rather than genuine overflow?",
        step: "Practice one clean boundary this week — or accept help without apologizing for it."
      }
    },
    {
      id: "lovers", num: "VI", name: "The Lovers", theme: "love & choice",
      art: scenes.lovers,
      upright: {
        keywords: ["Connection", "Alignment", "Heart-led choice"],
        meaning: "The Lovers is about love, yes — and just as much about alignment. It's the moment when what you want, what you value, and how you act point in the same direction. In relationships, it favors honest openness over performance.",
        prompt: "Does this choice bring me closer to who I want to be — or just closer to being chosen?",
        step: "Have the honest conversation you've been polishing into something safer."
      },
      reversed: {
        keywords: ["Mixed signals", "Misalignment", "Crossed values"],
        meaning: "When hearts and values pull in different directions, chemistry alone gets exhausting. Reversed Lovers isn't a verdict on a relationship — it's an invitation to name where you and another person (or you and a goal) are out of sync.",
        prompt: "Where are we saying 'yes' on the surface while meaning something else underneath?",
        step: "Clarify one value that is non-negotiable for you before negotiating anything else."
      }
    },
    {
      id: "chariot", num: "VII", name: "The Chariot", theme: "direction & will",
      art: scenes.chariot,
      upright: {
        keywords: ["Direction", "Determination", "Forward motion"],
        meaning: "Momentum is available to you — if you point it in one direction. The Chariot's driver holds no reins; the two forces pulling the chariot move together through focus and will. Decide where you're going, and the path gets a lot less bumpy.",
        prompt: "If I stopped splitting my energy between plan A and an escape route, what could I move?",
        step: "Set one clear destination for the next 30 days and give it your first hour each morning."
      },
      reversed: {
        keywords: ["Pulling apart", "Losing grip", "Rushing"],
        meaning: "Two parts of you want different things — one racing ahead, one dragging its feet — and the chariot shudders. Reversed Chariot asks you to stop pressing harder on the accelerator and check whether you're steering.",
        prompt: "Am I moving fast because I have direction, or because slowing down scares me?",
        step: "Pause, name the real destination out loud, and drop the goal that doesn't serve it."
      }
    },
    {
      id: "strength", num: "VIII", name: "Strength", theme: "courage & patience",
      art: scenes.strength,
      upright: {
        keywords: ["Quiet courage", "Patience", "Self-compassion"],
        meaning: "This isn't the strength of pushing harder — it's the strength of staying gentle when things get intense. The woman in this card tames the lion with patience, not force. Your soft, steady persistence is working, even when it doesn't look dramatic.",
        prompt: "What would handling this with self-compassion look like instead of self-criticism?",
        step: "Meet the hardest part of your week with calm consistency rather than a fight."
      },
      reversed: {
        keywords: ["Self-doubt", "Running on empty", "Inner critic"],
        meaning: "Your outer life is holding together, but inside you're being harder on yourself than you'd ever be on someone you love. Reversed Strength is a gentle flag for exhaustion or self-doubt — not a sign of weakness.",
        prompt: "Would I speak to a friend the way I've been speaking to myself lately?",
        step: "Lower the bar to 'sustainable' for one week and let rest count as productive."
      }
    },
    {
      id: "hermit", num: "IX", name: "The Hermit", theme: "reflection & wisdom",
      art: scenes.hermit,
      upright: {
        keywords: ["Introspection", "Perspective", "Inner guidance"],
        meaning: "Stepping back isn't giving up — sometimes it's how you finally see the whole board. The Hermit carries a lantern with a single star: he doesn't light the whole mountain, just enough for the next honest step. Solitude is clarifying you right now.",
        prompt: "What becomes obvious when I stop asking for everyone's opinion and sit with my own?",
        step: "Take one unhurried solo walk without headphones and let your thoughts finish a sentence."
      },
      reversed: {
        keywords: ["Isolation", "Hiding out", "Ready to return"],
        meaning: "There is healthy retreat, and then there is hiding. Reversed Hermit asks honestly which one you've been doing — and whether the solitude that once helped you think has quietly started to keep you stuck.",
        prompt: "Is my quiet right now restoring me, or protecting me from something I need to face?",
        step: "Reach out to one trusted person and say the real thing out loud."
      }
    },
    {
      id: "wheel", num: "X", name: "Wheel of Fortune", theme: "turning points",
      art: scenes.wheel,
      upright: {
        keywords: ["Turning point", "Cycles shifting", "Good timing"],
        meaning: "Life moves in cycles, and the wheel has turned in your favor. Something that felt stuck is ready to move — sometimes through an unexpected door rather than the one you've been pushing. Stay open to timing that looks different from your plan.",
        prompt: "Where has life been nudging me toward a door I wasn't expecting?",
        step: "Say yes to one unplanned opportunity or conversation this week."
      },
      reversed: {
        keywords: ["Delays", "Repeating patterns", "Resistance to change"],
        meaning: "A cycle is trying to close, and part of you is holding the door with your foot. Delays right now aren't necessarily punishment — they can be life refusing to let an old pattern repeat on autopilot.",
        prompt: "What pattern keeps coming back in new outfits until I respond differently?",
        step: "Change one small variable in a situation that always plays out the same way."
      }
    },
    {
      id: "temperance", num: "XIV", name: "Temperance", theme: "balance & healing",
      art: scenes.temperance,
      upright: {
        keywords: ["Balance", "Integration", "Quiet healing"],
        meaning: "The middle path isn't boring — it's where things heal and last. Temperance shows up when extremes (all-in or all-out, feast or freeze) are wearing you thin. Blend, pace, and give things time to come together. Steady is working.",
        prompt: "Where have I been swinging between 'everything' and 'nothing' — and what would 70% look like?",
        step: "Choose consistency over intensity in one area for the next ten days."
      },
      reversed: {
        keywords: ["Imbalance", "Overdoing", "Out of rhythm"],
        meaning: "Something in the mix is off proportion — too much work and too little rest, too much giving and too little receiving, too much urgency and not enough space. Reversed Temperance asks for recalibration, not self-judgment.",
        prompt: "Which part of my life is taking up more than its share of my peace?",
        step: "Remove or reduce one excess before adding any new 'fix'."
      }
    },
    {
      id: "star", num: "XVII", name: "The Star", theme: "hope & renewal",
      art: scenes.star,
      upright: {
        keywords: ["Hope", "Renewal", "Quiet faith"],
        meaning: "After a hard stretch, the Star arrives like exhaling. It doesn't promise everything is instantly fixed — it reminds you that healing is already underway and you don't have to earn hope. Let yourself want good things again.",
        prompt: "What did I stop hoping for because I was tired of being disappointed?",
        step: "Reconnect with one source of inspiration — art, nature, or a person who reminds you who you are."
      },
      reversed: {
        keywords: ["Worn-down faith", "Disconnection", "Small sparks"],
        meaning: "Hope feels far away — not because you've lost it forever, but because discouragement has been loud lately. Reversed Star asks you to stop demanding blind optimism and instead look for one small, believable reason to keep going.",
        prompt: "What is one tiny thing that is still quietly working in my favor?",
        step: "Do one gentle thing that restores you tonight — nothing grand, just real."
      }
    },
    {
      id: "moon", num: "XVIII", name: "The Moon", theme: "uncertainty & intuition",
      art: scenes.moon,
      upright: {
        keywords: ["Uncertainty", "Imagination", "Seeing through fog"],
        meaning: "Things look murkier than they actually are. When the Moon appears, anxiety and imagination can paint shadows bigger than the real obstacles. You don't need to solve the whole path tonight — you need to tell what's a fact from what fear added.",
        prompt: "What do I actually know for certain, and what have I filled in with worry?",
        step: "Write down the bare facts of the situation — then separate them from the story."
      },
      reversed: {
        keywords: ["Fog lifting", "Truth emerging", "Releasing fear"],
        meaning: "Something that was confusing or unspoken is starting to come into focus. A fear you were carrying may turn out smaller than it felt in the dark — or a truth you've sensed is finally becoming clear enough to name.",
        prompt: "What truth have I suspected for a while that is becoming hard to ignore?",
        step: "Trust the clarity that's emerging and act on what you now see."
      }
    },
    {
      id: "sun", num: "XIX", name: "The Sun", theme: "joy & clarity",
      art: scenes.sun,
      upright: {
        keywords: ["Joy", "Clarity", "Confidence"],
        meaning: "Warmth, honesty, and forward energy — the Sun is one of tarot's clearest green lights. Things can be simpler and brighter than you've been bracing for. Let good news land, let yourself be seen, and don't apologize for shining a little.",
        prompt: "Where have I been bracing for rain on a day that's already sunny?",
        step: "Share your good news, your idea, or your work openly with someone."
      },
      reversed: {
        keywords: ["Clouded joy", "Delayed brightness", "High standards"],
        meaning: "The sun hasn't gone anywhere — a cloud is just passing over it. You may be postponing joy until everything is perfect, or finding it hard to feel the good that's already here. Happiness counts even in ordinary doses.",
        prompt: "What good thing happening right now am I refusing to celebrate until the rest is perfect?",
        step: "Let one small, uncomplicated pleasure in today without analyzing it."
      }
    },
    {
      id: "world", num: "XXI", name: "The World", theme: "completion & horizons",
      art: scenes.world,
      upright: {
        keywords: ["Completion", "Wholeness", "New horizon"],
        meaning: "A chapter is completing — not collapsing, completing. The World honors everything it took to get here and marks a graduation into a wider life. Before rushing to the next goal, let yourself acknowledge: you actually did this.",
        prompt: "What chapter am I allowed to close with pride — and what wider world opens next?",
        step: "Mark the milestone properly (tell someone, celebrate, write it down) before setting the next goal."
      },
      reversed: {
        keywords: ["Loose ends", "Almost there", "Closure"],
        meaning: "You're closer to the finish line than it feels — one conversation, one decision, or one lingering obligation is still unclosed. Reversed World asks you to tie that last knot instead of carrying the old chapter into the new one.",
        prompt: "What unfinished piece of business is quietly keeping me tethered to the last chapter?",
        step: "Close one loop this week — send the email, make the decision, or say the goodbye."
      }
    }
  ].map((c) => ({
    ...c,
    svg: wrapCard(c.num, c.name, c.art),
    title: c.name
  }));

  const API = {
    cards: CARDS,
    back: cardBack(),
    // Build a card face SVG by id (always upright artwork in frame)
    face(id) {
      const c = CARDS.find((k) => k.id === id);
      return c ? c.svg : "";
    }
  };

  root.TAROT_DECK = CARDS;
  root.TarotArt = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : globalThis);
