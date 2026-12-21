/* KOVA Fit Room: a 3D mannequin built from the shopper's height and weight, wearing the chosen pieces in real centimetres.
   Garments are simple shapes sized from the size chart below, so a size that is too big hangs long and wide. It is an estimate, not a photo. */
(() => {
  const TAU = Math.PI * 2, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
  const halfW = (C, d) => C / (TAU * Math.sqrt((1 + d * d) / 2)); // half width of an ellipse with circumference C and depth ratio d

  /* ---------- size chart (centimetres) ---------- */
  const TOPS = { tee: { add: 0, len: 0, sleeve: [23, 1], rib: 0 }, knit: { add: 3, len: -5, sleeve: [52, 2], rib: 1 }, hoodie: { add: 4, len: 0, sleeve: [53, 2], rib: 1, hood: 1 }, jacket: { add: 5, len: -3, sleeve: [54, 2], rib: 1, collar: 1 }, puffer: { add: 9, len: -6, sleeve: [54, 2], rib: 1, collar: 1, puff: 1 } };
  const LEGS = { wide: { hem: 9.8, knee: 10.2, inseam: 79 }, balloon: { hem: 8.6, knee: 12, inseam: 79 }, barrel: { hem: 7.8, knee: 11, inseam: 77 }, cargo: { hem: 7.2, knee: 8.4, inseam: 79 }, short: { hem: 9.6, knee: 9.6, inseam: 19, short: 1 } }; // leg radius at the knee and hem
  const topSpec = (kind, i) => { const k = TOPS[kind]; return { w: 56 + 3 * i + k.add, L: 66 + 2 * i + k.len, S: k.sleeve[0] + k.sleeve[1] * i, ref: 90 + 6 * i, refH: 168 + 6 * i, k }; };
  const botSpec = (kind, opt, i) => { const k = LEGS[kind], inch = /^\d+$/.test(opt) ? +opt : 30 + 2 * i; return { C: inch * 2.54, I: k.inseam + (k.short ? i : (inch - 28) * .5), k }; };

  /* ---------- body estimate ---------- */
  const body = (H, W) => {
    const bmi = W / (H / 100) ** 2, k = H / 175, g = clamp(Math.sqrt(bmi / 22), .78, 1.5);
    const chest = .53 * H * (1 + (bmi - 22) * .03), waist = .45 * H * (1 + (bmi - 22) * .045), hip = .54 * H * (1 + (bmi - 22) * .026);
    const dep = clamp(.7 + (bmi - 22) * .012, .64, .96);
    const B = { H, W, bmi, k, g, chest, waist, hip, dep, pantWaist: waist + 4,
      yA: .045 * H, yK: .285 * H, yC: .47 * H, yHip: .525 * H, yW: .62 * H, yCh: .735 * H, yS: .815 * H, yN: .84 * H, yHead: .93 * H, headR: .064 * H,
      cA: halfW(chest, dep), wA: halfW(waist, dep), hA: halfW(hip, dep), sh: .118 * H * (1 + (g - 1) * .55), neckR: 5.4 * k * Math.sqrt(g),
      armR: 4.4 * k * g ** 1.1, foreR: 3.5 * k * g, U: .175 * H, F: .15 * H, calfR: 5.4 * k * g };
    B.thighR = Math.min(B.hA * .52, 8.6 * k * g ** 1.2);
    B.prof = [[B.hA * .5, B.yC - 3], [B.hA * .96, B.yC + 2], [B.hA, B.yHip], [B.wA, B.yW], [B.cA, B.yCh], [Math.max(B.cA * .96, B.sh * .93), B.yS - 3], [B.sh * .62, B.yS + 1.5], [B.neckR, B.yN + 1]];
    B.R = (y) => { const p = B.prof; if (y <= p[0][1]) return p[0][0]; for (let i = 1; i < p.length; i++) if (y <= p[i][1]) return lerp(p[i - 1][0], p[i][0], (y - p[i - 1][1]) / (p[i][1] - p[i - 1][1])); return p[p.length - 1][0]; };
    return B;
  };

  /* ---------- verdicts ---------- */
  const LEVELS = [['Too small', 'It would pull across the body.'], ['Snug', 'Closer than it was designed to sit.'], ['True fit', 'Sits the way it was designed.'], ['Roomy', 'Looser and longer than designed.'], ['Too big', 'It would hang off you.']];
  const level = (d, a, b) => (d < -b ? 0 : d < -a ? 1 : d <= a ? 2 : d <= b ? 3 : 4);
  const judge = (B, p, opt) => {
    const f = p.fit, i = Math.max(0, p.opts[1].indexOf(opt)), notes = [];
    if (f.slot === 'head') return { lv: 2, notes: ['One size, adjustable.'], best: p.opts[1][0] };
    let lv, best = 0, bd = 1e9;
    if (f.slot === 'top') {
      const s = topSpec(f.kind, i); lv = level(s.ref - B.chest, 3, 9);
      p.opts[1].forEach((o, j) => { const d = Math.abs(topSpec(f.kind, j).ref - B.chest) + Math.abs(topSpec(f.kind, j).refH - B.H) * .15; if (d < bd) { bd = d; best = j; } });
      const hemToCrotch = (B.yN - s.L * .96) - B.yC;
      if (hemToCrotch < -B.H * .075) notes.push('Long on you: the hem reaches your thigh.'); else if (hemToCrotch > B.H * .085) notes.push('Short on you: it ends above the waistband.');
      const sl = s.S + Math.max(0, (s.w * .92 - 2 * B.sh) / 2) * .7; if (s.k.sleeve[0] > 40) { if (sl > B.U + B.F + 9 * B.k) notes.push('Sleeves cover your hands.'); else if (sl < B.U + B.F - 5 * B.k) notes.push('Sleeves end above the wrist.'); }
      notes.push(`Garment chest ${s.w * 2} cm · your chest about ${Math.round(B.chest)} cm`);
    } else {
      const s = botSpec(f.kind, opt, i); lv = level(s.C - B.pantWaist, 2.5, 7.5);
      p.opts[1].forEach((o, j) => { const d = Math.abs(botSpec(f.kind, o, j).C - B.pantWaist); if (d < bd) { bd = d; best = j; } });
      if (!s.k.short) { const ex = s.I - (B.yC - 3); if (ex > 5) notes.push('Long on you: the hem stacks on the floor.'); else if (ex < -7) notes.push('Short on you: it ends above the ankle.'); }
      notes.push(`Waistband ${Math.round(s.C)} cm · your waist about ${Math.round(B.pantWaist)} cm`);
    }
    return { lv, notes, best: p.opts[1][best] };
  };

  /* ---------- three.js scene ---------- */
  let threeP = null;
  const loadThree = (src) => threeP || (threeP = new Promise((ok, no) => { if (window.THREE) return ok(window.THREE); const s = document.createElement('script'); s.src = src; s.onload = () => ok(window.THREE); s.onerror = () => { threeP = null; no(new Error('three')); }; document.head.appendChild(s); }));

  /* photo textures: the real product photo is wrapped on the garment (front photo on the front half, back photo on the back half) */
  const texCache = {};
  const loadImg = (src) => new Promise((ok) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = src; });
  const makeTex = (T, p, f, b) => {
    const W = 400, Hh = 500, cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
    const scan = (im) => { const c = cv(W, Hh), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, W, Hh); const d = x.getImageData(0, 0, W, Hh).data; let x0 = W, x1 = 0, y0 = Hh, y1 = 0; for (let j = 0; j < Hh; j += 2) for (let i = 0; i < W; i += 2) if (d[(j * W + i) * 4 + 3] > 60) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; } return { c, d, x0, y0, w: Math.max(4, x1 - x0), h: Math.max(4, y1 - y0) }; };
    const F = scan(f), Bk = scan(b);
    const avg = (S, rx0, rx1, ry0, ry1) => { let r = 0, g = 0, bl = 0, n = 0; for (let j = Math.round(S.y0 + S.h * ry0); j < S.y0 + S.h * ry1; j += 3) for (let i = Math.round(S.x0 + S.w * rx0); i < S.x0 + S.w * rx1; i += 3) { const k = (j * W + i) * 4; if (S.d[k + 3] > 220) { r += S.d[k]; g += S.d[k + 1]; bl += S.d[k + 2]; n++; } } return n ? `rgb(${Math.round(r / n)},${Math.round(g / n)},${Math.round(bl / n)})` : p.fit.col; };
    const tex = (parts, fill) => { const c = cv(512, 512), x = c.getContext('2d'); x.fillStyle = fill; x.fillRect(0, 0, 512, 512); parts.forEach(([S, rx0, rx1, ry0, ry1], i) => { x.drawImage(S.c, S.x0 + S.w * rx0, S.y0 + S.h * ry0, S.w * (rx1 - rx0), S.h * (ry1 - ry0), i * 256, 0, 256, 512); }); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = T.RepeatWrapping; t.offset.x = .25; t.anisotropy = 4; return t; };
    if (p.fit.slot === 'top') { const col = avg(F, .05, .16, .36, .62), mid = avg(F, .4, .6, .5, .8); return { col, body: tex([[F, .28, .72, .03, 1], [Bk, .28, .72, .03, 1]], mid) }; }
    if (p.fit.slot === 'bottom') { const col = avg(F, .1, .4, .5, .9); return { col, hips: tex([[F, .04, .96, 0, .3], [Bk, .04, .96, 0, .3]], col), legs: [tex([[F, .02, .5, .24, 1], [Bk, .5, .98, .24, 1]], col), tex([[F, .5, .98, .24, 1], [Bk, .02, .5, .24, 1]], col)] }; }
    return { col: avg(F, .3, .7, .2, .6) };
  };
  const getTex = (T, p, o, done) => { if (!p) return null; if (texCache[p.id] !== undefined) return texCache[p.id]; texCache[p.id] = null; Promise.all([loadImg(o.img(p)), loadImg(o.imgBack(p))]).then(([f, b]) => { if (!f) return; try { texCache[p.id] = makeTex(T, p, f, b || f); done(); } catch (e) { /* keep plain colours */ } }); return null; };

  const figure = (T, st, P, tx) => {
    const B = body(st.H, st.W), root = new T.Group(), parts = {};
    const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .9, metalness: 0, side: T.DoubleSide, ...o });
    const skin = new T.MeshStandardMaterial({ color: st.skin, roughness: .55 });
    const mesh = (geo, mat, par, x = 0, y = 0, z = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); par.add(m); return m; };
    /* a surface of revolution; v runs with real height so the photo is not stretched */
    const lathe = (pts, mat, par, dz = 1, v0 = 0, v1 = 1) => { const g = new T.LatheGeometry(pts.map(([r, y]) => new T.Vector2(Math.max(.01, r), y)), 48), pos = g.attributes.position, uv = g.attributes.uv; let lo = 1e9, hi = -1e9; pts.forEach(([, y]) => { lo = Math.min(lo, y); hi = Math.max(hi, y); }); for (let i = 0; i < pos.count; i++) uv.setY(i, lerp(v0, v1, (pos.getY(i) - lo) / (hi - lo || 1))); const m = mesh(g, mat, par); m.scale.z = dz; return m; };
    const torso = new T.Group(); root.add(torso); parts.torso = torso;

    /* body */
    lathe([[0.01, B.yC - 5], ...B.prof], skin, torso, B.dep);
    mesh(new T.CylinderGeometry(B.neckR * .84, B.neckR, B.H * .06, 20), skin, torso, 0, B.yN + B.H * .025, 0);
    const head = mesh(new T.SphereGeometry(B.headR, 32, 24), skin, torso, 0, B.yHead, 0); head.scale.set(.84, 1.16, .96);
    mesh(new T.SphereGeometry(B.headR * .62, 20, 14), skin, torso, 0, B.yHead - B.headR * .5, B.headR * .1).scale.set(.95, .95, .95); // jaw
    mesh(new T.ConeGeometry(B.headR * .13, B.headR * .34, 10), skin, torso, 0, B.yHead - B.headR * .12, B.headR * .95).rotation.x = -.25; // nose
    [-1, 1].forEach((s) => { mesh(new T.SphereGeometry(B.headR * .17, 10, 8), skin, torso, s * B.headR * .84, B.yHead - B.headR * .05, 0).scale.set(.45, 1, .7); mesh(new T.SphereGeometry(B.headR * .075, 10, 8), M('#191512', { roughness: .3 }), torso, s * B.headR * .33, B.yHead + B.headR * .12, B.headR * .86).scale.set(1.3, .7, .5); });
    if (!st.head) { const hair = mesh(new T.SphereGeometry(B.headR * 1.05, 32, 16, 0, TAU, 0, Math.PI * .52), M('#1a1512', { roughness: 1 }), torso, 0, B.yHead + B.headR * .16, -B.headR * .08); hair.scale.set(.9, 1.12, 1.04); }
    const limb = (side, isArm) => {
      const s = side ? 1 : -1, a = new T.Group(), b = new T.Group();
      if (isArm) {
        a.position.set(s * (B.sh - 1), B.yS - 2, 0); a.rotation.z = s * .14;
        mesh(new T.SphereGeometry(B.armR * 1.08, 16, 12), skin, a);
        mesh(new T.CapsuleGeometry(B.armR, B.U - B.armR, 6, 16), skin, a, 0, -B.U / 2, 0);
        b.position.y = -B.U; mesh(new T.CapsuleGeometry(B.foreR, B.F - B.foreR, 6, 16), skin, b, 0, -B.F / 2, 0);
        const hand = mesh(new T.SphereGeometry(4.3 * B.k, 14, 10), skin, b, 0, -B.F - 5 * B.k, 0); hand.scale.set(.62, 1.25, .42);
        torso.add(a);
      } else {
        const tl = B.yC + 6 - B.yK, cl = B.yK - B.yA;
        a.position.set(s * B.hA * .5, B.yC + 6, 0);
        mesh(new T.CapsuleGeometry(B.thighR, tl - B.thighR, 6, 18), skin, a, 0, -tl / 2, 0);
        b.position.y = -tl; mesh(new T.CapsuleGeometry(B.calfR, cl - B.calfR, 6, 16), skin, b, 0, -cl / 2, 0);
        const shoe = mesh(new T.SphereGeometry(1, 18, 12), M('#f4f4f2', { roughness: .6 }), b, 0, -cl - B.yA * .45, 5.5 * B.k); shoe.scale.set(5 * B.k * Math.sqrt(B.g), 3.9 * B.k, 13 * B.k);
        mesh(new T.CylinderGeometry(5 * B.k, 5.2 * B.k, 1.4, 18), M('#d8d8d4'), b, 0, -cl - B.yA + .8, 5.5 * B.k).scale.set(Math.sqrt(B.g), 1, 2.55);
        root.add(a); a.userData = { tl, cl, s };
      }
      a.add(b); return { a, b };
    };
    const arms = [limb(0, 1), limb(1, 1)], legs = [limb(0, 0), limb(1, 0)]; parts.arms = arms; parts.legs = legs;

    /* a top: body shell from the size chart, sleeves that follow the arms */
    const wearTop = (p, opt, fallback) => {
      const f = p ? p.fit : { kind: 'tee', col: '#c9cacc' }, i = p ? Math.max(0, p.opts[1].indexOf(opt)) : fallback, s = topSpec(f.kind, i), k = s.k, t = tx(p);
      const mat = M(t ? t.col : f.col, k.puff ? { roughness: .45 } : {}), bodyMat = t ? M('#ffffff', { map: t.body, roughness: k.puff ? .45 : .9 }) : mat;
      const dz = Math.max(.72, B.dep), ga = halfW(2 * s.w, dz), fit = (y, r) => Math.max(r, B.R(y) + .9);
      const hem = clamp(B.yN - s.L * .96, B.yK + 4, B.yCh - 6), pts = [[B.neckR + 1.3, B.yN + 1.6], [B.neckR + 2.6, B.yN + .2], [B.sh * .72, B.yS + 2.2], [Math.max(B.sh + 1.2, Math.min(ga, B.sh + 5)), B.yS - 2.5]];
      for (let y = B.yCh; y > hem + 5; y -= 4) pts.push([fit(y, ga * (k.puff ? 1 + .03 * Math.sin((y - hem) * .5) : 1 - .04 * ((y - hem) / (B.yCh - hem)) ** 2)), y]);
      pts.push([fit(hem + 4, ga), hem + 4], [fit(hem, ga * (k.rib ? .9 : 1)), hem], [fit(hem, ga * (k.rib ? .9 : 1)) - .8, hem - (k.rib ? 2.4 : 0)]);
      lathe(pts, bodyMat, torso, dz);
      if (k.hood) { const hd = mesh(new T.SphereGeometry(B.headR * 1.05, 24, 16), mat, torso, 0, B.yN + 1, -B.headR * .78); hd.scale.set(1.15, .82, .8); }
      if (k.collar) mesh(new T.TorusGeometry(B.neckR + 2.4, 1.7, 10, 28), mat, torso, 0, B.yN + 2, 0).rotation.x = Math.PI / 2;
      const ease = clamp((ga - B.cA) * .4, 0, 3.4), eff = s.S + Math.max(0, (s.w * .92 - 2 * B.sh) / 2) * .7, rt = B.armR + 1.5 + ease * .7;
      arms.forEach(({ a, b }) => {
        mesh(new T.SphereGeometry(rt, 18, 12), mat, a, 0, -rt * .3, 0).scale.y = .8;
        const lu = Math.min(eff, B.U + .5), rb = lerp(rt, B.foreR + 2 + ease * .8, lu / (B.U + .5)); lathe([[rt, 0], [lerp(rt, rb, .5) * 1.03, -lu / 2], [rb, -lu]], mat, a);
        if (eff > B.U + 1) { const ll = Math.min(eff - B.U, B.F + 14 * B.k), cuff = B.foreR + 1.3 + ease * (k.rib ? .35 : .7); lathe([[rb, 0], [lerp(rb, cuff, .3) * 1.04, -ll * .45], [cuff * 1.12, -ll * .84], [cuff, -ll * .88], [cuff * .97, -ll]], mat, b); }
      });
    };
    /* trousers: waist from the size, legs with their real inseam, extra length stacks at the shoe */
    const wearBottom = (p, opt) => {
      const f = p ? p.fit : { kind: 'cargo', col: '#1d1d20' }, i = p ? Math.max(0, p.opts[1].indexOf(opt)) : 0, s = p ? botSpec(f.kind, opt, i) : { C: B.pantWaist + 1.5, I: B.yC - 6, k: LEGS.cargo }, k = s.k, t = tx(p);
      const mat = M(t ? t.col : f.col), hipMat = t ? M('#ffffff', { map: t.hips }) : mat;
      const diff = s.C - B.pantWaist, sag = clamp(diff * .45, 0, 7), dz = Math.max(.74, B.dep), gA = halfW(s.C, dz), top = B.yW - 4 - sag, wide = k.hem * (.9 + .1 * B.k);
      const pts = [[Math.max(gA, B.R(top) + (diff < 0 ? .4 : .9)) - .6, top + 2.6], [Math.max(gA, B.R(top) + (diff < 0 ? .4 : .9)), top]];
      for (let y = top - 4; y > B.yC + 1; y -= 4) pts.push([Math.max(gA * 1.1, B.R(y) + 1.2 + Math.max(0, diff) * .12), y]);
      pts.push([Math.max(B.hA * .98, gA) * .82, B.yC - 1], [B.hA * .5, B.yC - 5 - sag]);
      lathe(pts, hipMat, torso, dz);
      legs.forEach(({ a, b }, n) => {
        const { tl, cl } = a.userData, drop = 6 + sag, rt = Math.max(B.thighR + 2.2, B.hA * .52), I = s.I, legTop = tl - drop, legMat = t ? M('#ffffff', { map: t.legs[n] }) : mat; // legTop: thigh length below the crotch
        const lu = k.short ? Math.min(I, legTop) + drop : tl, kneeR = k.short ? Math.max(B.thighR + 1.5, k.hem) : Math.max(B.thighR * .78 + 1.6, k.knee);
        const want = I - legTop, room = cl + B.yA - 1.2, ll = k.short ? 0 : Math.min(want, room), all = lu + ll, vk = ll / all;
        lathe([0, .25, .5, .75, 1].map((q) => [lerp(rt, kneeR, q * q * (3 - 2 * q)), -lu * q]), legMat, a, 1, vk, 1);
        if (!k.short) { const hemR = Math.max(B.calfR + 1.2, k.hem), bulge = Math.max(0, kneeR - hemR) * .35 + 1; lathe([0, .2, .4, .6, .8, .93, 1].map((q) => [lerp(kneeR, hemR, q) + bulge * Math.sin(Math.PI * q) * (q < .93 ? 1 : .4), -ll * q]), legMat, b, 1, 0, vk);
          const extra = clamp(want - room, 0, 14); for (let m = 0; m < Math.round(extra / 3.5); m++) { const r = mesh(new T.TorusGeometry(hemR + .6 + m * .5, 1.7, 8, 26), mat, b, 0, -ll + 1.6 + m * 2.4, 0); r.rotation.x = Math.PI / 2; r.rotation.y = m * .5; } }
      });
    };
    const wearHead = (p) => {
      const f = p.fit, t = tx(p), mat = M(t ? t.col : f.col, f.kind === 'trapper' ? { roughness: 1 } : {}), y = B.yHead + B.headR * .18, r = B.headR;
      if (f.kind === 'beanie') { const m = mesh(new T.SphereGeometry(r * 1.03, 28, 16, 0, TAU, 0, Math.PI * .5), mat, torso, 0, y, 0); m.scale.set(.93, 1.32, 1.04); mesh(new T.TorusGeometry(r * .93, 1.5 * B.k, 10, 30), mat, torso, 0, y + .5, 0).rotation.x = Math.PI / 2; }
      else if (f.kind === 'cap') { const m = mesh(new T.SphereGeometry(r * 1.04, 28, 16, 0, TAU, 0, Math.PI * .5), mat, torso, 0, y, 0); m.scale.set(.92, 1.18, 1.03); const br = mesh(new T.CylinderGeometry(r * .8, r * .8, .9, 28, 1, false, -Math.PI / 2, Math.PI), mat, torso, 0, y + .6, r * .6); br.scale.z = 1.2; br.rotation.x = .18; }
      else { const m = mesh(new T.SphereGeometry(r * 1.16, 28, 18, 0, TAU, 0, Math.PI * .56), mat, torso, 0, y - 1, 0); m.scale.set(.98, 1.12, 1.06); [-1, 1].forEach((sx) => { const e = mesh(new T.SphereGeometry(r * .5, 16, 12), mat, torso, sx * r * .92, y - r * .75, 0); e.scale.set(.5, 1.5, .9); }); }
    };
    const fb = judge(B, { fit: { slot: 'top', kind: 'tee' }, opts: ['', ['S', 'M', 'L', 'XL']] }, 'M').best;
    wearBottom(st.bottom && P(st.bottom.id), st.bottom && st.bottom.opt);
    wearTop(st.top && P(st.top.id), st.top && st.top.opt, ['S', 'M', 'L', 'XL'].indexOf(fb));
    if (st.head) wearHead(P(st.head.id));
    root.scale.setScalar(.01); root.userData = { B, parts };
    return root;
  };

  const SKINS = ['#f3d9c4', '#e6bc98', '#cf9d74', '#a9744f', '#7a4f33', '#4a2f20'];
  const read = () => { try { return JSON.parse(localStorage.getItem('kova-fit')) || {}; } catch (e) { return {}; } };
  const save = (v) => { try { localStorage.setItem('kova-fit', JSON.stringify(v)); } catch (e) { /* private mode */ } };

  /* ---------- the room ---------- */
  window.KovaFit = { body, judge, mount(el, o) {
    const P = (id) => o.products.find((p) => p.id === id), saved = read(), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const st = { H: clamp(+saved.H || 175, 150, 205), W: clamp(+saved.W || 72, 42, 140), skin: SKINS.includes(saved.skin) ? saved.skin : SKINS[1], top: null, bottom: null, head: null };
    const B0 = body(st.H, st.W), def = (p) => ({ id: p.id, opt: judge(B0, p, p.opts[1][0]).best });
    const start = P(o.start) || o.products.find((p) => p.fit.slot === 'top');
    st[start.fit.slot] = def(start);
    (o.withIds || []).map(P).forEach((p) => { if (p && !st[p.fit.slot]) st[p.fit.slot] = def(p); });
    const SLOT = { top: 'Top', bottom: 'Bottom', head: 'Headwear' };
    el.innerHTML = `<div class="fr">
      <div class="fr__ctl"><p class="k3-eye">Fit room · beta</p><h2>See it on your size</h2>
        <label class="fr__r"><span>Height <b data-o="H"></b></span><input type="range" min="150" max="205" step="1" value="${st.H}" data-in="H" aria-label="Height in centimetres"></label>
        <label class="fr__r"><span>Weight <b data-o="W"></b></span><input type="range" min="42" max="140" step="1" value="${st.W}" data-in="W" aria-label="Weight in kilograms"></label>
        <div class="fr__sk" role="group" aria-label="Skin tone"><span>Skin tone</span><div>${SKINS.map((c, i) => `<button type="button" data-skin="${c}" style="--c:${c}" aria-label="Skin tone ${i + 1}" aria-pressed="${c === st.skin}"></button>`).join('')}</div></div>
        <p class="fr__est" data-est></p></div>
      <div class="fr__view" data-view><canvas aria-label="3D figure wearing the selected pieces. Drag to turn."></canvas>
        <div class="fr__real" data-real hidden><div class="fr__rw" data-rw><img data-rb alt="" draggable="false"><img data-rt alt="" draggable="false" aria-hidden="true"></div></div>
        <p class="fr__load" data-load>Loading the fit room…</p>
        <div class="fr__bar"><button type="button" data-act="real" aria-pressed="true" hidden>Real model</button><button type="button" data-act="walk" aria-pressed="false">Walk</button><button type="button" data-act="spin" aria-pressed="true">Auto turn</button><button type="button" data-act="back">Back view</button></div>
        <span class="fr__hint" data-hint>Drag to turn · pinch or scroll to zoom</span></div>
      <div class="fr__res" data-res aria-live="polite"></div>
    </div><p class="fr__note">An estimate from height and weight using a stylised figure and simplified garment shapes. Real fit depends on your build. Check the size guide before you order.</p>`;
    const $ = (s) => el.querySelector(s), res = $('[data-res]'), view = $('[data-view]'), canvas = $('canvas');
    let pickSlot = null, rebuild = () => {};
    const draw = () => {
      const B = body(st.H, st.W);
      $('[data-o="H"]').textContent = `${st.H} cm`; $('[data-o="W"]').textContent = `${st.W} kg`;
      $('[data-est]').textContent = `Estimated chest ${Math.round(B.chest)} cm · waist ${Math.round(B.waist)} cm`;
      res.innerHTML = ['top', 'bottom', 'head'].map((slot) => {
        const w = st[slot], p = w && P(w.id), list = o.products.filter((x) => x.fit.slot === slot);
        const pick = pickSlot === slot ? `<div class="fr__pick">${slot !== (start.fit.slot) && w ? `<button type="button" data-set="${slot}:" class="fr__none">None</button>` : ''}${list.map((x) => `<button type="button" data-set="${slot}:${x.id}" aria-pressed="${!!w && w.id === x.id}" title="${x.colour} ${x.name}"><img src="${o.img(x)}" alt="${x.colour} ${x.name}" loading="lazy"></button>`).join('')}</div>` : '';
        if (!p) return `<div class="fr__s fr__s--e"><div class="fr__sh"><small>${SLOT[slot]}</small><button type="button" data-pick="${slot}">+ Add ${SLOT[slot].toLowerCase()}</button></div>${pick}</div>`;
        const v = judge(B, p, w.opt);
        return `<div class="fr__s" data-lv="${v.lv}"><div class="fr__sh"><small>${SLOT[slot]}</small><button type="button" data-pick="${slot}">${pickSlot === slot ? 'Close' : 'Change'}</button></div>${pick}
          <div class="fr__p"><img src="${o.img(p)}" alt=""><div><a href="#p-${p.id}"><b>${p.name}</b></a><small>${p.colour} · ${p.price} JOD</small></div></div>
          ${p.opts[1].length > 1 ? `<div class="k3-sizes fr__sz">${p.opts[1].map((x) => `<button type="button" data-size="${slot}:${x}" aria-pressed="${x === w.opt}">${x}${x === v.best ? '<i aria-label="recommended"></i>' : ''}</button>`).join('')}</div>` : ''}
          <div class="fr__m" aria-hidden="true">${LEVELS.map((_, i) => `<i class="${i === v.lv ? 'on' : ''}"></i>`).join('')}</div>
          <p class="fr__v"><b>${LEVELS[v.lv][0]}</b> ${LEVELS[v.lv][1]}</p>${v.notes.map((n) => `<p class="fr__n">${n}</p>`).join('')}
          <div class="fr__f">${v.best !== w.opt ? `<button type="button" data-size="${slot}:${v.best}" class="fr__rec">Try our pick: ${v.best}</button>` : '<span class="fr__ok">Our pick for you</span>'}<button type="button" data-bag="${slot}">Add ${w.opt} to bag</button></div></div>`;
      }).join('');
    };
    /* real model: 8 photographed angles, scaled to the customer, top enlarged from the same photo when the size is bigger than the model's */
    const RL = o.real || {}, rEl = $('[data-real]'), rw = $('[data-rw]'), rb = $('[data-rb]'), rt = $('[data-rt]'), rBtn = $('[data-act="real"]');
    let rOn = true, rF = 0, rDrag = null, focus = start.fit.slot, rLast = null;
    const rCfg = () => (st[focus] && RL[st[focus].id]) || ['top', 'bottom', 'head'].map((k) => st[k] && RL[st[k].id]).find(Boolean);
    const rFrame = () => { const c = rCfg(); if (!c) return; const src = c.src(rF + 1); if (rb.getAttribute('src') !== src) { rb.src = src; rt.src = src; }
      if (!c.hem) return; const n = c.neck, hm = c.hem[rF]; rt.style.transformOrigin = `50% ${n}%`;
      const m = `linear-gradient(to bottom, transparent ${n}%, #000 ${n + 1.4}%, #000 ${hm}%, transparent ${hm + .1}%)`; rt.style.webkitMaskImage = m; rt.style.maskImage = m; };
    const realDraw = () => { const c = rCfg(), on = !!c && rOn; rBtn.hidden = !c; rBtn.setAttribute('aria-pressed', on); rEl.hidden = !on; view.classList.toggle('real', on);
      $('[data-hint]').textContent = on ? `Real model · drag to turn · ${c.note}` : 'Drag to turn · pinch or scroll to zoom';
      if (!on) return;
      if (c !== rLast) { rLast = c; rF = 0; for (let n = 1; n <= c.n; n++) new Image().src = c.src(n); }
      if (!c.hem) { const B = body(st.H, st.W), M = body(c.H, c.W); rw.style.transform = `scale(${clamp(B.chest / M.chest, .84, 1.3).toFixed(3)}, ${clamp(st.H / c.H, .86, 1.14).toFixed(3)})`; rt.style.opacity = 0; return rFrame(); }
      const p = P(st.top.id), B = body(st.H, st.W), M = body(c.H, c.W), i = Math.max(0, p.opts[1].indexOf(st.top.opt)), g = topSpec(p.fit.kind, i), g0 = topSpec(p.fit.kind, Math.max(0, p.opts[1].indexOf(c.size)));
      const sx = clamp(B.chest / M.chest, .84, 1.3), sy = clamp(st.H / c.H, .86, 1.14);
      rw.style.transform = `scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      const kx = clamp(g.w / g0.w / sx, 1, 1.4), ky = clamp(g.L / g0.L / sy, 1, 1.3);
      rt.style.transform = `scale(${kx.toFixed(3)}, ${ky.toFixed(3)})`; rt.style.opacity = kx > 1.004 || ky > 1.004 ? 1 : 0;
      rFrame(); };
    rEl.addEventListener('pointerdown', (e) => { rDrag = { x: e.clientX, f: rF }; rEl.setPointerCapture(e.pointerId); });
    rEl.addEventListener('pointermove', (e) => { if (!rDrag) return; const c = rCfg(); if (!c) return; rF = (((rDrag.f + Math.round((e.clientX - rDrag.x) / 46)) % c.n) + c.n) % c.n; rFrame(); });
    const rUp = () => { rDrag = null; }; rEl.addEventListener('pointerup', rUp); rEl.addEventListener('pointercancel', rUp);
    rEl.tabIndex = 0; rEl.setAttribute('role', 'img'); rEl.setAttribute('aria-label', 'Real model wearing the top. Drag or use arrow keys to turn.');
    rEl.addEventListener('keydown', (e) => { const c = rCfg(); if (!c) return; if (e.key === 'ArrowLeft') rF = (rF + c.n - 1) % c.n; else if (e.key === 'ArrowRight') rF = (rF + 1) % c.n; else return; rFrame(); });
    el.addEventListener('click', (e) => { const a = e.target.closest('[data-act]'); if (!a) return; const c = rCfg();
      if (a.dataset.act === 'real') { rOn = !rOn; realDraw(); }
      else if (a.dataset.act === 'back' && c && rOn) { rF = rF === c.back ? 0 : c.back; rFrame(); } });
    const change = () => { save({ H: st.H, W: st.W, skin: st.skin }); draw(); realDraw(); rebuild(); };
    el.addEventListener('input', (e) => { const k = e.target.dataset.in; if (k) { st[k] = +e.target.value; change(); } });
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.skin) { st.skin = b.dataset.skin; el.querySelectorAll('[data-skin]').forEach((x) => x.setAttribute('aria-pressed', x === b)); return change(); }
      if (b.dataset.pick) { pickSlot = pickSlot === b.dataset.pick ? null : b.dataset.pick; return draw(); }
      if (b.dataset.set) { const [slot, id] = b.dataset.set.split(':'); st[slot] = id ? { id, opt: judge(body(st.H, st.W), P(id), P(id).opts[1][0]).best } : null; pickSlot = null; if (id) focus = slot; return change(); }
      if (b.dataset.size) { const [slot, opt] = b.dataset.size.split(':'); st[slot].opt = opt; focus = slot; return change(); }
      if (b.dataset.bag) { const w = st[b.dataset.bag], p = P(w.id); return o.add(p, w.opt, b); }
    });
    draw(); realDraw();

    loadThree(o.three).then((T) => {
      if (!el.isConnected) return;
      const R = new T.WebGLRenderer({ canvas, alpha: true, antialias: true }); R.setPixelRatio(Math.min(2, devicePixelRatio || 1));
      const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .1, 50), pivot = new T.Group(); scene.add(pivot);
      scene.add(new T.HemisphereLight(0xffffff, 0x9a9ca3, 1.5));
      const key = new T.DirectionalLight(0xffffff, 2.3); key.position.set(2.2, 3.4, 3.2); scene.add(key);
      const rim = new T.DirectionalLight(0xdfe6ff, 1.5); rim.position.set(-2.6, 2.4, -3); scene.add(rim);
      const sc = document.createElement('canvas'); sc.width = sc.height = 128; const cx = sc.getContext('2d'), gr = cx.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(0,0,0,.42)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 128, 128);
      const shadow = new T.Mesh(new T.CircleGeometry(.62, 40), new T.MeshBasicMaterial({ map: new T.CanvasTexture(sc), transparent: true, depthWrite: false })); shadow.rotation.x = -Math.PI / 2; shadow.position.y = .002; scene.add(shadow);
      const ring = new T.Mesh(new T.RingGeometry(.7, .708, 80), new T.MeshBasicMaterial({ color: 0x9a9ca3, transparent: true, opacity: .7, side: T.DoubleSide })); ring.rotation.x = -Math.PI / 2; scene.add(ring);
      let fig = null, rot = .5, vel = 0, zoom = 1, auto = !reduce, walk = false, drag = null, t0 = performance.now(), target = null;
      const dispose = (g) => g.traverse((m) => { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); });
      const tx = (p) => getTex(T, p, o, () => { if (el.isConnected) rebuild(); });
      rebuild = () => { if (fig) { pivot.remove(fig); dispose(fig); } fig = figure(T, st, P, tx); pivot.add(fig); };
      const size = () => { const w = view.clientWidth, h = view.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
      new ResizeObserver(size).observe(view); size(); rebuild(); $('[data-load]').remove(); view.classList.add('on');
      const pts = new Map();
      canvas.addEventListener('pointerdown', (e) => { pts.set(e.pointerId, e); canvas.setPointerCapture(e.pointerId); drag = { x: e.clientX, d: 0 }; auto = false; target = null; $('[data-act="spin"]').setAttribute('aria-pressed', false); });
      canvas.addEventListener('pointermove', (e) => { if (!pts.has(e.pointerId)) return; const prev = pts.get(e.pointerId); pts.set(e.pointerId, e);
        if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (drag.d) zoom = clamp(zoom * d / drag.d, .8, 2.4); drag.d = d; return; }
        vel = (e.clientX - prev.clientX) * .011; rot += vel; });
      const up = (e) => { pts.delete(e.pointerId); if (drag) drag.d = 0; }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
      canvas.addEventListener('wheel', (e) => { if (!e.ctrlKey && Math.abs(e.deltaY) < 40) return; e.preventDefault(); zoom = clamp(zoom * (e.deltaY > 0 ? .93 : 1.07), .8, 2.4); }, { passive: false });
      canvas.tabIndex = 0; canvas.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') rot -= .3; if (e.key === 'ArrowRight') rot += .3; });
      el.addEventListener('click', (e) => { const a = e.target.closest('[data-act]'); if (!a) return; const k = a.dataset.act;
        if (k === 'walk') { walk = !walk; a.setAttribute('aria-pressed', walk); }
        if (k === 'spin') { auto = !auto; a.setAttribute('aria-pressed', auto); }
        if (k === 'back') { auto = false; $('[data-act="spin"]').setAttribute('aria-pressed', false); const back = a.textContent === 'Back view'; target = back ? Math.PI : 0; a.textContent = back ? 'Front view' : 'Back view'; } });
      const loop = (now) => {
        if (!el.isConnected) { dispose(scene); R.dispose(); return; }
        requestAnimationFrame(loop);
        const t = (now - t0) / 1000, { B, parts } = fig.userData, h = st.H / 100;
        if (target !== null) { let d = ((target - rot + Math.PI) % TAU + TAU) % TAU - Math.PI; rot += d * .12; if (Math.abs(d) < .01) { rot = target; target = null; } }
        else if (!pts.size) { rot += auto ? .006 : vel; vel *= .93; }
        pivot.rotation.y = rot;
        const w = walk ? 1 : 0, ph = t * 5.2;
        parts.legs.forEach(({ a, b }, i) => { const s = Math.sin(ph + i * Math.PI); a.rotation.x = -s * .46 * w; b.rotation.x = Math.max(0, Math.sin(ph + i * Math.PI - 1.1)) * .8 * w; });
        parts.arms.forEach(({ a, b }, i) => { const s = Math.sin(ph + (i + 1) * Math.PI); a.rotation.x = -s * .38 * w + Math.sin(t * 1.1 + i) * .025 * (1 - w); b.rotation.x = -(.22 + Math.max(0, -s) * .5) * w - .06; });
        parts.torso.position.y = walk ? Math.abs(Math.cos(ph)) * 1.6 : Math.sin(t * 1.6) * .25; parts.torso.rotation.y = walk ? Math.sin(ph) * .07 : Math.sin(t * .7) * .03; parts.torso.rotation.z = walk ? 0 : Math.sin(t * .9) * .008;
        parts.torso.scale.x = parts.torso.scale.z = 1 + Math.sin(t * 1.6) * .006 * (1 - w);
        const dist = (h * 1.24 / Math.tan(cam.fov * Math.PI / 360) / 2) * Math.max(1, .62 / cam.aspect) / zoom; cam.position.set(0, h * (.5 + (zoom - 1) * .16), dist); cam.lookAt(0, h * (.5 + (zoom - 1) * .16), 0);
        const sc2 = .8 + B.g * .35; shadow.scale.set(sc2, sc2, 1);
        R.render(scene, cam);
      };
      requestAnimationFrame(loop);
    }).catch(() => { const l = $('[data-load]'); if (l) l.textContent = 'The 3D view could not start on this device. The size advice still works.'; });
  } };
})();
