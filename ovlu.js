/* OVLU main site. Edit CONTACT below with the real details. */
const CONTACT = {
  whatsapp: '962786068221',          // digits only, with country code
  whatsappShown: '+962 7 0000 0000',
  instagram: 'ovlu',                 // account name without @
  email: 'hello@ovlu.studio'
};

/* each concept also lives on its own page */
const ALONE = {"noir": "BUm7CfKHSZLnqknC15tjwR", "ember": "8j9R2N9zFfZBRUrkrLSFGx", "drip": "F7nkJTyQtHjcEUQKDSuM5y", "aura": "UN1AdVGfmo8MuJ4Z7jjD9R", "veloce": "7fxtPBrV6evZyb14N6uZS7", "haven": "Y6jGhwuqy5iT2WmYP5PV3H", "iron": "1MGzGE9UCjoKcSr6tELGmU", "klip": "J52tUGFNkfNhsoX1Gp8uoF", "tempus": "9VszhTV8otVqhiMmKQXLpq", "stride": "9PU8JRh7pVR7WK7A6C5M1Z", "lumen": "NnHeudGHfAChqfVJp38kwi", "clara": "Xmc6APvN8bounjHWZUUBcS", "forma": "UyoYmE8L9gi6qhXvo8MjsW", "nexa": "9vhZ2G7kdQqCMNEab1vcNj", "solace": "YHNDzY8JsnnZfd55iXxUBN"};

(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, '0');
  const wa = (text) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  $('#yr').textContent = new Date().getFullYear();

  /* shutter lifts once when the page opens */
  const shut = $('#shut');
  if (reduce || /^#concept-/.test(location.hash)) shut.remove();
  else { setTimeout(() => shut.classList.add('up'), 700); setTimeout(() => shut.remove(), 2100); }

  /* 3D logo: a stack of the mark gives it thickness as it turns */
  const spin = $('.logo3d__spin');
  for (let i = 0; i < 9; i++) {
    const im = new Image();
    im.src = 'mark.webp'; im.alt = '';
    im.style.transform = `translateZ(${(i - 4) * 2.2}px)`;
    if (i !== 4) im.style.filter = 'brightness(.55)';
    spin.appendChild(im);
  }
  const l3 = $('#logo3d');
  l3.addEventListener('pointermove', (e) => {
    const r = l3.getBoundingClientRect();
    spin.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - .5) * -30}deg`);
  });

  /* band */
  const words = ['Websites', 'Online stores', '3D and motion', 'Brand identity', 'Shopify', 'Landing pages', 'Launch campaigns'];
  $('#band').innerHTML = [...words, ...words, ...words, ...words].map((w) => `<span>${w} <b>/</b></span>`).join('');

  /* services */
  const svc = [
    ['Custom websites', 'Designed from a blank page around your brand. No theme, no builder look.'],
    ['Online stores', 'Shopify stores with your products, payments, shipping and policies set up and tested.'],
    ['Motion and 3D', 'Logos that turn, pages that transition, products you can rotate. Used where it helps you sell.'],
    ['Landing pages', 'One focused page for a launch, a drop or an ad campaign, built to convert on phones.'],
    ['Brand identity', 'Logo, colors, type and the rules that keep everything looking like one brand.'],
    ['Care after launch', 'A written guide for your team, plus updates and new sections whenever you need them.']
  ];
  $('#svc').innerHTML = svc.map(([t, d], i) => `<li><b>${pad(i + 1)}</b><h3>${t}</h3><p>${d}</p></li>`).join('');

  /* offers: no prices, each asks for a quote */
  const offers = [
    ['Launch', 'One page', ['One long page with up to 6 sections', 'Your logo, colors and content', 'Works on every phone', 'Contact buttons and a form', 'Ready in about a week'], false],
    ['Brand', 'Full site or store', ['Up to 8 pages, or a full Shopify store', 'Products, payments and shipping set up', 'Page transitions and scroll motion', 'A guide so you edit it yourself', 'Ready in 2 to 3 weeks'], true],
    ['Signature', 'Fully custom', ['Everything in Brand', '3D logo and product viewers', 'One interactive idea made only for you', 'Launch countdown and campaign page', 'Priority support after launch'], false]
  ];
  $('#offers-grid').innerHTML = offers.map(([n, k, items, top]) => `
    <article class="offer${top ? ' offer--top' : ''}">
      <small>${k}${top ? ' · most chosen' : ''}</small><h3>${n}</h3>
      <ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul>
      <a class="btn${top ? '' : ' btn--ghost'}" href="${wa(`Hi OVLU, I would like a quote for the ${n} package.`)}" target="_blank" rel="noopener">Request a quote</a>
    </article>`).join('');

  /* brief builder: tap what you need, a receipt prints, send it on WhatsApp */
  const needs = ['One page site', 'Full website', 'Online store', '3D logo and motion', 'Brand identity', 'Booking system', 'Arabic + English', 'Launch campaign page', 'Product photos layout', 'Care after launch'];
  const picked = new Set();
  const briefNo = String(Math.floor(1000 + Math.random() * 9000));
  $('#briefChips').innerHTML = needs.map((n, i) => `<button type="button" aria-pressed="false" data-i="${i}">${n}</button>`).join('');
  const printBrief = () => {
    const list = [...picked].map((i) => needs[i]);
    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    $('#rcpt').innerHTML = `<h4>OVLU</h4><p class="c">Web studio · Brief No. ${briefNo}<br>${today}</p><hr>
      <ul>${list.length ? list.map((n, k) => `<li><span>${pad(k + 1)}</span><span>${n}</span><i></i><span>✓</span></li>`).join('') : '<li class="empty">Tap what you need.<br>Your brief prints here.</li>'}</ul><hr>
      <p class="tot"><span>ITEMS</span><span>${pad(list.length)}</span></p>
      <p class="tot"><span>TOTAL</span><span>Quoted in 24h</span></p>
      <div class="bars"></div><p class="c">Thank you. Imagine. Build. Disrupt.</p>
      <a href="${wa(`Hi OVLU, brief No. ${briefNo}. I need:\n${list.map((n) => `- ${n}`).join('\n')}`)}" target="_blank" rel="noopener" aria-disabled="${!list.length}">Send this brief on WhatsApp</a>`;
  };
  $('#briefChips').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const i = +b.dataset.i, on = !picked.has(i);
    on ? picked.add(i) : picked.delete(i);
    b.setAttribute('aria-pressed', on); printBrief();
  });
  printBrief();

  /* contact */
  $('#contact-grid').innerHTML = `
    <a href="${wa('Hi OVLU, I have a project in mind.')}" target="_blank" rel="noopener"><small>WhatsApp</small><b>${CONTACT.whatsappShown}</b><span>Fastest. Tap to open a chat.</span></a>
    <a href="https://instagram.com/${CONTACT.instagram}" target="_blank" rel="noopener"><small>Instagram</small><b>@${CONTACT.instagram}</b><span>See new work and message us.</span></a>
    <a href="mailto:${CONTACT.email}"><small>Email</small><b>${CONTACT.email}</b><span>For briefs and files.</span></a>`;

  /* work rail */
  const rail = $('#rail');
  const kinds = ['All', ...new Set(DEMOS.map((d) => d.group))];
  $('#filters').innerHTML = kinds.map((k, i) => `<button class="chip" type="button" aria-pressed="${i === 0}" data-k="${k}">${k}</button>`).join('');
  rail.innerHTML = DEMOS.map((d, i) => `
    <button class="card" type="button" data-i="${i}" data-g="${d.group}" style="--c-bg:${d.v.bg};--c-fg:${d.v.fg};--c-ac:${d.v.ac};--c-df:${d.v.df}">
      <div class="card__art">
        <span class="card__glyph" aria-hidden="true">${d.name[0]}</span>
        <div class="card__no"><span>${pad(i + 1)} / ${DEMOS.length}</span><span>${d.kind}</span></div>
        <div class="card__name">${d.name}</div>
      </div>
      <div class="card__body">
        <span class="card__kind">${d.kind}</span>
        <p class="card__line">${d.line}</p>
        <span class="card__open"><span>Open live site</span><span>→</span></span>
      </div>
    </button>`).join('');

  const cards = $$('.card', rail);
  const visible = () => cards.filter((c) => !c.hidden);
  const railState = () => {
    const max = rail.scrollWidth - rail.clientWidth;
    const p = max > 0 ? rail.scrollLeft / max : 0;
    const v = visible();
    const idx = Math.min(v.length - 1, Math.round(p * (v.length - 1)));
    $('#railBar').style.width = `${Math.max(8, p * 100)}%`;
    $('#railN').textContent = `${pad(idx + 1)} / ${pad(v.length)}`;
  };
  /* cards swing on their hangers while the rail moves */
  let lastX = 0, swayT;
  rail.addEventListener('scroll', () => {
    railState();
    if (reduce) return;
    const v = Math.max(-5, Math.min(5, (rail.scrollLeft - lastX) * -.18)); lastX = rail.scrollLeft;
    cards.forEach((c, k) => c.style.setProperty('--sway', `${v * (k % 2 ? 1 : .7)}deg`));
    clearTimeout(swayT); swayT = setTimeout(() => cards.forEach((c) => c.style.setProperty('--sway', '0deg')), 90);
  }, { passive: true });
  /* rail or wall */
  $('#filters').insertAdjacentHTML('beforeend', '<div class="view" role="group" aria-label="Layout"><button type="button" data-v="rail" aria-pressed="true">Rail</button><button type="button" data-v="wall" aria-pressed="false">Wall</button></div>');
  $('#filters .view').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#filters .view button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    rail.classList.toggle('wall', b.dataset.v === 'wall');
    cards.forEach((c, k) => { c.style.animationDelay = `${k * 30}ms`; });
    railState();
  });
  const step = (dir) => rail.scrollBy({ left: dir * (cards[0].offsetWidth + 16), behavior: reduce ? 'auto' : 'smooth' });
  $('#railPrev').onclick = () => step(-1);
  $('#railNext').onclick = () => step(1);
  rail.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip').forEach((c) => c.setAttribute('aria-pressed', c === b));
    cards.forEach((c) => { c.hidden = b.dataset.k !== 'All' && c.dataset.g !== b.dataset.k; });
    rail.scrollTo({ left: 0 }); railState();
  });
  railState();

  /* header hides on the way down */
  let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    $('#top').classList.toggle('hide', y > lastY && y > 200);
    lastY = y;
  }, { passive: true });

  /* stage: open a concept full screen behind the logo veil */
  const stage = $('#stage'), scroller = $('#stScroll'), veil = $('#veil');
  let current = -1, cleanup = null;
  const sleep = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));

  async function cover(label) {
    $('#veilTxt').textContent = label;
    veil.classList.remove('out'); veil.classList.add('on');
    await sleep(620);
  }
  async function uncover() {
    await sleep(380);
    veil.classList.add('out'); veil.classList.remove('on');
    await sleep(560);
    veil.classList.remove('out');
  }
  function mount(i) {
    if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
    const d = DEMOS[i];
    current = i;
    cleanup = mountDemo(scroller, d);
    $('#stNo').textContent = `${pad(i + 1)} / ${DEMOS.length}`;
    $('#stName').textContent = `${d.name} · ${d.kind}`;
    $('#stCta').href = wa(`Hi OVLU, I like the "${d.name}" concept (${d.kind}). I want a site in this style.`);
    $('#stCta').target = '_blank';
    $('#stAlone').href = `sites/${d.id}/`;
  }
  async function open(i) {
    i = (i + DEMOS.length) % DEMOS.length;
    await cover(`${pad(i + 1)} · ${DEMOS[i].name}`);
    stage.hidden = false; document.body.classList.add('lock');
    mount(i);
    if (location.hash !== `#concept-${DEMOS[i].id}`) history.replaceState(null, '', `#concept-${DEMOS[i].id}`);
    await uncover();
  }
  async function close() {
    if (stage.hidden) return;
    await cover('OVLU');
    if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
    stage.hidden = true; scroller.innerHTML = ''; document.body.classList.remove('lock'); current = -1;
    history.replaceState(null, '', '#work');
    await uncover();
  }
  rail.addEventListener('click', (e) => { const c = e.target.closest('.card'); if (c) open(+c.dataset.i); });
  $('#stBack').onclick = close;
  $('#stPrev').onclick = () => open(current - 1);
  $('#stNext').onclick = () => open(current + 1);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  const fromHash = () => {
    const m = location.hash.match(/^#concept-([a-z]+)$/);
    if (!m) return;
    const i = DEMOS.findIndex((d) => d.id === m[1]);
    if (i >= 0 && i !== current) open(i);
  };
  addEventListener('hashchange', fromHash);
  fromHash();
})();
