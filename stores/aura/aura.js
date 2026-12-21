/* AURA: perfume store. Change products, prices and texts here. Photos live in img/ and are listed in images below. */
(() => {
  const L = window.Lux, clamp = L.clamp;
  const ml = ['Size', ['30 ml', '50 ml', '100 ml'], 1];
  const n2 = (n) => String(n).padStart(2, '0');
  /* number, id, name, price, family, liquid colour, page colour, notes, text, badge, how many photographed angles */
  const mk = (n, id, name, price, cat, liq, bg, notes, desc, badge, shots, parts) => ({ id, name, price, cat, liq, bg, notes, desc, badge, shots, parts, n, opts: ml, code: `A-PROD-${n2(n)}` });
  const gift = (n, id, name, price, cat, desc, badge) => ({ id, name, price, cat, desc, badge, kind: 1, notes: [], liq: '#d9b88a', opts: null, code: `A-GIFT-${n2(n)}` });
  const products = [
    mk(1, 'saffron', 'Saffron', 68, 'Warm', '#d98a1f', '#b48763', ['Cardamom', 'Amber', 'Oud'], 'Red saffron threads over warm amber. The one the house is known for.', 'Signature', 8, 1),
    mk(2, 'petale', 'Petale', 58, 'Floral', '#eeb4b0', '#b78074', ['Pink pepper', 'Rose', 'Musk'], 'Dry rose petals over clean musk. Quiet in the morning, closer by night.', '', 6, 1),
    mk(3, 'givre', 'Givre', 54, 'Fresh', '#d5dbe4', '#858c9a', ['Bergamot', 'Lavender', 'Musk'], 'Cold air on clean skin. Citrus peel, frost and lavender.', 'Best seller', 6, 1),
    mk(4, 'oud', 'Oud', 92, 'Warm', '#6b3d17', '#2a1a0e', ['Incense', 'Oud', 'Sandalwood'], 'Dark Cambodian oud, dense and long. Two sprays last a day.', '', 4, 1),
    mk(5, 'neroli', 'Neroli', 56, 'Fresh', '#c9d57a', '#6e6640', ['Bergamot', 'Orange blossom', 'Musk'], 'Orange blossom in the first hour of the morning.', '', 6, 1),
    mk(6, 'marea', 'Marea', 56, 'Fresh', '#3fb1c4', '#4495a3', ['Lime', 'Sea salt', 'Vetiver'], 'The Red Sea at seven in the morning. Mineral, bright, open.', 'New', 6, 1),
    mk(7, 'miel', 'Miel', 60, 'Warm', '#f2a81c', '#956132', ['Pear', 'Honey', 'Vanilla'], 'Warm honey and Madagascar vanilla, nothing sugary.', '', 6, 1),
    mk(8, 'cendre', 'Cendre', 74, 'Warm', '#3a3b40', '#2a2b2f', ['Incense', 'Vetiver', 'Musk'], 'Cool ash and dry woods. The quietest one in the room.', '', 6),
    mk(9, 'iris', 'Iris', 72, 'Floral', '#a987d6', '#3a2140', ['Pink pepper', 'Iris', 'Vanilla'], 'Powdered iris and night flowers, soft at the edges.', 'New', 6, 1),
    mk(10, 'figue', 'Figue', 58, 'Fresh', '#7d9a2f', '#3b391c', ['Bergamot', 'Fig', 'Sandalwood'], 'Green fig, the leaf and the wood of the tree.', '', 6),
    mk(11, 'velours', 'Velours', 84, 'Floral', '#a3182a', '#3a0a0e', ['Pomegranate', 'Rose', 'Oud'], 'Deep red rose wrapped in oud. Made for the evening.', 'Limited', 6),
    mk(12, 'vanille', 'Vanille', 62, 'Warm', '#f1e6d2', '#d5baa3', ['Pear', 'Jasmine', 'Vanilla'], 'Cured vanilla pods and warm skin. Close and calm.', '', 4, 1),
    gift(1, 'discovery', 'Discovery Set', 28, 'Sets', 'Five vials of the house favourites. The price comes off your first full bottle.', 'Start here'),
    gift(2, 'travel', 'Travel Spray', 24, 'Sets', 'A refillable 10 ml spray for your pocket.'),
    gift(3, 'candle', 'Saffron Candle', 34, 'Home', 'Saffron for the room. 220 g, about 45 hours.'),
    gift(4, 'body-oil', 'Body Oil', 38, 'Home', 'Dry oil scented with Saffron. Sinks in within a minute.')
  ];
  const P = (id) => products.find((p) => p.id === id), scents = products.filter((p) => !p.kind);
  const NOTES = ['Oud', 'Rose', 'Amber', 'Bergamot', 'Musk', 'Vetiver', 'Vanilla', 'Sea salt', 'Jasmine', 'Orange blossom', 'Honey', 'Iris', 'Fig', 'Pomegranate', 'Cardamom', 'Pink pepper', 'Incense', 'Lavender', 'Sandalwood', 'Pear', 'Lime'], PICK = NOTES.slice(0, 12), ORB = NOTES.slice(0, 9);
  const NTXT = { Oud: 'Dark resin wood from Cambodia. Dense, smoky, long.', Rose: 'Taif rose, picked at dawn. Dry, never sweet.', Amber: 'Warm fossil resin. The glow under everything.', Bergamot: 'Green citrus peel. The first bright minute.', Musk: 'Clean skin and white flowers.', Vetiver: 'Wet roots and cut grass.', Vanilla: 'Madagascar pods, cured for months.', 'Sea salt': 'Mineral air off the Red Sea.', Jasmine: 'Night blooming, heady and soft.', 'Orange blossom': 'White petals from the bitter orange tree.', Honey: 'Warm comb honey, golden and slow.', Iris: 'Powdery root, cool and elegant.', Fig: 'Ripe fruit, green leaf, milky wood.', Pomegranate: 'Tart red seeds, bright and juicy.', Cardamom: 'Green pods, cool spice.', 'Pink pepper': 'A rosy, sparkling spice.', Incense: 'Resin smoke, calm and deep.', Lavender: 'Clean purple fields.', Sandalwood: 'Creamy, soft wood.', Pear: 'Crisp fruit with a little dew.', Lime: 'Sharp green zest.' };
  const nimg = (n) => `img/A-NOTE-${n2(NOTES.indexOf(n) + 1)}.webp`;
  const pics = (p) => (p.kind ? [`img/${p.code}.webp`, `img/${p.code.replace('GIFT', 'GIFT-ALT')}.webp`] : Array.from({ length: p.shots }, (_, i) => `img/${p.code}-${i + 1}.webp`));
  const F = (p) => (p.kind ? `img/${p.code}.webp` : `img/${p.code}-front.webp`);
  const images = {};
  products.forEach((p) => { images[`${p.code}-front`] = F(p); images[`${p.code}-angle`] = pics(p)[1]; });
  Object.assign(images, { 'A-DROP-1': 'img/A-PROD-11-2.webp', 'A-DROP-2': 'img/A-LIFE-01.webp', 'A-DROP-3': 'img/A-LIFE-03.webp', 'A-DROP-4': 'img/A-LIFE-04.webp', 'A-ABOUT': 'img/A-ABOUT-01.webp' });
  const MARK = '<g transform="translate(1 0) scale(.46)"><path d="M50 1 C43 23 15 47 15 66 C15 74 17 81 22 87 L50 21 66 58 C71 58 73 57 77 55 C74 59 71 61 68 62 L78 87 C83 81 85 74 85 66 C85 46 57 23 50 1Z M30 92 L40 67 C49 65 54 71 62 69 L70 92 Q50 105 30 92Z M32 64 C46 44 58 69 76 55 C59 77 48 54 32 64Z"/></g>';
  const priceFor = (p, o) => (p.kind ? p.price : Math.round(p.price * ({ '30 ml': .68, '50 ml': 1, '100 ml': 1.6 }[o] || 1)));
  const card = (p) => L.pcard(p, pics(p)[0], pics(p)[1], p.kind ? p.cat : p.notes.join(' · '));

  /* ---------- hero: one bottle, three scenes. Essence, mist, memory ---------- */
  const SC = [['Essence', 'Maison de parfum · Amman', 'Wear a <em>memory.</em>', 'Twelve blends, made in batches of 200 and numbered by hand.'], ['Mist', 'Eau de parfum · 20%', 'Two sprays. <em>All day.</em>', 'A fine, even mist that stays on skin for eight to ten hours.'], ['Memory', 'The signature · Saffron', 'The one they <em>remember.</em>', 'Red saffron threads over warm amber.']];
  const hero = () => `<section class="a5-hero" data-pin data-hero><div class="a5-pin">
      <i class="a5-glow" aria-hidden="true"></i>
      <div class="a5-words" aria-hidden="true"><b style="--n:7">${SC[0][0]}</b><b style="--n:4">${SC[1][0]}</b></div>
      <div class="a5-orb" aria-hidden="true">${ORB.map((n, i) => { const t = (i / 9) * Math.PI * 2 - Math.PI / 2 + .35; return `<i style="--cx:${Math.cos(t).toFixed(3)};--cy:${Math.sin(t).toFixed(3)};--r:${(i % 2 ? -1 : 1) * (10 + i * 7)}deg;--s:${(.78 + (i % 3) * .16).toFixed(2)};--i:${i}"><img src="${nimg(n)}" alt=""></i>`; }).join('')}</div>
      <img class="a5-bot" src="img/A-PROD-01-front.webp" alt="AURA Saffron eau de parfum" draggable="false">
      <video class="a5-mist" muted playsinline preload="auto" aria-hidden="true"><source src="img/A-MIST.mp4" type="video/mp4"><source src="img/A-MIST.webm" type="video/webm"></video>
      <picture class="v5-pic a5-ph"><source media="(max-width: 760px)" srcset="img/A-HERO-02-9x16.webp"><img src="img/A-HERO-02-16x9.webp" alt="A woman holding the AURA Saffron bottle"></picture>
      <div class="a5-words a5-words--top" aria-hidden="true"><b style="--n:6">${SC[2][0]}</b></div>
      <div class="a5-copy">${SC.map(([, eye, t, d], i) => `<div><p class="lx-eye">${eye}</p><${i ? 'h2' : 'h1'}>${t}</${i ? 'h2' : 'h1'}><p>${d}</p>${i === 2 ? '<div class="row"><a class="btn" href="#p-saffron">See Saffron</a><a class="btn btn--ghost" href="#shop">Shop all twelve</a></div>' : ''}</div>`).join('')}</div>
      <ol class="a5-rail" aria-hidden="true">${SC.map(([w], i) => `<li>0${i + 1} ${w}</li>`).join('')}</ol>
      <span class="lx-hint" aria-hidden="true">Scroll</span></div></section>`;
  const heroInit = (r, h) => { const s = h.$('[data-hero]', r); if (!s) return; const w = h.$$('.a5-words b', s), cp = h.$$('.a5-copy > div', s), rail = h.$$('.a5-rail li', s), v = h.$('.a5-mist', s); let vt = -1; if (v) v.playbackRate = .8;
    s._pin = (p) => { const o = [1 - clamp((p - .2) / .09), clamp((p - .27) / .08) * (1 - clamp((p - .56) / .07)), clamp((p - .66) / .12)];
      const co = [1 - clamp((p - .15) / .08), clamp((p - .3) / .08) * (1 - clamp((p - .54) / .07)), clamp((p - .74) / .1)], at = p < .27 ? 0 : p < .62 ? 1 : 2;
      w.forEach((b, i) => { b.style.setProperty('--o', o[i].toFixed(3)); b.style.setProperty('--y', ((p - [.0, .42, .85][i]) * -26).toFixed(2)); });
      cp.forEach((c, i) => { c.style.setProperty('--o', co[i].toFixed(3)); c.classList.toggle('on', co[i] > .5); }); rail.forEach((x, i) => x.classList.toggle('on', i === at));
      const m = clamp((p - .3) / .28); s.style.setProperty('--f', clamp((p - .05) / .22).toFixed(3)); s.style.setProperty('--m', (clamp((p - .29) / .04) * (1 - clamp((p - .55) / .07))).toFixed(3));
      s.style.setProperty('--c', clamp((p - .6) / .14).toFixed(3)); s.style.setProperty('--z', p.toFixed(3)); s.style.setProperty('--t', (Math.sin(p * 9) * 2.5).toFixed(2)); s.style.setProperty('--a', clamp(p / .1).toFixed(3));
      if (v && at !== vt) { vt = at; if (at === 1) { try { v.currentTime = 0; } catch (e) { /* not ready */ } const pl = v.play(); if (pl && pl.catch) pl.catch(() => {}); } else v.pause(); } };
    s._p = -1; L.ask(); };


  /* ---------- hero: a light studio. The raw amber travels down, becomes the juice, the bottle is put together, then stands finished ---------- */
  const N = (k) => `img/A-NOTE-${n2(k)}.webp`, PT = (k) => `img/A-PART-01-${k}.webp`;
  const jhero = () => `<section class="j5 j5--aura" data-pin data-jhero style="--jf:'Playfair Display', Georgia, serif"><i class="j5-ar j5-ar--o" style="--x:58%;--y:6vh;--w:30vw;--h:60vh"></i><i class="j5-ar" style="--x:8%;--y:118vh;--w:16vw;--h:34vh"></i><i class="j5-ar j5-ar--o" style="--x:64%;--y:206vh;--w:26vw;--h:50vh"></i><i class="j5-ar" style="--x:66%;--y:318vh;--w:22vw;--h:60vh"></i><i class="j5-ar" style="--x:6%;--y:338vh;--w:14vw;--h:40vh"></i>
      ${L.jrib("M 22 96 C 22 118, 96 104, 88 136 C 82 160, 30 142, 22 168 C 14 196, 50 196, 50 236")}
      <div class="j5-s j5-s1"><i class="j5-fl"></i><h1 class="j5-t">Good days<br>start with<br>a scent</h1>
        <div class="j5-o"><i class="j5-sh"></i>${L.jbits([[N(2), -.72, -.5, 1.1, 1.3, -20], [N(9), .7, -.62, 1, .7, 14], [N(4), -.5, .62, .9, 1.6, 30], [N(1), .62, .5, 1.2, 1.1, -12], [N(7), -.95, .1, .8, .5, 40, 1.5], [N(5), .96, -.02, .75, 1.9, -30], [N(15), .3, -.95, .6, .9, 10, 2], [N(10), -.28, .98, .7, 1.4, -8]])}
          <div class="j5-m"><img src="${N(3)}" alt="Raw amber resin" draggable="false"></div></div>
        <p class="j5-step"><b>1</b>Raw materials, named</p><span class="j5-hint" aria-hidden="true">Scroll</span></div>
      <div class="j5-s j5-s2"><p class="j5-step"><b>2</b>Rested for six weeks</p>
        <div class="j5-o"><i class="j5-sh"></i><div class="j5-m j5-in" style="--rot:-24deg"><img src="${PT(6)}" alt="The Saffron juice" draggable="false"></div>${L.jbits([[N(3), -.8, -.4, .7, 1.2, 20], [N(15), .8, .5, .7, .8, -16], [N(1), .72, -.62, .6, 1.5, 30, 1.5]])}</div>
        <h2 class="j5-t j5-t--bl">Slowly<br>blended</h2></div>
      <div class="j5-s j5-s3"><p class="j5-step"><b>3</b>Sealed by hand</p>
        <div class="j5-o"><i class="j5-sh"></i><img class="j5-p" style="--pw:30;--py:9;--c:0" src="${PT(5)}" alt="The Saffron bottle" draggable="false"><img class="j5-p" style="--pw:3.4;--py:-1;--c:14;--pr:8deg" src="${PT(4)}" alt="" draggable="false"><img class="j5-p" style="--pw:9;--py:-12;--c:24" src="${PT(3)}" alt="" draggable="false"><img class="j5-p" style="--pw:6.5;--py:-15;--c:40;--pr:-10deg" src="${PT(2)}" alt="" draggable="false"><img class="j5-p" style="--pw:11;--py:-18;--c:58;--pr:12deg" src="${PT(1)}" alt="" draggable="false"></div>
        <h2 class="j5-t j5-t--bl">Beautifully<br>made</h2></div>
      <div class="j5-s j5-s4"><h2 class="j5-t">Make today<br>a memory</h2>
        <div class="j5-o"><i class="j5-sh"></i>${L.jbits([[N(2), -.8, -.2, .9, 1, -20], [N(9), .8, -.3, .8, 1.4, 14], [N(3), .66, .42, .6, .8, 20], [N(4), -.62, .46, .6, 1.2, -30]])}<div class="j5-m j5-fin"><img src="img/A-PROD-01-front.webp" alt="AURA Saffron eau de parfum" draggable="false"></div></div>
        <div class="j5-ped"><a href="#reel">Explore our scents →</a><b>AURA</b></div></div></section>`;

  /* ---------- colour reel: the page takes the colour of the scent you pick ---------- */
  const lum = (c) => { const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  const reel = () => `<section class="a5-reel" id="reel" data-reel aria-label="The collection">
      <div class="a5-reel__top"><span>The collection · pick a colour</span><b data-n>01 / 12</b></div>
      <span class="a5-reel__ghost" data-ghost aria-hidden="true"></span>
      <div class="a5-reel__st" data-st><button class="a5-reel__nx" type="button" data-next aria-label="Next blend"><img alt="" draggable="false"><span></span></button></div>
      <div class="a5-reel__in" aria-live="polite"><small data-fam></small><h3 data-name></h3><p data-desc></p><div class="a5-reel__go"><button type="button" data-add></button><a data-see>View</a></div></div>
      <div class="a5-reel__dots" role="group" aria-label="Blends"><button class="a5-reel__ar" type="button" data-prev aria-label="Previous blend">←</button>${scents.map((p, i) => `<button type="button" data-i="${i}" style="--c:${p.liq}" aria-label="${p.name}" aria-pressed="false"></button>`).join('')}<button class="a5-reel__ar" type="button" data-next aria-label="Next blend">→</button></div></section>`;
  const reelInit = (r, h) => { const el = h.$('[data-reel]', r); if (!el) return; const $ = (q) => el.querySelector(q), st = $('[data-st]'), N = scents.length; let i = -1, cur = null;
    const go = (n, d = 1) => { n = (n + N) % N; if (n === i) return; i = n; const p = scents[i], nx = scents[(i + 1) % N], dark = lum(p.bg) < .5;
      el.style.setProperty('--rb', p.bg); el.style.setProperty('--rf', dark ? '#fdf6ea' : '#1d130a');
      const g = $('[data-ghost]'); g.textContent = p.name; g.style.setProperty('--n', Math.max(4, p.name.length)); g.classList.remove('sw'); void g.offsetWidth; g.classList.add('sw');
      $('[data-n]').textContent = `${n2(i + 1)} / ${N}`; $('[data-fam]').textContent = `No. ${n2(i + 1)} · ${p.cat} · ${p.notes.join(', ')}`; $('[data-name]').textContent = p.name; $('[data-desc]').textContent = p.desc;
      $('[data-add]').textContent = `Add to bag · ${p.price} JOD`; $('[data-add]').dataset.quick = p.id; $('[data-see]').href = `#p-${p.id}`;
      $('.a5-reel__nx img').src = F(nx); $('.a5-reel__nx span').textContent = `Next · ${nx.name}`;
      h.$$('.a5-reel__dots [data-i]', el).forEach((b, k) => b.setAttribute('aria-pressed', k === i));
      const im = new Image(); im.src = F(p); im.alt = `AURA ${p.name}`; im.draggable = false; im.style.setProperty('--d', d);
      if (cur) { const old = cur; old.style.setProperty('--d', d); old.classList.add('out'); setTimeout(() => old.remove(), 900); im.className = 'in'; }
      st.prepend(im); cur = im; requestAnimationFrame(() => requestAnimationFrame(() => im.classList.remove('in'))); };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-i],[data-next],[data-prev]'); if (!b) return; if (b.dataset.i) go(+b.dataset.i, +b.dataset.i > i ? 1 : -1); else if ('next' in b.dataset) go(i + 1, 1); else go(i - 1, -1); });
    let x0 = null; st.addEventListener('pointerdown', (e) => { x0 = e.clientX; }); st.addEventListener('pointerup', (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 44) go(i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); });
    go(0); };

  /* ---------- find your scent ---------- */
  const composer = () => `<section class="au-comp" id="find"><div class="lx-head" data-rv><p class="lx-eye">Find your scent</p><h2>Pick three notes you <em>love</em></h2></div>
      <div class="au-comp__g"><div class="au-notes" role="group" aria-label="Notes">${PICK.map((n) => `<button type="button" aria-pressed="false" data-n="${n}"><span><img src="${nimg(n)}" alt="" loading="lazy"></span><b>${n}</b></button>`).join('')}</div>
        <div class="au-match" aria-live="polite"></div></div></section>`;
  const composerInit = (r, h) => {
    const box = h.$('.au-comp', r); if (!box) return; const pick = [], out = h.$('.au-match', box);
    const draw = () => {
      h.$$('.au-notes button', box).forEach((b) => b.setAttribute('aria-pressed', pick.includes(b.dataset.n)));
      if (pick.length < 3) { out.innerHTML = `<div class="au-match__e"><div class="au-slots">${[0, 1, 2].map((i) => `<i>${pick[i] ? `<img src="${nimg(pick[i])}" alt="${pick[i]}">` : i + 1}</i>`).join('')}</div><p>${pick.length ? `Choose ${3 - pick.length} more.` : 'Choose 3 notes. We match them to a bottle.'}</p></div>`; return; }
      const [hit, p] = scents.map((x) => [x.notes.filter((n) => pick.includes(n)).length, x]).sort((a, b) => b[0] - a[0])[0];
      const W = ['A new direction', 'A close match', 'Your signature'][hit - 1] || 'A new direction', pct = [58, 81, 96][hit - 1] || 40;
      out.innerHTML = `<div class="au-match__c" style="--liq:${p.liq}"><i class="au-glow"></i><div class="au-mo"><i class="au-mo__ring"></i><a href="#p-${p.id}"><img src="${F(p)}" alt="${p.name}"></a><div class="au-mo__r" aria-hidden="true">${pick.map((n, i) => `<img style="--i:${i}" src="${nimg(n)}" alt="">`).join('')}</div></div>
        <small>${W} · ${hit} of 3 notes</small><b>${p.name}</b><span>${p.notes.join(' · ')}</span>
        <div class="au-meter" style="--w:${pct}%"><p><span>Match</span><b>${pct}%</b></p><div><i></i></div><p><span>Lasts 8 to 10 hours</span><span>${p.cat}</span></p></div>
        <button class="btn btn--full" type="button" data-quick="${p.id}">Add to bag · ${p.price} JOD</button><a class="au-link" href="#p-${p.id}">See the bottle →</a></div>`;
    };
    h.$('.au-notes', box).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const n = b.dataset.n, i = pick.indexOf(n); if (i >= 0) pick.splice(i, 1); else { if (pick.length === 3) pick.shift(); pick.push(n); } draw(); });
    draw();
  };


  /* ---------- anatomy: the bottle comes apart as it crosses the screen ---------- */
  const AN = [['Cap', 'Weighted, closes with a soft click.'], ['Atomiser', 'A fine, even mist. About 600 sprays in 50 ml.'], ['Collar', 'Machined metal, sealed by hand.'], ['Dip tube', 'Reaches the last drop.'], ['Glass', 'Heavy base, cut to catch the light.'], ['The juice', 'Eau de parfum, 20% concentration.']];
  const anatomy = (p) => `<section class="lx-sec lx-dark a5-an" data-sc data-an style="--liq:${p.liq}"><div class="lx-head" data-rv><p class="lx-eye">Anatomy</p><h2>${p.name}, <em>taken apart</em></h2></div>
      <div class="a5-an__g"><div class="a5-an__s">${AN.map((_, i) => `<img class="k${i + 1}" src="img/A-PART-${n2(p.n)}-${i + 1}.webp" alt="" draggable="false" loading="lazy">`).join('')}</div>
      <ol>${AN.map(([t, d], i) => `<li><small>0${i + 1}</small><b>${t}</b><span>${d}</span></li>`).join('')}</ol></div></section>`;

  const BOX = [['Sealed by hand', 'Linen board with a gold foil mark. Your batch number is written inside the lid.'], ['Lift the lid', 'The bottle rests on folded satin, so it arrives exactly as it left us.'], ['Numbered', 'One of 200. The number on the box matches the one on the glass.'], ['Yours', 'A 2 ml sample rides along. Wear it for a day before you break the seal.']];
  const home = () => `${jhero()}${reel()}${composer()}
    <section class="a5-box"><div class="lx-head" data-rv><p class="lx-eye">The box</p><h2>Opened <em>once.</em></h2></div>
      <div class="a5-box__r">${BOX.map(([t, d], i) => `<figure data-rv style="--i:${i}"><div><img src="img/A-BOX-0${i + 1}.webp" alt="${t}" loading="lazy"></div><figcaption><small>0${i + 1}</small><b>${t}</b><span>${d}</span></figcaption></figure>`).join('')}</div></section>
    ${L.band({ img: 'img/A-ABOUT-01.webp', alt: 'The AURA perfumer at her bench', word: 'Atelier', eye: 'The house', title: 'Made slowly, <em>by hand.</em>', text: 'Each batch rests for six weeks before it is bottled, so the notes settle into one another.', stats: [['12', 'blends'], ['200', 'bottles per batch'], ['6', 'weeks of rest']], cta: 'Our story', href: '#about' })}
    <section class="lx-sec"><div class="lx-head lx-head--row" data-rv><div><p class="lx-eye">Sets and home</p><h2>Start small, <em>or stay in</em></h2></div><a class="au-link" href="#shop">Shop all →</a></div>
      <div class="ph-grid">${products.filter((p) => p.kind).map(card).join('')}</div></section>`;

  /* ---------- product page ---------- */
  const productPage = (p, h) => {
    const same = products.filter((x) => x.id !== p.id && (p.kind ? x.kind : !x.kind && (x.cat === p.cat || x.notes.some((n) => p.notes.includes(n))))).slice(0, 4);
    return { html: `<section class="lx-pd au-pd" style="--liq:${p.liq}">
        ${L.gallery(pics(p), `AURA ${p.name}`)}
        <div class="lx-info"><p class="crumb"><a href="#shop">Shop</a> / ${p.cat}</p><h1>${p.name}</h1><p class="lx-price" id="pdPrice">${h.money(priceFor(p, p.opts ? p.opts[1][1] : ''))}</p><p class="lx-desc">${p.desc}</p>
          ${p.kind ? '' : `<ul class="au-pyr au-pyr--pd">${[['Top', p.notes[0], 'First 15 minutes'], ['Heart', p.notes[1], '2 to 4 hours'], ['Base', p.notes[2], 'Until tomorrow']].map(([k, n, t]) => `<li><img src="${nimg(n)}" alt="" loading="lazy"><div><small>${k} note</small><b>${n}</b><span>${NTXT[n]}</span></div><em>${t}</em></li>`).join('')}</ul>`}
          ${p.opts ? `<div class="opt"><small>${p.opts[0]}</small><div class="chips" id="pdOpts">${p.opts[1].map((o, i) => `<button type="button" aria-pressed="${i === 1}" data-o="${o}">${o}</button>`).join('')}</div></div>` : ''}
          <button class="btn btn--full" type="button" id="pdAdd">Add to bag</button>
          <ul class="perks"><li>Free 2 ml sample of the same scent</li><li>Free shipping over 70 JOD</li><li>Pay on delivery or CliQ</li></ul>
          ${h.acc([['Details', p.kind ? p.desc : 'Eau de parfum, 20% concentration. Blended and bottled by hand in Amman. Lasts 8 to 10 hours on skin.'], ['Shipping', 'Amman in 1 day, the rest of Jordan in 1 to 3 days. 2 JOD inside Amman, 3 JOD outside.'], ['Returns', 'Unopened bottles can be returned within 2 days. Try the sample first, keep the bottle sealed.']])}</div></section>
      ${p.parts ? anatomy(p) : ''}
      ${p.kind ? '' : `<section class="lx-sec au-wear"><div class="lx-head" data-rv><p class="lx-eye">On skin</p><h2>How ${p.name} <em>wears</em></h2></div>
        <div class="au-line" data-rv>${[[p.notes[0], '0 min', 'Opens'], [p.notes[1], '30 min', 'Settles'], [p.notes[2], '4 h', 'Stays']].map(([n, t, s]) => `<div><img src="${nimg(n)}" alt="" loading="lazy"><small>${t}</small><b>${s} with ${n.toLowerCase()}</b></div>`).join('')}</div></section>`}
      <section class="lx-sec"><div class="lx-head" data-rv><p class="lx-eye">You may like</p><h2>Close to <em>this one</em></h2></div><div class="ph-grid">${same.map(card).join('')}</div></section>`,
      init: (r) => { let opt = p.opts ? p.opts[1][1] : ''; L.gal(h.$('[data-pg]', r)); const an = h.$('[data-an]', r); if (an) an._pin = (q) => an.style.setProperty('--e', Math.sin(Math.PI * clamp((q - .2) / .6)).toFixed(4));
        if (p.opts) h.$('#pdOpts', r).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; opt = b.dataset.o; h.$$('#pdOpts button', r).forEach((x) => x.setAttribute('aria-pressed', x === b)); h.$('#pdPrice', r).textContent = h.money(priceFor(p, opt)); });
        h.$('#pdAdd', r).addEventListener('click', (e) => h.add(p, opt, priceFor(p, opt), e.currentTarget)); } };
  };

  Store({
    id: 'aura', code: 'A', name: 'AURA', ac: '#d9b88a', df: "'Cormorant Garamond', Georgia, serif", logo: MARK,
    whatsapp: '962786068221', instagram: 'aura', email: 'hello@aura.house', freeOver: 70,
    announce: 'A free 2 ml sample with every order · Free shipping over 70 JOD',
    perk: 'Free 2 ml sample with every order', returns: 'Unopened bottles can be returned within 2 days. Try the sample first, keep the bottle sealed.',
    details: 'Eau de parfum, 20% concentration. Blended and bottled by hand in Amman.',
    cats: ['Warm', 'Floral', 'Fresh', 'Sets', 'Home'], products, art: () => '', images, second: ['angle', 'Three quarter'], priceFor, card,
    storyCode: 'ABOUT', newsTitle: 'New blends, first.',
    drop: { eye: 'Limited blend · 200 bottles', name: 'Velours', nav: 'New blend', text: 'Deep red rose wrapped in oud. Blended once, numbered by hand.', ids: ['velours', 'iris', 'marea', 'discovery'], days: 5 },
    about: { title: 'A scent is a memory you can wear.', lead: 'AURA is a small perfume house in Amman. We blend in batches of 200 bottles and number every one by hand.',
      blocks: [['Blended by hand', 'Each batch rests for six weeks before it is bottled, so the notes settle into one another.'], ['Real materials', 'Oud from Cambodia, rose from Taif, vanilla from Madagascar. We tell you what is inside.'], ['Try before you open', 'Every bottle ships with a sample of the same scent. Wear it for a day before you break the seal.']],
      stats: [['12', 'blends'], ['200', 'bottles per batch'], ['6', 'weeks of rest']] },
    journal: [],
    faq: [['How long does it last?', '8 to 10 hours on skin, longer on clothes.'], ['Which size should I get?', '50 ml is about 600 sprays. Start with the Discovery Set if you are not sure.'], ['Can I return a bottle?', 'Yes if it is unopened, within 2 days. That is why every order includes a sample.'], ['Do you ship outside Amman?', 'Yes, anywhere in Jordan in 1 to 3 days.'], ['How do I pay?', 'CliQ or cash on delivery.']],
    bagTitle: 'Your ritual', bagBottom: (bag) => (bag.length ? '<div class="lx-bagbox"><img src="img/A-BOX-01.webp" alt=""><div><b>Boxed and sealed by hand</b><span>Every bottle leaves in the numbered AURA box.</span></div></div><p class="a-gift"><b>+ Free 2 ml sample</b><span>Added to your order</span></p>' : ''),
    fxPre: '<video class="au-fxmist" muted playsinline autoplay><source src="img/A-MIST.mp4" type="video/mp4"><source src="img/A-MIST.webm" type="video/webm"></video>', fxDelay: 900, ptMs: 620, introMs: 2e9, homeFull: true,
    fxPack: '<div class="v5-pack"><img src="img/A-BOX-02.webp" alt=""><img class="c" src="img/A-BOX-01.webp" alt=""><p>Boxed and sealed</p></div>',
    intro: () => `<div class="lx-in au-in"><div class="lx-in__bg"></div>
      <div class="lx-in__st">${L.logo('img/logo.webp', 'AURA Perfumes')}</div>
      <button class="lx-in__go" type="button" data-enter>Scroll to enter<i></i></button></div>`,
    home, homeInit: (r, h) => { L.journey(h.$('[data-jhero]', r)); reelInit(r, h); composerInit(r, h); }, productPage,
    pages: [{ route: 'notes', label: 'Notes', html: () => `<section class="lx-sec ptop"><p class="lx-eye">The library</p><h1 class="pt">Twenty one notes, twelve <em>blends</em></h1>
        <div class="au-lib">${NOTES.map((n) => `<article data-rv data-tilt><div><img src="${nimg(n)}" alt="${n}" loading="lazy"></div><b>${n}</b><p>${NTXT[n]}</p><span>${scents.filter((p) => p.notes.includes(n)).map((p) => `<a href="#p-${p.id}">${p.name}</a>`).join('')}</span></article>`).join('')}</div></section>${composer()}`, init: composerInit }]
  });

  L.watch(document.getElementById('app')); L.gate(1500);
  const $1 = (q) => document.querySelector(q);
  const hl = $1('.hd__logo'); if (hl) { hl.classList.add('lx-hdl'); hl.innerHTML = '<img src="img/logo-m.webp" alt=""><img src="img/logo-s.webp" alt="AURA">'; }
  const fl = $1('.ft__giant'); if (fl) { fl.classList.add('lx-ftl'); fl.innerHTML = L.logo('img/logo.webp'); }
  document.getElementById('veil').innerHTML = `<div class="lx-veil">${L.logo('img/logo-m.webp')}</div>`;
})();
