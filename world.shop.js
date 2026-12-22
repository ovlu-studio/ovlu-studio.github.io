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

  /* every product has real renders: img/r-<id>.webp (still) and img/s-<id>.webp (36 frames, 6 x 6) */
  const pic = (id) => `img/r-${id}.webp`;
  const art = (it) => it.img ? `<img src="${it.img}" alt="${esc(it.name)}" loading="lazy" draggable="false">` : `<img src="${pic(it.id)}" alt="${esc(it.name)}" loading="lazy" draggable="false">`;
  const spin = (id, name, c = '') => `<div class="w-spin ${c}" data-spin="${id}" role="img" aria-label="${esc(name || '')}, turns as you drag"><i></i></div>`;
  const words = (t) => String(t).split(/\s+/).map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(' ');
  const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11Z"/></svg>';
  const ptxt = (it, p, cur) => `${p === 0 ? 'Free' : `${it.from ? 'From ' : ''}${money(p, cur)}`}${it.per ? ` <small>${esc(it.per)}</small>` : ''}`;
  const tileBg = (it) => it.bg || `radial-gradient(120% 90% at 50% 20%, color-mix(in srgb, ${it.c || '#888'} 22%, var(--sbg2)) 0%, var(--sbg2) 70%)`;

  window.mountWorldShop = function (scroller, d, cfg) {
    const S = (window.SHOPS || {})[d.id];
    if (!S) return window.mountSite(scroller, d, cfg);
    const cur = S.cur || 'JOD', items = S.items, find = (id) => items.find((x) => x.id === id);
    const L = Object.assign({ shop: 'Shop', add: 'Add to bag', bag: 'Bag', checkout: 'Checkout', place: 'Place order', all: 'All' }, S.labels || {});
    const enquire = S.mode === 'enquire';
    const X3 = S.pages || {}, J = S.journal || [];
    const nav = S.nav || [[L.shop, '#/shop']].concat(Object.keys(X3).filter((k) => X3[k].nav).map((k) => [X3[k].nav, '#/' + k]), [['About', '#/about'], ['Contact', '#/contact']]);
    const FX = () => (window.FX && !window.FX.off ? window.FX : null);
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

    const tileBg = () => 'var(--sbg2)';
    let saved = []; try { saved = JSON.parse(localStorage.getItem('ovlu-saved-' + d.id) || '[]').filter(find); } catch (e) {}
    const heart = (id) => `<button class="w-heart" type="button" data-save="${id}" aria-pressed="${saved.includes(id)}" aria-label="Save ${esc(find(id).name)}">${HEART}</button>`;
    const card = (it, i = 0) => `<article class="w-card" style="--n:${i}" data-r><a href="#/p/${it.id}" aria-label="${esc(it.name)}">${spin(it.id, it.name)}<div class="w-card__t"><b>${esc(it.name)}</b><span>${ptxt(it, it.price, cur)}</span></div><p>${esc(it.line || it.cat)}</p></a>${it.tag ? `<em>${esc(it.tag)}</em>` : ''}${heart(it.id)}${enquire ? '' : `<button class="w-quick" type="button" data-quick="${it.id}">${esc(L.add)}</button>`}</article>`;
    /* sections used on the home page and the extra pages */
    const B = {
      text: (h, p) => `<section class="w-b b-text" data-r><h2>${words(h)}</h2><div>${[].concat(p).map((x) => `<p>${esc(x)}</p>`).join('')}</div></section>`,
      big: (h) => `<section class="w-b b-big" data-r><h2>${words(h)}</h2></section>`,
      steps: (h, l) => `<section class="w-b b-steps"><h2 data-r>${words(h)}</h2><ol>${l.map(([a, b], i) => `<li data-r style="--n:${i}"><i>${i + 1}</i><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol></section>`,
      nums: (l) => `<section class="w-b b-nums"><ul>${l.map(([a, b], i) => `<li data-r style="--n:${i}"><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul></section>`,
      list: (h, l) => `<section class="w-b b-list"><h2 data-r>${words(h)}</h2><dl>${l.map(([a, b], i) => `<div data-r style="--n:${i}"><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></section>`,
      spin: (id, h, p, more) => { const it = find(id); return `<section class="w-b b-spin" data-r>${spin(id, it.name, 'big')}<div><h2>${words(h)}</h2><p>${esc(p)}</p><a class="sx-btn" href="#/p/${id}">${esc(more || it.name)} ${ARW}</a></div></section>`; },
      ring: (h, ids) => `<section class="w-b b-ring"><h2 data-r>${words(h)}</h2><div class="w-ring" data-ring style="--c:${ids.length}">${ids.map((id, i) => `<a href="#/p/${id}" style="--n:${i}">${spin(id, find(id).name)}<b>${esc(find(id).name)}</b><span>${ptxt(find(id), find(id).price, cur)}</span></a>`).join('')}</div></section>`,
      deck: (h, l) => `<section class="w-b b-deck"><h2 data-r>${words(h)}</h2><div class="w-deck">${l.map(([a, b, id], i) => `<article style="--n:${i}">${id ? spin(id, find(id)?.name) : ''}<div><b>${esc(a)}</b><p>${esc(b)}</p></div></article>`).join('')}</div></section>`,
      grid: (h, ids) => `<section class="w-b b-grid"><div class="sx-head"><h2 data-r>${words(h)}</h2><a class="sx-link" href="#/shop">${esc(L.shop)} ${ARW}</a></div><div class="w-grid w-grid--home">${ids.map((id, i) => card(find(id), i)).join('')}</div></section>`,
      flip: (h, l) => `<section class="w-b b-flip"><h2 data-r>${words(h)}</h2><div>${l.map(([a, b, c], i) => `<button type="button" class="w-flip" data-r style="--n:${i}" aria-pressed="false"><span><b>${esc(a)}</b><small>${esc(c || 'Turn over')}</small></span><span>${esc(b)}</span></button>`).join('')}</div></section>`,
      faq: (h = 'Asked a lot', l = S.faq || []) => `<section class="w-b b-faq"><h2 data-r>${words(h)}</h2><div class="sx-acc sx-acc--faq">${l.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>`,
      cta: (h, l, u) => `<section class="w-b b-cta" data-r><h2>${words(h)}</h2><a class="sx-btn" href="${u}">${esc(l)} ${ARW}</a></section>`,
      tool: (name, h, p) => `<section class="w-b b-tool"><div data-r><h2>${words(h)}</h2><p>${esc(p || '')}</p></div><div class="w-tool" data-tool="${name}"></div></section>`,
      photo: (id, h, p) => { const it = find(id); return `<figure class="w-b b-photo" data-r><div data-par><img src="img/${id.startsWith('x-') ? id : 'p-' + id}.webp" alt="${esc(it ? it.name : h || '')}" loading="lazy"></div>${h ? `<figcaption><h2>${words(h)}</h2>${p ? `<p>${esc(p)}</p>` : ''}${it ? `<a class="sx-btn" href="#/p/${id}">${esc(it.name)} ${ARW}</a>` : ''}</figcaption>` : ''}</figure>`; },
      wall: (h, ids) => `<section class="w-b b-wall">${h ? `<h2 data-r>${words(h)}</h2>` : ''}<div>${ids.map((id, i) => `<a href="#/p/${id}" data-r style="--n:${i}"><img src="img/${id.startsWith('x-') ? id : 'p-' + id}.webp" alt="${esc(find(id).name)}" loading="lazy"><span><b>${esc(find(id).name)}</b><i>${ptxt(find(id), find(id).price, cur)}</i></span></a>`).join('')}</div></section>`,
      links: (h, l) => `<section class="w-b b-links"><h2 data-r>${words(h)}</h2><div>${l.map(([a, b, u], i) => `<a href="${u}" data-r style="--n:${i}"><b>${esc(a)}</b><span>${esc(b)}</span>${ARW}</a>`).join('')}</div></section>`
    };
    const blocks = (l) => (l || []).map(([k, ...a]) => B[k](...a)).join('');
    const km = home.querySelector('.km');
    km.insertAdjacentHTML('beforebegin', `<div class="w-home sx-home" data-tr="${S.motion || 'hinge'}">${blocks(S.home)}</div>`);
    const ft = home.querySelector('.dm-foot');
    const ALL = nav.concat(Object.keys(X3).filter((k) => !X3[k].nav).map((k) => [X3[k].t, '#/' + k]), J.length ? [['Journal', '#/journal']] : [], enquire ? [] : [['Track', '#/track']], [['Saved', '#/saved'], ['Compare', '#/compare'], ['Help', '#/help'], ['Credits', '#/credits']]);
    if (ft) ft.insertAdjacentHTML('afterbegin', `<nav class="sx-footnav" aria-label="Site">${ALL.map(([l, h]) => `<a href="${h}">${esc(l)}</a>`).join('')}</nav>`);
    /* menu with every page */
    const MENU = '<button class="w-menu" type="button" data-menu aria-label="All pages"><i></i><i></i></button>';
    const kt2 = home.querySelector('.kh__top'); if (kt2) kt2.insertAdjacentHTML('beforeend', MENU);

    /* the page layer and the bag drawer */
    const lum = (h) => { const n = parseInt(h.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
    const acfg = lum(d.v.ac) > 0.62 ? '#111' : '#fff';
    home.querySelector('.sx-home').style.setProperty('--acfg', acfg);
    document.body.insertAdjacentHTML('beforeend', `<div class="w-all" hidden style="--bg:${d.v.bg};--fg:${d.v.fg};--ac:${d.v.ac};--mu:${d.v.mu};--df:${d.v.df}"><button type="button" data-menu aria-label="Close">${X}</button><nav aria-label="All pages">${[['Home', '#/']].concat(ALL).map(([l, h], i) => `<a href="${h}" style="--i:${i}">${esc(l)}</a>`).join('')}</nav></div>`); const all = document.querySelector('.w-all');
    const vars = `--bg:${d.v.bg};--fg:${d.v.fg};--ac:${d.v.ac};--mu:${d.v.mu};--df:${d.v.df};--acfg:${acfg}`;
    scroller.insertAdjacentHTML('beforeend', `<div class="sx-page sx-${S.tone || 'dark'}" data-tr="${S.motion || 'hinge'}" style="${vars}" hidden></div>`);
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
    const bagRect = () => { const b = [...document.querySelectorAll('.sx-bagbtn')].map((x) => x.getBoundingClientRect()).find((r) => r.width && r.top > -5 && r.top < innerHeight) || { left: innerWidth - 60, top: 20, width: 44, height: 44 }; return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; };
    const put = async (id, opt, p, q) => { const f = FX(); let done = false; if (f && f.ready) { await f.ready; f.onLand = () => { done = true; add(id, opt, p, q); document.querySelectorAll('.sx-bagbtn').forEach((b) => { b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); }); }; await f.pack(id, bagRect); f.onLand = null; } if (!done) add(id, opt, p, q); };
    const paintBag = () => {
      const list = drawer.querySelector('[data-sxbaglist]'), foot = drawer.querySelector('[data-sxbagfoot]');
      if (!bag.length) { list.innerHTML = `<div class="sx-empty"><p>Your ${esc(L.bag.toLowerCase())} is empty.</p><a class="sx-btn" href="#/shop" data-sxbagclose>${esc(S.browse || `Browse the ${L.shop.toLowerCase()}`)}</a></div>`; foot.innerHTML = ''; return; }
      list.innerHTML = bag.map((l, i) => { const it = find(l.id); return `<div class="sx-line"><a class="sx-line__art is-photo" href="#/p/${it.id}" data-sxbagclose style="--tb:var(--sbg2)">${art(it)}</a><div><b>${esc(it.name)}</b><span>${esc(l.o || it.cat)}</span><div class="sx-qty"><button type="button" data-sxq="${i}" data-sxd="-1" aria-label="One less">−</button><output>${l.q}</output><button type="button" data-sxq="${i}" data-sxd="1" aria-label="One more">+</button></div></div><div class="sx-line__r"><b>${money(l.p * l.q, cur)}</b><button type="button" data-sxrm="${i}">Remove</button></div></div>`; }).join('');
      const s = sub(), f = fee(s);
      foot.innerHTML = `<dl><div><dt>Subtotal</dt><dd>${money(s, cur)}</dd></div>${S.fee != null ? `<div><dt>${esc(S.feeLabel || 'Delivery')}</dt><dd>${f ? money(f, cur) : 'Free'}</dd></div>` : ''}<div class="sx-tot"><dt>Total</dt><dd>${money(s + f, cur)}</dd></div></dl>${S.free && S.fee && s < S.free ? `<p class="sx-note">Add ${money(S.free - s, cur)} more for free ${esc((S.feeLabel || 'delivery').toLowerCase())}.</p>` : ''}<a class="sx-btn sx-btn--full" href="#/checkout" data-sxbagclose>${esc(L.checkout)} ${ARW}</a>`;
    };
    let lastFocus = null;
    const openBag = () => { paintBag(); lastFocus = document.activeElement; drawer.hidden = false; requestAnimationFrame(() => drawer.classList.add('on')); drawer.querySelector('header button').focus(); };
    const closeBag = () => { drawer.classList.remove('on'); setTimeout(() => { drawer.hidden = true; }, 320); if (lastFocus && lastFocus.focus) lastFocus.focus(); };

    /* shared page chrome */
    const header = () => `<header class="sx-top"><a class="sx-logo" href="#/" aria-label="${esc(d.name)} home">${d.logo}<span>${esc(cfg.brand || d.name)}</span></a><nav aria-label="Primary">${nav.map(([l, h]) => `<a href="${h}" data-sxnav="${h}">${esc(l)}</a>`).join('')}</nav>${bagBtn()}${MENU}</header>`;
    const footer = () => `<footer class="sx-foot"><div class="sx-foot__grid">
        <div><a class="sx-logo" href="#/">${d.logo}<span>${esc(cfg.brand || d.name)}</span></a><p>${esc(S.footLine || d.line)}</p></div>
        <div><h3>${esc(L.shop)}</h3>${S.cats.map((c) => `<a href="#/shop/${slug(c)}">${esc(c)}</a>`).join('')}</div>
        <div><h3>${esc(cfg.brand || d.name)}</h3>${ALL.slice(1).map(([l, h]) => `<a href="${h}">${esc(l)}</a>`).join('')}</div>
        <div><h3>Visit</h3><p>${(S.contact.address || []).map(esc).join('<br>')}</p><p>${(S.contact.hours || []).map(([a, b]) => `${esc(a)}: ${esc(b)}`).join('<br>')}</p></div>
      </div>
      <div class="sx-foot__ovlu"><span>Concept website by OVLU web studio. The brand, names, prices and details are examples.</span><a href="${OVLU_WA}" target="_blank" rel="noopener">Get a website like this ${ARW}</a></div>
      <div class="sx-foot__giant" aria-hidden="true">${esc((cfg.brand || d.name).split(' ')[0])}</div></footer>`;

    /* pages */
    const P = {};
    P.shop = (cat) => {
      const c = S.cats.find((x) => slug(x) === cat) || '';
      return `<section class="w-hall" style="--len:${S.hallLen || 4}"><div class="w-stage" data-wstage="hall" data-wfix><div class="w-hall__t"><h1>${words(c || S.shopTitle || L.shop)}</h1><p>${esc((c && S.catText && S.catText[c]) || S.shopLede || '')}</p></div><p class="w-hint">${esc(S.hallHint || 'Scroll to walk through. Tap anything to pick it up.')}</p></div></section>
        <section class="sx sx-shop"><div class="sx-bar"><div class="sx-chips" role="group" aria-label="Categories"><a href="#/shop" aria-current="${c ? 'false' : 'true'}">${esc(L.all)}</a>${S.cats.map((x) => `<a href="#/shop/${slug(x)}" aria-current="${x === c ? 'true' : 'false'}">${esc(x)}</a>`).join('')}</div>
        <label class="sx-sort"><span>Sort</span><select data-sxsort><option value="">Featured</option><option value="lo">Price, low to high</option><option value="hi">Price, high to low</option><option value="az">Name, A to Z</option></select></label></div>
        <p class="sx-count" data-sxn></p><div class="w-grid" data-sxgrid></div></section>${blocks(S.shopEnd)}`;
    };
    const paintGrid = (cat) => {
      const c = S.cats.find((x) => slug(x) === cat);
      let list = items.filter((x) => !c || x.cat === c);
      const s = page.querySelector('[data-sxsort]').value;
      if (s === 'lo') list = list.slice().sort((a, b) => a.price - b.price);
      if (s === 'hi') list = list.slice().sort((a, b) => b.price - a.price);
      if (s === 'az') list = list.slice().sort((a, b) => a.name.localeCompare(b.name));
      page.querySelector('[data-sxgrid]').innerHTML = list.map(card).join(''); dress(page);
      page.querySelector('[data-sxn]').textContent = `${list.length} ${list.length === 1 ? (S.unitOne || 'item') : (S.unit || 'items')}`;
    };
    P.item = (it) => {
      const rel = items.filter((x) => x.cat === it.cat && x !== it).concat(items.filter((x) => x.cat !== it.cat)).slice(0, 4), k = items.indexOf(it), nx = items[(k + 1) % items.length], pv = items[(k + items.length - 1) % items.length];
      const opts = it.opts === undefined ? S.opts : it.opts, acts = (S.acts ? S.acts(it) : []);
      return `<section class="w-item"><div class="w-stage" data-wstage="item" data-id="${it.id}" ${innerWidth > 900 ? 'data-wfix' : ''}><img class="w-flat" src="${pic(it.id)}" alt="${esc(it.name)}"><div class="w-acts">${acts.map(([a, l]) => `<button type="button" data-act="${a}" aria-pressed="false">${esc(l)}</button>`).join('')}</div><p class="w-hint">${esc(S.itemHint || 'Drag to turn it all the way round')}</p><a class="w-step w-step--p" href="#/p/${pv.id}" aria-label="Previous: ${esc(pv.name)}">${ARW}</a><a class="w-step" href="#/p/${nx.id}" aria-label="Next: ${esc(nx.name)}">${ARW}</a></div>
          <div class="w-info"><nav class="sx-crumb" aria-label="Breadcrumb"><a href="#/shop">${esc(L.shop)}</a><span>/</span><a href="#/shop/${slug(it.cat)}">${esc(it.cat)}</a></nav><h1>${words(it.name)}</h1><p class="sx-price" data-sxprice>${ptxt(it, it.price, cur)}</p><p class="sx-desc">${esc(it.desc)}</p>${S.panel ? S.panel(it) : ''}
          ${opts ? `<fieldset class="sx-opts"><legend>${esc(opts[0])}</legend><div>${opts[1].map((o, i) => { const lab = Array.isArray(o) ? o[0] : o; const up = Array.isArray(o) ? o[1] : 0; return `<button type="button" data-sxo="${esc(lab)}" data-sxup="${up}" aria-pressed="${i === (opts[2] || 0)}">${esc(lab)}${up ? ` <small>${up > 0 ? '+' : '−'}${Math.abs(up)}</small>` : ''}</button>`; }).join('')}</div></fieldset>` : ''}
          ${enquire ? `<button type="button" class="sx-btn sx-btn--full" data-enq="${it.id}">${esc(L.add)} ${ARW}</button>` : `<div class="sx-buy"><div class="sx-qty sx-qty--lg"><button type="button" data-sxpq="-1" aria-label="One less">−</button><output data-sxpqv>1</output><button type="button" data-sxpq="1" aria-label="One more">+</button></div><button class="sx-btn sx-btn--full" type="button" data-sxadd>${esc(L.add)} ${ARW}</button></div>`}
          <div class="w-mini">${heart(it.id)}<a href="#/compare/${it.id}">Compare</a></div>
          ${(it.specs || []).length ? `<dl class="sx-specs">${it.specs.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : ''}
          <div class="sx-acc">${(S.info || []).map(([a, b], i) => `<details${i ? '' : ' open'}><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join('')}</div></div></section>
        ${S.photos ? B.photo(it.id) : ''}${blocks(it.more || (S.itemMore ? S.itemMore(it) : []))}
        <section class="sx sx-rel"><div class="sx-head"><h2 data-r>${words(S.relTitle || 'Goes well with')}</h2><a class="sx-link" href="#/shop">${esc(L.shop)} ${ARW}</a></div><div class="w-grid w-grid--home">${rel.map(card).join('')}</div></section>`;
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
      <aside class="sx-co__sum"><div class="sx-sumart is-photo" style="--tb:${tileBg(it)}">${art(it)}</div><div class="sx-sumline"><span>${esc(it.name)}</span><b>${ptxt(it, it.price, cur)}</b></div><button class="sx-btn sx-btn--full" type="submit">${esc(S.enqBtn || 'Send request')} ${ARW}</button><p class="sx-note">Concept site: nothing is sent.</p></aside></form></section>`;
    P.done = (no) => `<section class="sx sx-title sx-mid sx-done"><div class="sx-tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5 10 17 19 7"/></svg></div><p class="sx-eye">${esc(S.doneEye || 'Order received')} · #${esc(no)}</p><h1>${esc(S.doneTitle || 'Thank you.')}</h1><p>${esc(S.doneText || 'On a real store you would now get a confirmation on WhatsApp and SMS.')}</p>
      <div class="sx-ovlu"><b>This is a concept website by OVLU.</b><span>No order was placed and no payment was taken. Want a site like this for your business, with your products and real orders?</span><a class="sx-btn" href="${OVLU_WA}" target="_blank" rel="noopener">Talk to OVLU on WhatsApp ${ARW}</a></div><a class="sx-link" href="#/">Back to ${esc(cfg.brand || d.name)} ${ARW}</a></section>`;
    P.about = () => { const A = S.about;
      return `<section class="sx sx-about"><div class="sx-title"><p class="sx-eye">About</p><h1>${esc(A.title)}</h1><p>${esc(A.lede)}</p></div>
        ${spin(A.id || items[0].id, '', 'big')}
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

    P.extra = (k) => { const E = X3[k]; return `<div class="w-page"><section class="w-b b-top"><h1>${words(E.h || E.t)}</h1><p>${esc(E.lede || '')}</p></section>${blocks(E.b)}</div>`; };
    P.saved = () => `<section class="sx"><div class="sx-title"><h1>${words(saved.length ? 'Saved for later' : 'Nothing saved yet')}</h1><p>${saved.length ? 'Kept on this device only.' : 'Tap the heart on anything you like and it waits for you here.'}</p></div>${saved.length ? `<div class="w-grid">${saved.map((id, i) => card(find(id), i)).join('')}</div>` : `<a class="sx-btn" href="#/shop">${esc(L.shop)} ${ARW}</a>`}</section>`;
    P.compare = (a) => { const pick = [a && find(a) ? a : items[0].id, items.find((x) => x.id !== (a || items[0].id)).id]; const sel = (n) => `<label class="sx-f"><span>${n ? 'With' : 'Compare'}</span><select data-cmp="${n}">${items.map((x) => `<option value="${x.id}"${x.id === pick[n] ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>`; return `<section class="sx"><div class="sx-title"><h1>${words('Side by side')}</h1><p>Pick two. They turn together, so you see the same side of both.</p></div><div class="w-cmp">${[0, 1].map((n) => `<div>${sel(n)}<div data-cmpo="${n}"></div></div>`).join('')}</div></section>`; };
    const cmp = () => page.querySelectorAll('[data-cmp]').forEach((s, n) => { const it = find(s.value); page.querySelector(`[data-cmpo="${n}"]`).innerHTML = `${spin(it.id, it.name, 'big')}<h2>${esc(it.name)}</h2><p class="sx-price">${ptxt(it, it.price, cur)}</p><p>${esc(it.desc)}</p><dl class="sx-specs">${(it.specs || []).map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl><a class="sx-btn" href="#/p/${it.id}">See it ${ARW}</a>`; });
    P.track = () => `<section class="sx"><div class="sx-title"><h1>${words(S.trackTitle || 'Where is my order?')}</h1><p>Type the number from your confirmation. On this concept site any four digits work.</p></div><form class="w-track" data-track novalidate><label class="sx-f"><span>Order number</span><input inputmode="numeric" maxlength="4" placeholder="4821" required></label><button class="sx-btn" type="submit">Track ${ARW}</button></form><ol class="w-road" data-road hidden>${(S.track || [['Received', 'We have your order.'], ['Packed', 'Checked and boxed.'], ['On the way', 'With the driver.'], ['Delivered', 'At your door.']]).map(([a, b], i) => `<li style="--n:${i}"><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol></section>`;
    P.journal = (a) => { const j = J.find((x) => x.id === a); return j ? `<article class="w-page w-art"><section class="w-b b-top"><p class="w-meta">${esc(j.read)}</p><h1>${words(j.t)}</h1><p>${esc(j.lede)}</p></section>${j.item ? `<section class="w-b b-one">${spin(j.item, '', 'big')}</section>` : ''}<div class="w-prose">${j.body.map((p) => (p[0] === '#' ? `<h2 data-r>${esc(p.slice(1))}</h2>` : `<p data-r>${esc(p)}</p>`)).join('')}</div>${B.links('Read next', J.filter((x) => x !== j).map((x) => [x.t, x.read, '#/journal/' + x.id]))}</article>` : `<div class="w-page"><section class="w-b b-top"><h1>${words(S.journalTitle || 'Journal')}</h1><p>${esc(S.journalLede || '')}</p></section><section class="w-b b-issues">${J.map((x, i) => `<a href="#/journal/${x.id}" data-r style="--n:${i}">${x.item ? spin(x.item, '') : ''}<b>${esc(x.t)}</b><span>${esc(x.lede)}</span><small>${esc(x.read)}</small></a>`).join('')}</section></div>`; };
    P.help = () => `<div class="w-page"><section class="w-b b-top"><h1>${words('Help')}</h1><p>Short answers. If yours is not here, write to us.</p></section>${B.faq('Questions', S.faq || [])}${B.list('Good to know', S.info || [])}${B.cta('Still stuck?', 'Write to us', '#/contact')}</div>`;
    P.credits = () => `<div class="w-page"><section class="w-b b-top"><h1>${words('Credits')}</h1><p>This is a concept website by OVLU. The brand, prices and people are made up. The 3D objects and light come from these generous sources.</p></section>${B.list('Used here', S.credits || [])}</div>`;

    /* life of a page: spins, reveals, tools */
    /* what comes in next is found from the plain layout: a card that is folded flat has no size on screen */
    const waits = new Set(), seen = { observe: (x) => waits.add(x) }; const reveal = () => { if (!waits.size) return; const lim = scroller.scrollTop + scroller.clientHeight * .93, end = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4; for (const x of waits) { if (!x.isConnected) { waits.delete(x); continue; } if (!x.offsetParent) continue; let y = 0, e = x; while (e && e !== scroller) { y += e.offsetTop; e = e.offsetParent; } if (y < lim || end) { x.classList.add('in'); waits.delete(x); } } };
    const spins = new Set(), sees = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const i = e.target.firstElementChild; if (!i.style.backgroundImage) i.style.backgroundImage = `url(img/s-${e.target.dataset.spin}.webp)`; spins.add(e.target); } else spins.delete(e.target); }), { root: scroller, rootMargin: '300px' });
    const frameOf = (el, a) => { const n = ((Math.round(a / 10) % 36) + 36) % 36; if (el._f === n) return; el._f = n; el.firstElementChild.style.backgroundPosition = `${(n % 6) * 20}% ${Math.floor(n / 6) * 20}%`; };
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lastS = 0; const turn = () => { requestAnimationFrame(turn); const st = scroller.scrollTop, dv = st - lastS; lastS = st; reveal(); for (const el of spins) { if (!el.isConnected) { spins.delete(el); continue; } el._a = el._a ?? 24; if (el._drag) continue; el._v = (el._v || 0) * .93; el._a += el._v; if (!still) { el._a += dv * .12; const h = el._hover ? 1.5 : el.classList.contains('big') ? .35 : 0; el._a += h; } frameOf(el, el._a); } page.querySelectorAll('.w-cmp').forEach(() => { const s = [...page.querySelectorAll('.w-cmp .w-spin')]; if (s.length === 2) { const m = s.find((x) => x._drag || x._hover) || s[0]; s.forEach((x) => { x._a = m._a; frameOf(x, x._a); }); } }); rings(dv); };
    const rings = (dv) => scroller.querySelectorAll('[data-ring]').forEach((r) => { if (r.closest('[hidden]')) return; r._a = (r._a || 0) + (r._v || 0) + (still ? 0 : dv * .03 + (r._drag || r._hover ? 0 : .06)); r._v = (r._v || 0) * .94; r.style.setProperty('--a', r._a + 'deg'); });
    const dress = (root) => { root.querySelectorAll('[data-r]:not(.in)').forEach((x) => seen.observe(x)); root.querySelectorAll('.w-spin').forEach((el) => { if (el._w) return; el._w = 1; sees.observe(el); el.addEventListener('pointerenter', (e) => { el._hover = e.pointerType === 'mouse'; }); el.addEventListener('pointerleave', () => { el._hover = false; }); el.addEventListener('dragstart', (e) => e.preventDefault()); let x = 0, y = 0, on = false, mv = 0; el.addEventListener('pointerdown', (e) => { on = true; x = e.clientX; mv = 0; el._v = 0; }); addEventListener('pointermove', (e) => { if (!on) return; const dx = e.clientX - x; x = e.clientX; mv += Math.abs(dx); if (mv > 5) { el._drag = true; el._a += dx * .9; el._v = dx * .5; frameOf(el, el._a); } }); const up = () => { if (!on) return; on = false; setTimeout(() => { el._drag = false; }, 30); }; addEventListener('pointerup', up); addEventListener('pointercancel', up); el.addEventListener('click', (e) => { if (mv > 6) { e.preventDefault(); e.stopPropagation(); } }); });
      root.querySelectorAll('[data-ring]').forEach((r) => { if (r._w) return; r._w = 1; let x = 0, on = false; r.addEventListener('pointerenter', (e) => { r._hover = e.pointerType === 'mouse'; }); r.addEventListener('pointerleave', () => { r._hover = false; }); r.addEventListener('pointerdown', (e) => { on = true; x = e.clientX; }); addEventListener('pointermove', (e) => { if (!on) return; const dx = e.clientX - x; x = e.clientX; r._drag = true; r._a += dx * .22; r._v = dx * .12; }); addEventListener('pointerup', () => { on = false; r._drag = false; }); });
      root.querySelectorAll('[data-tool]').forEach((el) => { if (el._w) return; el._w = 1; const f = (S.tools || {})[el.dataset.tool]; if (f) f(el, { items, find, money: (n) => money(n, cur), spin, dress: () => dress(el), put, esc }); }); };
    requestAnimationFrame(turn); dress(home);
    /* hall scroll */
    scroller.addEventListener('scroll', () => { const h = page.querySelector('.w-hall'), f = FX(); if (h && f) { const u = Math.min(1, Math.max(0, scroller.scrollTop / Math.max(1, h.offsetHeight - scroller.clientHeight))); f.io.u = u; h.classList.toggle('moved', u > .04); } }, { passive: true });

    /* router */
    const TITLES = { shop: L.shop, about: 'About', contact: 'Contact', checkout: L.checkout };
    const baseTitle = document.title;
    let homeScroll = 0, onHome = true;
    const EX = { saved: ['Saved', P.saved], compare: ['Compare', P.compare], track: ['Track', P.track], help: ['Help', P.help], credits: ['Credits', P.credits], journal: ['Journal', P.journal] };
    let firstRoute = true;
    const route = () => {
      const h = location.hash || ''; if (!all.hidden) menu(false);
      const f = FX(), wasFirst = firstRoute; firstRoute = false;
      if (!h.startsWith('#/') || h === '#/') {
        if (onHome) return;
        const swap = () => { page.hidden = true; page.innerHTML = ''; home.hidden = false; onHome = true; document.title = baseTitle; scroller.scrollTop = homeScroll; return null; };
        return f ? f.go({ kind: 'home', swap }) : swap();
      }
      const parts = h.slice(2).split('/'), k = parts[0], a = decodeURIComponent(parts[1] || '');
      let html = '', title = TITLES[k], kind = 'dom';
      if (k === 'shop') { html = P.shop(a || ''); kind = 'hall'; }
      else if (k === 'p' && find(a)) { html = P.item(find(a)); title = find(a).name; kind = 'item'; }
      else if (k === 'enquire' && find(a)) { html = P.enquire(find(a)); title = find(a).name; }
      else if (k === 'checkout') html = P.checkout();
      else if (k === 'done') { html = P.done(a || '0000'); title = 'Thank you'; }
      else if (k === 'about') html = P.about() + `<div class="w-page">${blocks(S.aboutMore)}</div>`;
      else if (k === 'contact') html = P.contact();
      else if (X3[k]) { html = P.extra(k); title = X3[k].t; }
      else if (EX[k]) { html = EX[k][1](a); title = EX[k][0]; }
      else html = `<section class="sx sx-title sx-mid"><h1>This page moved.</h1><a class="sx-btn" href="#/">Home ${ARW}</a></section>`;
      const swap = () => {
        if (onHome) homeScroll = scroller.scrollTop;
        page.innerHTML = header() + `<main class="sx-main${kind === 'dom' ? '' : ' sx-main--w'}">${html}</main>` + footer();
        home.hidden = true; page.hidden = false; onHome = false; document.title = `${title || 'Page'} · ${cfg.brand || d.name}`;
        page.querySelectorAll('[data-sxnav]').forEach((n) => { const v = n.getAttribute('data-sxnav'); if (h === v || (v !== '#/' && h.startsWith(v + '/'))) n.setAttribute('aria-current', 'page'); });
        scroller.scrollTop = 0;
        if (k === 'shop') { paintGrid(a || ''); page.querySelector('[data-sxsort]').addEventListener('change', () => paintGrid(a || '')); }
        if (k === 'p' && find(a)) wireItem(find(a));
        if (k === 'compare') { cmp(); page.querySelectorAll('[data-cmp]').forEach((s) => s.addEventListener('change', () => { cmp(); dress(page); })); }
        paintCount(); dress(page); page.classList.remove('arrive'); void page.offsetWidth; page.classList.add('arrive');
        const h1 = page.querySelector('h1'); if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
        return page.querySelector('[data-wstage]');
      };
      const cu = k === 'shop' && a ? (S.catAt || {})[S.cats.find((x) => slug(x) === a)] || 0 : 0;
      const next = { kind, id: a, swap, tags: items.map((it) => ({ id: it.id, html: `<i></i><b>${esc(it.name)}</b><span>${ptxt(it, it.price, cur)}</span>` })) };
      const place2 = () => { if (cu) { const hl = page.querySelector('.w-hall'); scroller.scrollTop = cu * (hl.offsetHeight - scroller.clientHeight); } };
      if (!f) { swap(); return; }
      if (wasFirst) { swap(); const done = { ...next, swap: () => page.querySelector('[data-wstage]') }; if (kind !== 'dom') f.ready.then(() => f.go(done)).then(place2); else f.mode = 'dom'; return; }
      Promise.resolve(f.ready).then(() => f.go(next)).then(place2);
    };
    const menu = (on) => { if (on) { all.hidden = false; requestAnimationFrame(() => all.classList.add('on')); all.querySelector('button').focus(); } else { all.classList.remove('on'); setTimeout(() => { all.hidden = true; }, 450); } };
    { let pq = 0; const par = () => { pq = 0; const H = innerHeight; scroller.querySelectorAll('[data-par]').forEach((e) => { const b = e.getBoundingClientRect(); if (b.height && b.bottom > 0 && b.top < H) e.style.setProperty('--par', Math.min(1, Math.max(0, 1 - b.bottom / (H + b.height))).toFixed(3)); }); }; scroller.addEventListener('scroll', () => { if (!pq) pq = requestAnimationFrame(par); }, { passive: true }); }
    scroller.addEventListener('scroll', () => page.classList.toggle('solid', scroller.scrollTop > innerHeight * .5), { passive: true });
    const wireItem = (it) => {
      const opts = it.opts === undefined ? S.opts : it.opts; let q = 1, up = 0, opt = opts ? (Array.isArray(opts[1][opts[2] || 0]) ? opts[1][opts[2] || 0][0] : opts[1][opts[2] || 0]) : '';
      const pr = page.querySelector('[data-sxprice]');
      const paint = () => { pr.innerHTML = ptxt(it, it.price + up, cur); };
      if (opts) { const pre = page.querySelector('.sx-opts [aria-pressed="true"]'); up = pre ? +pre.dataset.sxup : 0; paint(); }
      page.querySelectorAll('.sx-opts button').forEach((b) => b.addEventListener('click', () => { page.querySelectorAll('.sx-opts button').forEach((x) => x.setAttribute('aria-pressed', x === b)); opt = b.dataset.sxo; up = +b.dataset.sxup; paint(); const f = FX(); if (f && f.S.option) f.S.option(f, opt, it); }));
      if (S.panelWire) S.panelWire(page, it, FX);
      page.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); const f = FX(); if (f && f.S.act) f.S.act[b.dataset.act](f, on, f.cur); }));
      page.querySelectorAll('[data-sxpq]').forEach((b) => b.addEventListener('click', () => { q = Math.max(1, Math.min(20, q + +b.dataset.sxpq)); page.querySelector('[data-sxpqv]').textContent = q; }));
      const ad = page.querySelector('[data-sxadd]'); if (ad) ad.addEventListener('click', async () => { if (ad.disabled) return; ad.disabled = true; if (innerWidth < 900) scroller.scrollTo({ top: 0, behavior: 'smooth' }); await put(it.id, opt, it.price + up, q); ad.disabled = false; ad.classList.add('ok'); setTimeout(() => ad.classList.remove('ok'), 900); });
      page.querySelectorAll('.sx-thumbs button').forEach((b) => b.addEventListener('click', () => { page.querySelectorAll('.sx-thumbs button').forEach((x) => x.setAttribute('aria-pressed', x === b)); const im = page.querySelector('[data-sxmain] img'); if (im) im.src = b.dataset.sximg; }));
    };

    /* events */
    const onClick = (e) => {
      const t = e.target;
      const mb = t.closest('[data-menu]'); if (mb) { menu(all.hidden); return; }
      if (t.closest('.w-all a')) menu(false);
      const sv = t.closest('[data-save]'); if (sv) { const id = sv.dataset.save; saved = saved.includes(id) ? saved.filter((x) => x !== id) : saved.concat(id); try { localStorage.setItem('ovlu-saved-' + d.id, JSON.stringify(saved)); } catch (er) {} document.querySelectorAll(`[data-save="${id}"]`).forEach((b) => b.setAttribute('aria-pressed', saved.includes(id))); return; }
      const eq = t.closest('[data-enq]'); if (eq) { if (eq.disabled) return; eq.disabled = true; const f = FX(); if (innerWidth < 900) scroller.scrollTo({ top: 0, behavior: 'smooth' }); Promise.resolve(f && f.pack(eq.dataset.enq, null)).then(() => { eq.disabled = false; location.hash = '#/enquire/' + eq.dataset.enq; }); return; }
      const qk = t.closest('[data-quick]'); if (qk) { const it = find(qk.dataset.quick), o = it.opts === undefined ? S.opts : it.opts, v = o ? o[1][o[2] || 0] : ''; put(it.id, Array.isArray(v) ? v[0] : v, it.price + (Array.isArray(v) ? v[1] : 0), 1); return; }
      const fl = t.closest('.w-flip'); if (fl) { fl.setAttribute('aria-pressed', fl.getAttribute('aria-pressed') !== 'true'); return; }
      if (t.closest('[data-sxbagopen]')) { e.preventDefault(); openBag(); return; }
      if (t.closest('[data-sxbagclose]')) { if (!t.closest('a')) e.preventDefault(); closeBag(); return; }
      const qb = t.closest('[data-sxq]'); if (qb) { const l = bag[+qb.dataset.sxq]; l.q = Math.max(0, l.q + +qb.dataset.sxd); if (!l.q) bag.splice(+qb.dataset.sxq, 1); save(); paintBag(); return; }
      const rm = t.closest('[data-sxrm]'); if (rm) { bag.splice(+rm.dataset.sxrm, 1); save(); paintBag(); }
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (!drawer.hidden) closeBag(); if (!all.hidden) menu(false); } });
    document.addEventListener('submit', (e) => {
      const f = e.target;
      if (f.matches('[data-track]')) { e.preventDefault(); const v = f.querySelector('input').value.replace(/\D/g, ''); if (v.length < 4) { f.querySelector('.sx-f').classList.add('err'); say('Four digits, please.'); return; } const rd = page.querySelector('[data-road]'); rd.hidden = false; rd.style.setProperty('--at', 1 + (+v % 4)); [...rd.children].forEach((li, i) => { li.className = i <= +v % 4 ? 'done' : ''; }); return; }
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
