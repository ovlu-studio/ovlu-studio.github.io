/* The 15 concept sites. Each one: palette + fonts (v), markup (html) and its one interactive idea (init).
   init returns a cleanup function that stops its timers when the concept is closed. */
const DEMOS = (() => {
  const q = (s, r) => r.querySelector(s);
  const qa = (s, r) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const life = () => {
    const t = [], f = []; let alive = true;
    return {
      every(ms, fn) { t.push(setInterval(fn, ms)); },
      later(ms, fn) { t.push(setTimeout(fn, ms)); },
      raf(fn) { const loop = (ts) => { if (!alive) return; fn(ts); f[0] = requestAnimationFrame(loop); }; f[0] = requestAnimationFrame(loop); },
      end() { alive = false; t.forEach((x) => { clearInterval(x); clearTimeout(x); }); cancelAnimationFrame(f[0]); }
    };
  };
  const nav = (brand, links, cta) => `<header class="dm-nav"><b>${brand}</b><nav>${links.map((l) => `<a href="#">${l}</a>`).join('')}</nav><a class="dm-btn dm-btn--sm" href="#">${cta}</a></header>`;
  const foot = (big, small) => `<footer class="dm-foot"><h2>${big}</h2><p>${small}</p><small>Concept site by OVLU. Names, prices and details are examples.</small></footer>`;
  const trio = (title, items) => `<section class="dm-sec"><p class="dm-eye">${title}</p><div class="dm-trio">${items.map(([h, p, k]) => `<article><span>${k || ''}</span><h3>${h}</h3><p>${p}</p></article>`).join('')}</div></section>`;
  const hexMix = (a, b, t) => {
    const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const x = p(a), y = p(b);
    return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(',')})`;
  };

  /* a dot flies from the button to the bag in the nav, the counter goes up */
  const fly = (root, from, label) => {
    const to = q('.dm-nav .dm-btn', root); if (!to) return;
    const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    const d = document.createElement('i'); d.className = 'dm-fly';
    d.style.left = `${a.left + a.width / 2}px`; d.style.top = `${a.top + a.height / 2}px`;
    root.appendChild(d);
    const done = () => { d.remove(); const n = (+to.dataset.n || 0) + 1; to.dataset.n = n; to.textContent = `${label} (${n})`; if (to.animate) to.animate([{ transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 320 }); };
    if (!d.animate) return done();
    d.animate([{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: `translate(calc(-50% + ${dx * .5}px), calc(-50% + ${dy * .5 - 70}px)) scale(1.4)`, offset: .5 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.3)` }], { duration: 650, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = done;
  };
  /* paper receipt with a barcode */
  const rcpt = (brand, sub, rows, total, cta) => `<div class="rcpt"><h4>${brand}</h4><p class="c">${sub}</p><hr><ul>${rows.map(([n, p], k) => `<li><span>${String(k + 1).padStart(2, '0')}</span><span>${n}</span><i></i><span>${p}</span></li>`).join('')}</ul><hr><p class="tot"><span>TOTAL</span><span>${total}</span></p><div class="bars"></div><a href="#">${cta}</a></div>`;
  /* mannequin for the runway */
  const TOP = 'M32 42 Q50 36 68 42 L86 58 L82 122 L72 122 L70 74 V128 H30 V74 L28 122 L18 122 L14 58Z';
  const BOT = 'M30 126 H70 L74 232 H55 L50 150 L45 232 H26Z';
  const SHOE = 'M24 232 h22 v10 h-26 q0-8 4-10Z M54 232 h22 q4 2 4 10 h-26Z';
  const HAT = 'M37 21 Q38 8 50 8 Q62 8 63 21 L72 23 H37Z';
  const fig = (c) => `<svg viewBox="0 0 100 246" aria-hidden="true"><circle cx="50" cy="24" r="12" fill="#8d877c"/><rect x="46" y="34" width="8" height="9" fill="#8d877c"/><circle cx="23" cy="126" r="4.5" fill="#8d877c"/><circle cx="77" cy="126" r="4.5" fill="#8d877c"/><path d="${BOT}" fill="${c[1]}"/><path d="${TOP}" fill="${c[0]}"/><path d="${SHOE}" fill="${c[2]}"/>${c[3] ? `<path d="${HAT}" fill="${c[3]}"/>` : ''}</svg>`;
  const LOOKS = [
    { c: ['#ece8df', '#3b4a66', '#1d1d1d', '#e10600'], p: [['Box Tee', 38, TOP, '10 34 80 98'], ['Wide Denim', 66, BOT, '14 122 72 114'], ['Six Panel', 24, HAT, '30 2 48 26'], ['Low Runner', 92, SHOE, '14 222 72 28']] },
    { c: ['#2c2c2c', '#5a5443', '#ece8df'], p: [['Heavy Hoodie', 74, TOP, '10 34 80 98'], ['Field Cargo', 58, BOT, '14 122 72 114'], ['Low Runner', 92, SHOE, '14 222 72 28']] },
    { c: ['#e10600', '#262626', '#8a8a8a', '#ece8df'], p: [['Coach Jacket', 96, TOP, '10 34 80 98'], ['Black Denim', 66, BOT, '14 122 72 114'], ['Dock Beanie', 18, HAT, '30 2 48 26'], ['Grey Runner', 92, SHOE, '14 222 72 28']] }
  ];

  const list = [
    /* 01 */ {
      id: 'noir', name: 'NOIR ATELIER', kind: 'Streetwear label', group: 'Fashion',
      line: 'The new drop hides in the dark. Your finger is the flashlight.',
      v: { bg: '#0a0a0a', fg: '#ece8df', ac: '#e10600', mu: '#77736b', df: "'Anton', Impact, sans-serif" },
      html: () => `${nav('NOIR', ['Drop 004', 'Archive', 'Stores'], 'Bag (0)')}
        <section class="noir-hero" data-spot>
          <div class="noir-base"><h1>NOIR<br>ATELIER</h1><p>Move across the dark to find the drop.</p></div>
          <div class="noir-lit" aria-hidden="true"><h1>DROP 004<br>IS HERE</h1><p>12 pieces. 300 units. No restock.</p></div>
        </section>
        <section class="dm-sec noir-run"><p class="dm-eye">Runway / Tap a look to take it apart</p>
          <div class="noir-stage">
            <div class="noir-line">${LOOKS.map((l, i) => `<button class="noir-fig" type="button" data-i="${i}" aria-label="Look 0${i + 1}">${fig(l.c)}<span>Look 0${i + 1}</span></button>`).join('')}</div>
            <aside class="noir-parts"><h3>Pick a look</h3><p class="noir-hint">Three looks are walking. Tap one and the outfit comes apart piece by piece.</p><ul></ul><button class="dm-btn" type="button" data-look hidden></button></aside>
          </div>
          <div class="noir-rc"></div>
        </section>
        <section class="dm-sec"><p class="dm-eye">Drop 004 / Tilt a piece</p>
          <div class="noir-grid">${[
            ['Box Tee', '38 JOD', 'M20 18 L38 8 Q50 18 62 8 L80 18 L92 38 L78 46 L74 36 V92 H26 V36 L22 46 L8 38Z'],
            ['Heavy Hoodie', '74 JOD', 'M20 24 L36 14 Q38 2 50 2 Q62 2 64 14 L80 24 L94 58 L80 62 L76 44 V94 H24 V44 L20 62 L6 58Z'],
            ['Wide Denim', '66 JOD', 'M30 6 H70 L78 94 H56 L50 38 L44 94 H22Z'],
            ['Six Panel', '24 JOD', 'M16 60 Q18 26 50 24 Q82 26 84 60 L98 68 Q66 76 16 66Z']
          ].map(([n, p, d], i) => `<article class="noir-card"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${d}"/></svg><span>0${i + 1}</span><h3>${n}</h3><p>${p}</p></article>`).join('')}</div>
        </section>
        ${foot('NO RESTOCK.', 'Join the list. The next drop opens to members first.')}`,
      init(root) {
        const L = life(), hero = q('[data-spot]', root); let touched = false;
        const set = (x, y) => { hero.style.setProperty('--x', `${x}%`); hero.style.setProperty('--y', `${y}%`); };
        hero.addEventListener('pointermove', (e) => { touched = true; const r = hero.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100); });
        L.raf((t) => { if (!touched) set(50 + Math.cos(t / 900) * 30, 50 + Math.sin(t / 700) * 26); });
        qa('.noir-card', root).forEach((c) => {
          c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); c.style.transform = `perspective(600px) rotateY(${((e.clientX - r.left) / r.width - .5) * 26}deg) rotateX(${((e.clientY - r.top) / r.height - .5) * -26}deg)`; });
          c.addEventListener('pointerleave', () => { c.style.transform = ''; });
        });
        const line = q('.noir-line', root), parts = q('.noir-parts', root), add = q('[data-look]', root); let look = -1;
        line.addEventListener('click', (e) => {
          const b = e.target.closest('.noir-fig'); if (!b) return;
          look = look === +b.dataset.i ? -1 : +b.dataset.i;
          qa('.noir-fig', line).forEach((f, i) => f.classList.toggle('on', i === look));
          line.classList.toggle('picked', look >= 0);
          const l = LOOKS[look];
          q('h3', parts).textContent = l ? `Look 0${look + 1}` : 'Pick a look';
          q('.noir-hint', parts).hidden = !!l;
          q('ul', parts).innerHTML = l ? l.p.map(([n, p, d, vb], k) => `<li style="animation-delay:${k * 90}ms"><svg viewBox="${vb}" aria-hidden="true"><path d="${d}" fill="${l.c[[TOP, BOT, SHOE, HAT].indexOf(d)]}"/></svg><b>${n}</b><span>${p} JOD</span></li>`).join('') : '';
          add.hidden = !l;
          if (l) add.textContent = `Add full look · ${l.p.reduce((s, x) => s + x[1], 0)} JOD`;
        });
        add.addEventListener('click', () => {
          const l = LOOKS[look]; if (!l) return;
          fly(root, add, 'Bag');
          q('.noir-rc', root).innerHTML = rcpt('NOIR', `Look 0${look + 1} · Drop 004`, l.p.map(([n, p]) => [n, `${p}.00`]), `${l.p.reduce((s, x) => s + x[1], 0)}.00 JOD`, 'Checkout');
        });
        return L.end;
      }
    },

    /* 02 */ {
      id: 'ember', name: 'EMBER', kind: 'Fire grill restaurant', group: 'Food',
      line: 'Slide the heat and watch the steak cook in front of you.',
      v: { bg: '#120c09', fg: '#f3e6d6', ac: '#ff5a1f', mu: '#8c7566', df: "'Fraunces', Georgia, serif" },
      html: () => `${nav('Ember', ['Menu', 'The fire', 'Private dining'], 'Book a table')}
        <section class="ember-hero"><canvas aria-hidden="true"></canvas>
          <div><p class="dm-eye">Wood fire kitchen · Open 18:00 to 01:00</p><h1>Cooked<br><em>over fire.</em></h1></div>
          <div class="ember-cook">
            <div class="ember-plate"><i></i></div>
            <label for="ember-heat">How do you like it?</label>
            <input id="ember-heat" type="range" min="0" max="4" step="1" value="2">
            <output><b></b><span></span></output>
          </div>
        </section>
        <section class="dm-sec"><p class="dm-eye">From the grill</p>
          <ul class="ember-menu">${[['Dry aged ribeye, 400 g', 'Bone marrow butter', '34'], ['Lamb chops', 'Sumac, burnt lemon', '26'], ['Whole sea bream', 'Charred herbs, olive oil', '22'], ['Fire roasted aubergine', 'Tahini, pomegranate', '9'], ['Smoked date pudding', 'Salted caramel', '7']].map(([n, d, p]) => `<li><h3>${n}</h3><i></i><b>${p} JOD</b><p>${d}</p></li>`).join('')}</ul>
        </section>
        ${foot('The fire is lit at six.', 'Tables for two to twelve. Book online in under a minute.')}`,
      init(root) {
        const L = life(), cv = q('canvas', root), cx = cv.getContext('2d'), hero = q('.ember-hero', root);
        const lv = [['Blue', '50°C. Seared outside, cool red centre.', '#6d1622', '#3b2a22'], ['Rare', '52°C. Warm red centre, very soft.', '#a32234', '#4a2a1c'], ['Medium', '60°C. Pink centre, the kitchen favourite.', '#c96a62', '#573018'], ['Well done', '70°C. Cooked through, firm.', '#9a6a52', '#3f2514'], ['Charred', 'Left on the coals. For the brave.', '#5a4034', '#1c120c']];
        const inp = q('input', root), out = q('output', root), plate = q('.ember-plate i', root);
        let heat = 2;
        const show = () => { heat = +inp.value; const l = lv[heat]; q('b', out).textContent = l[0]; q('span', out).textContent = l[1]; plate.style.setProperty('--in', l[2]); plate.style.setProperty('--out', l[3]); };
        inp.addEventListener('input', show); show();
        let ps = [];
        const size = () => { cv.width = hero.clientWidth; cv.height = hero.clientHeight; };
        size(); addEventListener('resize', size);
        L.raf(() => {
          for (let i = 0; i < 1 + heat; i++) if (ps.length < 220) ps.push({ x: Math.random() * cv.width, y: cv.height + 4, v: 1 + Math.random() * 2.4, s: 1 + Math.random() * 2.4, a: 1, w: Math.random() * 6 });
          cx.clearRect(0, 0, cv.width, cv.height);
          ps = ps.filter((p) => p.a > 0.02);
          ps.forEach((p) => { p.y -= p.v; p.x += Math.sin((p.y + p.w * 40) / 28) * .7; p.a *= .99; cx.fillStyle = `rgba(255,${90 + p.s * 40},31,${p.a})`; cx.fillRect(p.x, p.y, p.s, p.s); });
        });
        return () => { L.end(); removeEventListener('resize', size); };
      }
    },

    /* 03 */ {
      id: 'drip', name: 'DRIP LAB', kind: 'Specialty coffee bar', group: 'Food',
      line: 'Build your cup with three sliders. The menu names it for you.',
      v: { bg: '#efe6d8', fg: '#17120d', ac: '#ff4a12', mu: '#857868', df: "'Bricolage Grotesque', 'Arial Black', sans-serif" },
      html: () => `${nav('drip lab', ['Menu', 'Beans', 'Find us'], 'Order ahead')}
        <section class="drip-hero">
          <div><p class="dm-eye">Roasted on Tuesdays</p><h1>Build<br>your cup.</h1><p class="drip-sub">Slide the shots, milk and foam. We tell you what you just invented.</p></div>
          <div class="drip-lab">
            <div class="drip-cup"><div class="drip-fill"><i data-l="foam"></i><i data-l="milk"></i><i data-l="esp"></i></div></div>
            <div class="drip-ctl">
              ${[['esp', 'Espresso', 40], ['milk', 'Steamed milk', 30], ['foam', 'Foam', 10]].map(([k, n, v]) => `<label for="drip-${k}">${n}<input id="drip-${k}" data-k="${k}" type="range" min="0" max="100" value="${v}"></label>`).join('')}
              <output><small>You made a</small><b></b><span></span></output>
              <button class="dm-btn" type="button" data-add>Add to order</button>
            </div>
          </div>
          <div class="drip-rc"></div>
        </section>
        ${trio('This week on the bar', [['Guji, Ethiopia', 'Peach, jasmine, black tea. Washed.', 'Filter'], ['Huila, Colombia', 'Red apple, caramel, cocoa.', 'Espresso'], ['Yemen Haraz', 'Dried fruit, spice, wine.', 'Limited']])}
        ${foot('Open from 7.', 'Order ahead and skip the line. Your cup waits on the bar.')}`,
      init(root) {
        const fills = {}; qa('.drip-fill i', root).forEach((i) => { fills[i.dataset.l] = i; });
        const ins = qa('.drip-ctl input', root), out = q('output', root);
        const calc = () => {
          const v = {}; ins.forEach((i) => { v[i.dataset.k] = +i.value; });
          const tot = Math.max(1, v.esp + v.milk + v.foam);
          Object.keys(v).forEach((k) => { fills[k].style.height = `${v[k] / tot * 100}%`; });
          const m = v.milk / tot * 100, f = v.foam / tot * 100;
          let name = 'Cortado';
          if (v.esp < 5) name = f > m ? 'Babyccino' : 'Steamer';
          else if (m + f < 12) name = 'Espresso';
          else if (f > m) name = m > 12 ? 'Cappuccino' : 'Macchiato';
          else if (m > 62) name = 'Latte';
          else if (m > 38) name = 'Flat white';
          q('b', out).textContent = name;
          q('span', out).textContent = `${(1.8 + v.esp / 60 + m / 90).toFixed(2)} JOD · ${Math.round(v.esp / 20)} shot${Math.round(v.esp / 20) === 1 ? '' : 's'}`;
        };
        ins.forEach((i) => i.addEventListener('input', calc)); calc();
        const order = [];
        q('[data-add]', root).addEventListener('click', (e) => {
          order.push([q('b', out).textContent, q('span', out).textContent.split(' ')[0]]);
          fly(root, e.currentTarget, 'Order');
          q('.drip-rc', root).innerHTML = rcpt('drip lab', `Pick up at the bar · ${order.length} cup${order.length > 1 ? 's' : ''}`, order, `${order.reduce((s, x) => s + +x[1], 0).toFixed(2)} JOD`, 'Pay and skip the line');
        });
        return null;
      }
    },

    /* 04 */ {
      id: 'aura', name: 'AURA', kind: 'Perfume house', group: 'Lifestyle',
      line: 'Pick three notes. The bottle fills with your own scent and names it.',
      v: { bg: '#170f1c', fg: '#f1e6da', ac: '#d7a85a', mu: '#8d7c8c', df: "'Cormorant Garamond', Georgia, serif" },
      html: () => `${nav('Aura', ['Collection', 'Atelier', 'Refill'], 'Cart')}
        <section class="aura-hero">
          <div class="aura-mist" aria-hidden="true"><i></i><i></i><i></i></div>
          <div class="aura-txt"><p class="dm-eye">Maison de parfum · Blended to order</p><h1>Compose<br><em>your aura.</em></h1><p>Choose up to three notes.</p>
            <div class="aura-notes">${[['Oud', '#5b3a24'], ['Rose', '#c2456b'], ['Amber', '#d88a2c'], ['Citrus', '#e3c93c'], ['Musk', '#b9a9c9'], ['Vetiver', '#5d7d4c'], ['Vanilla', '#e8d2a6'], ['Sea salt', '#5aa3b8']].map(([n, c]) => `<button type="button" data-c="${c}" aria-pressed="false">${n}</button>`).join('')}</div>
          </div>
          <div class="aura-bottle"><svg viewBox="0 0 120 200" aria-hidden="true"><defs><linearGradient id="aura-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7a85a"/><stop offset=".5" stop-color="#d7a85a"/><stop offset="1" stop-color="#d7a85a"/></linearGradient></defs><rect x="44" y="6" width="32" height="30" rx="3" fill="#d7a85a"/><rect x="52" y="36" width="16" height="12" fill="#8d7c8c"/><rect x="18" y="48" width="84" height="144" rx="10" fill="none" stroke="#f1e6da" stroke-width="2"/><rect x="24" y="84" width="72" height="102" rx="6" fill="url(#aura-g)"/></svg>
            <output><small>Your blend</small><b>Nº —</b><span>Choose a note to begin</span></output></div>
        </section>
        ${trio('The house collection', [['Nuit de Petra', 'Oud, rose, smoked amber.', '50 ml · 96 JOD'], ['Sel Blanc', 'Sea salt, musk, white tea.', '50 ml · 84 JOD'], ['Jardin Sec', 'Vetiver, citrus peel, cedar.', '50 ml · 84 JOD']])}
        ${foot('Worn close.', 'Every bottle is blended, numbered and signed by hand.')}`,
      init(root) {
        const btns = qa('.aura-notes button', root), stops = qa('stop', root), mist = qa('.aura-mist i', root), out = q('output', root);
        let pick = [];
        const draw = () => {
          btns.forEach((b) => b.setAttribute('aria-pressed', pick.includes(b)));
          const cols = pick.map((b) => b.dataset.c);
          const c = cols.length ? cols : ['#d7a85a'];
          stops.forEach((s, i) => s.setAttribute('stop-color', c[Math.min(i, c.length - 1)]));
          mist.forEach((m, i) => { m.style.background = c[i % c.length]; });
          q('b', out).textContent = pick.length ? `Nº ${pick.map((b) => b.textContent.slice(0, 2)).join('').toUpperCase()}` : 'Nº —';
          q('span', out).textContent = pick.length ? `${pick.map((b) => b.textContent).join(' · ')} · 50 ml` : 'Choose a note to begin';
        };
        btns.forEach((b) => b.addEventListener('click', () => { pick = pick.includes(b) ? pick.filter((x) => x !== b) : [...pick, b].slice(-3); draw(); }));
        draw();
        return null;
      }
    },

    /* 05 */ {
      id: 'veloce', name: 'VELOCE', kind: 'Performance car dealer', group: 'Lifestyle',
      line: 'Hold the button and rev the engine to the redline.',
      v: { bg: '#08090b', fg: '#f2f2f2', ac: '#ff1e2d', mu: '#6f7580', df: "'Saira Extra Condensed', 'Arial Narrow', sans-serif" },
      html: () => `${nav('VELOCE', ['Models', 'Configure', 'Test drive'], 'Book a drive')}
        <section class="vel-hero">
          <p class="dm-eye">GT-R Corsa · 720 hp · 0 to 100 in 2.9 s</p>
          <h1>FEEL IT<br>BEFORE YOU<br>DRIVE IT.</h1>
          <svg class="vel-car" viewBox="0 0 200 84" aria-hidden="true"><path d="M5 60 Q8 48 30 46 L52 30 Q70 22 100 24 Q130 26 146 46 L182 52 Q195 56 195 64 L195 70 H170 A14 14 0 0 0 142 70 H62 A14 14 0 0 0 34 70 H5Z"/><path class="g" d="M58 44 L70 32 Q84 28 100 29 L102 44Z M108 29 Q124 31 136 44 L108 44Z"/><circle cx="48" cy="70" r="11"/><circle cx="156" cy="70" r="11"/></svg>
          <div class="vel-dash">
            <svg class="vel-gauge" viewBox="0 0 200 120" aria-hidden="true"><path d="M20 110 A80 80 0 0 1 180 110" fill="none" stroke="#22262c" stroke-width="10"/><path d="M152 46 A80 80 0 0 1 180 110" fill="none" stroke="#ff1e2d" stroke-width="10"/><line class="needle" x1="100" y1="110" x2="100" y2="40" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="100" cy="110" r="6" fill="#fff"/></svg>
            <output><b>0</b><span>rpm</span></output>
            <button class="vel-rev" type="button">Hold to rev</button>
            <div class="vel-paint" role="group" aria-label="Paint">${['#ff1e2d', '#f2f2f2', '#1f6bff', '#f5c400', '#3b3f46'].map((c, i) => `<button type="button" style="--c:${c}" data-c="${c}" aria-label="Paint ${i + 1}"></button>`).join('')}</div>
          </div>
        </section>
        ${trio('In the showroom', [['GT-R Corsa', '720 hp twin turbo V8. Carbon body.', 'From 189,000 JOD'], ['Stradale S', '510 hp. The daily supercar.', 'From 121,000 JOD'], ['E-Volt', '900 hp electric. 520 km range.', 'From 144,000 JOD']])}
        ${foot('KEYS ARE READY.', 'Book a 30 minute drive. We bring the car to you.')}`,
      init(root, scroller) {
        const L = life(), btn = q('.vel-rev', root), needle = q('.needle', root), num = q('output b', root), car = q('.vel-car', root), hero = q('.vel-hero', root);
        let held = false, rpm = 0;
        const down = (e) => { e.preventDefault(); held = true; }, up = () => { held = false; };
        btn.addEventListener('pointerdown', down); addEventListener('pointerup', up); btn.addEventListener('pointerleave', up);
        btn.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') held = true; }); btn.addEventListener('keyup', up);
        L.raf(() => {
          rpm = clamp(rpm + (held ? 150 : -210), 0, 8600);
          const p = rpm / 8600;
          needle.setAttribute('transform', `rotate(${-90 + p * 180} 100 110)`);
          num.textContent = Math.round(rpm / 10) * 10;
          const red = p > .86;
          hero.classList.toggle('red', red);
          car.style.transform = `translate(${red ? (Math.random() - .5) * 5 : 0}px, ${p > .2 ? (Math.random() - .5) * p * 3 : 0}px)`;
          btn.textContent = red ? 'REDLINE' : held ? 'Keep holding' : 'Hold to rev';
        });
        qa('.vel-paint button', root).forEach((b) => b.addEventListener('click', () => car.style.setProperty('--paint', b.dataset.c)));
        return () => { L.end(); removeEventListener('pointerup', up); };
      }
    },

    /* 06 */ {
      id: 'haven', name: 'HAVEN', kind: 'Real estate developer', group: 'Business',
      line: 'Walk the apartment on the plan. Tap a room to see its size and light.',
      v: { bg: '#eceae4', fg: '#1d2a24', ac: '#2f6b52', mu: '#7c847d', df: "'DM Serif Display', Georgia, serif" },
      html: () => `${nav('Haven', ['Residences', 'Location', 'Payment plans'], 'Book a viewing')}
        <section class="haven-hero">
          <div><p class="dm-eye">Abdoun Heights · 42 residences · Handover 2028</p><h1>Tap a room.<br>Walk in.</h1><p class="haven-sub">Type B, two bedrooms, 128 m². Choose a room on the plan.</p>
            <output><small>Selected</small><b>Living room</b><span>38 m² · South light · Opens to the terrace</span></output>
            <a class="dm-btn" href="#">Download the brochure</a></div>
          <svg class="haven-plan" viewBox="0 0 208 148" role="group" aria-label="Floor plan">
            ${[['Living room', '38 m² · South light · Opens to the terrace', 4, 4, 116, 78], ['Kitchen', '14 m² · Island and pantry', 120, 4, 84, 46], ['Bedroom 1', '22 m² · En suite and wardrobe wall', 120, 50, 84, 94], ['Bathroom', '7 m² · Rain shower', 4, 82, 46, 62], ['Bedroom 2', '16 m² · East light, morning sun', 50, 82, 70, 62]].map(([n, d, x, y, w, h], i) => `<g tabindex="0" role="button" data-n="${n}" data-d="${d}"${i === 0 ? ' class="on"' : ''}><rect x="${x}" y="${y}" width="${w}" height="${h}"/><text x="${x + w / 2}" y="${y + h / 2 + 3}">${n}</text></g>`).join('')}
          </svg>
        </section>
        ${trio('Available now', [['Type A · 1 bedroom', '74 m², city view, floors 2 to 9.', 'From 96,000 JOD'], ['Type B · 2 bedrooms', '128 m², terrace, floors 3 to 11.', 'From 164,000 JOD'], ['Penthouse', '260 m², private roof and pool.', 'On request']])}
        ${foot('Come and see it.', 'The show apartment is open every day from 10 to 8.')}`,
      init(root) {
        const out = q('output', root), rooms = qa('.haven-plan g', root);
        const pick = (g) => { rooms.forEach((r) => r.classList.toggle('on', r === g)); q('b', out).textContent = g.dataset.n; q('span', out).textContent = g.dataset.d; };
        rooms.forEach((g) => { g.addEventListener('click', () => pick(g)); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(g); } }); });
        return null;
      }
    },

    /* 07 */ {
      id: 'iron', name: 'IRONHOUSE', kind: 'Strength gym', group: 'Lifestyle',
      line: 'Tap out ten reps on the page and the site counts your first set.',
      v: { bg: '#101010', fg: '#f4f4f0', ac: '#ffd400', mu: '#77776f', df: "'Bebas Neue', Impact, sans-serif" },
      html: () => `${nav('IRONHOUSE', ['Classes', 'Coaches', 'Membership'], 'Free trial')}
        <section class="iron-hero">
          <div class="iron-stripe" aria-hidden="true"></div>
          <p class="dm-eye">Open 24 hours · 1,200 m² · No mirror selfies</p>
          <h1>YOUR FIRST SET<br>STARTS HERE.</h1>
          <div class="iron-rep">
            <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="p" cx="60" cy="60" r="52" pathLength="100"/></svg>
            <button type="button"><b>0</b><span>Tap a rep</span></button>
          </div>
          <output>Set 1 of 3 · 10 reps to go</output>
        </section>
        <section class="dm-sec"><p class="dm-eye">Today on the floor</p>
          <table class="iron-table"><tbody>${[['06:00', 'Barbell club', 'Coach Rami', '4 spots'], ['12:30', 'Lunch hour lift', 'Coach Dana', '9 spots'], ['18:00', 'Strongman', 'Coach Rami', 'Full'], ['20:00', 'Open floor', 'No coach', 'Open']].map((r) => `<tr>${r.map((c, i) => `<t${i ? 'd' : 'h'}>${c}</t${i ? 'd' : 'h'}>`).join('')}</tr>`).join('')}</tbody></table>
        </section>
        ${foot('SHOW UP.', 'First week is free. Bring shoes and water.')}`,
      init(root) {
        const L = life(), btn = q('.iron-rep button', root), ring = q('.p', root), out = q('output', root), hero = q('.iron-hero', root);
        let reps = 0, set = 1;
        const draw = () => { q('b', btn).textContent = reps; ring.style.strokeDashoffset = 100 - reps * 10; out.textContent = set > 3 ? 'Three sets done. You just earned a free trial week.' : `Set ${set} of 3 · ${10 - reps} rep${10 - reps === 1 ? '' : 's'} to go`; };
        btn.addEventListener('click', () => {
          if (set > 3) { reps = 0; set = 1; draw(); return; }
          reps++; btn.classList.remove('hit'); void btn.offsetWidth; btn.classList.add('hit');
          if (reps === 10) { hero.classList.add('done'); set++; L.later(700, () => { hero.classList.remove('done'); reps = 0; q('span', btn).textContent = set > 3 ? 'Start again' : 'Tap a rep'; draw(); }); }
          draw();
        });
        draw();
        return L.end;
      }
    },

    /* 08 */ {
      id: 'klip', name: 'KLIP & CO.', kind: 'Barbershop', group: 'Lifestyle',
      line: 'Add services to the chair and the price and time add up as you go.',
      v: { bg: '#f3ede2', fg: '#14213d', ac: '#c8102e', mu: '#7f8596', df: "'Alfa Slab One', Rockwell, serif" },
      html: () => `${nav('Klip & Co.', ['Services', 'Barbers', 'Shop'], 'Book now')}
        <section class="klip-hero">
          <div class="klip-pole" aria-hidden="true"><i></i></div>
          <div><p class="dm-eye">Est. 2019 · Rainbow Street · Walk-ins welcome</p><h1>Build your<br>visit.</h1>
            <div class="klip-svc">${[['Haircut', 8, 30], ['Skin fade', 10, 40], ['Beard trim', 5, 15], ['Hot towel shave', 9, 25], ['Wash and style', 4, 10], ['Black mask', 6, 15]].map(([n, p, m]) => `<button type="button" aria-pressed="false" data-p="${p}" data-m="${m}"><span>${n}</span><b>${p} JOD</b></button>`).join('')}</div>
          </div>
          <aside class="klip-ticket"><small>Your chair</small><b>0 JOD</b><span>Pick a service to start</span><ul></ul><a class="dm-btn" href="#">Book the next slot</a></aside>
        </section>
        ${trio('The barbers', [['Omar', 'Fades and sharp lines. 9 years.', 'Tue to Sat'], ['Sami', 'Classic scissor cuts and shaves.', 'Mon to Fri'], ['Yazan', 'Curly hair and long styles.', 'Thu to Sun']])}
        ${foot('Sit down. Relax.', 'Coffee is on us. The next free chair is in 20 minutes.')}`,
      init(root) {
        const btns = qa('.klip-svc button', root), t = q('.klip-ticket', root);
        const draw = () => {
          const on = btns.filter((b) => b.getAttribute('aria-pressed') === 'true');
          const p = on.reduce((s, b) => s + +b.dataset.p, 0), m = on.reduce((s, b) => s + +b.dataset.m, 0);
          q('b', t).textContent = `${p} JOD`;
          q('span', t).textContent = on.length ? `${m} minutes in the chair` : 'Pick a service to start';
          q('ul', t).innerHTML = on.map((b) => `<li>${q('span', b).textContent}</li>`).join('');
        };
        btns.forEach((b) => b.addEventListener('click', () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); draw(); }));
        return null;
      }
    },

    /* 09 */ {
      id: 'tempus', name: 'TEMPUS', kind: 'Watchmaker', group: 'Fashion',
      line: 'The watch on the page shows your real time. Switch off the lights to see the lume.',
      v: { bg: '#0b0b0c', fg: '#ece6d8', ac: '#c9a24a', mu: '#7d7768', df: "'Cinzel', 'Times New Roman', serif" },
      html: () => `${nav('TEMPUS', ['Collection', 'Manufacture', 'Service'], 'Enquire')}
        <section class="tempus-hero">
          <div><p class="dm-eye">Automatic · 40 mm · 72 hour reserve</p><h1>It is<br><span data-time>00:00</span><br>where you are.</h1><p class="tempus-sub">The Meridian keeps your time, right now, on this page.</p>
            <button class="dm-btn" type="button" data-lume aria-pressed="false">Lights off</button></div>
          <svg class="tempus-watch" viewBox="0 0 200 240" aria-hidden="true">
            <rect x="72" y="0" width="56" height="240" rx="8" class="strap"/>
            <circle cx="100" cy="120" r="78" class="case"/><circle cx="100" cy="120" r="68" class="dial"/>
            <g class="marks"></g>
            <rect x="126" y="112" width="22" height="16" rx="2" class="win"/><text x="137" y="124" class="date">01</text>
            <line class="h" x1="100" y1="120" x2="100" y2="80"/><line class="m" x1="100" y1="120" x2="100" y2="62"/><line class="s" x1="100" y1="134" x2="100" y2="56"/>
            <circle cx="100" cy="120" r="4" class="pin"/><rect x="178" y="112" width="12" height="16" rx="3" class="case"/>
          </svg>
        </section>
        <section class="dm-sec tempus-x"><p class="dm-eye">Inside the Meridian / Scroll to open the watch</p>
          <div class="tempus-xg">
            <div class="tempus-stack" aria-hidden="true"><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><i class="l5"></i></div>
            <ol class="tempus-parts"><li><b>Sapphire crystal</b><span>Domed, anti glare on both sides.</span></li><li><b>Hands</b><span>Polished by hand, filled with lume.</span></li><li><b>Dial</b><span>Eight coats of black lacquer.</span></li><li><b>Calibre T-01</b><span>28 jewels, 72 hours of power.</span></li><li><b>Caseback</b><span>Steel, engraved with your number.</span></li></ol>
          </div>
        </section>
        ${trio('The collection', [['Meridian', 'Steel, black dial, date.', '2,400 JOD'], ['Meridian Or', 'Gold case, champagne dial.', '9,800 JOD'], ['Nocturne', 'Full lume dial, 200 m.', '3,100 JOD']])}
        ${foot('Made to be passed on.', 'Each watch is assembled by one watchmaker and serviced for life.')}`,
      init(root, scroller) {
        const L = life(), marks = q('.marks', root), hero = q('.tempus-hero', root);
        const xs = q('.tempus-x', root), stack = q('.tempus-stack', root), lis = qa('.tempus-parts li', root);
        const explode = () => {
          const r = stack.getBoundingClientRect(), vh = scroller.clientHeight;
          const p = clamp((vh * .95 - r.top) / (vh * .55), 0, 1);
          xs.style.setProperty('--p', p.toFixed(3));
          lis.forEach((li, k) => li.classList.toggle('on', p > .15 + k * .17));
        };
        scroller.addEventListener('scroll', explode, { passive: true }); explode();
        L.later(0, () => {}); const endX = () => scroller.removeEventListener('scroll', explode);
        marks.innerHTML = Array.from({ length: 12 }, (_, i) => `<line x1="100" y1="58" x2="100" y2="${i % 3 ? 64 : 70}" transform="rotate(${i * 30} 100 120)"/>`).join('');
        const rot = (el, deg) => q(el, root).setAttribute('transform', `rotate(${deg} 100 120)`);
        const tick = () => {
          const d = new Date(), s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes() + s / 60, h = d.getHours() % 12 + m / 60;
          rot('.s', s * 6); rot('.m', m * 6); rot('.h', h * 30);
          q('.date', root).textContent = String(d.getDate()).padStart(2, '0');
          q('[data-time]', root).textContent = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        };
        L.raf(tick);
        const b = q('[data-lume]', root);
        b.addEventListener('click', () => { const on = hero.classList.toggle('lume'); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Lights on' : 'Lights off'; });
        return () => { L.end(); endX(); };
      }
    },

    /* 10 */ {
      id: 'stride', name: 'STRIDE', kind: 'Sneaker brand', group: 'Fashion',
      line: 'Colour every part of the shoe yourself, or hit shuffle for a surprise.',
      v: { bg: '#f4f4f1', fg: '#0d0d0f', ac: '#4b2bff', mu: '#85858c', df: "'Unbounded', 'Arial Black', sans-serif" },
      html: () => `${nav('STRIDE', ['Runner 01', 'Customs', 'Stores'], 'Bag')}
        <section class="stride-hero">
          <p class="dm-eye">Runner 01 · Made to order in 10 days</p>
          <h1>MAKE<br>IT YOURS.</h1>
          <svg class="stride-shoe" viewBox="0 0 240 116" aria-hidden="true">
            <path data-p="upper" d="M12 86 L14 58 Q16 40 36 40 L70 38 Q84 20 104 16 L124 14 Q132 30 150 44 Q180 60 214 66 Q232 70 232 86Z"/>
            <path data-p="heel" d="M12 86 L14 58 Q16 40 36 40 L48 86Z"/>
            <path data-p="toe" d="M168 54 Q192 62 214 66 Q232 70 232 86 H180 Q180 68 168 54Z"/>
            <path data-p="stripe" d="M62 86 L100 42 L118 42 L84 86Z"/>
            <path data-p="sole" d="M8 86 H232 V92 Q232 106 214 106 H24 Q8 106 8 94Z"/>
            <g class="lace"><line x1="104" y1="22" x2="124" y2="30"/><line x1="110" y1="30" x2="132" y2="38"/><line x1="118" y1="38" x2="140" y2="46"/></g>
          </svg>
          <div class="stride-ctl">
            ${[['upper', 'Upper'], ['stripe', 'Stripe'], ['toe', 'Toe cap'], ['heel', 'Heel'], ['sole', 'Sole']].map(([k, n]) => `<div role="group" aria-label="${n}"><span>${n}</span>${['#f4f4f1', '#0d0d0f', '#4b2bff', '#ff3d6e', '#c8ff2e', '#ff8a1f', '#8fd3ff'].map((c) => `<button type="button" data-k="${k}" data-c="${c}" style="--c:${c}" aria-label="${n} colour ${c}"></button>`).join('')}</div>`).join('')}
            <div class="stride-buy"><button class="dm-btn dm-btn--ghost" type="button" data-shuffle>Shuffle</button><button class="dm-btn" type="button" data-add>Order · 89 JOD</button></div>
          </div>
        </section>
        ${trio('Why Runner 01', [['248 grams', 'Lighter than your phone and its case.', 'Weight'], ['Recycled knit', 'One piece upper from 11 bottles.', 'Material'], ['Resole for life', 'Send them back and we rebuild the sole.', 'Promise']])}
        ${foot('ONE PAIR. YOURS ONLY.', 'Every custom pair is numbered. No two orders look the same.')}`,
      init(root) {
        const cols = ['#f4f4f1', '#0d0d0f', '#4b2bff', '#ff3d6e', '#c8ff2e', '#ff8a1f', '#8fd3ff'];
        const paint = (k, c) => { q(`[data-p="${k}"]`, root).style.fill = c; qa(`button[data-k="${k}"]`, root).forEach((b) => b.classList.toggle('on', b.dataset.c === c)); };
        qa('.stride-ctl button[data-k]', root).forEach((b) => b.addEventListener('click', () => paint(b.dataset.k, b.dataset.c)));
        const init = { upper: '#f4f4f1', stripe: '#4b2bff', toe: '#0d0d0f', heel: '#ff3d6e', sole: '#c8ff2e' };
        Object.entries(init).forEach(([k, c]) => paint(k, c));
        q('[data-add]', root).addEventListener('click', (e) => fly(root, e.currentTarget, 'Bag'));
        q('[data-shuffle]', root).addEventListener('click', () => Object.keys(init).forEach((k) => paint(k, cols[Math.floor(Math.random() * cols.length)])));
        return null;
      }
    },

    /* 11 */ {
      id: 'lumen', name: 'LUMEN', kind: 'Photographer portfolio', group: 'Creative',
      line: 'Turn the aperture ring. The gallery goes in and out of focus like a real lens.',
      v: { bg: '#0c0c0d', fg: '#f2f0ec', ac: '#f2f0ec', mu: '#77757a', df: "'Syne', 'Helvetica Neue', sans-serif" },
      html: () => `${nav('Lumen', ['Work', 'Weddings', 'About'], 'Book a shoot')}
        <section class="lumen-hero">
          <div><p class="dm-eye">Layla Haddad · Portrait and wedding photographer</p><h1>Find the<br>focus.</h1></div>
          <div class="lumen-lens">
            <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" class="ring"/><g class="blades"></g><circle cx="60" cy="60" r="20" class="hole"/></svg>
            <label for="lumen-f">Aperture <output>f/2.8</output></label>
            <input id="lumen-f" type="range" min="0" max="6" step="1" value="2">
          </div>
          <div class="lumen-grid">${[['Wadi Rum, dawn', '#c96b3c,#3b1f3a'], ['Hands, Amman', '#d9c2a3,#5a4636'], ['The first dance', '#2c3e6b,#0b1020'], ['Dead Sea salt', '#9fd0d6,#e8e2d2'], ['Olive harvest', '#5d7d4c,#1f2a18'], ['Old town blue hour', '#39508f,#f0a35a']].map(([n, g], i) => `<button type="button" class="lumen-ph${i === 2 ? ' on' : ''}" style="--ph:linear-gradient(160deg,${g})"><span>${n}</span></button>`).join('')}</div>
          <p class="lumen-tip">Tap a photo to focus on it.</p>
        </section>
        ${trio('Sessions', [['Portrait', 'One hour, one location, 30 edited photos.', 'From 120 JOD'], ['Wedding day', 'Two photographers, full day, album.', 'From 1,400 JOD'], ['Brand shoot', 'Half day for products and people.', 'From 450 JOD']])}
        ${foot('Light is the subject.', 'Booking 2027 weddings now. Ten dates left.')}`,
      init(root) {
        const fs = [1.4, 2, 2.8, 4, 5.6, 8, 16], inp = q('input', root), grid = q('.lumen-grid', root), hole = q('.hole', root), blades = q('.blades', root);
        blades.innerHTML = Array.from({ length: 8 }, (_, i) => `<line x1="60" y1="60" x2="60" y2="6" transform="rotate(${i * 45} 60 60)"/>`).join('');
        const draw = () => { const i = +inp.value; q('output', root).textContent = `f/${fs[i]}`; grid.style.setProperty('--blur', `${(6 - i) * 2.2}px`); hole.setAttribute('r', 44 - i * 6); blades.setAttribute('transform', `rotate(${i * 12} 60 60)`); };
        inp.addEventListener('input', draw); draw();
        qa('.lumen-ph', root).forEach((b) => b.addEventListener('click', () => qa('.lumen-ph', root).forEach((x) => x.classList.toggle('on', x === b))));
        return null;
      }
    },

    /* 12 */ {
      id: 'clara', name: 'CLARA DENTAL', kind: 'Dental clinic', group: 'Business',
      line: 'Tap the tooth that hurts and the site tells you what to book.',
      v: { bg: '#f5fafc', fg: '#0f2b3a', ac: '#0f9bb5', mu: '#7c93a0', df: "'Outfit', 'Helvetica Neue', sans-serif" },
      html: () => `${nav('clara', ['Treatments', 'Doctors', 'Prices'], 'Book a visit')}
        <section class="clara-hero">
          <div><p class="dm-eye">Open today until 9 pm · Same day emergencies</p><h1>Which one<br>hurts?</h1><p class="clara-sub">Tap a tooth. We suggest the right visit and the next free time.</p>
            <output><small>Tap a tooth</small><b>Not sure yet?</b><span>A check-up takes 20 minutes and costs 15 JOD.</span></output>
            <div class="clara-slots" hidden></div></div>
          <div class="clara-arch" role="group" aria-label="Upper teeth"></div>
        </section>
        ${trio('Most booked', [['Check-up and clean', 'Exam, X-ray and polish in one visit.', '25 JOD'], ['Whitening', 'Two shades brighter in 45 minutes.', '90 JOD'], ['Clear aligners', 'Free scan and a 3D plan first.', 'From 900 JOD']])}
        ${foot('No waiting room drama.', 'You get a time. We keep it. Parking is free.')}`,
      init(root) {
        const arch = q('.clara-arch', root), out = q('output', root), slots = q('.clara-slots', root);
        const kinds = { molar: ['Molar', 'Pain when chewing is often a cavity or a cracked filling. Book a 30 minute exam with X-ray.'], pre: ['Premolar', 'Sensitive to cold or sweet? Usually early decay. Book a 20 minute check.'], can: ['Canine', 'Pain near the gum line can be recession. Book a gum check.'], inc: ['Front tooth', 'Chipped or sensitive front teeth are quick to fix. Book a 20 minute visit.'] };
        const order = ['molar', 'molar', 'pre', 'pre', 'can', 'inc', 'inc', 'inc', 'inc', 'can', 'pre', 'pre', 'molar', 'molar'];
        arch.innerHTML = order.map((k, i) => { const a = Math.PI * (i + .5) / order.length; return `<button type="button" data-k="${k}" aria-label="${kinds[k][0]} ${i + 1}" style="left:${50 - Math.cos(a) * 44}%;top:${92 - Math.sin(a) * 84}%;--s:${k === 'molar' ? 1.25 : k === 'pre' ? 1.05 : .9}"></button>`; }).join('');
        qa('button', arch).forEach((b) => b.addEventListener('click', () => {
          qa('button', arch).forEach((x) => x.classList.toggle('on', x === b));
          const k = kinds[b.dataset.k];
          q('small', out).textContent = k[0]; q('b', out).textContent = 'Here is what we suggest'; q('span', out).textContent = k[1];
          slots.hidden = false;
          slots.innerHTML = ['Today 17:30', 'Today 19:00', 'Tomorrow 10:15'].map((s) => `<button type="button">${s}</button>`).join('');
        }));
        slots.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; slots.innerHTML = `<p>Held for you: <b>${b.textContent}</b>. This is a demo, so nothing was booked.</p>`; });
        return null;
      }
    },

    /* 13 */ {
      id: 'forma', name: 'FORMA', kind: 'Furniture studio', group: 'Creative',
      line: 'Drag the lamp around the room and every shadow follows the light.',
      v: { bg: '#d9d2c5', fg: '#22201c', ac: '#b4551f', mu: '#807869', df: "'Gloock', Georgia, serif" },
      html: () => `${nav('Forma', ['Sofas', 'Tables', 'Lighting'], 'Showroom')}
        <section class="forma-hero">
          <div><p class="dm-eye">Solid oak · Made in Amman · 10 year frame warranty</p><h1>Move<br>the light.</h1></div>
          <div class="forma-room" data-room>
            <i class="forma-light" aria-hidden="true"></i>
            <div class="forma-o sofa"><span>Arc sofa · 1,240 JOD</span></div>
            <div class="forma-o table"><span>Disc table · 310 JOD</span></div>
            <div class="forma-o chair"><span>Low chair · 420 JOD</span></div>
            <div class="forma-o plant"></div>
          </div>
          <div class="forma-fin" role="group" aria-label="Wood finish"><span>Finish</span>${[['Oak', '#c59a62'], ['Walnut', '#6b4630'], ['Ash black', '#2b2926'], ['Terracotta', '#b4551f']].map(([n, c]) => `<button type="button" data-c="${c}" style="--c:${c}">${n}</button>`).join('')}</div>
        </section>
        ${trio('Made slowly', [['One maker', 'Each piece is built and signed by one person.', '01'], ['Your size', 'Any sofa cut to the centimetre for your wall.', '02'], ['Delivered and placed', 'We carry it in, build it and take the boxes.', '03']])}
        ${foot('Sit on it first.', 'The showroom is open Saturday to Thursday. Coffee included.')}`,
      init(root) {
        const room = q('[data-room]', root), light = q('.forma-light', root), objs = qa('.forma-o', root);
        const cast = (px, py) => {
          const r = room.getBoundingClientRect();
          light.style.left = `${px * 100}%`; light.style.top = `${py * 100}%`;
          room.style.setProperty('--lx', `${px * 100}%`); room.style.setProperty('--ly', `${py * 100}%`);
          objs.forEach((o) => { const b = o.getBoundingClientRect(); const dx = (b.left + b.width / 2 - r.left) / r.width - px, dy = (b.top + b.height / 2 - r.top) / r.height - py; o.style.setProperty('--sx', `${dx * 70}px`); o.style.setProperty('--sy', `${dy * 70}px`); });
        };
        const move = (e) => { const r = room.getBoundingClientRect(); cast(clamp((e.clientX - r.left) / r.width, 0, 1), clamp((e.clientY - r.top) / r.height, 0, 1)); };
        room.addEventListener('pointermove', move); room.addEventListener('pointerdown', move);
        cast(.72, .2);
        qa('.forma-fin button', root).forEach((b) => b.addEventListener('click', () => room.style.setProperty('--wood', b.dataset.c)));
        return null;
      }
    },

    /* 14 */ {
      id: 'nexa', name: 'NEXA', kind: 'Software startup', group: 'Business',
      line: 'A live terminal deploys your app while the traffic chart draws itself.',
      v: { bg: '#060b16', fg: '#dfe9ff', ac: '#38e1c8', mu: '#5d6c8a', df: "'JetBrains Mono', 'Courier New', monospace" },
      html: () => `${nav('nexa_', ['Product', 'Docs', 'Pricing'], 'Start free')}
        <section class="nexa-hero">
          <div><p class="dm-eye">Hosting for teams that ship daily</p><h1>Deploy in<br><span>one line.</span></h1><p class="nexa-sub">Push your code. Nexa builds it, tests it and puts it live in 14 regions.</p>
            <a class="dm-btn" href="#">Start free</a></div>
          <div class="nexa-term" aria-live="off"><div class="nexa-dots"><i></i><i></i><i></i><span>~/my-app</span></div><pre></pre></div>
          <div class="nexa-live">
            <div><small>Requests per second</small><b data-rps>0</b></div>
            <div><small>Median response</small><b data-ms>0 ms</b></div>
            <div><small>Uptime, 90 days</small><b>99.99%</b></div>
            <canvas aria-hidden="true"></canvas>
          </div>
        </section>
        ${trio('What you get', [['Preview links', 'Every pull request gets its own live URL.', '01'], ['Instant rollback', 'One click returns to any earlier version.', '02'], ['Usage pricing', 'Free to start. Pay only for real traffic.', '03']])}
        ${foot('ship_it()', 'Free for hobby projects. No card needed.')}`,
      init(root) {
        const L = life(), pre = q('pre', root), cv = q('canvas', root), cx = cv.getContext('2d');
        const lines = ['$ nexa deploy', '> Building my-app ........ done in 8.2s', '> Running 142 tests ..... passed', '> Uploading to 14 regions', '> Live at https://my-app.nexa.dev', '$ '];
        let li = 0, ci = 0, txt = '';
        L.every(34, () => {
          if (li >= lines.length) { if (++ci > 90) { li = 0; ci = 0; txt = ''; } return; }
          txt += lines[li][ci++] || '';
          if (ci > lines[li].length) { txt += li < lines.length - 1 ? '\n' : ''; li++; ci = 0; }
          pre.textContent = txt + '▌';
        });
        const pts = Array.from({ length: 60 }, () => 40 + Math.random() * 20);
        const size = () => { cv.width = cv.clientWidth * 2; cv.height = cv.clientHeight * 2; };
        size(); addEventListener('resize', size);
        L.every(260, () => {
          pts.push(clamp(pts[pts.length - 1] + (Math.random() - .45) * 18, 12, 96)); pts.shift();
          const w = cv.width, h = cv.height;
          cx.clearRect(0, 0, w, h);
          cx.beginPath(); pts.forEach((p, i) => { const x = i / (pts.length - 1) * w, y = h - p / 100 * h; i ? cx.lineTo(x, y) : cx.moveTo(x, y); });
          cx.strokeStyle = '#38e1c8'; cx.lineWidth = 3; cx.stroke();
          cx.lineTo(w, h); cx.lineTo(0, h); cx.closePath(); cx.fillStyle = 'rgba(56,225,200,.12)'; cx.fill();
          q('[data-rps]', root).textContent = Math.round(pts[pts.length - 1] * 184).toLocaleString();
          q('[data-ms]', root).textContent = `${Math.round(60 - pts[pts.length - 1] / 4)} ms`;
        });
        return () => { L.end(); removeEventListener('resize', size); };
      }
    },

    /* 15 */ {
      id: 'solace', name: 'SOLACE', kind: 'Boutique hotel', group: 'Lifestyle',
      line: 'Drag the time of day and the whole sky over the hotel changes with it.',
      v: { bg: '#10182b', fg: '#fbf3e4', ac: '#f2b26b', mu: '#9aa3b8', df: "'Marcellus', Georgia, serif" },
      html: () => `${nav('Solace', ['Rooms', 'Dining', 'Spa'], 'Reserve')}
        <section class="solace-hero">
          <div class="solace-sky" aria-hidden="true"><i class="stars"></i><i class="sun"></i><i class="hill"></i><i class="sea"></i></div>
          <div class="solace-txt"><p class="dm-eye">Aqaba · 24 rooms on the Red Sea</p><h1><span data-greet>Good evening.</span><br>Stay a while.</h1>
            <label for="solace-t">Time of day <output>18:00</output></label>
            <input id="solace-t" type="range" min="0" max="24" step="0.25" value="18">
          </div>
          <form class="solace-book"><div><small>Nights</small><div class="solace-step"><button type="button" data-d="-1" aria-label="Fewer nights">−</button><b>3</b><button type="button" data-d="1" aria-label="More nights">+</button></div></div><div><small>Sea view suite</small><b data-total>540 JOD</b></div><button class="dm-btn" type="submit">Check dates</button></form>
        </section>
        ${trio('While you are here', [['Sunrise dive', 'Reef boat leaves the jetty at 6:15.', 'Morning'], ['The long lunch', 'Grilled catch on the terrace.', 'Afternoon'], ['Roof cinema', 'A film under the stars at nine.', 'Night']])}
        ${foot('The sea is 40 steps away.', 'Book direct for breakfast and a late checkout.')}`,
      init(root) {
        const hero = q('.solace-hero', root), inp = q('#solace-t', root), sky = q('.solace-sky', root);
        const keys = [[0, '#060a1a', '#141c3a'], [5, '#1b2147', '#6a4a6e'], [7, '#6fa6d8', '#f6c79a'], [12, '#3f8fe0', '#bfe3f7'], [17, '#3d6fb8', '#f7c98a'], [19, '#3a2a5c', '#f2884b'], [21, '#0b1030', '#2a2550'], [24, '#060a1a', '#141c3a']];
        const draw = () => {
          const t = +inp.value; let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
          const a = keys[i], b = keys[i + 1], k = (t - a[0]) / (b[0] - a[0]);
          sky.style.background = `linear-gradient(${hexMix(a[1], b[1], k)}, ${hexMix(a[2], b[2], k)})`;
          const day = t >= 6 && t <= 19.5, p = day ? (t - 6) / 13.5 : ((t + 24 - 19.5) % 24) / 10.5;
          const sun = q('.sun', root);
          sun.style.left = `${8 + p * 84}%`; sun.style.top = `${62 - Math.sin(p * Math.PI) * 50}%`;
          sun.classList.toggle('moon', !day);
          q('.stars', root).style.opacity = day ? 0 : 1;
          hero.classList.toggle('night', !day);
          q('output', root).textContent = `${String(Math.floor(t) % 24).padStart(2, '0')}:${String(Math.round(t % 1 * 60)).padStart(2, '0')}`;
          q('[data-greet]', root).textContent = t < 5 ? 'Good night.' : t < 12 ? 'Good morning.' : t < 17 ? 'Good afternoon.' : t < 21 ? 'Good evening.' : 'Good night.';
        };
        inp.addEventListener('input', draw); draw();
        let n = 3;
        qa('.solace-step button', root).forEach((b) => b.addEventListener('click', () => { n = clamp(n + +b.dataset.d, 1, 14); q('.solace-step b', root).textContent = n; q('[data-total]', root).textContent = `${n * 180} JOD`; }));
        q('.solace-book', root).addEventListener('submit', (e) => { e.preventDefault(); q('.solace-book .dm-btn', root).textContent = 'Demo only'; });
        return null;
      }
    }
  ];
  /* one logo mark per brand, drawn in the brand colour */
  const LOGOS = {
    noir: '<path d="M8 40V8h8l16 19V8h8v32h-8L16 21v19z"/>',
    ember: '<path d="M25 4c2 9 12 12 12 24a13 13 0 0 1-26 0c0-5 3-8 5-11 1 4 3 5 4 5 1-6 1-12 5-18z"/>',
    drip: '<path fill-rule="evenodd" d="M24 4S10 20 10 30a14 14 0 0 0 28 0C38 20 24 4 24 4zm0 21a5 5 0 1 1 0 10 5 5 0 0 1 0-10z"/>',
    aura: '<g fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="24" cy="24" r="5"/><circle cx="24" cy="24" r="12.5"/><circle cx="24" cy="24" r="20"/></g>',
    veloce: '<path d="M4 36 18 12h9L13 36zM21 36 35 12h9L30 36z"/>',
    haven: '<path d="M6 42V20L24 6l18 14v22h-9V29a9 9 0 0 0-18 0v13z"/>',
    iron: '<path d="M3 18h5v12H3zM10 11h7v26h-7zM17 21h14v6H17zM31 11h7v26h-7zM40 18h5v12h-5z"/>',
    klip: '<path fill-rule="evenodd" d="M14 4h20v40H14zm4 6v8l12-8zm12 6-12 8v8l12-8zm0 14-10 8h10z"/>',
    tempus: '<circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 11v13l9 5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>',
    stride: '<path d="M4 40 16 31v9zM19 40V28l11-8v20zM33 40V17l11-8v31z"/>',
    lumen: '<path fill-rule="evenodd" d="M24 3 42 13.500v21L24 45 6 34.500v-21zm0 12a9 9 0 1 0 0 18 9 9 0 0 0 0-18z"/>',
    clara: '<path d="M12 8c5-4 9 0 12 0s7-4 12 0c5 5 2 14 0 20-1 5-2 14-5 14s-3-10-7-10-4 10-7 10-4-9-5-14c-2-6-5-15 0-20z"/>',
    forma: '<path d="M8 6h14v36H8zM26 26a16 16 0 0 1 16 16H26z"/>',
    nexa: '<path d="M9 40V8l30 32V8" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>',
    solace: '<path d="M8 30a16 16 0 0 1 32 0zM4 35h40v4H4zM12 43h24v3H12z"/>'
  };
  list.forEach((d) => { d.logo = `<svg class="dm-logo" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">${LOGOS[d.id]}</svg>`; });
  return list;
})();

/* Put one concept on a page: its markup, logo, opening transition and giant footer name.
   Returns a function that stops everything when the concept is closed. */
function mountDemo(scroller, d) {
  scroller.innerHTML = `<div class="dm dm-${d.id}" style="--bg:${d.v.bg};--fg:${d.v.fg};--ac:${d.v.ac};--mu:${d.v.mu};--df:${d.v.df};--bf:${d.v.bf || 'var(--body)'}">${d.html()}</div>`;
  scroller.scrollTop = 0;
  const root = scroller.firstElementChild;
  const brand = root.querySelector('.dm-nav > b');
  if (brand) brand.insertAdjacentHTML('afterbegin', d.logo);
  const word = d.name.split(' ')[0];
  const ft = root.querySelector('.dm-foot');
  if (ft) ft.insertAdjacentHTML('beforeend', `<div class="dm-giant" aria-hidden="true" style="--n:${word.length}">${word}</div>`);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.insertAdjacentHTML('beforeend', `<div class="dm-intro tr-${d.id}" aria-hidden="true">${d.logo}<b>${d.name}</b></div>`);
    const intro = root.lastElementChild;
    intro.addEventListener('animationend', (e) => { if (e.target === intro) intro.remove(); });
    setTimeout(() => intro.remove(), 2600);
  }
  root.addEventListener('click', (e) => { const a = e.target.closest('a[href="#"]'); if (a) e.preventDefault(); });
  const stop = d.init ? d.init(root, scroller) : null;
  return () => { if (stop) { try { stop(); } catch (e) {} } };
}
