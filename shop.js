/* OVLU site shop: turns a concept site into a full standalone website.
   Pages (hash routes): home, #/shop, #/shop/<category>, #/p/<item>, #/checkout, #/enquire/<item>,
   #/done/<number>, #/about, #/contact. A bag drawer keeps items in localStorage.
   Data comes from catalogs.js (SHOPS[id]); drawings come from ART below. */
(function () {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const slug = (s) => String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const money = (n, cur) => `${Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 })} ${cur || 'JOD'}`;
  const ARW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const BAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';
  const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const OVLU_WA = 'https://wa.me/962786068221?text=' + encodeURIComponent('Hi OVLU, I saw your concept site and I want a website like it.');

  /* ---------- drawings: every product gets an illustration in its own colours ---------- */
  const sh = (c, o) => `<ellipse cx="200" cy="356" rx="${o || 120}" ry="12" fill="#000" opacity=".16"/>`;
  const ART = {
    tee: (c, c2) => `${sh(c, 130)}<path d="M128 70 L88 84 L40 130 L74 170 L102 146 V340 H298 V146 L326 170 L360 130 L312 84 L272 70 Q262 100 200 100 Q138 100 128 70Z" fill="${c}"/><path d="M128 70 Q138 100 200 100 Q262 100 272 70 Q250 86 200 86 Q150 86 128 70Z" fill="#000" opacity=".2"/><path d="M102 146 L74 170 L40 130" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="3"/><text x="200" y="220" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="36" fill="${c2}" letter-spacing="3">NOIR</text>`,
    hoodie: (c, c2) => `${sh(c, 130)}<path d="M140 62 Q200 30 260 62 L322 92 L362 236 L326 248 L298 170 V344 H102 V170 L74 248 L38 236 L78 92Z" fill="${c}"/><path d="M150 66 Q200 120 250 66 Q240 128 200 132 Q160 128 150 66Z" fill="#000" opacity=".25"/><path d="M186 132 V196 M214 132 V196" stroke="${c2}" stroke-width="4" stroke-linecap="round"/><rect x="140" y="250" width="120" height="56" rx="10" fill="#000" opacity=".14"/>`,
    cap: (c, c2) => `${sh(c, 120)}<path d="M92 250 Q92 130 200 124 Q308 130 308 250Z" fill="${c}"/><path d="M80 250 Q200 230 360 262 Q330 292 230 284 Q120 276 80 250Z" fill="${c}" opacity=".85"/><path d="M200 124 V250" stroke="#000" stroke-opacity=".15" stroke-width="3"/><circle cx="200" cy="126" r="8" fill="${c2}"/><rect x="164" y="186" width="72" height="26" rx="4" fill="${c2}"/>`,
    tote: (c, c2) => `${sh(c, 110)}<path d="M150 150 Q150 70 200 70 Q250 70 250 150" fill="none" stroke="${c}" stroke-width="12"/><path d="M110 140 H290 L300 344 H100Z" fill="${c}"/><path d="M110 140 H290 L292 170 H108Z" fill="#000" opacity=".12"/><text x="200" y="262" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="44" fill="${c2}">NOIR</text>`,
    jacket: (c, c2) => `${sh(c, 130)}<path d="M150 60 L200 92 L250 60 L320 88 L360 250 L324 262 L298 180 V344 H102 V180 L76 262 L40 250 L80 88Z" fill="${c}"/><path d="M200 92 V344" stroke="${c2}" stroke-width="5"/><path d="M150 60 L200 140 L168 160 L134 70Z M250 60 L200 140 L232 160 L266 70Z" fill="#000" opacity=".2"/><rect x="124" y="236" width="44" height="6" fill="${c2}"/><rect x="232" y="236" width="44" height="6" fill="${c2}"/>`,
    sneaker: (c, c2, c3) => `${sh(c, 150)}<g transform="translate(26 120) scale(1.45)"><path d="M10 92 H236 V102 Q236 108 228 108 H18 Q10 108 10 100Z" fill="${c3 || '#f4f4f1'}"/><path d="M12 86 L14 58 Q16 40 36 40 L70 38 Q84 20 104 16 L124 14 Q132 30 150 44 Q180 60 214 66 Q232 70 232 86Z" fill="${c}"/><path d="M12 86 L14 58 Q16 40 36 40 L48 86Z" fill="${c2}"/><path d="M168 54 Q192 62 214 66 Q232 70 232 86 H180 Q180 68 168 54Z" fill="${c2}" opacity=".9"/><path d="M62 86 L100 42 L118 42 L84 86Z" fill="${c3 || '#f4f4f1'}"/><path d="M96 26 L132 40 M90 34 L126 48 M84 42 L118 56" stroke="${c3 || '#fff'}" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>`,
    car: (c, c2) => `${sh(c, 170)}<path d="M30 270 Q30 236 70 226 L130 214 Q170 170 230 168 Q300 168 340 214 L372 226 Q384 236 382 270 Q382 284 368 284 H44 Q30 284 30 270Z" fill="${c}"/><path d="M146 214 Q180 182 230 182 Q284 182 318 214Z" fill="#0b0d12" opacity=".75"/><path d="M232 182 V214" stroke="${c}" stroke-width="6"/><path d="M40 252 H120 M300 246 H374" stroke="${c2}" stroke-width="4" stroke-linecap="round"/><circle cx="110" cy="284" r="40" fill="#111"/><circle cx="110" cy="284" r="22" fill="#8b9098"/><circle cx="302" cy="284" r="40" fill="#111"/><circle cx="302" cy="284" r="22" fill="#8b9098"/><circle cx="110" cy="284" r="7" fill="${c2}"/><circle cx="302" cy="284" r="7" fill="${c2}"/>`,
    chair: (c, c2) => `${sh(c, 100)}<path d="M136 90 Q200 70 264 90 L256 214 H144Z" fill="${c}"/><rect x="118" y="206" width="164" height="38" rx="14" fill="${c}"/><path d="M134 244 L118 348 M266 244 L282 348 M162 244 L156 330 M238 244 L244 330" stroke="${c2}" stroke-width="9" stroke-linecap="round"/>`,
    sofa: (c, c2) => `${sh(c, 160)}<rect x="66" y="140" width="268" height="110" rx="26" fill="${c}"/><rect x="40" y="186" width="66" height="110" rx="22" fill="${c}"/><rect x="294" y="186" width="66" height="110" rx="22" fill="${c}"/><rect x="96" y="224" width="208" height="62" rx="14" fill="#000" opacity=".12"/><path d="M200 150 V240" stroke="#000" stroke-opacity=".1" stroke-width="3"/><path d="M78 296 L72 344 M322 296 L328 344" stroke="${c2}" stroke-width="10" stroke-linecap="round"/>`,
    lamp: (c, c2) => `${sh(c, 80)}<path d="M136 70 H264 L300 170 H100Z" fill="${c}"/><path d="M100 170 H300" stroke="#000" stroke-opacity=".15" stroke-width="4"/><path d="M200 170 V330" stroke="${c2}" stroke-width="8"/><ellipse cx="200" cy="336" rx="64" ry="14" fill="${c2}"/><ellipse cx="200" cy="200" rx="120" ry="30" fill="#ffd98a" opacity=".22"/>`,
    table: (c, c2) => `${sh(c, 160)}<rect x="40" y="170" width="320" height="26" rx="8" fill="${c}"/><rect x="40" y="190" width="320" height="8" fill="#000" opacity=".15"/><path d="M84 198 L70 344 M316 198 L330 344 M120 198 L128 320 M280 198 L272 320" stroke="${c2}" stroke-width="10" stroke-linecap="round"/><path d="M186 150 Q186 110 200 100 Q214 110 214 150Z" fill="${c2}" opacity=".8"/><rect x="180" y="146" width="40" height="24" rx="4" fill="${c2}"/>`,
    shelf: (c, c2) => `${sh(c, 130)}<rect x="90" y="50" width="220" height="300" rx="6" fill="none" stroke="${c}" stroke-width="14"/><path d="M90 130 H310 M90 210 H310 M90 290 H310" stroke="${c}" stroke-width="12"/><rect x="116" y="84" width="22" height="40" fill="${c2}"/><rect x="142" y="94" width="18" height="30" fill="${c2}" opacity=".7"/><circle cx="262" cy="182" r="20" fill="${c2}"/><rect x="120" y="244" width="70" height="40" rx="6" fill="${c2}" opacity=".8"/>`,
    cup: (c, c2) => `${sh(c, 110)}<ellipse cx="200" cy="322" rx="140" ry="26" fill="${c2}"/><path d="M110 150 H290 L274 300 Q270 322 248 322 H152 Q130 322 126 300Z" fill="#f7f2ea"/><path d="M290 180 Q340 182 338 226 Q336 270 282 270" fill="none" stroke="#f7f2ea" stroke-width="18"/><ellipse cx="200" cy="152" rx="90" ry="20" fill="${c}"/><path d="M180 152 Q200 136 220 152 Q200 164 180 152Z" fill="#f7f2ea" opacity=".85"/><path d="M170 110 Q160 90 176 70 M210 110 Q200 86 216 64 M240 112 Q232 94 244 80" stroke="#fff" stroke-opacity=".45" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    iced: (c, c2) => `${sh(c, 80)}<path d="M136 96 H264 L248 338 H152Z" fill="#fff" opacity=".35"/><path d="M146 176 H254 L248 338 H152Z" fill="${c}"/><path d="M144 150 H256 L254 176 H146Z" fill="#f7f2ea"/><rect x="160" y="200" width="34" height="34" rx="6" fill="#fff" opacity=".45" transform="rotate(14 177 217)"/><rect x="206" y="232" width="30" height="30" rx="6" fill="#fff" opacity=".4" transform="rotate(-10 221 247)"/><path d="M226 40 L214 300" stroke="${c2}" stroke-width="10" stroke-linecap="round"/>`,
    beans: (c, c2) => `${sh(c, 110)}<path d="M120 90 H280 L300 344 H100Z" fill="${c}"/><path d="M120 90 L140 60 H260 L280 90Z" fill="${c}" opacity=".8"/><rect x="138" y="160" width="124" height="110" rx="6" fill="#f7f2ea"/><text x="200" y="208" text-anchor="middle" font-family="'Bricolage Grotesque', sans-serif" font-weight="800" font-size="26" fill="${c2}">DRIP</text><text x="200" y="240" text-anchor="middle" font-family="'Bricolage Grotesque', sans-serif" font-size="15" fill="#555">250 g</text><ellipse cx="160" cy="320" rx="12" ry="8" fill="#3b2314" transform="rotate(-20 160 320)"/>`,
    plate: (c, c2, c3) => `${sh(c, 150)}<ellipse cx="200" cy="220" rx="168" ry="120" fill="#f3ece2"/><ellipse cx="200" cy="220" rx="128" ry="90" fill="#e6ddd0"/><path d="M118 220 Q130 170 200 168 Q276 170 282 226 Q270 268 200 270 Q128 268 118 220Z" fill="${c}"/><path d="M140 212 L260 196 M146 236 L262 220 M156 256 L254 244" stroke="#000" stroke-opacity=".35" stroke-width="7" stroke-linecap="round"/><circle cx="262" cy="160" r="16" fill="${c2}"/><circle cx="286" cy="182" r="11" fill="${c3 || c2}"/><path d="M110 170 Q128 150 150 160" stroke="${c2}" stroke-width="8" fill="none" stroke-linecap="round"/>`,
    bowl: (c, c2) => `${sh(c, 140)}<path d="M60 190 H340 Q330 320 200 326 Q70 320 60 190Z" fill="#f3ece2"/><ellipse cx="200" cy="190" rx="140" ry="34" fill="${c}"/><circle cx="160" cy="184" r="20" fill="${c2}"/><circle cx="226" cy="178" r="16" fill="#f3ece2" opacity=".8"/><path d="M190 196 Q220 170 260 192" stroke="${c2}" stroke-width="8" fill="none" stroke-linecap="round"/>`,
    glass: (c, c2) => `${sh(c, 70)}<path d="M150 70 H250 Q262 170 200 200 Q138 170 150 70Z" fill="#fff" opacity=".3"/><path d="M146 120 H254 Q252 176 200 196 Q148 176 146 120Z" fill="${c}"/><path d="M200 200 V320" stroke="#fff" stroke-opacity=".5" stroke-width="7"/><ellipse cx="200" cy="326" rx="54" ry="10" fill="#fff" opacity=".5"/>`,
    card: (c, c2, c3, t) => `${sh(c, 150)}<g transform="rotate(-8 200 200)"><rect x="54" y="110" width="292" height="184" rx="18" fill="${c}"/><rect x="54" y="150" width="292" height="30" fill="#000" opacity=".18"/><text x="80" y="256" font-family="'Bebas Neue', Impact, sans-serif" font-size="40" fill="${c2}" letter-spacing="2">${esc(t || 'MEMBER')}</text><rect x="276" y="222" width="46" height="34" rx="6" fill="${c2}" opacity=".85"/></g>`,
    dumbbell: (c, c2) => `${sh(c, 150)}<rect x="110" y="190" width="180" height="20" rx="8" fill="${c2}"/><rect x="60" y="140" width="40" height="120" rx="10" fill="${c}"/><rect x="100" y="156" width="26" height="88" rx="8" fill="${c}"/><rect x="300" y="140" width="40" height="120" rx="10" fill="${c}"/><rect x="274" y="156" width="26" height="88" rx="8" fill="${c}"/>`,
    kettle: (c, c2) => `${sh(c, 100)}<path d="M150 150 Q150 80 200 80 Q250 80 250 150" fill="none" stroke="${c}" stroke-width="26"/><circle cx="200" cy="246" r="100" fill="${c}"/><rect x="166" y="220" width="68" height="40" rx="6" fill="${c2}"/><text x="200" y="250" text-anchor="middle" font-family="'Bebas Neue', Impact, sans-serif" font-size="28" fill="${c}">16</text>`,
    jar: (c, c2, c3, t) => `${sh(c, 90)}<rect x="122" y="160" width="156" height="176" rx="22" fill="${c}"/><rect x="114" y="120" width="172" height="52" rx="12" fill="${c2}"/><rect x="146" y="214" width="108" height="70" rx="6" fill="#fff" opacity=".9"/><text x="200" y="256" text-anchor="middle" font-family="'Alfa Slab One', serif" font-size="18" fill="${c2}">${esc(t || 'KLIP')}</text>`,
    tube: (c, c2, c3, t) => `${sh(c, 70)}<path d="M150 90 H250 L240 330 H160Z" fill="${c}"/><rect x="164" y="330" width="72" height="22" rx="4" fill="${c2}"/><rect x="146" y="80" width="108" height="14" rx="4" fill="#000" opacity=".2"/><text x="200" y="210" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="18" fill="${c2}" transform="rotate(-90 200 210)">${esc(t || '')}</text>`,
    glyph: (c, c2, c3, t) => `<circle cx="200" cy="196" r="128" fill="${c}"/><circle cx="200" cy="196" r="128" fill="none" stroke="${c2}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="4 10"/><g fill="none" stroke="${c2}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">${GLY[t] || GLY.star}</g>`,
    plan: (c, c2, c3, t) => { const n = +t || 2; const rooms = [[60, 70, 150, 120], [210, 70, 130, 120], [60, 190, 110, 140], [170, 190, 170, 140], [240, 70, 100, 100]].slice(0, n + 2);
      return `<rect x="50" y="60" width="300" height="280" fill="${c}" stroke="${c2}" stroke-width="10"/>${rooms.map(([x, y, w, h], i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${i % 2 ? '#fff' : c}" fill-opacity="${i % 2 ? .35 : 1}" stroke="${c2}" stroke-width="5"/>`).join('')}<path d="M170 330 A40 40 0 0 1 210 290" fill="none" stroke="${c2}" stroke-width="3"/><path d="M50 200 H40 M350 140 H360" stroke="${c3 || c2}" stroke-width="10"/>`; },
    tower: (c, c2, c3, t) => { const f = +t || 8; let w = ''; for (let i = 0; i < f; i++) w += `<rect x="134" y="${330 - (i + 1) * (250 / f)}" width="132" height="${250 / f - 6}" fill="${i % 3 === 1 ? '#ffd98a' : c2}" opacity="${i % 3 === 1 ? .8 : .35}"/>`;
      return `${sh(c, 140)}<rect x="120" y="70" width="160" height="276" fill="${c}"/>${w}<rect x="60" y="250" width="70" height="96" fill="${c}" opacity=".75"/><rect x="270" y="210" width="80" height="136" fill="${c}" opacity=".6"/>`; },
    frame: (c, c2, c3) => `${sh(c, 120)}<rect x="70" y="50" width="260" height="300" fill="#141414"/><rect x="92" y="72" width="216" height="256" fill="#f4f2ee"/><defs><linearGradient id="fg${c.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="112" y="92" width="176" height="200" fill="url(#fg${c.slice(1)})"/><path d="M112 250 L170 196 L210 230 L250 186 L288 230 V292 H112Z" fill="${c3 || '#111'}" opacity=".8"/><circle cx="246" cy="132" r="16" fill="#fff" opacity=".8"/>`,
    camera: (c, c2) => `${sh(c, 150)}<rect x="60" y="130" width="280" height="180" rx="22" fill="${c}"/><rect x="100" y="104" width="80" height="36" rx="8" fill="${c}"/><circle cx="210" cy="220" r="70" fill="#0d0d0d" stroke="${c2}" stroke-width="8"/><circle cx="210" cy="220" r="40" fill="#1e2a3a"/><circle cx="196" cy="206" r="10" fill="#fff" opacity=".5"/><rect x="290" y="150" width="28" height="16" rx="4" fill="${c2}"/>`,
    book: (c, c2) => `${sh(c, 120)}<path d="M70 110 Q140 90 200 120 V330 Q140 300 70 320Z" fill="${c}"/><path d="M330 110 Q260 90 200 120 V330 Q260 300 330 320Z" fill="${c}" opacity=".85"/><rect x="92" y="140" width="88" height="70" fill="${c2}" opacity=".7" transform="skewY(4)"/><rect x="220" y="150" width="88" height="70" fill="${c2}" opacity=".5" transform="skewY(-4)"/>`,
    tier: (c, c2, c3, t) => { const n = +t || 1; let s = ''; for (let i = 0; i < 3; i++) s += `<path d="M200 ${250 - i * 62} L330 ${190 - i * 62} L200 ${130 - i * 62} L70 ${190 - i * 62}Z" fill="${i < n ? c : 'none'}" fill-opacity="${1 - i * .2}" stroke="${c2}" stroke-width="4"/>`;
      return `${sh(c, 130)}${s}<path d="M70 190 V230 L200 290 L330 230 V190" fill="none" stroke="${c2}" stroke-width="4" opacity=".5"/>`; },
    room: (c, c2, c3) => `<defs><linearGradient id="rs${c.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="40" y="40" width="320" height="320" fill="${c3 || '#efe7da'}"/><rect x="200" y="70" width="130" height="150" fill="url(#rs${c.slice(1)})"/><path d="M265 70 V220 M200 145 H330" stroke="${c3 || '#efe7da'}" stroke-width="6"/><rect x="60" y="230" width="230" height="70" rx="10" fill="#fff"/><rect x="60" y="210" width="40" height="90" rx="8" fill="#d8cbb8"/><rect x="110" y="214" width="70" height="30" rx="10" fill="#f6f1ea"/><rect x="60" y="270" width="230" height="40" rx="6" fill="${c2}" opacity=".55"/><path d="M40 330 H360" stroke="#000" stroke-opacity=".08" stroke-width="40"/>`,
    ticket: (c, c2, c3, t) => `${sh(c, 140)}<path d="M60 140 H340 V180 Q320 200 340 220 V260 H60 V220 Q80 200 60 180Z" fill="${c}"/><path d="M260 140 V260" stroke="${c2}" stroke-width="3" stroke-dasharray="6 8"/><text x="160" y="214" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="700" font-size="30" fill="${c2}">${esc(t || 'GIFT')}</text>`
  };
  const GLY = {
    tooth: '<path d="M150 120 Q200 100 250 120 Q290 140 270 200 Q256 250 250 290 Q244 312 232 290 L214 240 Q200 226 186 240 L168 290 Q156 312 150 290 Q144 250 130 200 Q110 140 150 120Z"/>',
    spark: '<path d="M200 100 V292 M104 196 H296 M134 130 L266 262 M266 130 L134 262"/>',
    brace: '<path d="M110 196 H290"/><rect x="128" y="176" width="30" height="40" rx="6"/><rect x="185" y="176" width="30" height="40" rx="6"/><rect x="242" y="176" width="30" height="40" rx="6"/>',
    shield: '<path d="M200 96 L284 128 V196 Q284 262 200 300 Q116 262 116 196 V128Z M164 196 L192 224 L240 172"/>',
    scissors: '<circle cx="146" cy="250" r="34"/><circle cx="254" cy="250" r="34"/><path d="M168 224 L262 104 M232 224 L138 104"/>',
    razor: '<path d="M120 270 L240 150 M240 150 L290 110 L300 126 L254 166Z M120 270 Q104 290 118 300 Q132 310 150 292"/>',
    beard: '<path d="M120 130 Q130 260 200 296 Q270 260 280 130 M160 220 Q200 240 240 220 M150 170 H250"/>',
    star: '<path d="M200 100 L226 170 H300 L240 214 L262 286 L200 242 L138 286 L160 214 L100 170 H174Z"/>',
    plane: '<path d="M100 220 L300 150 L240 290 L210 230Z M210 230 L300 150"/>',
    spa: '<path d="M200 290 Q120 260 110 170 Q170 170 200 230 Q230 170 290 170 Q280 260 200 290Z M200 230 Q180 160 200 100 Q220 160 200 230"/>',
    bolt: '<path d="M220 96 L130 214 H198 L180 300 L272 176 H204Z"/>',
    bell: '<path d="M140 250 V190 Q140 130 200 130 Q260 130 260 190 V250 L280 270 H120Z M184 290 Q200 306 216 290 M200 110 V130"/>',
    code: '<path d="M160 140 L100 196 L160 252 M240 140 L300 196 L240 252 M220 120 L180 272"/>',
    chart: '<path d="M110 290 V110 M110 290 H300 M140 250 L190 200 L230 226 L290 150"/>'
  };
  const art = (it) => {
    if (it.img) return `<img src="${it.img}" alt="${esc(it.name)}" loading="lazy" draggable="false">`;
    const f = ART[it.art] || ART.glyph;
    return `<svg viewBox="0 0 400 400" role="img" aria-label="${esc(it.name)}">${f(it.c || '#888', it.c2 || '#fff', it.c3, it.t)}</svg>`;
  };
  const ptxt = (it, p, cur) => `${p === 0 ? 'Free' : `${it.from ? 'From ' : ''}${money(p, cur)}`}${it.per ? ` <small>${esc(it.per)}</small>` : ''}`;
  const tileBg = (it) => it.bg || `radial-gradient(120% 90% at 50% 20%, color-mix(in srgb, ${it.c || '#888'} 22%, var(--sbg2)) 0%, var(--sbg2) 70%)`;

  window.mountShop = function (scroller, d, cfg) {
    const S = (window.SHOPS || {})[d.id];
    if (!S) return window.mountSite(scroller, d, cfg);
    const cur = S.cur || 'JOD', items = S.items, find = (id) => items.find((x) => x.id === id);
    const L = Object.assign({ shop: 'Shop', add: 'Add to bag', bag: 'Bag', checkout: 'Checkout', place: 'Place order', all: 'All' }, S.labels || {});
    const enquire = S.mode === 'enquire';
    const nav = S.nav || [[L.shop, '#/shop'], ['About', '#/about'], ['Contact', '#/contact']];
    cfg = Object.assign({}, cfg, { nav, cta: S.cta ? S.cta[0] : cfg.cta });
    const stop = window.mountSite(scroller, d, cfg);
    const home = scroller.firstElementChild;

    /* hero: CTAs go to the shop; add a bag button */
    const ctaHref = S.cta ? S.cta[1] : '#/shop';
    home.querySelectorAll('.kh__cta, .kh__acts .kb--solid, .kf a').forEach((a) => a.setAttribute('href', ctaHref));
    const bagBtn = (cls) => enquire ? '' : `<button class="sx-bagbtn ${cls || ''}" type="button" data-sxbagopen aria-label="Open ${esc(L.bag.toLowerCase())}">${BAG}<span data-sxcount>0</span></button>`;
    const kt = home.querySelector('.kh__top'); if (kt) kt.insertAdjacentHTML('beforeend', bagBtn('sx-bagbtn--hero'));
    const kf = home.querySelector('.kf'); if (kf) kf.insertAdjacentHTML('beforeend', bagBtn('sx-bagbtn--kf'));
    if (kf) { kf.removeAttribute('aria-hidden'); kf.querySelectorAll('a').forEach((a) => a.removeAttribute('tabindex')); }

    /* home: featured items and categories, before the manifesto */
    const feat = (S.featured ? S.featured.map(find) : items.slice(0, 4)).filter(Boolean);
    const card = (it) => `<a class="sx-card" href="#/p/${it.id}"><div class="sx-card__art${it.img ? ' is-photo' : ''}" style="--tb:${tileBg(it)}">${art(it)}${it.tag ? `<em>${esc(it.tag)}</em>` : ''}</div><div class="sx-card__t"><b>${esc(it.name)}</b><span>${esc(it.cat)}</span></div><p>${ptxt(it, it.price, cur)}</p></a>`;
    const homeShop = `<section class="sx sx-home" aria-label="${esc(L.shop)}">
      <div class="sx-head"><div><p class="sx-eye">${esc(S.homeEye || L.shop)}</p><h2>${esc(S.homeTitle || 'Start here.')}</h2></div><a class="sx-link" href="#/shop">See all ${items.length} ${ARW}</a></div>
      <div class="sx-grid sx-grid--4">${feat.map(card).join('')}</div>
      <div class="sx-cats">${S.cats.map((c) => { const it = items.find((x) => x.cat === c); return `<a href="#/shop/${slug(c)}" style="--tb:${it ? tileBg(it) : 'var(--sbg2)'}"><div class="sx-cats__art">${it ? art(it) : ''}</div><b>${esc(c)}</b><span>${items.filter((x) => x.cat === c).length} ${esc(S.unit || 'items')} ${ARW}</span></a>`; }).join('')}</div>
      <ul class="sx-perks">${(S.perks || []).map(([t, s]) => `<li><b>${esc(t)}</b><span>${esc(s)}</span></li>`).join('')}</ul>
    </section>`;
    const km = home.querySelector('.km');
    if (km) km.insertAdjacentHTML('beforebegin', homeShop); else home.insertAdjacentHTML('beforeend', homeShop);
    const ft = home.querySelector('.dm-foot');
    if (ft) ft.insertAdjacentHTML('afterbegin', `<nav class="sx-footnav" aria-label="Site">${nav.map(([l, h]) => `<a href="${h}">${esc(l)}</a>`).join('')}</nav>`);

    /* the page layer and the bag drawer */
    const lum = (h) => { const n = parseInt(h.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
    const acfg = lum(d.v.ac) > 0.62 ? '#111' : '#fff';
    home.querySelector('.sx-home').style.setProperty('--acfg', acfg);
    const vars = `--bg:${d.v.bg};--fg:${d.v.fg};--ac:${d.v.ac};--mu:${d.v.mu};--df:${d.v.df};--acfg:${acfg}`;
    scroller.insertAdjacentHTML('beforeend', `<div class="sx-page sx-${S.tone || 'dark'}" style="${vars}" hidden></div>`);
    document.body.insertAdjacentHTML('beforeend', `<div class="sx-drawer sx-${S.tone || 'dark'}" style="${vars}" hidden><div class="sx-drawer__bg" data-sxbagclose></div><aside class="sx-drawer__p" role="dialog" aria-modal="true" aria-label="${esc(L.bag)}"><header><h2>${esc(L.bag)}</h2><button type="button" data-sxbagclose aria-label="Close">${X}</button></header><div class="sx-drawer__list" data-sxbaglist></div><footer data-sxbagfoot></footer></aside></div><div class="sx-toast" role="status" aria-live="polite"></div>`);
    const page = scroller.lastElementChild, drawer = document.querySelector('.sx-drawer'), toast = document.querySelector('.sx-toast');

    /* bag state */
    const KEY = `ovlu-bag-${d.id}`;
    let bag = []; try { bag = JSON.parse(localStorage.getItem(KEY) || '[]').filter((l) => find(l.id)); } catch (e) { bag = []; }
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch (e) {} paintCount(); };
    const count = () => bag.reduce((n, l) => n + l.q, 0), sub = () => bag.reduce((n, l) => n + l.q * l.p, 0);
    const fee = (s) => (S.fee == null ? 0 : (S.free && s >= S.free ? 0 : S.fee));
    const paintCount = () => document.querySelectorAll('[data-sxcount]').forEach((n) => { n.textContent = count(); n.parentNode.classList.toggle('has', count() > 0); });
    let tt;
    const say = (m) => { toast.textContent = m; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 2200); };
    const add = (id, opt, p, q) => { const l = bag.find((x) => x.id === id && x.o === opt); if (l) l.q += q || 1; else bag.push({ id, o: opt || '', p, q: q || 1 }); save(); say(`${find(id).name} added to your ${L.bag.toLowerCase()}`); };
    const paintBag = () => {
      const list = drawer.querySelector('[data-sxbaglist]'), foot = drawer.querySelector('[data-sxbagfoot]');
      if (!bag.length) { list.innerHTML = `<div class="sx-empty"><p>Your ${esc(L.bag.toLowerCase())} is empty.</p><a class="sx-btn" href="#/shop" data-sxbagclose>${esc(S.browse || `Browse the ${L.shop.toLowerCase()}`)}</a></div>`; foot.innerHTML = ''; return; }
      list.innerHTML = bag.map((l, i) => { const it = find(l.id); return `<div class="sx-line"><a class="sx-line__art${it.img ? ' is-photo' : ''}" href="#/p/${it.id}" data-sxbagclose style="--tb:${tileBg(it)}">${art(it)}</a><div><b>${esc(it.name)}</b><span>${esc(l.o || it.cat)}</span><div class="sx-qty"><button type="button" data-sxq="${i}" data-sxd="-1" aria-label="One less">−</button><output>${l.q}</output><button type="button" data-sxq="${i}" data-sxd="1" aria-label="One more">+</button></div></div><div class="sx-line__r"><b>${money(l.p * l.q, cur)}</b><button type="button" data-sxrm="${i}">Remove</button></div></div>`; }).join('');
      const s = sub(), f = fee(s);
      foot.innerHTML = `<dl><div><dt>Subtotal</dt><dd>${money(s, cur)}</dd></div>${S.fee != null ? `<div><dt>${esc(S.feeLabel || 'Delivery')}</dt><dd>${f ? money(f, cur) : 'Free'}</dd></div>` : ''}<div class="sx-tot"><dt>Total</dt><dd>${money(s + f, cur)}</dd></div></dl>${S.free && S.fee && s < S.free ? `<p class="sx-note">Add ${money(S.free - s, cur)} more for free ${esc((S.feeLabel || 'delivery').toLowerCase())}.</p>` : ''}<a class="sx-btn sx-btn--full" href="#/checkout" data-sxbagclose>${esc(L.checkout)} ${ARW}</a>`;
    };
    let lastFocus = null;
    const openBag = () => { paintBag(); lastFocus = document.activeElement; drawer.hidden = false; requestAnimationFrame(() => drawer.classList.add('on')); drawer.querySelector('header button').focus(); };
    const closeBag = () => { drawer.classList.remove('on'); setTimeout(() => { drawer.hidden = true; }, 320); if (lastFocus && lastFocus.focus) lastFocus.focus(); };

    /* shared page chrome */
    const header = () => `<header class="sx-top"><a class="sx-logo" href="#/" aria-label="${esc(d.name)} home">${d.logo}<span>${esc(cfg.brand || d.name)}</span></a><nav aria-label="Primary">${nav.map(([l, h]) => `<a href="${h}" data-sxnav="${h}">${esc(l)}</a>`).join('')}</nav>${bagBtn()}</header>`;
    const footer = () => `<footer class="sx-foot"><div class="sx-foot__grid">
        <div><a class="sx-logo" href="#/">${d.logo}<span>${esc(cfg.brand || d.name)}</span></a><p>${esc(S.footLine || d.line)}</p></div>
        <div><h3>${esc(L.shop)}</h3>${S.cats.map((c) => `<a href="#/shop/${slug(c)}">${esc(c)}</a>`).join('')}</div>
        <div><h3>${esc(cfg.brand || d.name)}</h3><a href="#/about">About</a><a href="#/contact">Contact</a>${enquire ? '' : `<button type="button" data-sxbagopen>${esc(L.bag)}</button>`}</div>
        <div><h3>Visit</h3><p>${(S.contact.address || []).map(esc).join('<br>')}</p><p>${(S.contact.hours || []).map(([a, b]) => `${esc(a)}: ${esc(b)}`).join('<br>')}</p></div>
      </div>
      <div class="sx-foot__ovlu"><span>Concept website by OVLU web studio. The brand, names, prices and details are examples.</span><a href="${OVLU_WA}" target="_blank" rel="noopener">Get a website like this ${ARW}</a></div>
      <div class="sx-foot__giant" aria-hidden="true">${esc((cfg.brand || d.name).split(' ')[0])}</div></footer>`;

    /* pages */
    const P = {};
    P.shop = (cat) => {
      const c = S.cats.find((x) => slug(x) === cat) || '';
      return `<section class="sx sx-shop"><div class="sx-title"><p class="sx-eye">${esc(L.shop)}</p><h1>${esc(c || S.shopTitle || L.shop)}</h1><p>${esc((c && S.catText && S.catText[c]) || S.shopLede || '')}</p></div>
        <div class="sx-bar"><div class="sx-chips" role="group" aria-label="Categories"><a href="#/shop" aria-current="${c ? 'false' : 'true'}">${esc(L.all)}</a>${S.cats.map((x) => `<a href="#/shop/${slug(x)}" aria-current="${x === c ? 'true' : 'false'}">${esc(x)}</a>`).join('')}</div>
        <label class="sx-sort"><span>Sort</span><select data-sxsort><option value="">Featured</option><option value="lo">Price, low to high</option><option value="hi">Price, high to low</option><option value="az">Name, A to Z</option></select></label></div>
        <p class="sx-count" data-sxn></p><div class="sx-grid" data-sxgrid></div></section>`;
    };
    const paintGrid = (cat) => {
      const c = S.cats.find((x) => slug(x) === cat);
      let list = items.filter((x) => !c || x.cat === c);
      const s = page.querySelector('[data-sxsort]').value;
      if (s === 'lo') list = list.slice().sort((a, b) => a.price - b.price);
      if (s === 'hi') list = list.slice().sort((a, b) => b.price - a.price);
      if (s === 'az') list = list.slice().sort((a, b) => a.name.localeCompare(b.name));
      page.querySelector('[data-sxgrid]').innerHTML = list.map(card).join('');
      page.querySelector('[data-sxn]').textContent = `${list.length} ${list.length === 1 ? (S.unitOne || 'item') : (S.unit || 'items')}`;
    };
    P.item = (it) => {
      const rel = items.filter((x) => x.cat === it.cat && x !== it).concat(items.filter((x) => x.cat !== it.cat)).slice(0, 4);
      const opts = it.opts || S.opts;
      const gal = it.gallery && it.gallery.length > 1 ? it.gallery : null;
      return `<section class="sx sx-pd"><nav class="sx-crumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><a href="#/shop">${esc(L.shop)}</a><span>/</span><a href="#/shop/${slug(it.cat)}">${esc(it.cat)}</a></nav>
        <div class="sx-pd__grid"><div class="sx-pd__media"><div class="sx-pd__art${it.img ? ' is-photo' : ''}" style="--tb:${tileBg(it)}" data-sxmain>${art(it)}${it.tag ? `<em>${esc(it.tag)}</em>` : ''}</div>
          ${gal ? `<div class="sx-thumbs" role="group" aria-label="Photos">${gal.map((g, i) => `<button type="button" data-sximg="${g}" aria-pressed="${i === 0}" aria-label="Photo ${i + 1}"><img src="${g}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</div>
          <div class="sx-pd__info"><p class="sx-eye">${esc(it.cat)}</p><h1>${esc(it.name)}</h1><p class="sx-price" data-sxprice>${ptxt(it, it.price, cur)}</p><p class="sx-desc">${esc(it.desc)}</p>
          ${opts ? `<fieldset class="sx-opts"><legend>${esc(opts[0])}</legend><div>${opts[1].map((o, i) => { const lab = Array.isArray(o) ? o[0] : o; const up = Array.isArray(o) ? o[1] : 0; return `<button type="button" data-sxo="${esc(lab)}" data-sxup="${up}" aria-pressed="${i === (opts[2] || 0)}">${esc(lab)}${up ? ` <small>${up > 0 ? '+' : '−'}${Math.abs(up)}</small>` : ''}</button>`; }).join('')}</div></fieldset>` : ''}
          ${enquire ? `<a class="sx-btn sx-btn--full" href="#/enquire/${it.id}">${esc(L.add)} ${ARW}</a>` : `<div class="sx-buy"><div class="sx-qty sx-qty--lg"><button type="button" data-sxpq="-1" aria-label="One less">−</button><output data-sxpqv>1</output><button type="button" data-sxpq="1" aria-label="One more">+</button></div><button class="sx-btn sx-btn--full" type="button" data-sxadd>${esc(L.add)} ${ARW}</button></div>`}
          ${(it.specs || []).length ? `<dl class="sx-specs">${it.specs.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : ''}
          <div class="sx-acc">${(S.info || []).map(([a, b], i) => `<details${i ? '' : ' open'}><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join('')}</div></div></div></section>
        <section class="sx sx-rel"><div class="sx-head"><h2>${esc(S.relTitle || 'You may also like')}</h2><a class="sx-link" href="#/shop">${esc(L.shop)} ${ARW}</a></div><div class="sx-grid sx-grid--4">${rel.map(card).join('')}</div></section>`;
    };
    const field = ([lab, type, opt]) => { const id = 'f-' + slug(lab), rq = /\(/.test(lab) || lab === 'Notes' ? '' : ' required';
      if (type === 'select') return `<label class="sx-f"><span>${esc(lab)}</span><select id="${id}"${rq}>${opt.map((o) => `<option>${esc(o)}</option>`).join('')}</select></label>`;
      if (type === 'area') return `<label class="sx-f sx-f--w"><span>${esc(lab)}</span><textarea id="${id}" rows="4"${opt ? ` placeholder="${esc(opt)}"` : ''}></textarea></label>`;
      return `<label class="sx-f${type === 'wide' ? ' sx-f--w' : ''}"><span>${esc(lab)}</span><input id="${id}" type="${type === 'wide' ? 'text' : type || 'text'}" ${type === 'tel' ? 'inputmode="tel" autocomplete="tel"' : ''}${lab === 'Full name' ? ' autocomplete="name"' : ''}${rq}${opt ? ` placeholder="${esc(opt)}"` : ''}${type === 'date' ? ` min="${new Date().toISOString().slice(0, 10)}"` : ''}></label>`; };
    const baseFields = [['Full name', 'text'], ['Phone', 'tel', '07X XXX XXXX']];
    P.checkout = () => {
      if (!bag.length) return `<section class="sx sx-title sx-mid"><p class="sx-eye">${esc(L.checkout)}</p><h1>Your ${esc(L.bag.toLowerCase())} is empty.</h1><a class="sx-btn" href="#/shop">${esc(S.browse || `Browse the ${L.shop.toLowerCase()}`)} ${ARW}</a></section>`;
      const s = sub(), f = fee(s);
      const fields = baseFields.concat(S.fields || [['City', 'select', ['Amman', 'Zarqa', 'Irbid', 'Aqaba', 'Salt', 'Madaba', 'Other']], ['Address', 'wide', 'Area, street, building']]);
      return `<section class="sx sx-co"><div class="sx-title"><p class="sx-eye">${esc(L.checkout)}</p><h1>${esc(S.coTitle || 'Almost yours.')}</h1></div>
        <form class="sx-co__grid" data-sxco novalidate><div class="sx-co__form"><h2>${esc(S.coDetails || 'Your details')}</h2><div class="sx-fields">${fields.map(field).join('')}${field(['Notes', 'area', S.notesHint || 'Anything we should know'])}</div>
          <h2>Payment</h2><div class="sx-pay">${(S.pay || ['Cash on delivery', 'CliQ transfer']).map((p, i) => `<label><input type="radio" name="pay" value="${esc(p)}"${i ? '' : ' checked'}><span>${esc(p)}</span></label>`).join('')}</div></div>
          <aside class="sx-co__sum"><h2>Summary</h2>${bag.map((l) => { const it = find(l.id); return `<div class="sx-sumline"><span>${l.q} × ${esc(it.name)}${l.o ? ` <small>${esc(l.o)}</small>` : ''}</span><b>${money(l.p * l.q, cur)}</b></div>`; }).join('')}
          <dl><div><dt>Subtotal</dt><dd>${money(s, cur)}</dd></div>${S.fee != null ? `<div><dt>${esc(S.feeLabel || 'Delivery')}</dt><dd>${f ? money(f, cur) : 'Free'}</dd></div>` : ''}<div class="sx-tot"><dt>Total</dt><dd>${money(s + f, cur)}</dd></div></dl>
          <button class="sx-btn sx-btn--full" type="submit">${esc(L.place)} ${ARW}</button><p class="sx-note">Concept site: no payment is taken and nothing is sent.</p></aside></form></section>`;
    };
    P.enquire = (it) => `<section class="sx sx-co"><div class="sx-title"><p class="sx-eye">${esc(L.add)}</p><h1>${esc(it.name)}</h1><p>${esc(S.enqLede || 'Leave your details and we call you within a day.')}</p></div>
      <form class="sx-co__grid" data-sxco data-sxenq="${it.id}" novalidate><div class="sx-co__form"><h2>Your details</h2><div class="sx-fields">${baseFields.concat(S.fields || []).map(field).join('')}${field(['Notes', 'area', S.notesHint || 'Anything we should know'])}</div></div>
      <aside class="sx-co__sum"><div class="sx-sumart${it.img ? ' is-photo' : ''}" style="--tb:${tileBg(it)}">${art(it)}</div><div class="sx-sumline"><span>${esc(it.name)}</span><b>${ptxt(it, it.price, cur)}</b></div><button class="sx-btn sx-btn--full" type="submit">${esc(S.enqBtn || 'Send request')} ${ARW}</button><p class="sx-note">Concept site: nothing is sent.</p></aside></form></section>`;
    P.done = (no) => `<section class="sx sx-title sx-mid sx-done"><div class="sx-tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5 10 17 19 7"/></svg></div><p class="sx-eye">${esc(S.doneEye || 'Order received')} · #${esc(no)}</p><h1>${esc(S.doneTitle || 'Thank you.')}</h1><p>${esc(S.doneText || 'On a real store you would now get a confirmation on WhatsApp and SMS.')}</p>
      <div class="sx-ovlu"><b>This is a concept website by OVLU.</b><span>No order was placed and no payment was taken. Want a site like this for your business, with your products and real orders?</span><a class="sx-btn" href="${OVLU_WA}" target="_blank" rel="noopener">Talk to OVLU on WhatsApp ${ARW}</a></div><a class="sx-link" href="#/">Back to ${esc(cfg.brand || d.name)} ${ARW}</a></section>`;
    P.about = () => { const A = S.about;
      return `<section class="sx sx-about"><div class="sx-title"><p class="sx-eye">About</p><h1>${esc(A.title)}</h1><p>${esc(A.lede)}</p></div>
        <div class="sx-about__art" style="--tb:${tileBg(items[A.art || 0])}">${art(items[A.art || 0])}</div>
        <div class="sx-about__body">${A.body.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <ul class="sx-nums">${A.nums.map(([n, l]) => `<li><b>${esc(n)}</b><span>${esc(l)}</span></li>`).join('')}</ul>
        <div class="sx-values">${A.values.map(([t, s], i) => `<article><span>0${i + 1}</span><h2>${esc(t)}</h2><p>${esc(s)}</p></article>`).join('')}</div>
        ${A.steps ? `<div class="sx-head"><h2>${esc(A.stepsTitle || 'How it works')}</h2></div><ol class="sx-steps">${A.steps.map(([t, s]) => `<li><b>${esc(t)}</b><span>${esc(s)}</span></li>`).join('')}</ol>` : ''}
        <div class="sx-cta"><h2>${esc(A.cta || 'Come and see for yourself.')}</h2><a class="sx-btn" href="${ctaHref}">${esc(cfg.cta)} ${ARW}</a></div></section>`; };
    P.contact = () => { const C = S.contact;
      return `<section class="sx sx-contact"><div class="sx-title"><p class="sx-eye">Contact</p><h1>${esc(C.title || 'Talk to us.')}</h1><p>${esc(C.lede || '')}</p></div>
        <div class="sx-contact__grid"><div class="sx-cards"><article><h2>Visit</h2><p>${(C.address || []).map(esc).join('<br>')}</p></article><article><h2>Hours</h2><dl>${(C.hours || []).map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></article><article><h2>Reach us</h2><p>${(C.reach || ['Phone and WhatsApp on the real site']).map(esc).join('<br>')}</p><small>Example details for this concept site.</small></article></div>
        <form class="sx-co__form sx-msg" data-sxmsg novalidate><h2>Send a message</h2><div class="sx-fields">${field(['Full name', 'text'])}${field(['Phone', 'tel', '07X XXX XXXX'])}${C.topics ? field(['Topic', 'select', C.topics]) : ''}${field(['Message', 'area', ''])}</div><button class="sx-btn" type="submit">Send ${ARW}</button><p class="sx-note" data-sxmsgout aria-live="polite"></p></form></div>
        ${S.faq ? `<div class="sx-head"><h2>Questions</h2></div><div class="sx-acc sx-acc--faq">${S.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>` : ''}</section>`; };

    /* router */
    const TITLES = { shop: L.shop, about: 'About', contact: 'Contact', checkout: L.checkout };
    const baseTitle = document.title;
    let homeScroll = 0, onHome = true;
    const route = () => {
      const h = location.hash || '';
      if (!h.startsWith('#/') || h === '#/') {
        if (!onHome) { page.hidden = true; page.innerHTML = ''; home.hidden = false; onHome = true; document.title = baseTitle;
          const t = h && h !== '#/' ? home.querySelector(h) : null; scroller.scrollTop = t ? t.offsetTop : homeScroll; }
        return;
      }
      if (onHome) homeScroll = scroller.scrollTop;
      const parts = h.slice(2).split('/'), k = parts[0], a = decodeURIComponent(parts[1] || '');
      let html = '', title = TITLES[k];
      if (k === 'shop') html = P.shop(a || '');
      else if (k === 'p' && find(a)) { html = P.item(find(a)); title = find(a).name; }
      else if (k === 'enquire' && find(a)) { html = P.enquire(find(a)); title = find(a).name; }
      else if (k === 'checkout') html = P.checkout();
      else if (k === 'done') { html = P.done(a || '0000'); title = 'Thank you'; }
      else if (k === 'about') html = P.about();
      else if (k === 'contact') html = P.contact();
      else html = `<section class="sx sx-title sx-mid"><p class="sx-eye">404</p><h1>This page moved.</h1><a class="sx-btn" href="#/">Home ${ARW}</a></section>`;
      page.innerHTML = header() + `<main class="sx-main">${html}</main>` + footer();
      home.hidden = true; page.hidden = false; onHome = false;
      document.title = `${title || 'Page'} · ${cfg.brand || d.name}`;
      page.querySelectorAll('[data-sxnav]').forEach((n) => { const v = n.getAttribute('data-sxnav'); if (h === v || (v !== '#/' && h.startsWith(v + '/'))) n.setAttribute('aria-current', 'page'); });
      if (k === 'shop') { paintGrid(a || ''); page.querySelector('[data-sxsort]').addEventListener('change', () => paintGrid(a || '')); }
      if (k === 'p' && find(a)) wireItem(find(a));
      paintCount();
      scroller.scrollTop = 0;
      const h1 = page.querySelector('h1'); if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    };
    const wireItem = (it) => {
      const opts = it.opts || S.opts; let q = 1, up = 0, opt = opts ? (Array.isArray(opts[1][opts[2] || 0]) ? opts[1][opts[2] || 0][0] : opts[1][opts[2] || 0]) : '';
      const pr = page.querySelector('[data-sxprice]');
      const paint = () => { pr.innerHTML = ptxt(it, it.price + up, cur); };
      if (opts) { const pre = page.querySelector('.sx-opts [aria-pressed="true"]'); up = pre ? +pre.dataset.sxup : 0; paint(); }
      page.querySelectorAll('.sx-opts button').forEach((b) => b.addEventListener('click', () => { page.querySelectorAll('.sx-opts button').forEach((x) => x.setAttribute('aria-pressed', x === b)); opt = b.dataset.sxo; up = +b.dataset.sxup; paint(); }));
      page.querySelectorAll('[data-sxpq]').forEach((b) => b.addEventListener('click', () => { q = Math.max(1, Math.min(20, q + +b.dataset.sxpq)); page.querySelector('[data-sxpqv]').textContent = q; }));
      const ad = page.querySelector('[data-sxadd]'); if (ad) ad.addEventListener('click', () => { add(it.id, opt, it.price + up, q); ad.classList.add('ok'); setTimeout(() => ad.classList.remove('ok'), 900); });
      page.querySelectorAll('.sx-thumbs button').forEach((b) => b.addEventListener('click', () => { page.querySelectorAll('.sx-thumbs button').forEach((x) => x.setAttribute('aria-pressed', x === b)); const im = page.querySelector('[data-sxmain] img'); if (im) im.src = b.dataset.sximg; }));
    };

    /* events */
    const onClick = (e) => {
      const t = e.target;
      if (t.closest('[data-sxbagopen]')) { e.preventDefault(); openBag(); return; }
      if (t.closest('[data-sxbagclose]')) { if (!t.closest('a')) e.preventDefault(); closeBag(); return; }
      const qb = t.closest('[data-sxq]'); if (qb) { const l = bag[+qb.dataset.sxq]; l.q = Math.max(0, l.q + +qb.dataset.sxd); if (!l.q) bag.splice(+qb.dataset.sxq, 1); save(); paintBag(); return; }
      const rm = t.closest('[data-sxrm]'); if (rm) { bag.splice(+rm.dataset.sxrm, 1); save(); paintBag(); }
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !drawer.hidden) closeBag(); });
    document.addEventListener('submit', (e) => {
      const f = e.target;
      if (f.matches('[data-sxco]')) { e.preventDefault(); const bad = [...f.querySelectorAll('[required]')].find((x) => !x.value.trim()); if (bad) { bad.focus(); bad.closest('.sx-f').classList.add('err'); say('Please fill in the highlighted field.'); return; }
        const no = String(Math.floor(1000 + Math.random() * 9000)); if (!f.dataset.sxenq) { bag = []; save(); } location.hash = `#/done/${no}`; }
      if (f.matches('[data-sxmsg]')) { e.preventDefault(); f.querySelector('[data-sxmsgout]').textContent = 'Thanks. On the real site this goes straight to the team. This concept site does not send messages.'; f.reset(); }
    });
    document.addEventListener('input', (e) => { const w = e.target.closest && e.target.closest('.sx-f.err'); if (w) w.classList.remove('err'); });
    window.addEventListener('hashchange', route);
    paintCount(); route();
    return stop;
  };
})();
