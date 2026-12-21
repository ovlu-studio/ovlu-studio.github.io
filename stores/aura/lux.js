/* OVLU motion kit shared by AURA and TEMPUS: scroll pinned scenes, reveals, 3D tilt, coverflow, drag flip and the scroll gated opening. */
window.Lux = (() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;

  /* pinned scenes: a tall section with a sticky child. --p runs 0 to 1 while it is pinned */
  let pins = [], raf = 0;
  const step = () => { raf = 0; pins = pins.filter((el) => el.isConnected); let more = false;
    pins.forEach((el) => { const b = el.getBoundingClientRect(), span = b.height - innerHeight; const t = el._sc ? clamp((innerHeight - b.top) / (innerHeight + b.height)) : reduce ? 1 : clamp(span > 0 ? -b.top / span : 0);
      /* ease toward the scroll position so every scene glides instead of stepping with the wheel */
      let p = el._s == null || reduce ? t : el._s + (t - el._s) * .13; if (Math.abs(t - p) < .0004) p = t; else more = true; el._s = p;
      if (el._p === p) return; el._p = p; el.style.setProperty('--p', p.toFixed(4)); if (el._pin) el._pin(p); });
    if (more) ask(); };
  const ask = () => { if (!raf) raf = requestAnimationFrame(step); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);

  /* coverflow: cards on a scroll rail lean away from the centre */
  const flow = (sc) => { const cards = $$(':scope > *', sc); let f = 0;
    const draw = () => { f = 0; const mid = sc.scrollLeft + sc.clientWidth / 2;
      cards.forEach((c) => { const d = clamp((c.offsetLeft + c.offsetWidth / 2 - mid) / sc.clientWidth, -1, 1); c.style.setProperty('--d', d.toFixed(3)); c.style.setProperty('--ad', Math.abs(d).toFixed(3)); }); };
    sc.addEventListener('scroll', () => { if (!f) f = requestAnimationFrame(draw); }, { passive: true });
    if (cards[2] && innerWidth > 760) sc.scrollLeft = cards[2].offsetLeft + cards[2].offsetWidth / 2 - sc.clientWidth / 2;
    draw(); };


  /* 3D carousel: the pieces stand on a turning ring. Drag to spin, tap the front one to open it */
  const ring = (el) => { const sp = el.querySelector('[data-ring-sp]'), items = $$(':scope > *', sp), n = items.length, th = 360 / n; let a = 0, v = 0, drag = null, moved = 0, R = 0, on = false, target = null;
    const draw = () => { sp.style.transform = 'translateZ(' + (-R) + 'px) rotateY(' + a.toFixed(2) + 'deg)'; const f = ((Math.round(-a / th) % n) + n) % n;
      items.forEach((it, i) => { const d = Math.abs((((i * th + a) % 360) + 540) % 360 - 180); it.style.setProperty('--f', (d / 180).toFixed(3)); it.classList.toggle('front', i === f); }); };
    const size = () => { const w = items[0].offsetWidth; R = Math.round((w / 2) / Math.tan(Math.PI / n) + w * .16); items.forEach((it, i) => { it.style.transform = 'rotateY(' + (i * th) + 'deg) translateZ(' + R + 'px)'; }); draw(); };
    const loop = () => { if (!el.isConnected) return; if (on) { if (target !== null) { const d = target - a; a += d * .1; if (Math.abs(d) < .05) { a = target; target = null; } draw(); } else if (!drag) { if (Math.abs(v) > .01) { a += v; v *= .95; draw(); } else if (!reduce && !el.matches(':hover')) { a -= .05; draw(); } } } requestAnimationFrame(loop); };
    el.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, a }; moved = 0; v = 0; target = null; });
    addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x; moved = Math.abs(dx); if (moved > 6) { el.classList.add('drag'); const na = drag.a + dx * .28; v = na - a; a = na; draw(); } });
    const up = () => { if (!drag) return; drag = null; setTimeout(() => el.classList.remove('drag'), 0); if (Math.abs(v) < .3) target = Math.round(a / th) * th; };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    el.addEventListener('click', (e) => { const it = e.target.closest('[data-ring-sp] > *'); if (!it) return; if (moved > 6) { e.preventDefault(); return; } if (!it.classList.contains('front')) { e.preventDefault(); const i = items.indexOf(it), d = (((-i * th - a) % 360) + 540) % 360 - 180; target = a + d; } }, true);
    el.addEventListener('dragstart', (e) => e.preventDefault());
    $$('[data-ring-d]', el.parentNode).forEach((b) => b.addEventListener('click', () => { target = (Math.round(a / th) - (+b.dataset.ringD)) * th; }));
    el.tabIndex = 0; el.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') target = (Math.round(a / th) + 1) * th; if (e.key === 'ArrowRight') target = (Math.round(a / th) - 1) * th; });
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { on = es[0].isIntersecting; }).observe(el); else on = true;
    new ResizeObserver(size).observe(el); size(); loop(); };

  /* fine drifting dust, for the dark scenes */
  const dust = (cv) => { if (reduce) return; const cx = cv.getContext('2d'), col = cv.dataset.dust || '#d9b88a', N = innerWidth < 700 ? 34 : 70; let w = 0, h = 0, on = false;
    const ps = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), z: .3 + Math.random() * .7, s: Math.random() * 6.28 }));
    const size = () => { const d = Math.min(2, devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; cx.setTransform(d, 0, 0, d, 0, 0); };
    const loop = (t) => { if (!cv.isConnected) return; requestAnimationFrame(loop); if (!on || !w) return; cx.clearRect(0, 0, w, h); cx.fillStyle = col;
      ps.forEach((p) => { p.y -= .00035 * p.z; p.x += Math.sin(t / 2600 + p.s) * .00018; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); } cx.globalAlpha = (.18 + .5 * Math.abs(Math.sin(t / 1400 + p.s))) * p.z; cx.beginPath(); cx.arc(p.x * w, p.y * h, p.z * 1.7, 0, 6.28); cx.fill(); }); };
    new ResizeObserver(size).observe(cv); size(); if ('IntersectionObserver' in window) new IntersectionObserver((es) => { on = es[0].isIntersecting; }).observe(cv); else on = true; requestAnimationFrame(loop); };


  /* shared scene markup */
  const logo = (src, alt = '') => `<span class="lx-logo" style="--src:url(${src})"><img src="${src}" alt="${alt}" draggable="false"><i></i></span>`;
  const ringSec = (o) => `<section class="lx-sec lx-ringsec" id="${o.id || 'new'}"><div class="lx-head lx-head--row" data-rv><div><p class="lx-eye">${o.eye}</p><h2>${o.title}</h2></div><div class="lx-arrows"><button type="button" data-ring-d="-1" aria-label="Previous">←</button><button type="button" data-ring-d="1" aria-label="Next">→</button></div></div>
      <div class="lx-ring3" data-ring aria-label="${o.label}"><div data-ring-sp>${o.items.join('')}</div><p class="lx-ring3__h" aria-hidden="true">Drag to turn</p></div></section>`;
  const camp = (o) => `<section class="lx-camp" data-pin><div class="lx-camp__pin"><p class="lx-camp__word" aria-hidden="true">${o.word}</p>
      <div class="lx-camp__f"><div class="lx-camp__im" style="--c0:${o.pan[0]}%;--c1:${o.pan[1]}%"><img src="${o.img}" alt="${o.alt}" loading="lazy" draggable="false">${o.hot.map(([x, y, id, name, price, at, left]) => `<a class="lx-hot${left ? ' l' : ''}" href="#p-${id}" style="--x:${x}%;--y:${y}%;--at:${at}"><i></i><span><b>${name}</b><em>${price} JOD · View</em></span></a>`).join('')}</div><i class="lx-camp__sw"></i></div>
      <canvas class="lx-dust" data-dust="${o.dust}"></canvas>
      <div class="lx-camp__c"><p class="lx-eye">${o.eye}</p><h2>${o.title}</h2><p>${o.text}</p><a class="btn" href="${o.href}">${o.cta}</a></div></div></section>`;
  const unbox = (o) => `<section class="lx-unbox${o.rise ? ' lx-unbox--rise' : ''}" data-pin><div class="lx-unbox__pin" data-tilt><div class="lx-unbox__spot"></div>
      <div class="lx-unbox__h"><p class="lx-eye">${o.eye}</p><h2>${o.title}</h2></div><i class="lx-unbox__sh"></i>
      <div class="lx-unbox__st">${o.imgs.map((s, i) => `<img class="s${i + 1}" src="${s}" alt="${i ? '' : o.alt}" loading="lazy" draggable="false">`).join('')}</div>
      <ol class="lx-unbox__steps">${o.steps.map(([t, d], i) => `<li><small>0${i + 1} / 03</small><b>${t}</b><span>${d}</span></li>`).join('')}</ol><div class="lx-unbox__bar"><i></i></div></div></section>`;
  const hero2 = (o) => `<section class="lx-h2" data-sc><div class="lx-h2__im"><img src="${o.img}" alt="${o.alt}" draggable="false" style="--f0:${o.pan[0]}%;--f1:${o.pan[1]}%"></div>
      <div class="lx-h2__c"><p class="lx-eye">${o.eye}</p><h1>${o.title}</h1><p>${o.text}</p><div class="row"><a class="btn" href="${o.href}">${o.cta}</a>${o.cta2 ? `<a class="btn btn--ghost" href="${o.href2}">${o.cta2}</a>` : ''}</div></div><span class="lx-hint" aria-hidden="true">Scroll</span></section>`;
  const say = (o) => `<section class="lx-say"><p class="lx-eye" data-rv>${o.eye}</p><h2 data-rv>${o.title}</h2><ul data-rv>${o.stats.map(([n, t, suf]) => `<li><b data-to="${n}" data-suf="${suf || ''}">${n}${suf || ''}</b><span>${t}</span></li>`).join('')}</ul></section>`;
  const edit = (o) => `<section class="lx-sec lx-ed lx-ed--${o.pics.length}"><div class="lx-head" data-rv><p class="lx-eye">${o.eye}</p><h2>${o.title}</h2></div><div class="lx-ed__g">${o.pics.map(([src, t, d], i) => `<figure data-rv style="--i:${i}"><div><img src="${src}" alt="${t}" loading="lazy"></div><figcaption><b>${t}</b><span>${d}</span></figcaption></figure>`).join('')}</div></section>`;
  const big = (words) => { const row = Array(4).fill(words.map((w) => `<span>${w}</span>`).join('')).join(''); return `<div class="lx-big" data-sc aria-hidden="true"><div>${row}</div><div>${row}</div></div>`; };

  /* numbers count up when they come into view */
  const countUp = (el) => { const to = parseFloat(el.dataset.to), suf = el.dataset.suf || ''; if (reduce || !io) { el.textContent = to + suf; return; }
    new IntersectionObserver((es, o) => { if (!es[0].isIntersecting) return; o.disconnect(); const t0 = performance.now(); const run = (t) => { const k = clamp((t - t0) / 1400), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e) + suf; if (k < 1) requestAnimationFrame(run); }; requestAnimationFrame(run); }).observe(el); };

  const fx = (r) => {
    $$('[data-ring]', r).forEach((el) => { if (!el._rg) { el._rg = 1; ring(el); } });
    $$('canvas[data-dust]', r).forEach((el) => { if (!el._du) { el._du = 1; dust(el); } });
    $$('[data-to]', r).forEach((el) => { if (!el._cu) { el._cu = 1; countUp(el); } });
    $$('[data-rv]', r).forEach((el) => { if (el._rv) return; el._rv = 1; el.classList.add('rv'); if (io && !reduce) io.observe(el); else el.classList.add('in'); });
    $$('[data-pin]', r).forEach((el) => { if (!pins.includes(el)) pins.push(el); });
    $$('[data-sc]', r).forEach((el) => { if (!pins.includes(el)) { el._sc = 1; pins.push(el); } });
    $$('[data-flow]', r).forEach((el) => { if (!el._fl) { el._fl = 1; flow(el); } });
    if (reduce) $$('[data-pin]', r).forEach((el) => el.classList.add('flat'));
    ask();
  };

  /* cards lean toward the pointer */
  if (!reduce && matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', (e) => { const c = e.target.closest && e.target.closest('[data-tilt]'); if (!c) return; const b = c.getBoundingClientRect();
      c.style.setProperty('--tx', (((e.clientY - b.top) / b.height - .5) * -12).toFixed(2) + 'deg'); c.style.setProperty('--ty', (((e.clientX - b.left) / b.width - .5) * 14).toFixed(2) + 'deg'); });
    document.addEventListener('pointerout', (e) => { const c = e.target.closest && e.target.closest('[data-tilt]'); if (c && !c.contains(e.relatedTarget)) { c.style.setProperty('--tx', '0deg'); c.style.setProperty('--ty', '0deg'); } });
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (!b) return; const sc = document.querySelector(b.dataset.s); if (sc) sc.scrollBy({ left: sc.clientWidth * .7 * (+b.dataset.d || 1), behavior: reduce ? 'auto' : 'smooth' }); });

  const watch = (app) => { new MutationObserver(() => fx(app)).observe(app, { childList: true }); fx(app); };

  /* drag or tap to flip a product between its two photos in 3D */
  const turn = (st, btns) => { if (!st) return; const card = st.querySelector('[data-turn3d]'); let a = 0, drag = null, moved = 0;
    const set = (v, snap) => { a = v; card.style.transition = snap ? 'transform .7s cubic-bezier(.2,.7,.2,1)' : 'none'; card.style.transform = `rotateY(${a}deg)`; const back = Math.abs(((a % 360) + 360) % 360 - 180) < 90; btns.forEach((b) => b.setAttribute('aria-pressed', (b.dataset.face === 'b') === back)); };
    st.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, a }; moved = 0; st.setPointerCapture(e.pointerId); });
    st.addEventListener('pointermove', (e) => { if (!drag) return; moved = Math.abs(e.clientX - drag.x); set(drag.a + (e.clientX - drag.x) * .6); });
    const up = () => { if (!drag) return; drag = null; set(moved < 6 ? a + 180 : Math.round(a / 180) * 180, true); };
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
    btns.forEach((b) => b.addEventListener('click', () => { const k = Math.round(a / 180), back = ((k % 2) + 2) % 2 === 1; if ((b.dataset.face === 'b') !== back) set((k + 1) * 180, true); }));
    set(0); };

  /* opening: stays until the visitor scrolls, swipes, presses a key or taps */
  const gate = (ms = 1500) => { const el = document.getElementById('intro'); if (!el) return; const de = document.documentElement; let done = false, ty = null;
    de.style.overflow = 'hidden';
    const open = () => { if (done) return; done = true; el.classList.add('open'); de.style.overflow = ''; off(); setTimeout(() => el.remove(), ms); };
    const wheel = () => open(), ts = (e) => { ty = e.touches[0].clientY; }, tm = (e) => { if (ty !== null && Math.abs(e.touches[0].clientY - ty) > 14) open(); };
    const key = (e) => { if (['ArrowDown', 'PageDown', ' ', 'Enter', 'Escape'].includes(e.key)) open(); }, click = (e) => { if (e.target.closest('[data-enter]')) open(); };
    const move = (e) => { el.style.setProperty('--ry', ((e.clientX / innerWidth - .5) * 16).toFixed(2) + 'deg'); el.style.setProperty('--rx', ((e.clientY / innerHeight - .5) * -10).toFixed(2) + 'deg'); };
    const off = () => { removeEventListener('wheel', wheel); removeEventListener('touchstart', ts); removeEventListener('touchmove', tm); removeEventListener('keydown', key); el.removeEventListener('click', click); removeEventListener('pointermove', move); };
    addEventListener('wheel', wheel, { passive: true }); addEventListener('touchstart', ts, { passive: true }); addEventListener('touchmove', tm, { passive: true }); addEventListener('keydown', key); el.addEventListener('click', click); addEventListener('pointermove', move); };

  /* v5: photo card, product gallery (drag through the angles), photo band with one word */
  const pcard = (p, a, b, sub) => `<article class="ph-card" data-cat="${p.cat}"><a href="#p-${p.id}" class="ph-card__img"><img src="${a}" alt="${p.name}" loading="lazy">${b ? `<img class="alt" src="${b}" alt="" loading="lazy">` : ''}${p.badge ? `<span class="ph-card__b">${p.badge}</span>` : ''}</a>
      <div class="ph-card__t"><a href="#p-${p.id}"><b>${p.name}</b><small>${sub}</small></a><span>${p.price} JOD</span></div>
      <button class="ph-card__add" type="button" data-quick="${p.id}" aria-label="Add ${p.name} to bag">+</button></article>`;
  const gallery = (pics, alt) => `<div class="pg" data-pg><div class="pg__m">${pics.map((s, i) => `<img src="${s}" alt="${i ? '' : alt}" draggable="false"${i ? ' loading="lazy"' : ''}>`).join('')}${pics.length > 1 ? '<span class="pg__h">Drag to turn</span>' : ''}</div>
      <div class="pg__t">${pics.map((s, i) => `<button type="button" aria-label="View ${i + 1}"><img src="${s}" alt="" loading="lazy"></button>`).join('')}</div></div>`;
  const swipe = (el, go, step = 64) => { let x0 = null, n0 = 0; el.addEventListener('pointerdown', (e) => { x0 = e.clientX; n0 = 0; });
    window.addEventListener('pointermove', (e) => { if (x0 === null) return; const n = Math.trunc((e.clientX - x0) / step); if (n !== n0) { go(n0 - n); n0 = n; } });
    ['pointerup', 'pointercancel'].forEach((t) => window.addEventListener(t, () => { x0 = null; })); };
  const gal = (el) => { if (!el) return; const ims = [...el.querySelectorAll('.pg__m img')], th = [...el.querySelectorAll('.pg__t button')]; let i = 0;
    const go = (n) => { i = (n + ims.length * 9) % ims.length; ims.forEach((m, k) => m.classList.toggle('on', k === i)); th.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); };
    th.forEach((b, k) => b.addEventListener('click', () => go(k))); swipe(el.querySelector('.pg__m'), (d) => go(i + d)); go(0); };
  const band = (o) => `<section class="v5-band" data-sc><picture class="v5-pic"><img src="${o.img}" alt="${o.alt}" loading="lazy"></picture><span class="v5-band__w" style="--n:${o.word.length}" aria-hidden="true">${o.word}</span>
      <div class="v5-band__c" data-rv><p class="lx-eye">${o.eye}</p><h2>${o.title}</h2><p>${o.text}</p>${o.stats ? `<ul>${o.stats.map(([n, t]) => `<li><b>${n}</b><span>${t}</span></li>`).join('')}</ul>` : ''}${o.cta ? `<div><a class="btn" href="${o.href}">${o.cta}</a></div>` : ''}</div></section>`;
  /* v6 hero: stations scroll past like a camera moving down; --q is each station's distance from the middle of the screen */
  const journey = (s) => { if (!s) return; const st = [...s.querySelectorAll('.j5-s')];
    s._pin = (p) => { const f = p * (st.length - 1); st.forEach((el, i) => el.style.setProperty('--q', reduce ? 0 : clamp(f - i, -1, 1).toFixed(4))); s.style.setProperty('--d', reduce ? 1 : clamp(p * 1.08).toFixed(4)); };
    s._p = -1; ask(); };
  const jbits = (list) => list.map(([src, x, y, sc, k, r, bl], i) => `<div class="j5-b" style="--x:${x};--y:${y};--s:${sc};--k:${k};--r:${r}deg;--i:${i};--bl:${bl || 0}"><img src="${src}" alt="" draggable="false"></div>`).join('');
  const jrib = (d) => `<svg class="j5-rib" viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="j5g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--r1)"/><stop offset="1" stop-color="var(--r2)"/></linearGradient></defs><path class="a" pathLength="1" d="${d}"/><path class="b" pathLength="1" d="${d}"/><path class="c" pathLength="1" d="${d}"/></svg>`;
  return { journey, jbits, jrib, pcard, gallery, gal, swipe, band, reduce, clamp, fx, watch, turn, gate, ask, dust, logo, ringSec, camp, unbox, big, hero2, say, edit };
})();
