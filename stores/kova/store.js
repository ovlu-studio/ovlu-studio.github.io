/* OVLU store engine: one file runs every full store. A store is a config object (see kova.js, aura.js, tempus.js).
   To use real photos: put the file next to index.html and add  'CODE': 'file.jpg'  to the store's images list. */
function Store(S) {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
  const money = (n) => `${Number.isInteger(n) ? n : n.toFixed(2)} JOD`;
  const P = (id) => S.products.find((p) => p.id === id);
  const wa = (t) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t)}`;
  document.body.classList.add(`s-${S.id}`);
  document.documentElement.style.setProperty('--ac', S.ac);
  document.documentElement.style.setProperty('--df', S.df);
  const logo = `<svg class="lg" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">${S.logo}</svg>`;

  /* picture slot: real photo when the store lists one for this code, drawn stand-in otherwise */
  const pic = (code, art, alt = '') => S.images[code]
    ? `<img class="ph ph--img" src="${S.images[code]}" alt="${alt}" loading="lazy">`
    : `<div class="ph" role="img" aria-label="${alt}">${art}<i>${code}</i></div>`;
  /* 360 viewer: 8 photos CODE-01..08 when present, otherwise the drawing turns in 3D */
  const spin = (code, art, alt = '') => {
    const frames = Array.from({ length: 8 }, (_, i) => S.images[`${code}-0${i + 1}`]);
    return `<div class="spin" data-spin tabindex="0" aria-label="${alt}. Drag to turn.">${frames[0]
      ? frames.map((f, i) => `<img src="${f}" alt="" ${i ? 'hidden' : ''}>`).join('')
      : `<div class="spin__art">${art}</div><i class="spin__code">${code}-01…08</i>`}<span class="spin__hint">Drag to turn 360°</span></div>`;
  };
  const initSpins = (root) => $$('[data-spin]', root).forEach((el) => {
    const imgs = $$('img', el), art = $('.spin__art', el);
    let a = 0, drag = false, lx = 0, auto = !reduce, raf;
    const show = () => {
      if (imgs.length) { const k = ((Math.round(a / 45) % 8) + 8) % 8; imgs.forEach((im, i) => { im.hidden = i !== k; }); }
      else if (art) art.style.transform = `rotateY(${a}deg)`;
    };
    const loop = () => { if (!el.isConnected) return; if (auto && !drag) { a += imgs.length ? .5 : .7; show(); } raf = requestAnimationFrame(loop); };
    el.addEventListener('pointerdown', (e) => { drag = true; auto = false; lx = e.clientX; el.setPointerCapture(e.pointerId); el.classList.add('used'); });
    el.addEventListener('pointermove', (e) => { if (!drag) return; a += (e.clientX - lx) * .9; lx = e.clientX; show(); });
    el.addEventListener('pointerup', () => { drag = false; });
    el.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { auto = false; a -= 45; show(); } if (e.key === 'ArrowRight') { auto = false; a += 45; show(); } });
    show(); loop();
  });

  const card = (p) => S.card ? S.card(p) : `<article class="pc" data-cat="${p.cat}">
    <a href="#p-${p.id}" class="pc__img">${pic(`${p.code}-front`, S.art(p, 'front'), p.name)}${p.badge ? `<span class="pc__b">${p.badge}</span>` : ''}</a>
    <button class="pc__add" type="button" data-quick="${p.id}" aria-label="Add ${p.name} to bag">+</button>
    <a href="#p-${p.id}" class="pc__t"><b>${p.name}</b><span>${money(p.price)}</span></a><small>${p.cat}</small></article>`;
  const grid = (ids) => `<div class="grid">${ids.map((i) => card(P(i))).join('')}</div>`;
  const head = (eye, title, link) => `<div class="sh"><p class="eye">${eye}</p><h2>${title}</h2>${link ? `<a class="more" href="${link[1]}">${link[0]} →</a>` : ''}</div>`;

  /* ---------- bag ---------- */
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem(`bag-${S.id}`) || '[]'); } catch (e) {}
  const save = () => { try { localStorage.setItem(`bag-${S.id}`, JSON.stringify(bag)); } catch (e) {} };
  const count = () => bag.reduce((s, x) => s + x.q, 0);
  const total = () => bag.reduce((s, x) => s + x.q * x.price, 0);
  function drawBag() {
    $('#bagN').textContent = count();
    const t = total(), left = Math.max(0, S.freeOver - t);
    const order = `Hi ${S.name}, I would like to order:\n${bag.map((x) => `- ${x.q} x ${x.name}${x.opt ? ` (${x.opt})` : ''}`).join('\n')}\nTotal: ${money(t)}`;
    $('#bagBody').innerHTML = `${S.bagTop ? S.bagTop(bag, h) : ''}
      ${bag.length ? `<ul class="bag__list">${bag.map((x, i) => `<li><div class="bag__art">${pic(`${P(x.id).code}-front`, S.art(P(x.id), 'front'), '')}</div><div><b>${x.name}</b><small>${x.opt || ''}</small><div class="qty"><button type="button" data-q="${i}|-1" aria-label="One less">−</button><span>${x.q}</span><button type="button" data-q="${i}|1" aria-label="One more">+</button></div></div><span class="bag__p">${money(x.q * x.price)}</span></li>`).join('')}</ul>` : `<p class="bag__empty">Your bag is empty.<br><a href="#shop" data-close>Start with the shop →</a></p>`}
      <div class="bag__ship"><div><i style="width:${Math.min(100, t / S.freeOver * 100)}%"></i></div><small>${left ? `${money(left)} away from free shipping` : 'You have free shipping'}</small></div>
      <p class="bag__tot"><span>Total</span><b>${money(t)}</b></p>
      ${S.bagBottom ? S.bagBottom(bag, h) : ''}
      ${S.checkout ? `<button class="btn btn--full" type="button" data-checkout ${bag.length ? '' : 'disabled'}>${S.checkoutLabel || 'Checkout'}</button><small class="bag__note" data-conote>${S.checkoutNote || ''}</small>` : `<a class="btn btn--full" ${bag.length ? `href="${wa(order)}" target="_blank" rel="noopener"` : 'aria-disabled="true"'}>Checkout on WhatsApp</a>
      <small class="bag__note">Demo store. Checkout sends your order as a WhatsApp message.</small>`}`;
  }
  document.addEventListener('click', (e) => { const c = e.target.closest && e.target.closest('[data-checkout]'); if (c && S.checkout && bag.length) S.checkout(bag, c); });
  const openBag = (on) => { $('#bag').classList.toggle('on', on); $('#shade').classList.toggle('on', on); };
  async function add(p, opt, price, from) {
    if (from && !reduce) await packFx(from, p);
    const key = `${p.id}|${opt || ''}`, hit = bag.find((x) => x.key === key);
    if (hit) hit.q += 1; else bag.push({ key, id: p.id, name: p.name, opt, price: price || p.price, q: 1 });
    save(); drawBag();
    const b = $('#bagBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  }
  /* add to bag: the piece flies into this store's own package, the package closes and lands in the bag */
  async function packFx(from, p) {
    const a = from.getBoundingClientRect(), fx = document.createElement('div');
    fx.className = 'fx';
    fx.innerHTML = `${S.fxPre || ''}<div class="fx__pack">${S.fxPack}</div><div class="fx__item">${S.images[`${p.code}-front`] ? `<img src="${S.images[`${p.code}-front`]}" alt="">` : S.art(p, 'front')}</div>`;
    fx.style.setProperty('--fx', `${a.left + a.width / 2}px`); fx.style.setProperty('--fy', `${a.top + a.height / 2}px`);
    document.body.appendChild(fx);
    const item = $('.fx__item', fx), pack = $('.fx__pack', fx);
    await sleep(30); fx.classList.add('in');
    await sleep(S.fxDelay || 350);
    const pr = pack.getBoundingClientRect();
    item.style.transform = `translate(${pr.left + pr.width / 2 - a.left - a.width / 2}px, ${pr.top + pr.height * .45 - a.top - a.height / 2}px) translate(-50%, -50%) scale(.42) rotate(${S.fxSpin || 0}deg)`;
    await sleep(620); item.style.opacity = 0; fx.classList.add('shut');
    await sleep(520);
    const b = $('#bagBtn').getBoundingClientRect();
    pack.style.transform = `translate(${b.left + b.width / 2 - pr.left - pr.width / 2}px, ${b.top + b.height / 2 - pr.top - pr.height / 2}px) scale(.12)`; pack.style.opacity = .2;
    await sleep(520); fx.remove();
  }

  /* ---------- pages ---------- */
  const acc = (rows) => `<div class="acc">${rows.map(([q, a]) => `<details><summary>${q}</summary><div>${a}</div></details>`).join('')}</div>`;
  const pages = {
    home: () => ({ html: S.homeFull ? S.home(h) : `${S.home(h)}
      <section class="sec">${head('Shop by', 'Categories')}<div class="cats">${S.cats.map((c, i) => { const p = S.products.find((x) => x.cat === c); return `<a href="#shop" data-cat="${c}" class="cat"><div>${pic(`${p.code}-front`, S.art(p, 'front'), c)}</div><b>${c}</b><span>${S.products.filter((x) => x.cat === c).length} pieces →</span></a>`; }).join('')}</div></section>
      <section class="sec">${head('Selected', S.selectedTitle || 'Selected pieces', ['Shop all', '#shop'])}${grid(S.products.slice(0, 8).map((p) => p.id))}</section>
      <section class="dropb"><div><p class="eye">${S.drop.eye}</p><h2>${S.drop.name}</h2><p>${S.drop.text}</p><div class="count" data-count></div><a class="btn btn--inv" href="#drop">See the drop</a></div><div class="dropb__art">${pic(`${S.code}-DROP-1`, S.art(P(S.drop.ids[0]), 'front'), S.drop.name)}</div></section>
      <section class="sec story"><div>${pic(`${S.code}-${S.storyCode || 'DROP-2'}`, S.art(S.products[2], 'front'), 'About the brand')}</div><div><p class="eye">The house</p><h2>${S.about.title}</h2><p>${S.about.lead}</p><a class="btn" href="#about">Our story</a></div></section>
      <section class="sec">${head('Journal', 'From the journal')}<div class="jr">${S.journal.map(([t, d], i) => `<a href="#about" class="jr__c"><div>${pic(`${S.code}-${S.journalCode || 'DROP'}-${i + 2}`, S.art(S.products[i * 3 + 1], 'front'), t)}</div><small>${d}</small><b>${t}</b></a>`).join('')}</div></section>`,
      init: (r) => { S.homeInit && S.homeInit(r, h); } }),
    shop: () => ({ html: `<section class="sec ptop"><p class="eye">${S.products.length} pieces</p><h1 class="pt">Shop all</h1>
        <div class="tools"><div class="chips" id="fChips"><button type="button" aria-pressed="true" data-c="All">All</button>${S.cats.map((c) => `<button type="button" aria-pressed="false" data-c="${c}">${c}</button>`).join('')}</div>
        <label class="sort">Sort <select id="fSort"><option value="f">Featured</option><option value="a">Price, low to high</option><option value="d">Price, high to low</option><option value="n">Name</option></select></label></div>
        <div class="grid" id="fGrid"></div></section>`,
      init: (r) => {
        let cat = pendingCat || 'All'; pendingCat = null;
        const draw = () => {
          const s = $('#fSort', r).value; let list = S.products.filter((p) => cat === 'All' || p.cat === cat);
          if (s === 'a') list = [...list].sort((x, y) => x.price - y.price); if (s === 'd') list = [...list].sort((x, y) => y.price - x.price); if (s === 'n') list = [...list].sort((x, y) => x.name.localeCompare(y.name));
          $('#fGrid', r).innerHTML = list.map(card).join('');
          $$('#fChips button', r).forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === cat));
        };
        $('#fChips', r).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { cat = b.dataset.c; draw(); } });
        $('#fSort', r).addEventListener('change', draw); draw();
      } }),
    product: (p) => S.productPage ? S.productPage(p, h) : ({ html: `<section class="pd ptop">
        <div class="pd__view">${p.spin ? spin(p.spin, S.spinArt ? S.spinArt(p) : S.art(p, 'front'), p.name) : `<div class="pd__main" id="pdMain">${pic(`${p.code}-front`, S.art(p, 'front'), p.name)}</div>`}
          <div class="pd__thumbs">${[['front', 'Front'], [S.second[0], S.second[1]]].map(([v, l], i) => `<button type="button" data-v="${v}" aria-pressed="${!i}" aria-label="${l} view">${pic(`${p.code}-${v}`, S.art(p, v), '')}</button>`).join('')}</div></div>
        <div class="pd__info"><p class="crumb"><a href="#shop">Shop</a> / ${p.cat}</p><h1>${p.name}</h1><p class="pd__price" id="pdPrice">${money(p.price)}</p><p class="pd__desc">${p.desc}</p>
          ${p.opts ? `<div class="opt"><small>${p.opts[0]}</small><div class="chips" id="pdOpts">${p.opts[1].map((o, i) => `<button type="button" aria-pressed="${i === (p.opts[2] || 0)}" data-o="${o}">${o}</button>`).join('')}</div></div>` : ''}
          ${S.productExtra ? S.productExtra(p, h) : ''}
          <button class="btn btn--full" type="button" id="pdAdd">Add to bag</button>
          <ul class="perks"><li>Free shipping over ${S.freeOver} JOD</li><li>${S.perk}</li><li>Pay on delivery or CliQ</li></ul>
          ${acc([['Details', p.details || S.details], ['Shipping', 'Amman in 1 day, the rest of Jordan in 1 to 3 days. 2 JOD inside Amman, 3 JOD outside.'], ['Returns', S.returns]])}</div></section>
        ${S.productBelow ? S.productBelow(p, h) : ''}
        <section class="sec">${head('Pairs well', 'Goes with')}${grid(S.products.filter((x) => x.id !== p.id && x.cat !== p.cat).slice(0, 4).map((x) => x.id))}</section>`,
      init: (r) => {
        let opt = p.opts ? p.opts[1][p.opts[2] || 0] : '';
        const price = () => (S.priceFor ? S.priceFor(p, opt) : p.price);
        if (p.opts) $('#pdOpts', r).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; opt = b.dataset.o; $$('#pdOpts button', r).forEach((x) => x.setAttribute('aria-pressed', x === b)); $('#pdPrice', r).textContent = money(price()); });
        $('.pd__thumbs', r).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || !$('#pdMain', r)) return; $$('.pd__thumbs button', r).forEach((x) => x.setAttribute('aria-pressed', x === b)); $('#pdMain', r).innerHTML = pic(`${p.code}-${b.dataset.v}`, S.art(p, b.dataset.v), p.name); });
        $('#pdAdd', r).addEventListener('click', (e) => add(p, S.optLabel ? S.optLabel(p, opt, r) : opt, price(), e.currentTarget));
        S.productInit && S.productInit(r, p, h);
      } }),
    drop: () => ({ html: `<section class="dropb dropb--page"><div><p class="eye">${S.drop.eye}</p><h1>${S.drop.name}</h1><p>${S.drop.text}</p><div class="count" data-count></div>
        <form class="news" data-demo><label for="dn">Get the reminder</label><div><input id="dn" type="email" placeholder="you@email.com" required><button class="btn btn--inv">Notify me</button></div></form></div><div class="dropb__art">${pic(`${S.code}-DROP-1`, S.art(P(S.drop.ids[0]), 'front'), S.drop.name)}</div></section>
        <section class="sec">${head('In this drop', `${S.drop.ids.length} pieces`)}${grid(S.drop.ids)}</section>
        <section class="sec lifeg">${[2, 3, 4].map((i) => pic(`${S.code}-DROP-${i}`, S.art(S.products[i], 'front'), 'Campaign photo')).join('')}</section>` }),
    about: () => ({ html: `<section class="sec ptop about"><p class="eye">About</p><h1 class="pt">${S.about.title}</h1><p class="lead">${S.about.lead}</p>
        <div class="about__pic">${pic(`${S.code}-${S.storyCode || 'DROP-2'}`, S.art(S.products[0], 'front'), 'The studio')}</div>
        <div class="about__cols">${S.about.blocks.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
        <ul class="stats">${S.about.stats.map(([n, l]) => `<li><b>${n}</b><span>${l}</span></li>`).join('')}</ul></section>` }),
    contact: () => ({ html: `<section class="sec ptop"><p class="eye">Contact</p><h1 class="pt">Talk to us</h1>
        <div class="ct"><div class="ct__list"><a href="${wa(`Hi ${S.name}`)}" target="_blank" rel="noopener"><small>WhatsApp</small><b>+${S.whatsapp}</b></a><a href="https://instagram.com/${S.instagram}" target="_blank" rel="noopener"><small>Instagram</small><b>@${S.instagram}</b></a><div><small>Email</small><b>${S.email}</b></div><div><small>Hours</small><b>Sat to Thu, 10:00 to 20:00</b></div></div>
        <form class="form" data-demo><label for="cn">Name<input id="cn" required></label><label for="ce">Email<input id="ce" type="email" required></label><label for="cm">Message<textarea id="cm" rows="4" required></textarea></label><button class="btn">Send message</button></form></div></section>` }),
    faq: () => ({ html: `<section class="sec ptop narrow"><p class="eye">Help</p><h1 class="pt">Questions</h1>${acc(S.faq)}</section>` }),
    shipping: () => ({ html: `<section class="sec ptop narrow"><p class="eye">Policies</p><h1 class="pt">Shipping and returns</h1>${acc([['Shipping', 'Orders placed before 14:00 leave the same day. Amman arrives in 1 day, the rest of Jordan in 1 to 3 days. 2 JOD inside Amman, 3 JOD outside, free over ' + S.freeOver + ' JOD.'], ['Returns and exchanges', S.returns], ['Payment', 'Pay with CliQ or cash on delivery.'], ['Privacy', 'We only use your details to deliver your order and to answer you.']])}</section>` })
  };
  (S.pages || []).forEach((pg) => { pages[pg.route] = () => ({ html: pg.html(h), init: (r) => pg.init && pg.init(r, h) }); });

  /* ---------- shell ---------- */
  const links = [['Shop', '#shop'], [S.drop.nav || 'Drop', '#drop'], ...(S.pages || []).map((pg) => [pg.label, `#${pg.route}`]), ['About', '#about']];
  document.body.insertAdjacentHTML('afterbegin', `
    <div class="pt-veil" id="veil" aria-hidden="true">${logo}</div>
    <div class="ann" aria-hidden="true"><div>${Array(8).fill(`<span>${S.announce}</span>`).join('')}</div></div>
    <header class="hd"><button class="hd__menu" id="menuBtn" type="button" aria-label="Menu"><i></i><i></i></button>
      <a class="hd__logo" href="#home" aria-label="${S.name} home">${logo}<b>${S.name}</b></a>
      <nav class="hd__nav" aria-label="Main">${links.map(([l, u]) => `<a href="${u}">${l}</a>`).join('')}</nav>
      <div class="hd__r"><button type="button" id="searchBtn">Search</button><button type="button" id="bagBtn">Bag <b id="bagN">0</b></button></div></header>
    <main id="app"></main>
    <footer class="ft"><div class="ft__top"><form class="news" data-demo><label for="nl">${S.newsTitle || 'First to know about every drop.'}</label><div><input id="nl" type="email" placeholder="you@email.com" required><button class="btn">Join</button></div></form>
      <div class="ft__cols"><div><small>Shop</small><a href="#shop">All products</a><a href="#drop">${S.drop.nav || 'Drop'}</a>${(S.pages || []).map((pg) => `<a href="#${pg.route}">${pg.label}</a>`).join('')}</div><div><small>Help</small><a href="#faq">Questions</a><a href="#shipping">Shipping and returns</a><a href="#contact">Contact</a></div><div><small>House</small><a href="#about">About</a><a href="https://instagram.com/${S.instagram}" target="_blank" rel="noopener">Instagram</a></div></div></div>
      <small class="ft__c">© ${new Date().getFullYear()} ${S.name}. ${S.footNote !== undefined ? S.footNote : 'Demo store by OVLU. Names and prices are examples.'}</small><div class="ft__giant" aria-hidden="true">${S.name}</div></footer>
    <div class="shade" id="shade"></div>
    <aside class="bag" id="bag" aria-label="Bag"><div class="bag__h"><b>${S.bagTitle || 'Your bag'}</b><button type="button" id="bagX" aria-label="Close bag">Close</button></div><div id="bagBody"></div></aside>
    <div class="menu" id="menu"><button type="button" id="menuX">Close</button><nav>${[['Home', '#home'], ...links, ['Questions', '#faq'], ['Contact', '#contact']].map(([l, u], i) => `<a href="${u}" style="--i:${i}"><small>0${i + 1}</small>${l}</a>`).join('')}</nav></div>
    <div class="search" id="search"><div class="search__in"><input id="searchIn" type="search" placeholder="Search ${S.name}" aria-label="Search products"><button type="button" id="searchX">Close</button></div><div class="grid" id="searchOut"></div></div>
    ${reduce ? '' : `<div class="intro" id="intro" aria-hidden="true">${S.intro(logo)}</div>`}`);
  const app = $('#app');
  let pendingCat = null, first = true;
  const h = { pic, spin, card, grid, head, money, P, add, acc, logo, $, $$, sleep, reduce, initSpins };

  async function render() {
    const hash = location.hash.replace('#', '') || 'home';
    let page;
    if (hash.startsWith('p-') && P(hash.slice(2))) page = pages.product(P(hash.slice(2)));
    else page = (pages[hash] || pages.home)();
    const veil = $('#veil');
    if (!first && !reduce) { veil.className = 'pt-veil in'; await sleep(S.ptMs || 480); }
    app.innerHTML = page.html; scrollTo(0, 0);
    $$('.hd__nav a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === `#${hash}`));
    initSpins(app); page.init && page.init(app);
    tick();
    if (!first && !reduce) { veil.className = 'pt-veil out'; await sleep(S.ptMs || 480); veil.className = 'pt-veil'; }
    first = false;
  }
  addEventListener('hashchange', () => { openBag(false); $('#menu').classList.remove('on'); $('#search').classList.remove('on'); render(); });

  /* countdown for the drop */
  const dropAt = Date.now() + S.drop.days * 864e5 + 5 * 36e5;
  function tick() {
    const d = Math.max(0, dropAt - Date.now()), v = [Math.floor(d / 864e5), Math.floor(d / 36e5) % 24, Math.floor(d / 6e4) % 60, Math.floor(d / 1e3) % 60];
    $$('[data-count]').forEach((el) => { el.innerHTML = v.map((n, i) => `<span><b>${String(n).padStart(2, '0')}</b>${['days', 'hours', 'min', 'sec'][i]}</span>`).join(''); });
  }
  setInterval(tick, 1000);

  document.addEventListener('click', (e) => {
    const qk = e.target.closest('[data-quick]');
    if (qk) { const p = P(qk.dataset.quick); add(p, p.opts ? p.opts[1][p.opts[2] || 0] : '', S.priceFor ? S.priceFor(p, p.opts ? p.opts[1][p.opts[2] || 0] : '') : p.price, qk); return; }
    const q = e.target.closest('[data-q]');
    if (q) { const [i, d] = q.dataset.q.split('|').map(Number); bag[i].q += d; if (bag[i].q < 1) bag.splice(i, 1); save(); drawBag(); return; }
    const c = e.target.closest('a[data-cat]'); if (c) pendingCat = c.dataset.cat;
    if (e.target.closest('[data-close]')) openBag(false);
    const dead = e.target.closest('a[href="#"]'); if (dead) e.preventDefault();
  });
  document.addEventListener('submit', (e) => { const f = e.target.closest('[data-demo]'); if (!f) return; e.preventDefault(); const b = $('button', f); b.textContent = 'Thank you'; b.disabled = true; });
  $('#bagBtn').onclick = () => openBag(true);
  $('#bagX').onclick = $('#shade').onclick = () => openBag(false);
  $('#menuBtn').onclick = () => $('#menu').classList.add('on');
  $('#menuX').onclick = () => $('#menu').classList.remove('on');
  $('#searchBtn').onclick = () => { $('#search').classList.add('on'); $('#searchOut').innerHTML = S.products.slice(0, 4).map(card).join(''); $('#searchIn').value = ''; $('#searchIn').focus(); };
  $('#searchX').onclick = () => $('#search').classList.remove('on');
  $('#searchIn').addEventListener('input', (e) => { const t = e.target.value.toLowerCase(); $('#searchOut').innerHTML = S.products.filter((p) => `${p.name} ${p.cat} ${p.desc}`.toLowerCase().includes(t)).map(card).join('') || '<p class="bag__empty">Nothing found.</p>'; });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { openBag(false); $('#menu').classList.remove('on'); $('#search').classList.remove('on'); } });
  let lastY = 0;
  addEventListener('scroll', () => { $('.hd').classList.toggle('up', scrollY > lastY && scrollY > 300); lastY = scrollY; }, { passive: true });

  drawBag(); render();
  const intro = $('#intro');
  if (intro) { setTimeout(() => intro.classList.add('go'), 900); setTimeout(() => intro.remove(), S.introMs || 2400); }
}
