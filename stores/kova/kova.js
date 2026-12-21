/* KOVA: streetwear store. Change products, prices and texts here. Photos live in kova/img (transparent webp) and are listed in images below. */
(() => {
  const sizes = ['Size', ['S', 'M', 'L', 'XL'], 1], one = ['Size', ['One size'], 0], waist = ['Waist', ['28', '30', '32', '34', '36'], 2];
  /* fit: how the Fit Room draws the piece (slot, garment kind from kova/fit.js, colour) */
  const mk = (n, id, name, colour, price, cat, opts, desc, fit, badge) => ({ id, name, colour, price, cat, opts, desc, fit, badge, code: `K-PROD-${String(n).padStart(2, '0')}` });
  const obj = (code, id, name, colour, price, desc) => ({ id, name, colour, price, cat: 'Objects', opts: one, desc, code, single: true });
  const products = [
    mk(1, 'kova-knit', 'KOVA Knit', 'Cream', 58, 'Tops', sizes, 'Heavy rib knit with the wordmark knitted in, not printed. Cropped body, full sleeve.', { slot: 'top', kind: 'knit', col: '#ece3d0' }, 'New'),
    mk(2, 'crane-knit', 'Crane Knit', 'Black', 64, 'Tops', sizes, 'Jacquard knit with a crane and cloud scene across the chest and one shoulder.', { slot: 'top', kind: 'knit', col: '#18181b' }, 'Drop 06'),
    mk(3, 'script-hoodie', 'Script Hoodie', 'Washed black', 68, 'Tops', sizes, '480 gsm fleece, stone washed, with a brushed script across the chest and a double layer hood.', { slot: 'top', kind: 'hoodie', col: '#2b2b2e' }, 'Best seller'),
    mk(4, 'runner-knit', 'Runner Knit', 'Heather grey', 56, 'Tops', sizes, 'Soft grey knit with a small embroidered runner and a burgundy tipped hem.', { slot: 'top', kind: 'knit', col: '#b4b3b0' }),
    mk(5, 'clasp-jacket', 'Clasp Jacket', 'Navy', 96, 'Outerwear', sizes, 'Brushed wool blend jacket closed with four metal clasps. Elastic hem, pleated back.', { slot: 'top', kind: 'jacket', col: '#1a1f2e' }, 'Drop 06'),
    mk(6, 'shearling-bomber', 'Shearling Bomber', 'Black', 148, 'Outerwear', sizes, 'Grained leather bomber with a removable shearling collar and ribbed hem.', { slot: 'top', kind: 'puffer', col: '#151516' }, 'Drop 06'),
    mk(7, 'balloon-denim', 'Balloon Denim', 'Light blue', 62, 'Bottoms', waist, '14 oz denim cut into a round balloon leg, faded by hand down the front.', { slot: 'bottom', kind: 'balloon', col: '#9fb9cf' }, 'New'),
    mk(8, 'night-denim', 'Night Denim', 'Washed black', 60, 'Bottoms', waist, 'Washed black denim with a wide leg and curved seams that stack on the shoe.', { slot: 'bottom', kind: 'wide', col: '#2c2d31' }),
    mk(9, 'barrel-pant', 'Barrel Pant', 'Olive', 58, 'Bottoms', waist, 'Olive twill with a barrel leg, contrast stitching and a turned up hem.', { slot: 'bottom', kind: 'barrel', col: '#4a5433' }),
    mk(10, 'pleat-trouser', 'Pleat Trouser', 'Brown check', 66, 'Bottoms', waist, 'Double pleated wool check trouser with a deep cuff and side adjusters.', { slot: 'bottom', kind: 'wide', col: '#4b3a31' }, 'Drop 06'),
    mk(11, 'check-cap', 'Check Cap', 'Houndstooth', 24, 'Accessories', one, 'Wool houndstooth six panel with a chenille K and a leather strap.', { slot: 'head', kind: 'cap', col: '#8a5a3c' }),
    mk(12, 'trapper', 'Trapper Hat', 'Black', 38, 'Accessories', one, 'Faux fur trapper with ear flaps that tie under the chin or over the top.', { slot: 'head', kind: 'trapper', col: '#121212' }, 'Drop 06'),
    obj('K-SET-1-Wool-Scarf', 'wool-scarf', 'Wool Scarf', 'Brown', 26, 'Brushed wool scarf with a hand knotted fringe.'),
    obj('K-SET-2-Check-Scarf', 'check-scarf', 'Check Scarf', 'Olive check', 28, 'Woven check scarf, soft and wide enough to wrap twice.'),
    obj('K-SET-3-Sunglasses', 'shades', 'Slim Shades', 'Black', 32, 'Narrow acetate frame with dark lenses.'),
    obj('K-SET-3-Weekender', 'weekender', 'Leather Weekender', 'Dark brown', 120, 'Full grain leather bag sized for two days away.'),
    obj('K-SET-4-Weekender', 'suede-bag', 'Suede Holdall', 'Brown', 98, 'Soft suede holdall with rolled handles.'),
    obj('K-SET-1-Sneakers', 'court-low', 'Court Low', 'Off white', 74, 'Leather and suede low top on a gum sole.')
  ];
  products[2].spin = 'K-SPIN'; // this product shows the model turning 360
  const images = { 'K-HERO': 'img/K-HERO.webp' };
  products.forEach((p) => { images[`${p.code}-front`] = `img/${p.code}${p.single ? '' : '-front'}.webp`; images[`${p.code}-back`] = `img/${p.code}${p.single ? '' : '-back'}.webp`; });
  for (let i = 1; i <= 8; i++) images[`K-SPIN-0${i}`] = `img/K-SPIN-0${i}.webp`;
  for (let i = 1; i <= 4; i++) { images[`K-DROP-${i}`] = `img/K-DROP-${i}.webp`; ['front', 'side', 'back'].forEach((v) => { images[`K-LOOK-${i}-${v}`] = `img/K-LOOK-${i}-${v}.webp`; }); }
  const art = () => '<svg viewBox="0 0 100 100"><rect x="30" y="20" width="40" height="60" rx="4" fill="#c9c6c0"/></svg>';
  const F = (p) => images[`${p.code}-front`], Bk = (p) => images[`${p.code}-back`];
  const P = (id) => products.find((p) => p.id === id);

  /* looks: pieces, where the tags sit on the model (percent from the left and top), who wears it, and the walking sprite (width / height of one frame) */
  const LOOKS = [
    { name: 'Off White', model: '178 cm · 68 kg', wears: 'Wears M knit / 30 denim', ids: ['kova-knit', 'balloon-denim', 'check-cap'], tags: [['Knit', 64, 30], ['Denim', 30, 66], ['Cap', 62, 8]], ar: 206 / 518 },
    { name: 'Harbour', model: '181 cm · 72 kg', wears: 'Wears M jacket / 32 pant', ids: ['clasp-jacket', 'barrel-pant'], tags: [['Jacket', 66, 30], ['Pant', 32, 66]], ar: 200 / 519 },
    { name: 'Night Shift', model: '186 cm · 78 kg', wears: 'Wears L knit / 32 denim', ids: ['crane-knit', 'shearling-bomber', 'night-denim'], tags: [['Knit', 62, 30], ['Bomber', 30, 40], ['Denim', 64, 68]], ar: 220 / 519 },
    { name: 'Slow Sunday', model: '172 cm · 58 kg', wears: 'Wears S knit / 28 trouser', ids: ['runner-knit', 'pleat-trouser', 'trapper'], tags: [['Knit', 62, 32], ['Trouser', 34, 66], ['Trapper', 62, 7]], ar: 200 / 518 }
  ];
  const lookOf = (id) => LOOKS.findIndex((l) => l.ids.includes(id));
  const total = (l) => l.ids.reduce((s, id) => s + P(id).price, 0);
  const arrow = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>';
  const walker = (i, cls = '') => `<i class="k4-sp ${cls}" data-walk style="--src:url(img/K-WALK-${i + 1}.webp);--ar:${LOOKS[i].ar.toFixed(4)}"></i>`;
  const LOGO = '<img class="k4-logo" src="img/logo.webp" alt="KOVA" draggable="false">';

  /* ---------- runway: turn each model, tap a tag, add the look ---------- */
  const runway = () => `<section class="k2-run k4-dark" id="runway"><div class="k2-run__h" data-rv><h2>Runway</h2><p class="k3-eye">Drag the model to turn · tap a tag · press walk</p></div>
    <div class="k2-run__g">
      <div class="k2-stage" data-stage><div class="k4-stagefloor" aria-hidden="true"></div>
        ${LOOKS.map((l, i) => `<div class="k2-m" data-i="${i}" role="button" tabindex="0" aria-label="Look ${i + 1}, ${l.name}">
          ${['front', 'side', 'back'].map((v, k) => `<img src="${images[`K-LOOK-${i + 1}-${v}`]}" alt="${k ? '' : `Model wearing ${l.name}`}" draggable="false" ${k ? 'hidden' : ''}>`).join('')}
          <span class="k2-walk" hidden>${walker(i)}</span>
          ${l.tags.map(([t, x, y], k) => `<button class="k2-tag" type="button" data-k="${k}" style="left:${x}%;top:${y}%"><i>+</i>${t}</button>`).join('')}</div>`).join('')}
        <div class="k2-ctl"><button type="button" data-d="-1" aria-label="Previous look">←</button>${LOOKS.map((_, i) => `<button type="button" class="k2-dot" data-go="${i}" aria-label="Look ${i + 1}">${i + 1}</button>`).join('')}<button type="button" data-d="1" aria-label="Next look">→</button><button type="button" class="k2-play" data-play>▶ Walk</button></div>
      </div>
      <aside class="k2-panel" data-panel aria-live="polite"></aside>
    </div></section>`;
  const runwayInit = (r, h) => {
    const stage = h.$('[data-stage]', r), panel = h.$('[data-panel]', r), ms = h.$$('.k2-m', stage), N = LOOKS.length; let cur = 0; const pick = {};
    const frame = (m, a) => { const k = ((Math.round(a / 90) % 4) + 4) % 4, im = h.$$('img', m); im.forEach((x, i) => { x.hidden = i !== [0, 1, 2, 1][k]; }); m.classList.toggle('flip', k === 3); h.$('.k2-walk', m).hidden = true; };
    const drawPanel = () => {
      const l = LOOKS[cur];
      panel.innerHTML = `<p class="k3-eye">Look ${cur + 1} / Drop 06</p><h3>${l.name}</h3><p class="k2-model"><b>Example model</b> ${l.model}<br>${l.wears}</p>
        ${l.ids.map((id, k) => { const p = P(id); pick[id] = pick[id] || p.opts[1][p.opts[2]]; return `<div class="k2-piece" data-k="${k}" style="--i:${k}"><a href="#p-${id}" class="k2-piece__i"><img src="${F(p)}" alt=""></a><div><a href="#p-${id}"><b>${p.name}</b></a><small>${p.colour} · ${h.money(p.price)}</small></div>
          <div class="k2-sizes" data-id="${id}">${p.opts[1].map((o) => `<button type="button" aria-pressed="${o === pick[id]}" data-o="${o}">${o}</button>`).join('')}</div>
          <div class="k2-piece__f"><a href="#fit" data-fit="${id}">Try on my size ↗</a><button type="button" data-one="${id}">+ Add piece</button></div></div>`; }).join('')}
        <button class="k2-cta" type="button" data-full>Add full look · ${h.money(total(l))}${arrow}</button>`;
    };
    const go = (i) => {
      cur = (i + N) % N;
      ms.forEach((m, k) => { const d = (k - cur + N) % N; m.className = `k2-m ${d === 0 ? 'on' : d === 1 ? 'next' : d === N - 1 ? 'prev' : 'far'}`; m.dataset.a = 0; frame(m, 0); });
      h.$$('.k2-dot', stage).forEach((b, k) => b.classList.toggle('on', k === cur)); drawPanel();
    };
    let drag = null;
    stage.addEventListener('pointerdown', (e) => { const m = e.target.closest('.k2-m.on'); if (!m || e.target.closest('.k2-tag')) return; drag = { m, x: e.clientX, a: +m.dataset.a || 0 }; });
    addEventListener('pointermove', (e) => { if (!drag) return; const a = drag.a + (e.clientX - drag.x) * 1.4; drag.m.dataset.a = a; frame(drag.m, a); drag.m.classList.add('used'); });
    addEventListener('pointerup', () => { drag = null; });
    stage.addEventListener('click', (e) => {
      const t = e.target.closest('.k2-tag'); if (t) { const row = h.$(`.k2-piece[data-k="${t.dataset.k}"]`, panel); h.$$('.k2-piece', panel).forEach((x) => x.classList.toggle('hot', x === row)); row.scrollIntoView({ block: 'nearest', behavior: h.reduce ? 'auto' : 'smooth' }); return; }
      const d = e.target.closest('[data-d]'); if (d) return go(cur + +d.dataset.d);
      const g = e.target.closest('[data-go]'); if (g) return go(+g.dataset.go);
      if (e.target.closest('[data-play]')) { const m = ms[cur], w = h.$('.k2-walk', m), on = w.hidden; frame(m, 0); if (on) { h.$$('img', m).forEach((x) => { x.hidden = true; }); w.hidden = false; } return; }
      const m = e.target.closest('.k2-m'); if (m && !m.classList.contains('on')) go(+m.dataset.i);
    });
    stage.addEventListener('keydown', (e) => { const m = e.target.closest('.k2-m'); if (!m) return; if (e.key === 'Enter') go(+m.dataset.i); if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const a = (+m.dataset.a || 0) + (e.key === 'ArrowRight' ? 90 : -90); m.dataset.a = a; frame(m, a); } });
    panel.addEventListener('click', async (e) => {
      const o = e.target.closest('.k2-sizes button'); if (o) { pick[o.parentNode.dataset.id] = o.dataset.o; h.$$('button', o.parentNode).forEach((x) => x.setAttribute('aria-pressed', x === o)); return; }
      const one1 = e.target.closest('[data-one]'); if (one1) { const p = P(one1.dataset.one); return h.add(p, pick[p.id], p.price, one1); }
      const full = e.target.closest('[data-full]'); if (full) { const ids = LOOKS[cur].ids; for (const id of ids) { const p = P(id); await h.add(p, pick[id], p.price, id === ids[0] ? full : null); } h.$('#bagBtn').click(); }
    });
    go(0);
  };

  /* ---------- cards ---------- */
  const worn = (p) => { const i = lookOf(p.id); return p.spin ? ['K-SPIN-01', 'K-SPIN-03', 'K-SPIN-05'] : i < 0 ? [] : ['front', 'side', 'back'].map((v) => `K-LOOK-${i + 1}-${v}`); };
  const kcard = (p) => `<article class="k4-card" data-rv><a href="#p-${p.id}" class="k4-card__i" data-tilt><span><img src="${F(p)}" alt="${p.colour} ${p.name}" loading="lazy"><img src="${images[worn(p)[0]] || Bk(p)}" alt="" loading="lazy"></span>${p.badge ? `<em>${p.badge}</em>` : ''}</a>${p.fit ? `<a class="k4-card__fit" href="#fit" data-fit="${p.id}">Fit room · try in 3D</a>` : ''}
    <div class="k4-card__t"><a href="#p-${p.id}"><b>${p.name}</b><small>${p.colour}</small></a><span>${p.price} JOD</span><button type="button" data-quick="${p.id}" aria-label="Add ${p.name} to bag">+</button></div></article>`;
  const flowCard = (p, n) => `<article class="k4-fc"><a href="#p-${p.id}" class="k4-fc__i"><img src="${F(p)}" alt="${p.colour} ${p.name}" loading="lazy"></a><p class="k3-eye">${String(n).padStart(2, '0')} / ${p.cat}</p><a href="#p-${p.id}"><b>${p.name}</b></a><div><span>${p.colour} · ${p.price} JOD</span><button type="button" data-quick="${p.id}" aria-label="Add ${p.name} to bag">+ Add</button></div></article>`;
  const FEAT = { Tops: ['Dropped shoulder, boxy body', 'Double stitched seams', 'Pre washed, will not shrink'], Outerwear: ['Relaxed fit made for layering', 'Two side pockets', 'Fully lined'], Bottoms: ['Sits on the waist, wide through the leg', 'Reinforced pockets', 'Hem made to stack on the shoe'], Accessories: ['One size', 'Embroidered mark', 'Hand wash cold'], Objects: ['One size', 'Made in small runs'] };
  const guide = '<details class="k-guide"><summary>Size guide</summary><table><tr><th></th><th>S</th><th>M</th><th>L</th><th>XL</th></tr><tr><th>Chest</th><td>56</td><td>59</td><td>62</td><td>65</td></tr><tr><th>Length</th><td>66</td><td>68</td><td>70</td><td>72</td></tr></table><small>Centimetres, measured flat on a tee. Knits and jackets are cut 3 to 9 cm wider.</small></details>';

  /* ---------- motion helpers shared by every page ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  if (!reduce) { let wf = 0; setInterval(() => { wf = (wf + 1) % 12; document.querySelectorAll('[data-walk]').forEach((el) => { if (el.offsetParent !== null) el.style.backgroundPosition = `${(wf % 6) * 20}% ${wf > 5 ? 100 : 0}%`; }); }, 84); }
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
  const flow = (sc) => {
    let raf = 0; const run = () => { raf = 0; const c = sc.scrollLeft + sc.clientWidth / 2; [...sc.children].forEach((el) => { const d = clamp((el.offsetLeft + el.offsetWidth / 2 - c) / el.offsetWidth, -2.5, 2.5), a = Math.abs(d); el.style.transform = `perspective(1100px) rotateY(${(-d * 26).toFixed(2)}deg) translateZ(${(-a * 70).toFixed(1)}px) scale(${(1 - Math.min(.2, a * .07)).toFixed(3)})`; el.style.opacity = (1 - Math.min(.55, Math.max(0, a - 1) * .5)).toFixed(2); }); };
    sc.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(run); }, { passive: true }); if (innerWidth > 900 && sc.children[2]) sc.scrollLeft = sc.children[2].offsetLeft + sc.children[2].offsetWidth / 2 - sc.clientWidth / 2; run(); addEventListener('resize', run);
  };
  const fx = (r) => {
    r.querySelectorAll('[data-rv]:not(.rv)').forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--rd', `${(i % 4) * 70}ms`); if (io && !reduce) io.observe(el); else el.classList.add('on'); });
    if (!reduce) r.querySelectorAll('[data-flow]:not(.ok)').forEach((sc) => { sc.classList.add('ok'); flow(sc); });
  };
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || reduce) return; const t = e.target.closest && e.target.closest('[data-tilt]'); document.querySelectorAll('[data-tilt].tilt').forEach((x) => { if (x !== t) { x.classList.remove('tilt'); x.style.removeProperty('--rx'); x.style.removeProperty('--ry'); } });
    if (!t) return; const b = t.getBoundingClientRect(); t.classList.add('tilt'); t.style.setProperty('--ry', `${((e.clientX - b.left) / b.width - .5) * 22}deg`); t.style.setProperty('--rx', `${(.5 - (e.clientY - b.top) / b.height) * 18}deg`);
  });
  document.addEventListener('click', (e) => { const s = e.target.closest('[data-s]'); if (s) { const sc = s.closest('section').querySelector('[data-flow], .k4-scroll'); sc.scrollBy({ left: +s.dataset.s * Math.min(sc.clientWidth * .8, 420), behavior: reduce ? 'auto' : 'smooth' }); } });

  /* ---------- fit room ---------- */
  const REAL = { 'script-hoodie': { n: 8, back: 4, note: 'shows the top only', src: (n) => `img/K-REAL-0${n}.webp`, H: 178, W: 75, size: 'M', neck: 16.5, hem: [51.8, 51.3, 52, 53.9, 52.2, 53, 51, 52.8] } };
  LOOKS.forEach((l, i) => { const [H, W] = l.model.match(/\d+/g).map(Number), c = { n: 3, back: 2, note: `full ${l.name} look`, src: (n) => `img/K-LOOK-${i + 1}-${['front', 'side', 'back'][n - 1]}.webp`, H, W }; l.ids.forEach((id) => { REAL[id] = c; }); });
  let fitP = null, fitStart = null;
  document.addEventListener('click', (e) => { const f = e.target.closest('[data-fit]'); if (f) fitStart = f.dataset.fit; }, true);
  const loadFit = () => fitP || (fitP = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'fit.js'; s.onload = ok; s.onerror = () => { fitP = null; no(); }; document.head.appendChild(s); }));
  const fitMount = (el, h, start, withIds) => loadFit().then(() => { if (el.isConnected) window.KovaFit.mount(el, { products: products.filter((p) => p.fit), start, withIds, three: 'three.min.js', real: REAL, img: F, imgBack: Bk, add: (p, opt, btn) => h.add(p, opt, p.price, btn) }); }).catch(() => { el.innerHTML = '<p class="fr__note">The fit room could not load. Please reload the page.</p>'; });
  const fitLazy = (el, h, start, withIds) => { if (!io) return fitMount(el, h, start, withIds); const o = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { o.disconnect(); fitMount(el, h, start, withIds); } }, { rootMargin: '300px' }); o.observe(el); };

  /* ---------- hero: still at rest, it comes apart in 3D as you scroll ---------- */
  const hero = () => `<section class="k5-hero" data-hero><div class="k5-pin">
      <div class="k5-words" aria-hidden="true"><div>${'<span>Night shift</span><span>Drop 06</span>'.repeat(4)}</div><div>${'<span>Built heavy</span><span>Worn loose</span>'.repeat(4)}</div></div>
      <div class="k5-logo">${LOGO}</div>
      <div class="k5-img"><img src="img/K-CAMP.webp" alt="Two models in Drop 06 sitting on a stack of speakers" fetchpriority="high" draggable="false"></div>
      <div class="k5-top"><span>Drop 06</span><span>Night shift</span><span>300 units</span></div>
      <div class="k5-copy"><p class="k3-eye">Drop 06 · Night shift · Out now</p><h1>Built heavy.<br>Worn loose.</h1><p>Five pieces cut for the cold, made once. Try every size on a 3D figure built to your height and weight.</p><div><a class="k3-btn k3-btn--w" href="#drop">Shop the drop</a><a class="k3-btn k4-ghost" href="#fit">Try it on in 3D</a></div></div>
      <a class="k5-hint" href="#new" data-scroll>Scroll <i></i></a>
    </div></section>`;
  const heroInit = (r, h) => {
    const sec = h.$('[data-hero]', r), st = (p) => { const a = clamp(p / .55, 0, 1), b = clamp((p - .38) / .45, 0, 1); sec.style.setProperty('--p', p.toFixed(4)); sec.style.setProperty('--a', a.toFixed(4)); sec.style.setProperty('--b', b.toFixed(4)); };
    if (reduce) { sec.classList.add('flat'); return st(1); }
    let raf = 0; const run = () => { raf = 0; if (!sec.isConnected) return removeEventListener('scroll', on); const b = sec.getBoundingClientRect(); st(clamp(-b.top / Math.max(1, b.height - innerHeight), 0, 1)); };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); }; addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); run();
  };

  /* ---------- 3D product stage: the piece turns front to back as you drag ---------- */
  const turnInit = (st, btns) => {
    let a = 0, v = 0, drag = null, idle = !reduce, target = null;
    st.parentNode.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; drag = { x: e.clientX }; idle = false; target = null; st.parentNode.setPointerCapture(e.pointerId); });
    st.parentNode.addEventListener('pointermove', (e) => { if (!drag) return; v = (e.clientX - drag.x) * .55; a += v; drag.x = e.clientX; });
    const up = () => { drag = null; }; st.parentNode.addEventListener('pointerup', up); st.parentNode.addEventListener('pointercancel', up);
    btns.forEach((b) => b.addEventListener('click', () => { idle = false; target = Math.round(a / 360) * 360 + (b.dataset.face === 'back' ? 180 : 0); }));
    const loop = (t) => { if (!st.isConnected) return; requestAnimationFrame(loop);
      if (idle) a = Math.sin(t / 1400) * 16; else if (target !== null) { a += (target - a) * .12; if (Math.abs(target - a) < .2) { a = target; target = null; v = 0; } } else if (!drag) { a += v; v *= .93; if (Math.abs(v) < .25) a += (Math.round(a / 180) * 180 - a) * .07; }
      st.style.transform = `rotateY(${a.toFixed(2)}deg)`; const back = Math.cos(a * Math.PI / 180) < 0; btns.forEach((b) => b.setAttribute('aria-pressed', (b.dataset.face === 'back') === back)); };
    requestAnimationFrame(loop);
  };

  Store({
    id: 'kova', code: 'K', name: 'KOVA', ac: '#0a0a0a', df: "'Barlow Condensed', 'Arial Narrow', sans-serif", homeFull: true, ptMs: 700, introMs: 2e9,
    logo: '<path d="M6 6h9v15L29 6h12L25 23l17 19H30L18 28l-3 3v11H6z"/>',
    whatsapp: '962786068221', instagram: 'kova', email: 'hello@kova.store', freeOver: 70,
    announce: 'Drop 06 is live · Free shipping over 70 JOD · Exchange within 2 days',
    perk: 'Exchange within 2 days', returns: 'Return or exchange within 2 days of delivery, unworn and with tags.',
    details: 'Made in small runs. Heavy fabric, double stitched seams, pre washed.',
    cats: ['Tops', 'Outerwear', 'Bottoms', 'Accessories', 'Objects'], products, art, images, second: ['back', 'Back'],
    drop: { eye: 'Drop 06 · 300 units · No restock', name: 'NIGHT SHIFT', nav: 'Drop 06', text: 'Five pieces cut for the cold. When they are gone, they are gone.', ids: ['crane-knit', 'shearling-bomber', 'clasp-jacket', 'pleat-trouser', 'trapper'], days: 3 },
    about: { title: 'Made heavy. Made to last.', lead: 'KOVA started in a garage in Amman with one hoodie and a rule: make it heavy, make it fit, never restock.',
      blocks: [['Small runs', 'Every drop is 300 units or fewer. No restocks, so what you wear stays rare.'], ['Heavy by default', 'We start at 260 gsm for tees and 480 gsm for fleece. If it feels thin, we do not make it.'], ['Cut here', 'Patterns are drawn in our studio and tested on real people for a month before a drop.']],
      stats: [['06', 'drops so far'], ['300', 'units per drop'], ['0', 'restocks']] },
    journal: [],
    faq: [['How does it fit?', 'Everything is cut wide and slightly short. Open the Fit Room, enter your height and weight and see each size on a figure built to your measurements.'], ['How accurate is the Fit Room?', 'It is an estimate from height and weight. It shows length and width well, but your build may differ, so check the size guide too.'], ['Will you restock?', 'No. Each drop is made once.'], ['How long is delivery?', 'Amman in 1 day, the rest of Jordan in 1 to 3 days.'], ['How do I pay?', 'CliQ or cash on delivery.'], ['Can I exchange a size?', 'Yes, within 2 days of delivery if it is unworn.']],
    bagTitle: 'Receipt', bagTop: () => '<div class="k-rc"><b>KOVA</b><small>Amman · Drop 06</small></div>', bagBottom: () => '<div class="k-bars"></div>',
    fxPre: '<div class="k6-back"><div class="k6-bag"><svg class="k6-h b" viewBox="0 0 120 70" aria-hidden="true"><defs><linearGradient id="k6gb" x1="0" x2="1"><stop offset="0" stop-color="#8d9096"/><stop offset=".5" stop-color="#f4f5f6"/><stop offset="1" stop-color="#8d9096"/></linearGradient></defs><path d="M22 68 C22 4 98 4 98 68" fill="none" stroke="url(#k6gb)" stroke-width="5" stroke-linecap="round"/><circle cx="22" cy="66" r="4.5" fill="#d9dbdf"/><circle cx="98" cy="66" r="4.5" fill="#d9dbdf"/></svg><div class="k6-b"></div><div class="k6-t"></div></div></div>',
    fxPack: '<div class="k6-bag"><svg class="k6-h f" viewBox="0 0 120 70" aria-hidden="true"><defs><linearGradient id="k6gf" x1="0" x2="1"><stop offset="0" stop-color="#8d9096"/><stop offset=".5" stop-color="#f4f5f6"/><stop offset="1" stop-color="#8d9096"/></linearGradient></defs><path d="M22 68 C22 4 98 4 98 68" fill="none" stroke="url(#k6gf)" stroke-width="5" stroke-linecap="round"/><circle cx="22" cy="66" r="4.5" fill="#d9dbdf"/><circle cx="98" cy="66" r="4.5" fill="#d9dbdf"/></svg><div class="k6-s"></div><div class="k6-f"><img src="img/logo-s.webp" alt=""><small>Amman · Drop 06</small><b></b></div></div><i class="k6-sh"></i>', fxSpin: -8, fxDelay: 700,
    intro: () => `<div class="k7-in"><i class="k7-door"></i><i class="k7-door"></i><div class="k7-st" data-st><span class="k7-ring"></span><span class="k7-ring k7-ring--2"></span><img class="k7-sh" src="img/logo.webp" alt="">${LOGO}</div><div class="k7-top"><span>Amman</span><span>Drop 06 · Night shift</span><span>300 units</span></div><i class="k7-c"></i><i class="k7-c"></i><i class="k7-c"></i><i class="k7-c"></i><button class="k7-go" type="button" data-enter>Scroll to enter<i></i></button></div>`,
    card: (p) => kcard(p),
    home: (h) => `${hero()}
      <div class="k4-tick" aria-hidden="true"><div>${'<span>Drop 06 — Night shift</span><span>300 units · no restock</span><span>Try every size in 3D</span><span>Free shipping over 70 JOD</span>'.repeat(4)}</div></div>
      <section class="k4-sec k4-new" id="new"><div class="k3-h" data-rv><h2>New in · Drop 06</h2><a href="#shop">View all (${products.length})</a></div>
        <div class="k4-flow" data-flow tabindex="0" aria-label="New pieces">${products.slice(0, 10).map((p, i) => flowCard(p, i + 1)).join('')}</div>
        <div class="k2-nav"><button type="button" data-s="-1" aria-label="Previous pieces">←</button><button type="button" data-s="1" aria-label="Next pieces">→</button></div></section>
      ${runway()}
      <section class="k4-sec k4-sets"><div class="k3-h" data-rv><h2>Full sets</h2><a href="#looks">Lookbook</a></div>
        <div class="k4-sets__g">${LOOKS.map((l, i) => `<article class="k4-set" data-rv><div class="k4-set__i" data-tilt><span><img src="${images[`K-DROP-${i + 1}`]}" alt="The ${l.name} set laid flat: ${l.ids.map((id) => P(id).name).join(', ')}" loading="lazy"></span></div><p class="k3-eye">Set 0${i + 1} · ${l.ids.length} pieces</p><b>${l.name}</b><div><span>${total(l)} JOD</span><button type="button" data-set="${i}">+ Add the set</button></div></article>`).join('')}</div></section>
      <section class="k4-fitcta k4-dark"><div class="k4-fitcta__i" data-rv><img src="${images['K-HERO']}" alt="Model in the Script Hoodie walking forward" loading="lazy"><span class="k4-ring" aria-hidden="true"></span></div>
        <div data-rv><p class="k3-eye">New · Fit room</p><h2>Your size.<br>Your body.<br>In 3D.</h2><p>Enter your height, weight and skin tone. A figure built to your measurements wears any piece in any size, so you see if it sits right, hangs big or pulls tight before you order.</p><a class="k3-btn k3-btn--w" href="#fit">Open the fit room</a></div></section>
      <section class="k3-spin"><div class="k3-spin__v" data-rv>${h.spin('K-SPIN', '', 'Model in the Script Hoodie')}</div><div data-rv><p class="k3-eye">360 view</p><h2>Script Hoodie</h2><p>Drag the model to see it from every side. 480 gsm washed fleece, double layer hood, dropped shoulder.</p><a class="k3-btn" href="#p-script-hoodie">Shop · 68 JOD</a></div></section>
      <section class="k4-sec k4-soft"><div class="k3-h" data-rv><h2>Objects</h2><a href="#shop">View all</a></div><div class="k4-grid">${products.filter((p) => p.single).slice(0, 4).map(kcard).join('')}</div></section>`,
    homeInit: (r, h) => {
      heroInit(r, h); runwayInit(r, h); fx(r);
      h.$('[data-scroll]', r).addEventListener('click', (e) => { e.preventDefault(); h.$('#new', r).scrollIntoView({ behavior: h.reduce ? 'auto' : 'smooth' }); });
      r.addEventListener('click', async (e) => { const s = e.target.closest('[data-set]'); if (!s) return; const ids = LOOKS[+s.dataset.set].ids; for (const id of ids) { const p = P(id); await h.add(p, p.opts[1][p.opts[2]], p.price, id === ids[0] ? s : null); } h.$('#bagBtn').click(); });
    },
    productPage: (p, h) => {
      const w = worn(p), li = lookOf(p.id), look = LOOKS[li];
      const shots = [['turn', F(p), 'Turn'], ...(p.spin ? [['spin', images['K-SPIN-01'], '360']] : []), ...w.map((c, i) => ['img', images[c], `On model ${i + 1}`]), ...(look ? [['img', images[`K-DROP-${li + 1}`], 'Full set']] : [])];
      return { html: `<section class="k4-pd">
        <div class="k4-pd__v">
          <div class="k4-stage" data-stage3d><div class="k4-stage__fl" aria-hidden="true"></div>
            <div class="k4-turn" data-turn3d><img src="${F(p)}" alt="${p.colour} ${p.name}, front" draggable="false"><img src="${Bk(p)}" alt="${p.single ? '' : `${p.name}, back`}" draggable="false"></div>
            <div class="k4-shot" data-shot hidden></div>
            <div class="k4-stage__b" data-faces><button type="button" data-face="front" aria-pressed="true">Front</button>${p.single ? '' : '<button type="button" data-face="back" aria-pressed="false">Back</button>'}</div>
            <span class="k4-stage__h" data-hint>Drag to turn</span></div>
          <div class="k4-thumbs" role="group" aria-label="Views of ${p.name}">${shots.map(([m, src, l], i) => `<button type="button" data-m="${m}" data-src="${src}" aria-pressed="${!i}" aria-label="${l}"><img src="${src}" alt=""><small>${l}</small></button>`).join('')}</div>
        </div>
        <div class="k4-pd__i"><p class="k3-eye"><a href="#shop">Shop</a> / ${p.cat}${p.badge ? ` / ${p.badge}` : ''}</p><h1>${p.name}</h1><p class="k4-pd__c">${p.colour}</p><p class="k4-pd__p">${h.money(p.price)}</p><p class="k4-pd__d">${p.desc}</p>
          <p class="k3-eye">${p.opts[0]}</p><div class="k3-sizes" id="pdOpts">${p.opts[1].map((o, i) => `<button type="button" aria-pressed="${i === p.opts[2]}" data-o="${o}">${o}</button>`).join('')}</div>
          <button class="k3-btn k3-btn--full" type="button" id="pdAdd">Add to bag</button>
          ${p.fit ? '<a class="k3-btn k4-out k3-btn--full" href="#fitroom" data-tofit>Try it on my size in 3D ↓</a>' : ''}
          <ul class="k3-list">${FEAT[p.cat].map((f) => `<li>${f}</li>`).join('')}${look ? `<li>Model is ${look.model.split(' · ')[0]}. ${look.wears}</li>` : ''}<li>Made in small runs, never restocked</li></ul>
          <ul class="k3-list k3-list--plain"><li>Free shipping over 70 JOD</li><li>Exchange within 2 days</li><li>Pay on delivery or CliQ</li></ul>
          ${p.fit && p.fit.slot !== 'head' ? guide : ''}
          ${h.acc([['Shipping', 'Amman in 1 day, the rest of Jordan in 1 to 3 days. 2 JOD inside Amman, 3 JOD outside.'], ['Returns', 'Return or exchange within 2 days of delivery, unworn and with tags.']])}</div></section>
        ${p.fit ? '<section class="k4-fit k4-soft" id="fitroom"><div data-fitroom><p class="fr__note">Fit room loads when you scroll here.</p></div></section>' : ''}
        ${look ? `<section class="k4-sec k4-dark k4-with"><div class="k3-h" data-rv><h2>Worn with · ${look.name}</h2><a href="#looks">Lookbook</a></div><div class="k4-with__g"><div class="k4-with__m" data-rv>${walker(li)}</div><div class="k4-grid">${look.ids.filter((id) => id !== p.id).map((id) => kcard(P(id))).join('')}</div></div></section>` : ''}
        <section class="k4-sec"><div class="k3-h" data-rv><h2>You may like it</h2><a href="#shop">View all</a></div><div class="k4-grid">${products.filter((x) => x.id !== p.id && x.cat !== p.cat && !(look && look.ids.includes(x.id))).slice(0, 4).map(kcard).join('')}</div></section>`,
        init: (r) => {
          let opt = p.opts[1][p.opts[2]];
          h.$('#pdOpts', r).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; opt = b.dataset.o; h.$$('#pdOpts button', r).forEach((x) => x.setAttribute('aria-pressed', x === b)); });
          h.$('#pdAdd', r).addEventListener('click', (e) => h.add(p, opt, p.price, e.currentTarget));
          const turn = h.$('[data-turn3d]', r), shot = h.$('[data-shot]', r), faces = h.$('[data-faces]', r), hint = h.$('[data-hint]', r);
          turnInit(turn, h.$$('[data-face]', r));
          h.$('.k4-thumbs', r).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; h.$$('.k4-thumbs button', r).forEach((x) => x.setAttribute('aria-pressed', x === b)); const m = b.dataset.m;
            turn.hidden = faces.hidden = m !== 'turn'; shot.hidden = m === 'turn'; hint.hidden = m === 'img'; hint.textContent = m === 'spin' ? 'Drag to spin 360' : 'Drag to turn';
            if (m === 'spin') { shot.innerHTML = h.spin(p.spin, '', p.name); h.initSpins(shot); } else if (m === 'img') shot.innerHTML = `<img src="${b.dataset.src}" alt="${p.name}, ${b.getAttribute('aria-label').toLowerCase()}">`; });
          const tf = h.$('[data-tofit]', r); if (tf) tf.addEventListener('click', (e) => { e.preventDefault(); h.$('#fitroom', r).scrollIntoView({ behavior: h.reduce ? 'auto' : 'smooth' }); });
          const fr = h.$('[data-fitroom]', r); if (fr) fitLazy(fr, h, p.id, look ? look.ids : []);
          fx(r);
        } };
    },
    productExtra: () => guide,
    pages: [
      { route: 'looks', label: 'Lookbook', html: () => `${runway()}<section class="k4-sec k4-sets"><div class="k3-h" data-rv><h2>The cast</h2><a href="#shop">Shop all</a></div><div class="k4-cast">${LOOKS.map((l, i) => ['front', 'side', 'back'].map((v) => `<figure data-rv><img src="${images[`K-LOOK-${i + 1}-${v}`]}" alt="${l.name}, ${v}" loading="lazy"><figcaption>${l.name} · ${v}</figcaption></figure>`).join('')).join('')}</div></section>`, init: (r, h) => { runwayInit(r, h); fx(r); } },
      { route: 'fit', label: 'Fit Room', html: () => '<section class="k4-fit k4-fit--page"><div class="k3-h"><h1 class="pt">Fit room</h1><a href="#shop">Shop all</a></div><div data-fitroom><p class="fr__note">Loading the fit room…</p></div></section>', init: (r, h) => { const id = fitStart || 'script-hoodie', l = LOOKS[lookOf(id)]; fitMount(h.$('[data-fitroom]', r), h, id, l ? l.ids : ['night-denim']); } }
    ]
  });

  /* opening: stays until the visitor scrolls, taps or presses a key; the logo floats in 3D, then the doors swing open */
  const intro = document.getElementById('intro');
  if (intro) {
    const root = document.documentElement, st = intro.querySelector('[data-st]'); let tx = 0, ty = 0, x = 0, y = 0, open = false, sy = null;
    root.style.overflow = 'hidden'; intro.setAttribute('aria-hidden', 'false');
    const enter = () => { if (open) return; open = true; intro.classList.add('open'); root.style.overflow = ''; ['wheel', 'touchmove', 'keydown'].forEach((t) => removeEventListener(t, on)); setTimeout(() => intro.remove(), 1500); };
    const on = (e) => { if (e.type === 'keydown' && !['ArrowDown', 'PageDown', ' ', 'Enter', 'Escape'].includes(e.key)) return; if (e.type === 'touchmove') { const t = e.touches[0].clientY; if (sy === null) { sy = t; return; } if (Math.abs(t - sy) < 14) return; } enter(); };
    ['wheel', 'touchmove', 'keydown'].forEach((t) => addEventListener(t, on, { passive: true }));
    intro.querySelector('[data-enter]').addEventListener('click', enter);
    intro.addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth - .5) * 2; ty = (e.clientY / innerHeight - .5) * 2; });
    const loop = (t) => { if (!intro.isConnected) return; requestAnimationFrame(loop); const ax = tx || Math.sin(t / 1900) * .55, ay = ty || Math.cos(t / 2600) * .35; x += (ax - x) * .06; y += (ay - y) * .06; st.style.setProperty('--ry', `${(x * 16).toFixed(2)}deg`); st.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`); };
    requestAnimationFrame(loop);
  }

  /* brand logo in the header, footer and page change, and motion on every page the engine draws */
  const sw = (sel, cls) => { const el = document.querySelector(sel); if (el) el.innerHTML = `<img class="${cls}" src="img/logo-s.webp" alt="KOVA">`; };
  sw('.hd__logo', 'k4-hdlogo'); sw('.ft__giant', 'k4-ftlogo');
  document.getElementById('veil').innerHTML = `<div class="k4-slats">${'<i></i>'.repeat(7)}</div><img class="k4-veillogo" src="img/logo-s.webp" alt="">`;
  const app = document.getElementById('app'); new MutationObserver(() => fx(app)).observe(app, { childList: true }); fx(app);
})();
