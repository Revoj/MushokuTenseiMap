/* =========================================================
   ART — ilustraciones SVG originales generadas a partir de datos.
   Retratos, paisajes, escudos, emblemas, mapa y escenas.
   ========================================================= */
const Art = (() => {
  let uid = 0;
  const id = p => `${p}${++uid}`;
  const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const hex = h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); };
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const dark = (c, t) => mix(c, '#000000', t), light = (c, t) => mix(c, '#ffffff', t);

  /* ---------- Símbolos (caja 100x100, trazo) ---------- */
  const SYM = {
    crown:'M18 70 L24 34 L40 52 L50 26 L60 52 L76 34 L82 70 Z M18 78 H82',
    cross:'M50 16 V84 M28 38 H72 M50 16 a6 6 0 1 1 0 .1',
    star:'M50 14 L59 40 L86 40 L64 56 L72 83 L50 67 L28 83 L36 56 L14 40 L41 40 Z',
    tower:'M30 84 V40 L50 20 L70 40 V84 Z M30 40 H70 M44 84 V66 a6 6 0 0 1 12 0 V84 M40 52 h6 M54 52 h6',
    dragon:'M20 70 C30 40 50 30 70 34 L84 22 L80 40 C86 52 78 66 64 70 C54 72 48 64 54 56 C44 58 38 70 30 80 Z M66 42 a2 2 0 1 0 .1 0',
    sun:'M50 32 a18 18 0 1 0 .1 0 M50 10 V22 M50 78 V90 M10 50 H22 M78 50 H90 M22 22 L30 30 M70 70 L78 78 M78 22 L70 30 M22 78 L30 70',
    horn:'M28 80 C20 50 30 26 52 16 C42 34 44 52 56 64 M72 80 C80 50 70 26 48 16 M36 80 H64',
    paw:'M50 56 C36 56 28 70 34 80 C40 88 60 88 66 80 C72 70 64 56 50 56 Z M30 46 a7 9 0 1 0 .1 0 M44 34 a7 9 0 1 0 .1 0 M58 34 a7 9 0 1 0 .1 0 M72 46 a7 9 0 1 0 .1 0',
    wing:'M50 80 C30 60 16 40 18 18 C30 30 40 32 50 30 C60 32 70 30 82 18 C84 40 70 60 50 80 Z M50 30 V80',
    sword:'M50 10 L56 22 V66 H44 V22 Z M32 66 H68 M50 66 V86 M44 90 H56',
    tree:'M50 14 C28 20 22 44 34 54 C24 66 36 78 50 72 C64 78 76 66 66 54 C78 44 72 20 50 14 Z M50 50 V88 M40 88 H60',
    hand:'M34 84 V48 M34 48 C34 40 42 40 42 48 V30 C42 22 50 22 50 30 V26 C50 18 58 18 58 26 V30 C58 24 66 24 66 32 V60 C66 76 58 84 46 84 Z',
    armor:'M30 22 H70 L76 40 L66 46 V82 H34 V46 L24 40 Z M50 22 V82 M34 56 H66',
    skull:'M50 16 C30 16 22 32 24 48 C25 58 32 60 32 66 V76 H68 V66 C68 60 75 58 76 48 C78 32 70 16 50 16 Z M40 46 a6 6 0 1 0 .1 0 M60 46 a6 6 0 1 0 .1 0 M46 76 V84 M54 76 V84',
    wolf:'M22 26 L36 40 H64 L78 26 L74 56 L50 84 L26 56 Z M40 54 a3 3 0 1 0 .1 0 M60 54 a3 3 0 1 0 .1 0 M46 68 L50 72 L54 68',
    eye:'M10 50 C30 22 70 22 90 50 C70 78 30 78 10 50 Z M50 38 a12 12 0 1 0 .1 0',
    flame:'M50 88 C30 88 22 70 30 54 C34 62 40 62 40 56 C36 40 44 24 54 14 C54 30 72 38 72 60 C72 76 64 88 50 88 Z',
    drop:'M50 14 C40 34 26 46 26 62 a24 24 0 0 0 48 0 C74 46 60 34 50 14 Z',
    leaf:'M18 72 C30 36 60 20 86 18 C82 46 64 76 28 80 Z M18 82 L60 42',
    rock:'M20 76 L30 40 L52 26 L74 36 L82 70 L60 84 Z M30 40 L50 52 L74 36 M50 52 L60 84',
    heal:'M42 18 H58 V42 H82 V58 H58 V82 H42 V58 H18 V42 H42 Z',
    circle:'M50 12 a38 38 0 1 0 .1 0 M50 22 L74 64 H26 Z M50 78 L26 36 H74 Z',
    aura:'M50 14 C64 30 80 40 80 60 a30 30 0 0 1 -60 0 C20 40 36 30 50 14 Z M50 40 C58 48 64 54 64 62 a14 14 0 0 1 -28 0 C36 54 42 48 50 40 Z',
    spark:'M50 10 L56 44 L90 50 L56 56 L50 90 L44 56 L10 50 L44 44 Z',
    candle:'M40 84 V44 H60 V84 Z M50 44 V36 M50 20 C44 28 46 34 50 36 C54 34 56 28 50 20 Z M32 84 H68',
    swords:'M18 18 L70 70 M82 18 L30 70 M62 78 L78 62 M22 62 L38 78 M18 18 L28 20 L20 28 Z M82 18 L72 20 L80 28 Z',
    path:'M14 86 C40 70 30 54 50 46 C70 38 62 24 86 14',
    rings:'M38 50 a16 16 0 1 0 .1 0 M62 50 a16 16 0 1 0 .1 0',
    book:'M16 24 C30 20 42 22 50 30 C58 22 70 20 84 24 V78 C70 74 58 76 50 84 C42 76 30 74 16 78 Z M50 30 V84'
  };
  const sym = (name, x, y, s, stroke, sw = 4, fill = 'none') =>
    `<path d="${SYM[name] || SYM.star}" transform="translate(${x},${y}) scale(${s / 100})" fill="${fill}" stroke="${stroke}" stroke-width="${sw * 100 / s}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
  const symStroke = (name, x, y, s, stroke, w) =>
    `<g transform="translate(${x},${y}) scale(${s / 100})"><path d="${SYM[name] || SYM.star}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></g>`;

  /* ---------- Círculo mágico ---------- */
  function magicCircle(cx, cy, r, col, seed, op = .55) {
    const R = rng(seed); const n = 6 + Math.floor(R() * 3) * 2; let pts = '';
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 - Math.PI / 2; pts += `${cx + Math.cos(a) * r * .78},${cy + Math.sin(a) * r * .78} `; }
    let runes = '';
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2, x = cx + Math.cos(a) * r * .9, y = cy + Math.sin(a) * r * .9, k = R();
      runes += k < .33 ? `<path d="M${x - 3} ${y - 4}l3 8l3 -8" />` : k < .66 ? `<circle cx="${x}" cy="${y}" r="2.2"/>` : `<path d="M${x - 3} ${y}h6M${x} ${y - 4}v8"/>`;
    }
    return `<g fill="none" stroke="${col}" opacity="${op}" stroke-width="1.4">
      <circle cx="${cx}" cy="${cy}" r="${r}"/><circle cx="${cx}" cy="${cy}" r="${r * .82}" stroke-dasharray="2 5"/>
      <circle cx="${cx}" cy="${cy}" r="${r * .6}"/><polygon points="${pts}"/>
      <polygon points="${pts.split(' ').filter(Boolean).filter((_, i) => i % 2 === 0).join(' ')}" opacity=".7"/>
      <g stroke-width="1.2">${runes}</g></g>`;
  }

  /* ---------- Retratos ---------- */
  function portrait(c, opts = {}) {
    const L = c.look || {}, g = id('p'), R = rng(hash(c.id));
    const hair = L.hair || '#555', skin = L.skin || '#e8c8a8', eyes = L.eyes || '#333', aura = L.aura || '#d4ac55';
    const ex = L.extras || [], st = L.style || 'short';
    const cloth = dark(mix(aura, '#2a2440', .55), .25), clothL = light(cloth, .18);
    const hD = dark(hair, .3), hL = light(hair, .25), sD = dark(skin, .16);
    const isMask = st === 'mask';
    let back = '', front = '', extra = '', behind = '';

    // arma detrás
    const w = L.weapon;
    if (w === 'staff') behind += `<line x1="318" y1="470" x2="298" y2="110" stroke="#6b4a2b" stroke-width="9" stroke-linecap="round"/><circle cx="297" cy="100" r="17" fill="${aura}" filter="url(#glow)" opacity=".95"/><circle cx="297" cy="100" r="25" fill="none" stroke="${light(aura, .4)}" opacity=".6"/>`;
    if (w === 'sword') behind += `<g transform="rotate(-28 300 300)"><rect x="292" y="70" width="16" height="260" rx="3" fill="#cfd6dc"/><rect x="298" y="70" width="4" height="250" fill="#fff" opacity=".6"/><rect x="268" y="322" width="64" height="12" rx="4" fill="#8f6b25"/><rect x="294" y="334" width="12" height="50" fill="#3a2a1a"/></g>`;
    if (w === 'spear') behind += `<g transform="rotate(20 200 260)"><rect x="296" y="50" width="9" height="450" fill="#e9e2d0"/><path d="M300 10 l14 50 h-28z M282 40 v-26 l8 16z M318 40 v-26 l-8 16z" fill="#d9e0e6"/></g>`;
    if (w === 'book') behind += `<g transform="translate(286 112) rotate(12)" filter="url(#glow)"><path d="M0 0 C14 -5 26 -3 34 5 C42 -3 54 -5 68 0 V44 C54 40 42 42 34 50 C26 42 14 40 0 44 Z" fill="${light(aura, .5)}" stroke="${aura}" stroke-width="2"/></g>`;
    if (w === 'fist') behind += `<circle cx="96" cy="410" r="40" fill="${aura}" opacity=".25" filter="url(#glow)"/><circle cx="304" cy="410" r="40" fill="${aura}" opacity=".25" filter="url(#glow)"/>`;
    if (ex.includes('arms')) behind += `<g fill="${dark(skin, .2)}" opacity=".95"><path d="M110 360 C60 330 40 270 50 220 L70 224 C70 270 90 310 130 330Z"/><path d="M290 360 C340 330 360 270 350 220 L330 224 C330 270 310 310 270 330Z"/><path d="M100 420 C40 410 16 370 20 330 L40 334 C44 370 70 390 110 392Z"/><path d="M300 420 C360 410 384 370 380 330 L360 334 C356 370 330 390 290 392Z"/></g>`;

    // pelo trasero
    if (st === 'long' || st === 'curl') back += `<path d="M120 200 C110 300 112 380 128 430 L272 430 C288 380 290 300 280 200 C270 120 130 120 120 200Z" fill="${hD}"/>`;
    if (st === 'curl') back += [0, 1].map(s => { const x = s ? 290 : 110; return `<g fill="${hair}" stroke="${hD}" stroke-width="3">${[0, 1, 2, 3].map(i => `<ellipse cx="${x}" cy="${250 + i * 42}" rx="${26 - i * 3}" ry="22"/>`).join('')}</g>`; }).join('');
    if (st === 'pony') back += `<path d="M250 150 C330 160 340 260 318 360 C306 320 300 260 268 210Z" fill="${hD}"/>`;
    if (st === 'twin') back += `<path d="M130 170 C70 190 60 300 84 400 C100 330 120 270 150 220Z M270 170 C330 190 340 300 316 400 C300 330 280 270 250 220Z" fill="${hD}"/>`;
    if (st === 'bun') back += `<circle cx="200" cy="128" r="34" fill="${hair}" stroke="${hD}" stroke-width="3"/>`;
    if (st === 'hood') back += `<path d="M100 330 C96 200 130 110 200 104 C270 110 304 200 300 330Z" fill="#1e1e26"/>`;

    // cuerpo
    const body = `<path d="M48 500 C52 400 100 350 168 330 L232 330 C300 350 348 400 352 500Z" fill="${cloth}"/>
      <path d="M168 330 L200 400 L232 330" fill="none" stroke="${clothL}" stroke-width="5"/>
      <path d="M60 500 C70 430 110 380 160 360" fill="none" stroke="${clothL}" stroke-width="3" opacity=".5"/>
      <path d="M340 500 C330 430 290 380 240 360" fill="none" stroke="${clothL}" stroke-width="3" opacity=".5"/>
      <rect x="176" y="268" width="48" height="70" rx="18" fill="${sD}"/>`;

    // cabeza y rostro
    let face = `<ellipse cx="200" cy="215" rx="64" ry="76" fill="${skin}"/>
      <path d="M150 262 C170 296 230 296 250 262" fill="${sD}" opacity=".35"/>`;
    if (ex.includes('elf')) face = `<path d="M140 210 L92 168 L146 236Z M260 210 L308 168 L254 236Z" fill="${skin}" stroke="${sD}" stroke-width="2"/>` + face;
    if (!isMask) {
      face += `<g><ellipse cx="174" cy="222" rx="13" ry="${c.sex === 'f' ? 15 : 12}" fill="#fff"/><ellipse cx="226" cy="222" rx="13" ry="${c.sex === 'f' ? 15 : 12}" fill="#fff"/>
        <ellipse cx="175" cy="224" rx="9" ry="${c.sex === 'f' ? 12 : 10}" fill="${eyes}"/><ellipse cx="225" cy="224" rx="9" ry="${c.sex === 'f' ? 12 : 10}" fill="${eyes}"/>
        <circle cx="175" cy="225" r="4" fill="#111"/><circle cx="225" cy="225" r="4" fill="#111"/>
        <circle cx="178" cy="219" r="3" fill="#fff"/><circle cx="228" cy="219" r="3" fill="#fff"/>
        <path d="M158 ${c.sex === 'f' ? 206 : 204} q16 -8 30 0 M212 ${c.sex === 'f' ? 206 : 204} q16 -8 30 0" stroke="${hD}" stroke-width="${c.sex === 'f' ? 3 : 4.5}" fill="none" stroke-linecap="round"/>
        <path d="M200 236 l-3 12 h5" stroke="${sD}" stroke-width="2" fill="none"/>
        <path d="M188 262 q12 6 24 0" stroke="${dark(skin, .45)}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        ${c.sex === 'f' ? `<ellipse cx="160" cy="248" rx="10" ry="5" fill="#e88" opacity=".25"/><ellipse cx="240" cy="248" rx="10" ry="5" fill="#e88" opacity=".25"/>` : ''}</g>`;
    } else {
      // Hitogami: mosaico
      let m = '';
      for (let y = 140; y < 300; y += 16) for (let x = 130; x < 270; x += 16) {
        const dx = (x + 8 - 200) / 66, dy = (y + 8 - 215) / 80; if (dx * dx + dy * dy > 1) continue;
        const v = 200 + Math.floor(R() * 55); m += `<rect x="${x}" y="${y}" width="16" height="16" fill="rgb(${v},${v},${v + (R() * 10 | 0)})"/>`;
      }
      face = `<g opacity=".95">${m}</g>`;
    }

    // pelo delantero
    const fringe = (y1 = 178) => {
      const R2 = rng(hash(c.id + 'f')); let d = `M134 ${y1 + 20} C130 140 168 124 200 124 C232 124 270 140 266 ${y1 + 20} `;
      const n = 7; for (let i = n; i >= 0; i--) { const x = 134 + (132 / n) * i; d += `L${x} ${y1 + (i % 2 ? 0 : 22 + R2() * 14)} `; } return d + 'Z';
    };
    if (['short', 'long', 'pony', 'twin', 'braids', 'curl', 'bun'].includes(st)) {
      front += `<path d="${fringe(st === 'short' && c.sex === 'm' ? 168 : 180)}" fill="${hair}"/>`;
      front += `<path d="M150 150 C170 136 200 132 226 138" stroke="${hL}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`;
      if (st !== 'short' && st !== 'bun') front += `<path d="M136 196 C126 250 130 300 140 330 L150 250 Z M264 196 C274 250 270 300 260 330 L250 250Z" fill="${hair}"/>`;
    }
    if (st === 'braids') front += [150, 250].map(x => `<g fill="${hair}" stroke="${hD}" stroke-width="2">${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${x + (x < 200 ? -8 : 8)}" cy="${300 + i * 26}" rx="12" ry="15"/>`).join('')}</g>`).join('');
    if (st === 'spiky') { let d = 'M132 214 '; for (let i = 0; i <= 8; i++) { const x = 132 + i * 17; d += `L${x} ${i % 2 ? 110 + R() * 20 : 150} `; } front += `<path d="${d} L268 214 C260 160 240 146 200 146 C160 146 140 160 132 214Z" fill="${hair}"/>`; }
    if (st === 'bald') front += `<path d="M138 196 C140 150 170 138 200 138 C230 138 260 150 262 196 C246 170 154 170 138 196Z" fill="${hair}" opacity=".45"/>`;
    if (st === 'hood') front += `<path d="M120 300 C116 190 148 124 200 120 C252 124 284 190 280 300 C270 220 250 170 200 168 C150 170 130 220 120 300Z" fill="#2a2a36"/><ellipse cx="200" cy="215" rx="70" ry="34" fill="#000" opacity=".25"/>`;
    if (isMask) front += `<ellipse cx="200" cy="215" rx="70" ry="82" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/>`;

    // extras
    if (ex.includes('cat') || ex.includes('dog')) {
      const cat = ex.includes('cat');
      extra += cat ? `<path d="M140 156 L136 88 L184 134Z M260 156 L264 88 L216 134Z" fill="${hair}" stroke="${hD}" stroke-width="3"/><path d="M146 144 L144 104 L172 132Z M254 144 L256 104 L228 132Z" fill="#e8a0a0" opacity=".6"/>`
        : `<path d="M140 150 C110 140 104 200 122 230 C134 200 140 180 150 166Z M260 150 C290 140 296 200 278 230 C266 200 260 180 250 166Z" fill="${hD}"/>`;
    }
    if (ex.includes('horns')) extra += `<path d="M150 150 C120 120 118 80 140 60 C138 90 150 110 170 136Z M250 150 C280 120 282 80 260 60 C262 90 250 110 230 136Z" fill="#2a2030" stroke="#6a5a80" stroke-width="2"/>`;
    if (ex.includes('gem')) extra += `<path d="M200 156 l10 14 l-10 14 l-10 -14z" fill="#e0405a" stroke="#fff" stroke-width="1.5" filter="url(#glow)"/>`;
    if (ex.includes('glasses')) extra += `<g fill="none" stroke="#2a2a2a" stroke-width="3.5"><circle cx="174" cy="222" r="20"/><circle cx="226" cy="222" r="20"/><path d="M194 220 h12 M154 218 l-18 -6 M246 218 l18 -6"/></g><circle cx="174" cy="222" r="20" fill="#cfe" opacity=".12"/><circle cx="226" cy="222" r="20" fill="#cfe" opacity=".12"/>`;
    if (ex.includes('eyepatch')) extra += `<path d="M130 196 L270 240" stroke="#1a1a1a" stroke-width="4"/><ellipse cx="226" cy="224" rx="19" ry="16" fill="#1a1a1a"/>`;
    if (ex.includes('beard')) extra += `<path d="M142 236 C146 300 176 320 200 322 C224 320 254 300 258 236 C246 272 226 282 200 282 C174 282 154 272 142 236Z" fill="${hair}" opacity=".92"/>`;
    if (ex.includes('crown')) extra += `<path d="M156 140 L162 104 L180 124 L200 96 L220 124 L238 104 L244 140Z" fill="#e8c35a" stroke="#8f6b25" stroke-width="2"/><circle cx="200" cy="118" r="5" fill="#c33"/>`;
    if (ex.includes('helm')) extra += `<path d="M128 200 C126 130 160 110 200 110 C240 110 274 130 272 200 L256 196 C254 150 236 136 200 136 C164 136 146 150 144 196Z" fill="#3a3a4a" stroke="#8a8aa0" stroke-width="2"/>`;
    if (ex.includes('veil')) extra += `<path d="M134 200 C134 180 160 176 200 176 C240 176 266 180 266 200 L262 244 C240 252 160 252 138 244Z" fill="#f4f1ea" stroke="#cfc8b8" stroke-width="2"/><path d="M160 214 q14 -8 28 0 M212 214 q14 -8 28 0" stroke="#333" stroke-width="3" fill="none"/>`;

    const bg = `<defs><radialGradient id="${g}b" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${mix(aura, '#1c2744', .45)}"/><stop offset=".6" stop-color="#151d33"/><stop offset="1" stop-color="#0a0e1a"/></radialGradient></defs>
      <rect width="400" height="500" fill="url(#${g}b)"/>
      ${magicCircle(200, 215, 175, aura, hash(c.id), .45)}
      ${Array.from({ length: 18 }, () => `<circle cx="${R() * 400}" cy="${R() * 500}" r="${R() * 2 + .6}" fill="${light(aura, .5)}" opacity="${R() * .6 + .2}"/>`).join('')}`;
    const img = c.img ? `<image href="${c.img}" width="400" height="500" preserveAspectRatio="xMidYMid slice"/>` : '';
    return `<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${c.n}">${bg}${img ? img : behind + back + body + face + front + extra}
      <rect width="400" height="500" fill="url(#${g}v)"/><defs><linearGradient id="${g}v" x1="0" y1="0" x2="0" y2="1"><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs></svg>`;
  }

  /* ---------- Paisajes por tipo ---------- */
  const SKY = {
    city:['#f5b36b', '#7b5a8c', '#2a2440'], village:['#f8d98a', '#9cc3d6', '#5f8fb0'], capital:['#ffd58f', '#d98a6a', '#4a3a6a'],
    forest:['#cfe6a8', '#5f9e6f', '#1f3d2e'], desert:['#ffe3a0', '#f0a560', '#b0603a'], mountain:['#e8eef5', '#9fb4cc', '#4a5d7a'],
    sea:['#bfe6f0', '#5fa8c8', '#1f4d6a'], sky:['#ffffff', '#b9d4f0', '#6a8fc8'], dungeon:['#3a2a5a', '#1a1430', '#08060f'],
    port:['#ffd08f', '#e88a6a', '#3a4a7a'], school:['#c8d8ff', '#8a8ad0', '#2a2a5a'], ruin:['#d8b888', '#8a6a5a', '#2a2030'],
    myth:['#f3d78f', '#9b7be0', '#140f2a'], war:['#ffb070', '#b0402a', '#2a0f0f'], catastrophe:['#e8f8ff', '#6fe0d2', '#141a3a'],
    night:['#3a4a8a', '#1a2350', '#070a18']
  };
  function hills(R, y, amp, col, w = 640, n = 7) {
    let d = `M0 360 L0 ${y} `; const step = w / n;
    for (let i = 0; i <= n; i++) { const x = i * step, yy = y - R() * amp; d += `Q${x - step / 2} ${yy - amp * .4} ${x} ${yy} `; }
    return `<path d="${d} L${w} 360Z" fill="${col}"/>`;
  }
  function peaks(R, y, h, col, snow, w = 640, n = 6) {
    let d = `M0 360 L0 ${y} `, s = ''; const step = w / n;
    for (let i = 0; i < n; i++) {
      const x0 = i * step, px = x0 + step * (.3 + R() * .4), py = y - h * (.5 + R() * .5);
      d += `L${px} ${py} L${x0 + step} ${y - R() * h * .2} `;
      if (snow) s += `<path d="M${px} ${py} l${-step * .12} ${h * .22} l${step * .06} -${h * .05} l${step * .06} ${h * .07} l${step * .06} -${h * .09} l${step * .06} ${h * .06}Z" fill="${snow}"/>`;
    }
    return `<path d="${d} L${w} 360Z" fill="${col}"/>${s}`;
  }
  function landscape(type, seed = 1, opts = {}) {
    const R = rng(hash(type + seed)), g = id('l'), sk = SKY[type] || SKY.myth;
    const W = opts.w || 640, H = 360;
    let s = `<defs><linearGradient id="${g}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sk[2]}"/><stop offset=".55" stop-color="${sk[1]}"/><stop offset="1" stop-color="${sk[0]}"/></linearGradient>
      <radialGradient id="${g}g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#${g}s)"/>`;
    const night = ['dungeon', 'school', 'myth', 'catastrophe', 'night', 'ruin'].includes(type);
    if (night) for (let i = 0; i < 50; i++) s += `<circle cx="${R() * W}" cy="${R() * H * .6}" r="${R() * 1.4 + .3}" fill="#fff" opacity="${R() * .8}"/>`;
    const sx = 80 + R() * (W - 160), sy = 60 + R() * 60;
    s += `<circle cx="${sx}" cy="${sy}" r="70" fill="url(#${g}g)" opacity=".7"/><circle cx="${sx}" cy="${sy}" r="${night ? 20 : 28}" fill="${night ? '#f4f1e0' : '#fff6d8'}" opacity=".95"/>`;
    if (!night) for (let i = 0; i < 4; i++) { const cx = R() * W, cy = 40 + R() * 90; s += `<g fill="#fff" opacity=".45"><ellipse cx="${cx}" cy="${cy}" rx="${50 + R() * 40}" ry="12"/><ellipse cx="${cx + 30}" cy="${cy - 8}" rx="30" ry="12"/></g>`; }
    const far = mix(sk[1], sk[2], .35), mid = mix(sk[2], '#1a1a2a', .25), near = dark(sk[2], .45);

    switch (type) {
      case 'mountain': s += peaks(R, 250, 170, far, light(far, .7)) + peaks(R, 300, 120, mid, light(mid, .6)) + hills(R, 330, 30, near); break;
      case 'forest':
        s += hills(R, 240, 40, far);
        for (let l = 0; l < 3; l++) { const col = [mid, dark(mid, .2), near][l], base = 260 + l * 40; for (let i = 0; i < 22; i++) { const x = R() * W, h = 60 + R() * 70 + l * 20; s += `<path d="M${x} ${base - h} L${x + 18 + l * 4} ${base + 20} L${x - 18 - l * 4} ${base + 20}Z" fill="${col}"/>`; } }
        s += `<rect y="320" width="${W}" height="40" fill="${near}"/>`; break;
      case 'desert':
        s += `<path d="M120 260 L180 170 L240 260Z" fill="${dark(sk[0], .3)}" opacity=".7"/><path d="M200 262 L240 200 L280 262Z" fill="${dark(sk[0], .35)}" opacity=".7"/>`;
        s += hills(R, 270, 30, mix(sk[0], sk[1], .5), W, 4) + hills(R, 310, 30, sk[1], W, 3) + hills(R, 345, 20, dark(sk[1], .2), W, 3); break;
      case 'sea':
        s += `<rect y="230" width="${W}" height="130" fill="${dark(sk[2], .15)}"/>`;
        for (let i = 0; i < 9; i++) s += `<path d="M0 ${250 + i * 13} q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#fff" opacity="${.15 + i * .03}" transform="translate(${-R() * 40} 0)"/>`;
        s += `<path d="M${W * .6} 240 l60 0 l-10 16 l-40 0z" fill="#3a2a1a"/><path d="M${W * .6 + 30} 240 v-60 l26 50z" fill="#f1e4c6"/>`; break;
      case 'sky':
        s += `<g><path d="M${W / 2 - 150} 210 C${W / 2 - 100} 300 ${W / 2 + 100} 300 ${W / 2 + 150} 210Z" fill="#6a6a7a"/><ellipse cx="${W / 2}" cy="210" rx="150" ry="22" fill="#9fb48a"/>`;
        s += `<g fill="#e8eef5" stroke="#8a9ab0" stroke-width="2">${[-70, -30, 10, 50].map((dx, i) => `<rect x="${W / 2 + dx}" y="${120 - i % 2 * 30}" width="30" height="${90 + i % 2 * 30}"/><path d="M${W / 2 + dx - 4} ${120 - i % 2 * 30} l19 -30 l19 30z" fill="#7a8aa8"/>`).join('')}</g></g>`;
        for (let i = 0; i < 5; i++) { const cx = R() * W, cy = 260 + R() * 80; s += `<ellipse cx="${cx}" cy="${cy}" rx="${80 + R() * 60}" ry="20" fill="#fff" opacity=".7"/>`; } break;
      case 'dungeon':
        s += peaks(R, 360, 300, '#120c22', null, W, 4);
        s += `<path d="M${W / 2 - 90} 360 C${W / 2 - 90} 220 ${W / 2 + 90} 220 ${W / 2 + 90} 360Z" fill="#000"/>`;
        s += magicCircle(W / 2, 320, 60, '#6fe0d2', seed, .8);
        s += `<ellipse cx="${W / 2}" cy="320" rx="80" ry="30" fill="#6fe0d2" opacity=".18" filter="url(#glow)"/>`; break;
      case 'ruin':
        s += hills(R, 270, 30, far) + `<ellipse cx="${W / 2}" cy="320" rx="260" ry="40" fill="${dark(sk[0], .4)}"/>`;
        for (let i = 0; i < 6; i++) { const x = 100 + R() * (W - 200); s += `<rect x="${x}" y="${280 - R() * 30}" width="${8 + R() * 10}" height="${30 + R() * 30}" fill="${near}" transform="rotate(${R() * 30 - 15} ${x} 300)"/>`; }
        s += `<rect x="${W / 2 - 3}" y="0" width="6" height="320" fill="#6fe0d2" opacity=".25" filter="url(#glow)"/>`; break;
      case 'war': case 'catastrophe': case 'myth': case 'night':
        s += peaks(R, 290, 120, mid, null) + hills(R, 330, 25, near); break;
      default: { // city, capital, village, port, school
        s += peaks(R, 240, 80, far, null) + hills(R, 280, 30, mid);
        const n = type === 'village' ? 6 : 11, base = type === 'village' ? 310 : 300;
        if (type === 'village') { s += `<g opacity=".6">${Array.from({ length: 8 }, (_, i) => `<path d="M0 ${312 + i * 7} L${W} ${300 + i * 9}" stroke="${light(sk[0], .2)}" stroke-width="3"/>`).join('')}</g>`; }
        for (let i = 0; i < n; i++) {
          const x = 30 + i * ((W - 60) / n) + R() * 10, w = 30 + R() * 25, h = type === 'village' ? 26 + R() * 14 : 40 + R() * 70;
          s += `<rect x="${x}" y="${base - h}" width="${w}" height="${h + 60}" fill="${near}"/>`;
          s += `<path d="M${x - 5} ${base - h} L${x + w / 2} ${base - h - (type === 'village' ? 20 : 26 + R() * 30)} L${x + w + 5} ${base - h}Z" fill="${dark(near, .2)}"/>`;
          for (let k = 0; k < 3; k++) if (R() > .4) s += `<rect x="${x + 6 + R() * (w - 14)}" y="${base - h + 10 + k * 14}" width="5" height="7" fill="#ffd98a" opacity=".9"/>`;
        }
        if (type === 'capital' || type === 'school') {
          const cx = W / 2; s += `<g fill="${dark(near, .1)}"><rect x="${cx - 60}" y="170" width="120" height="140"/><rect x="${cx - 18}" y="110" width="36" height="200"/><path d="M${cx - 26} 110 L${cx} 50 L${cx + 26} 110Z"/>
            <rect x="${cx - 78}" y="150" width="26" height="160"/><path d="M${cx - 84} 150 L${cx - 65} 105 L${cx - 46} 150Z"/><rect x="${cx + 52}" y="150" width="26" height="160"/><path d="M${cx + 46} 150 L${cx + 65} 105 L${cx + 84} 150Z"/></g>
            ${type === 'school' ? `<circle cx="${cx}" cy="80" r="10" fill="#6fe0d2" filter="url(#glow)"/>` : `<path d="M${cx} 50 v-18 l16 6 l-16 6" fill="#c33"/>`}`;
        }
        if (type === 'port') s += `<rect y="310" width="${W}" height="50" fill="${dark(sk[2], .1)}"/><path d="M${W * .7} 300 l70 0 l-12 18 l-46 0z" fill="#2a1a0a"/><path d="M${W * .7 + 34} 300 v-70 l30 60z" fill="#f1e4c6"/>`;
        s += `<rect y="330" width="${W}" height="30" fill="${dark(near, .3)}"/>`;
      }
    }
    return s;
  }
  const scene = (type, seed, ratio = '16/9', overlay = '') => {
    const H = 360, W = ratio === '21/8' ? 945 : ratio === '3/2' ? 540 : 640;
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${landscape(type, seed, { w: W })}${overlay}</svg>`;
  };
  const placeArt = (p, ratio) => p.img ? `<img src="${p.img}" alt="" loading="lazy">` : scene(p.type, p.id, ratio);

  const EV_SCENE = { myth: 'myth', war: 'war', catastrophe: 'catastrophe', politics: 'capital', journey: null, birth: 'village', death: 'night', bond: null, battle: 'war', discovery: null };
  const EV_SYM = { myth: 'circle', war: 'swords', catastrophe: 'spark', politics: 'crown', journey: 'path', birth: 'star', death: 'candle', bond: 'rings', battle: 'swords', discovery: 'eye' };
  function eventArt(e, placeType, ratio = '21/8') {
    const t = EV_SCENE[e.type] || placeType || 'mountain';
    const W = ratio === '21/8' ? 945 : 640, cx = W / 2;
    let ov = `<g filter="url(#glow)">${symStroke(EV_SYM[e.type] || 'star', cx - 55, 125, 110, '#fff6d8', 5)}</g>`;
    if (e.type === 'catastrophe') ov = `<rect x="${cx - 40}" y="0" width="80" height="360" fill="#e8f8ff" opacity=".35" filter="url(#glow)"/><circle cx="${cx}" cy="180" r="90" fill="#6fe0d2" opacity=".35" filter="url(#glow)"/>` + ov;
    if (e.type === 'myth') ov = magicCircle(cx, 180, 150, '#f3d78f', hash(e.id), .6) + ov;
    if (e.type === 'war' || e.type === 'battle') ov += Array.from({ length: 14 }, (_, i) => `<circle cx="${(i * 71) % W}" cy="${200 + (i * 37) % 120}" r="${4 + i % 4}" fill="#ffb070" opacity=".6" filter="url(#glow)"/>`).join('');
    return `<svg viewBox="0 0 ${W} 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${landscape(t, e.id, { w: W })}<rect width="${W}" height="360" fill="#000" opacity=".15"/>${ov}</svg>`;
  }

  /* ---------- Escudos y emblemas ---------- */
  function crest(n) {
    const c = n.crest, g = id('c');
    return `<svg viewBox="0 0 150 180" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${light(c.c1, .15)}"/><stop offset="1" stop-color="${dark(c.c1, .3)}"/></linearGradient></defs>
      <path d="M75 6 L140 26 V90 C140 136 108 162 75 174 C42 162 10 136 10 90 V26 Z" fill="url(#${g})" stroke="#d4ac55" stroke-width="5"/>
      <path d="M75 18 L128 34 V90 C128 128 102 150 75 160 C48 150 22 128 22 90 V34 Z" fill="none" stroke="${c.c2}" stroke-width="2" opacity=".7"/>
      ${symStroke(c.sym, 37, 50, 76, c.c2, 6)}</svg>`;
  }
  function emblem(name, col, seed = 1) {
    const g = id('e');
    return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="${g}"><stop offset="0" stop-color="${mix(col, '#1c2744', .3)}"/><stop offset="1" stop-color="#0a0e1a"/></radialGradient></defs>
      <rect width="120" height="120" fill="url(#${g})"/>${magicCircle(60, 60, 54, col, seed, .55)}<g filter="url(#glow)">${symStroke(name, 30, 30, 60, light(col, .3), 5)}</g></svg>`;
  }
  const schoolArt = m => {
    const t = { fire: 'war', water: 'sea', wind: 'mountain', earth: 'desert', heal: 'capital', summon: 'dungeon', eye: 'night', aura: 'war' }[m.kind] || 'myth';
    const S = { fire: 'flame', water: 'drop', wind: 'leaf', earth: 'rock', heal: 'heal', summon: 'circle', eye: 'eye', aura: 'aura' }[m.kind];
    return `<svg viewBox="0 0 540 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${landscape(t, m.id, { w: 540 })}<rect width="540" height="360" fill="#0a0e1a" opacity=".35"/>
      ${magicCircle(270, 180, 130, m.col, hash(m.id), .8)}<g filter="url(#glow)">${symStroke(S, 215, 125, 110, light(m.col, .35), 5)}</g></svg>`;
  };

  /* ---------- Iconos de línea ---------- */
  const ICON = {
    home:'M3 11 12 4l9 7v9h-6v-6H9v6H3z', map:'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
    characters:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-7 8-7s8 3 8 7', timeline:'M12 3v18M12 7h6M12 12H6M12 17h6',
    events:'M4 5h16v15H4zM4 9h16M9 3v4M15 3v4', rankings:'M6 21V11M12 21V5M18 21v-7', nations:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',
    cosmos:'M12 12m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0M12 3a9 9 0 0 1 0 18M12 3a9 9 0 0 0 0 18M3 12h18', magic:'M12 2l2.5 6.5L21 9l-5 4.5L17.5 21 12 17l-5.5 4L8 13.5 3 9l6.5-.5z',
    myth:'M12 3a9 9 0 1 0 .1 0M12 7l4 7H8z', war:'M4 4l16 16M20 4L4 20', catastrophe:'M13 2L4 14h7l-1 8 9-12h-7z', politics:'M3 18l2-11 4 5 3-7 3 7 4-5 2 11z',
    journey:'M3 20c5-3 3-7 8-9s4-6 10-8', birth:'M12 3l2.6 5.6L20 9.5l-4 4.3 1 6.2-5-3-5 3 1-6.2-4-4.3 5.4-.9z', death:'M10 21V10h4v11M12 10V7M12 3c-1.5 2-1 3 0 4 1-1 1.5-2 0-4',
    bond:'M9 12a4 4 0 1 0 .1 0M15 12a4 4 0 1 0 .1 0', battle:'M4 4l16 16M20 4L4 20M8 20l-4-4M16 20l4-4', discovery:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 .1 0'
  };
  const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n] || ICON.magic}"/></svg>`;

  /* ---------- Mapa del mundo ---------- */
  function worldMap(continents) {
    const g = id('m');
    let waves = '';
    const R = rng(77);
    for (let i = 0; i < 70; i++) { const x = R() * 1600, y = R() * 1000; waves += `<path d="M${x} ${y} q8 -6 16 0 t16 0" fill="none" stroke="#7a6a4a" stroke-width="1.2" opacity=".35"/>`; }
    const coast = b => {
      const [cx, cy, rx, ry, seed] = b, R2 = rng(seed), n = 64, ph = [R2() * 6, R2() * 6, R2() * 6];
      const pts = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2;
        const k = 1 + .09 * Math.sin(a * 3 + ph[0]) + .06 * Math.sin(a * 7 + ph[1]) + .04 * Math.sin(a * 13 + ph[2]) + (R2() - .5) * .07;
        return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; });
      let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)} `;
      for (let i = 0; i < n; i++) { const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
        d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)} `; }
      return d + 'Z';
    };
    const isles = [[560, 560, 22, 12, 41], [1140, 470, 30, 16, 42], [470, 470, 18, 12, 43], [1540, 600, 26, 40, 44], [90, 470, 34, 22, 45], [1000, 960, 40, 16, 46]]
      .map(b => `<path d="${coast(b)}" fill="#cbb98a" stroke="#4a3622" stroke-width="2"/>`).join('');
    const conts = isles + continents.map(c => {
      if (c.blob) c = { ...c, shape: coast(c.blob) };
      return `<g class="cont" data-c="${c.id}">
        <path d="${c.shape}" fill="#6a5534" opacity=".25" transform="translate(6 8)" filter="url(#rough)"/>
        <path d="${c.shape}" fill="none" stroke="#4a3622" stroke-width="1" opacity=".35" transform="translate(${(c.label[0]) * -.03} ${(c.label[1]) * -.03}) scale(1.03)"/>
        <path d="${c.shape}" fill="${c.color}" stroke="#4a3622" stroke-width="2.5" filter="url(#rough)"/>
        <path d="${c.shape}" fill="url(#${g}h)" opacity=".55" filter="url(#rough)"/>
        <text class="cont-label" x="${c.label[0]}" y="${c.label[1]}" text-anchor="middle" data-i18n-cont="${c.id}"></text></g>`;
    }).join('');
    // decoraciones: montañas y bosques dibujados
    let deco = '';
    const mts = [[740, 300], [770, 290], [800, 305], [1290, 210], [1320, 200], [1420, 860], [1390, 850], [850, 190], [870, 180]];
    mts.forEach(([x, y]) => deco += `<path d="M${x - 16} ${y + 12} L${x} ${y - 14} L${x + 16} ${y + 12}" fill="#8a7050" stroke="#4a3622" stroke-width="1.6"/><path d="M${x - 5} ${y - 6} L${x} ${y - 14} L${x + 5} ${y - 6}" fill="#f4f1ea"/>`);
    const trees = [[600, 640], [620, 660], [650, 630], [670, 655], [590, 670], [700, 640], [630, 690], [1100, 230], [1040, 250]];
    trees.forEach(([x, y]) => deco += `<path d="M${x} ${y - 14} L${x + 9} ${y + 6} L${x - 9} ${y + 6}Z" fill="#4f7a3a" stroke="#2e4a22" stroke-width="1.2"/>`);
    const dunes = [[230, 200], [300, 240], [200, 290], [340, 180]];
    dunes.forEach(([x, y]) => deco += `<path d="M${x - 20} ${y} q20 -14 40 0" fill="none" stroke="#8a6a3a" stroke-width="1.6"/>`);
    // rosa de los vientos
    const rose = `<g transform="translate(1460 470)" opacity=".85"><circle r="60" fill="none" stroke="#4a3622" stroke-width="1.5"/><circle r="48" fill="none" stroke="#4a3622" stroke-dasharray="3 4"/>
      <path d="M0 -70 L10 -10 L0 0 L-10 -10Z M0 70 L10 10 L0 0 L-10 10Z M-70 0 L-10 -10 L0 0 L-10 10Z M70 0 L10 -10 L0 0 L10 10Z" fill="#8d2b2b" stroke="#4a3622"/>
      <path d="M0 -70 L10 -10 L0 0Z M0 70 L-10 10 L0 0Z M-70 0 L-10 10 L0 0Z M70 0 L10 -10 L0 0Z" fill="#f1e4c6"/>
      <text y="-78" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="18" fill="#4a3622">N</text></g>`;
    // serpiente marina decorativa
    const serpent = `<g opacity=".5" fill="none" stroke="#4a3622" stroke-width="2.5"><path d="M820 960 c20 -30 40 -30 60 0 c20 30 40 30 60 0 c20 -30 40 -30 60 0"/><path d="M1000 960 l14 -10 l-2 14z" fill="#4a3622"/></g>
      <g opacity=".5" transform="translate(110 620)" fill="none" stroke="#4a3622" stroke-width="2"><path d="M0 40 L70 40 L58 58 L12 58Z"/><path d="M34 40 V-10 L64 32Z"/><path d="M30 40 V0 L6 34Z"/></g>`;
    const frame = `<rect x="8" y="8" width="1584" height="984" fill="none" stroke="#4a3622" stroke-width="3"/><rect x="20" y="20" width="1560" height="960" fill="none" stroke="#8f6b25" stroke-width="1.2"/>`;
    return `<svg id="worldsvg" viewBox="0 0 1600 1000" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="${g}s" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#e9dbb7"/><stop offset="1" stop-color="#b89c68"/></radialGradient>
      <radialGradient id="${g}h" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient></defs>
      <g id="mapview"><rect width="1600" height="1000" fill="url(#${g}s)"/><rect width="1600" height="1000" filter="url(#paper)" fill="#fff" opacity=".6"/>
      ${waves}${serpent}${conts}${deco}<g id="pins"></g>${rose}${frame}</g></svg>`;
  }

  /* ---------- Cosmología: hexagrama de seis mundos ---------- */
  function cosmos(worlds) {
    const cx = 300, cy = 300, r = 190;
    let s = magicCircle(cx, cy, 280, '#d4ac55', 3, .5);
    const pts = worlds.map((w, i) => { const a = (i / 6) * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
    s += `<polygon points="${pts.filter((_, i) => i % 2 === 0).map(p => p.join(',')).join(' ')}" fill="none" stroke="#d4ac55" stroke-width="1.5" opacity=".7"/>`;
    s += `<polygon points="${pts.filter((_, i) => i % 2).map(p => p.join(',')).join(' ')}" fill="none" stroke="#d4ac55" stroke-width="1.5" opacity=".7"/>`;
    worlds.forEach((w, i) => {
      const [x, y] = pts[i], g = id('w');
      s += `<g class="world-face" data-w="${w.id}" tabindex="0"><defs><radialGradient id="${g}" cx=".35" cy=".3"><stop offset="0" stop-color="${light(w.col, .5)}"/><stop offset="1" stop-color="${dark(w.col, .5)}"/></radialGradient></defs>
        <circle cx="${x}" cy="${y}" r="64" fill="url(#${g})" stroke="#f3d78f" stroke-width="2.5"/>
        <circle cx="${x}" cy="${y}" r="74" fill="none" stroke="${w.col}" stroke-dasharray="3 5" opacity=".8"/>
        <text x="${x}" y="${y + 96}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="15" fill="#f3d78f" data-wname="${w.id}"></text></g>`;
    });
    s += `<circle cx="${cx}" cy="${cy}" r="52" fill="#0a0e1a" stroke="#f3d78f" stroke-width="2"/><g filter="url(#glow)">${symStroke('spark', cx - 30, cy - 30, 60, '#fff6d8', 4)}</g>`;
    return `<svg viewBox="-20 -20 640 660" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  }

  /* ---------- Escena de portada ---------- */
  function hero() {
    const R = rng(11);
    let stars = ''; for (let i = 0; i < 160; i++) stars += `<circle cx="${R() * 1600}" cy="${R() * 600}" r="${R() * 1.6 + .3}" fill="#fff" opacity="${R() * .8 + .1}"/>`;
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a18"/><stop offset=".55" stop-color="#1d2552"/><stop offset=".8" stop-color="#5a3a6a"/><stop offset="1" stop-color="#c8785a"/></linearGradient>
      <radialGradient id="hm"><stop offset="0" stop-color="#fff8e0"/><stop offset=".3" stop-color="#fff8e0" stop-opacity=".4"/><stop offset="1" stop-color="#fff8e0" stop-opacity="0"/></radialGradient>
      <linearGradient id="hf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1120" stop-opacity="0"/><stop offset="1" stop-color="#0c1120"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#hs)"/>${stars}
      <circle cx="1220" cy="220" r="220" fill="url(#hm)"/><circle cx="1220" cy="220" r="78" fill="#fbf3dc"/><circle cx="1250" cy="200" r="70" fill="#1d2552" opacity=".08"/>
      <g transform="translate(800 470)">${magicCircle(0, 0, 330, '#d4ac55', 5, .28)}</g>
      <g transform="translate(260 180)" opacity=".9"><path d="M-110 70 C-70 150 70 150 110 70Z" fill="#2a2440"/><ellipse cx="0" cy="70" rx="110" ry="16" fill="#3a3a5a"/>
        <g fill="#2f3050">${[-60, -28, 4, 36].map((dx, i) => `<rect x="${dx}" y="${-10 - i % 2 * 26}" width="24" height="${80 + i % 2 * 26}"/><path d="M${dx - 3} ${-10 - i % 2 * 26} l15 -26 l15 26z"/>`).join('')}</g>
        <circle cx="16" cy="-60" r="4" fill="#f3d78f" filter="url(#glow)"/></g>
      ${peaks(rng(3), 640, 260, '#2a2a50', '#8a8ab0', 1600, 9)}
      ${peaks(rng(8), 720, 200, '#1a1d38', '#5a5a80', 1600, 7)}
      <g fill="#0f1326">${Array.from({ length: 60 }, (_, i) => { const x = i * 27 + R() * 10, h = 40 + R() * 60; return `<path d="M${x} ${800 - h} L${x + 14} 820 L${x - 14} 820Z"/>`; }).join('')}</g>
      <g transform="translate(560 690)"><path d="M0 60 V20 L20 0 L40 20 V60Z M60 60 V30 L75 14 L90 30 V60Z M110 60 V10 L125 -10 L140 10 V60Z" fill="#0f1326"/>
        <rect x="16" y="30" width="6" height="9" fill="#ffd98a"/><rect x="72" y="38" width="5" height="8" fill="#ffd98a"/><rect x="122" y="22" width="5" height="8" fill="#ffd98a"/></g>
      <rect y="560" width="1600" height="340" fill="url(#hf)"/></svg>`;
  }

  return { portrait, landscape, scene, placeArt, eventArt, crest, emblem, schoolArt, icon, worldMap, cosmos, hero, magicCircle, mix, light, dark, hash };
})();
