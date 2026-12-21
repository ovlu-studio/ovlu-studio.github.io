/* TEMPUS v2: an Apple style watch store. Products, prices and texts live at the top of this file. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const n2 = (n) => String(n).padStart(2, '0'), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (x) => x * x * (3 - 2 * x);
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const jod = (n) => `${n.toLocaleString('en-US')} JOD`;

  /* ---------- products ---------- */
  /* n, id, name, price, family, dial colour, line, case, shape, material, water, movement, reserve, band as photographed, photos, own parts photo, badge */
  const mk = (n, id, name, price, cat, dial, line, size, shape, mat, wr, mov, pr, band, shots, parts, badge) => ({ n, id, name, price, cat, dial, line, size, shape, mat, wr, mov, pr, band, shots, parts, badge, code: `T-PROD-${n2(n)}` });
  const W = [
    mk(1, 'nocturne', 'Nocturne', 420, 'Classic', '#111112', 'Black sunray dial. Roman numerals.', '40 mm', 'Round', 'Stainless steel', '50 m', 'Calibre T-01 automatic', '72 hours', 'Black leather', 6, 0, ''),
    mk(2, 'verdant', 'Verdant', 460, 'Classic', '#0f4d3a', 'Deep green sunray dial. Brushed steel bracelet.', '40 mm', 'Round', 'Stainless steel', '100 m', 'Calibre T-01 automatic', '72 hours', 'Steel bracelet', 8, 1, 'New'),
    mk(3, 'atlas', 'Atlas', 440, 'Classic', '#f1f0ec', 'White dial. Blued hands. Small seconds.', '39 mm', 'Round', 'Stainless steel', '50 m', 'Calibre T-01 automatic', '72 hours', 'Brown leather', 6, 1, ''),
    mk(4, 'meridian', 'Meridian', 520, 'Sport', '#1c2b4a', 'Navy lined dial. Eight sided case.', '41 mm', 'Octagonal', 'Stainless steel', '100 m', 'Calibre T-01 automatic', '72 hours', 'Steel bracelet', 4, 1, ''),
    mk(5, 'solstice', 'Solstice', 980, 'Or', '#e3c98f', 'Champagne dial. Hand stitched leather.', '28 × 42 mm', 'Rectangular', 'Gold tone steel', '30 m', 'Calibre T-01 automatic', '72 hours', 'Brown leather', 6, 1, 'Limited'),
    mk(6, 'regent', 'Regent', 1040, 'Or', '#0f5a3c', 'Malachite green dial. Fifty a year.', '39 mm', 'Round', 'Gold tone steel', '50 m', 'Calibre T-01 automatic', '72 hours', 'Gold bracelet', 6, 1, 'Limited'),
    mk(7, 'eclipse', 'Eclipse', 560, 'Sport', '#0a0a0a', 'All black. One orange hand.', '42 mm', 'Tonneau', 'Black coated steel', '200 m', 'Calibre T-01 automatic', '72 hours', 'Black rubber', 6, 0, 'New'),
    mk(8, 'laurel', 'Laurel', 440, 'Classic', '#dfe2e0', 'Silver grained dial. Green leather.', '39 mm', 'Round', 'Stainless steel', '50 m', 'Calibre T-01 automatic', '72 hours', 'Green leather', 6, 1, ''),
    mk(9, 'circuit', 'Circuit', 780, 'Sport', '#111112', 'Three register chronograph.', '41 mm', 'Round', 'Stainless steel', '100 m', 'Calibre T-03 chronograph', '60 hours', 'Steel bracelet', 6, 0, ''),
    mk(10, 'reef', 'Reef', 640, 'Sport', '#0f4d3a', 'Rotating bezel. Screw down crown.', '41 mm', 'Round', 'Stainless steel', '200 m', 'Calibre T-01 automatic', '72 hours', 'Green rubber', 6, 1, 'New'),
    mk(11, 'dawn', 'Dawn', 620, 'Or', '#f3ede4', 'Moon phase. Rose gold tone. Tan leather.', '39 mm', 'Round', 'Rose gold tone steel', '30 m', 'Calibre T-02 moon phase', '60 hours', 'Tan leather', 6, 1, ''),
    mk(12, 'tempo', 'Tempo', 480, 'Classic', '#e8a58c', 'Square case. Salmon dial. Grey suede.', '36 mm', 'Square', 'Stainless steel', '50 m', 'Calibre T-01 automatic', '72 hours', 'Grey suede', 4, 1, '')
  ];
  const P = (id) => W.find((p) => p.id === id);
  const CUT = (p) => `img/${p.code}-cut.webp`;
  const pics = (p) => Array.from({ length: p.shots }, (_, i) => `img/${p.code}-${i + 1}.webp`);
  const BANDS = [['as', 0, ''], ['Black leather', 0, 'img/T-STRAP-1-cut.webp'], ['Brown leather', 0, 'img/T-STRAP-2-cut.webp'], ['Steel bracelet', 60, 'img/T-STRAP-3-cut.webp'], ['Green rubber', 20, 'img/T-STRAP-4-cut.webp']];
  const SIZES = (p) => (p.shape === 'Round' ? [String(parseInt(p.size, 10) - 2) + ' mm', p.size] : [p.size]);

  /* ---------- icons ---------- */
  const MARK = '<svg viewBox="0 0 48 48" aria-hidden="true"><g transform="scale(.48)" fill="currentColor"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="5"/><path d="M47 9H53L51 24H49Z M22 26H78L79 36L73 32H55L54 41Q50 39 46 41L45 32H27L21 36Z M46 58Q50 60 54 58L50 90Z"/><path fill-rule="evenodd" d="M43.2 48L28 37L46 44Q50 42 54 44L76 33L57 49A7 7 0 1 1 43.2 48Z M52.6 50A2.6 2.6 0 1 1 47.4 50A2.6 2.6 0 1 1 52.6 50Z"/></g></svg>';
  const I = {
    bag: '<svg viewBox="0 0 17 17" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true"><path d="M2.5 5.5h12v9.5a1 1 0 0 1-1 1h-10a1 1 0 0 1-1-1z"/><path d="M5.5 5.5V4.5a3 3 0 0 1 6 0v1"/></svg>',
    menu: '<svg viewBox="0 0 17 17" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M2 6h13M2 11h13"/></svg>',
    x: '<svg viewBox="0 0 17 17" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M3 3l11 11M14 3L3 14"/></svg>',
    l: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 2L4 7l5 5"/></svg>',
    r: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 2l5 5-5 5"/></svg>',
    truck: '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 9h18v15H3zM21 14h7l5 5v5h-12z"/><circle cx="9" cy="26" r="3" fill="#fff"/><circle cx="27" cy="26" r="3" fill="#fff"/></svg>',
    pen: '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M24 5l7 7L13 30H6v-7z"/><path d="M20 9l7 7"/></svg>',
    shield: '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M18 4l12 4v9c0 8-5 13-12 15C11 30 6 25 6 17V8z"/><path d="M12 18l4 4 8-8"/></svg>',
    hand: '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="18" cy="18" r="13"/><path d="M18 10v8l5 4"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10"/></svg>'
  };

  /* ---------- bag ---------- */
  const KEY = 'tempus-bag-2';
  let bag = []; try { bag = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { bag = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch (e) { /* private mode */ } count(); };
  const count = () => { const n = bag.reduce((a, b) => a + b.q, 0); $$('.gn__n').forEach((x) => { x.dataset.n = n; x.innerHTML = n ? `<b>${n}</b>` : ''; }); $$('[data-bag-label]').forEach((x) => x.setAttribute('aria-label', `Bag, ${n} item${n === 1 ? '' : 's'}`)); };

  /* ---------- shell ---------- */
  const NAV = [['watches', 'Watches'], ['', 'Verdant'], ['craft', 'Craft'], ['compare', 'Compare'], ['buy-verdant', 'Buy']];
  document.body.insertAdjacentHTML('afterbegin', `<a class="sr" href="#main">Skip to content</a>
    <header class="gn" id="gn"><nav class="gn__in" aria-label="TEMPUS">
      <a class="gn__logo" href="#" aria-label="TEMPUS home">${MARK}<span>TEMPUS</span></a>
      <ul class="gn__links">${NAV.map(([h, t]) => `<li><a href="#${h}" data-nav="${h}">${t}</a></li>`).join('')}</ul>
      <div class="gn__ic"><a href="#bag" data-bag-label aria-label="Bag">${I.bag}<span class="gn__n"></span></a><button type="button" class="gn__menu" aria-label="Menu" aria-expanded="false" data-menu>${I.menu}</button></div>
    </nav></header>
    <div class="mm" id="mm" role="dialog" aria-modal="true" aria-label="Menu"><button type="button" class="mm__x" aria-label="Close menu" data-menu-x>${I.x}</button>
      <ul>${NAV.map(([h, t], i) => `<li style="--i:${i}"><a href="#${h}">${t}</a></li>`).join('')}<li style="--i:5"><a href="#bag">Bag</a></li></ul>
      <small>Workshop in Amman · Mon to Sat, 10 to 7</small></div>
    <div id="ln"></div><main id="main" tabindex="-1"></main>
    <footer class="ft"><div class="ft__in">
      <div class="ft__n"><p>1. Power reserve measured fully wound at 23 °C. Real results vary with how much the watch is worn.</p><p>2. Water resistance is tested to ISO 22810. Do not use the crown under water. Leather bands are not made for swimming.</p><p>3. Free delivery inside Amman, one to two working days. Engraving is free and makes the watch non returnable.</p></div>
      <div class="ft__c">
        <div><h3>Shop</h3><ul><li><a href="#watches">All watches</a></li><li><a href="#buy-verdant">Verdant</a></li><li><a href="#compare">Compare models</a></li><li><a href="#bag">Bag</a></li></ul></div>
        <div><h3>Families</h3><ul><li><a href="#watches-Classic">Classic</a></li><li><a href="#watches-Sport">Sport</a></li><li><a href="#watches-Or">Or</a></li></ul></div>
        <div><h3>Services</h3><ul><li><a href="#buy-verdant">Engraving</a></li><li><a href="#craft">How it is made</a></li><li><a href="#watches">Band fitting</a></li></ul></div>
        <div><h3>About TEMPUS</h3><ul><li><a href="#craft">The workshop</a></li><li><a href="#compare">Calibre T-01</a></li></ul></div>
      </div>
      <div class="ft__b"><span>Copyright © 2026 TEMPUS. Demo store, no real orders are taken.</span><span>Amman, Jordan</span></div>
    </div></footer>
    <div class="sh" id="sh" role="alertdialog" aria-modal="true" aria-labelledby="shT"><div class="sh__b"><h2 id="shT"></h2><p id="shP"></p><button type="button" class="btn btn--wide" data-sh-x>OK</button></div></div>`);
  const mm = $('#mm'), mb = $('[data-menu]');
  const menu = (on) => { mm.classList.toggle('on', on); mb.setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : ''; if (on) $('a', mm).focus(); };
  mb.addEventListener('click', () => menu(true)); $('[data-menu-x]').addEventListener('click', () => { menu(false); mb.focus(); });
  mm.addEventListener('click', (e) => { if (e.target.closest('a')) menu(false); });
  const sh = $('#sh'), sheet = (t, p) => { $('#shT').textContent = t; $('#shP').textContent = p; sh.classList.add('on'); $('[data-sh-x]').focus(); };
  $('[data-sh-x]').addEventListener('click', () => sh.classList.remove('on'));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { menu(false); sh.classList.remove('on'); } });

  /* ---------- shared pieces ---------- */
  const sw = (p) => `<div class="sw" aria-hidden="true"><i style="--c:${p.dial}"></i></div>`;
  const tile = (p) => `<a class="tile rv" data-tilt href="#buy-${p.id}"><span class="tile__new">${p.badge}</span><div class="tile__im"><img src="${CUT(p)}" alt="" loading="lazy"></div>${sw(p)}<b>${p.name}</b><p>${p.line}</p><div class="tile__f"><span>${jod(p.price)}</span><span class="btn btn--sm">Buy</span></div></a>`;
  const lnav = (t, dark, links) => `<div class="ln${dark ? ' on-dark' : ''}"><div class="ln__in"><a class="ln__t" href="#">${t}</a><div class="ln__r">${links}</div></div></div>`;
  const why = () => `<section class="sec sec--g"><div class="wrap"><div class="sec__h rv"><h2 class="h1">Why buy from TEMPUS.</h2></div><div class="why">
      <div class="rv" data-tilt>${I.truck}<b>Free delivery in Amman.</b><p>One to two working days, handed to you, not left at the door.<sup>3</sup></p></div>
      <div class="rv" style="--d:1" data-tilt>${I.pen}<b>Engraving, free.</b><p>Up to 18 letters on the caseback, done in the workshop.</p></div>
      <div class="rv" style="--d:2" data-tilt>${I.shield}<b>Two year warranty.</b><p>Every service in those two years is on us, parts and work.</p></div>
      <div class="rv" style="--d:3" data-tilt>${I.hand}<b>Try it on first.</b><p>Book a fitting at the workshop and we size the band on your wrist.</p></div>
    </div></div></section>`;

  /* ---------- home: Verdant ---------- */
  const PARTS = [['Sapphire crystal', 'Domed, with anti reflective coating on both sides.', 1, -2.1, 100], ['Hands', 'Diamond cut, then polished by hand.', 2, -1, 56], ['Dial', 'Sunray brushed. Eight coats of green lacquer.', 3, 0, 90], ['Calibre T-01', 'Automatic. 28 jewels, 72 hours of power.', 4, 1.05, 88], ['Caseback', 'Steel, engraved, screwed down on six points.', 5, 2.1, 96]];
  const HL = [['img/T-LIFE-02.webp', 'A dial that changes with the light.'], ['img/T-LIFE-03.webp', 'One watchmaker. From first screw to last.'], ['img/T-LIFE-01.webp', '40 mm that wears like 38.'], ['img/T-PROD-02-5.webp', 'See the calibre at work.'], ['img/T-BOX-03.webp', 'Arrives set, wound and ready.']];
  const LU = ['nocturne', 'verdant', 'reef'];
  const DIALS3 = [['02', 'verdant', 'Verdant', 460], ['03', 'atlas', 'Atlas', 440], ['04', 'meridian', 'Meridian', 520], ['10', 'reef', 'Reef', 640], ['08', 'laurel', 'Laurel', 440], ['06', 'regent', 'Regent', 1040], ['11', 'dawn', 'Dawn', 620]];
  const CH3 = [[0, .1], [.13, .3], [.33, .5], [.53, .67], [.7, .86], [.89, 1.01]];
  const jrInit = (r) => { const jr = $('#journey', r); if (!jr) return;
    const sel = (i) => { const [, id, name, price] = DIALS3[i]; $$('[data-dial]', jr).forEach((b) => b.setAttribute('aria-pressed', +b.dataset.dial === i)); $$('[data-dn],[data-dn2]', jr).forEach((x) => { x.textContent = name; }); $$('[data-dp],[data-dp2]', jr).forEach((x) => { x.textContent = jod(price); }); $('[data-dbuy]', jr).href = `#buy-${id}`; if (window.TempusScene) window.TempusScene.pick(i); };
    jr.addEventListener('click', (e) => { const d = e.target.closest('[data-dial]'); if (d) return sel(+d.dataset.dial); const c = e.target.closest('[data-ch]'); if (c) { const k = +c.dataset.ch, top = jr.getBoundingClientRect().top + scrollY, len = jr.offsetHeight - innerHeight; scrollTo({ top: top + len * (k ? (CH3[k][0] + Math.min(1, CH3[k][1])) / 2 : 0), behavior: RM.matches ? 'auto' : 'smooth' }); } });
    if (window.TempusScene) window.TempusScene.mount(jr); };
  const home = () => { const v = P('verdant');
    return `${lnav('Verdant', true, '<a href="#craft">Craft</a><a href="#compare">Compare</a><a class="btn btn--sm" href="#buy-verdant">Buy</a>')}
    <section class="jr dark" id="journey" data-sc="jr">
      <div class="jr__stage">
        <div class="jr__bg" aria-hidden="true">${['ATELIER', 'BENCH', 'NIGHT'].map((b) => `<i style="background-image:url(img/g/BG-${b}.webp)"></i>`).join('')}</div><div class="jr__words" aria-hidden="true">${['Verdant', 'Dial', 'Layers', 'Calibre', 'Yours', 'TEMPUS'].map((w) => `<b>${w}</b>`).join('')}</div>
        <div class="jr__hero" aria-hidden="true"><i></i></div>
        <img class="jr__fb" src="${CUT(v)}" alt="TEMPUS Verdant, green dial on a steel bracelet">
        <canvas class="jr__c" role="img" aria-label="A 3D TEMPUS Verdant that turns, opens and closes as you scroll"></canvas>
        <div class="jr__cl" data-cl aria-hidden="true"></div>
        <div class="jr__ch">
          <div class="c0"><p class="k">TEMPUS · Calibre T-01 · Amman</p><h1 class="sr">TEMPUS Verdant</h1><p class="big">A watch you can<br><em>walk around.</em></p><p class="k jr__hint">Scroll to enter</p></div>
          <div class="c1"><p class="k">01 · The dial</p><h2>Light lives<br><em>in the green.</em></h2><p>Sunray brushed by hand, then eight coats of lacquer. The hands you see are set to your time, right now.</p></div>
          <div class="c2"><p class="k">02 · Five layers</p><h2>Built in layers,<br><em>by one pair of hands.</em></h2><p>Crystal, hands, dial, case, calibre. Every Verdant is assembled by the same watchmaker, start to finish.</p></div>
          <div class="c3"><p class="k">03 · Calibre T-01</p><h2>Turn it over.<br><em>It is alive.</em></h2><p>An automatic movement wound by your wrist. 28 jewels, 72 hours of power, no battery. Ever.</p></div>
          <div class="c4"><p class="k">04 · Yours</p><h2>Choose <em>the dial.</em></h2><div class="jr__pick" role="group" aria-label="Choose a dial">${(window.TEMPUS_DIALS || DIALS3).map(([nn, id, name, price], i) => `<button type="button" data-dial="${i}" aria-pressed="${!i}" aria-label="${name}, ${price} JOD"><img src="img/T-PART-${nn}-3.webp" alt=""></button>`).join('')}</div><p class="jr__sel"><b data-dn>Verdant</b> <span data-dp>460 JOD</span></p></div>
          <div class="c5"><p class="k">TEMPUS <span data-dn2>Verdant</span></p><h2>Made to be<br><em>handed down.</em></h2><div class="cta"><a class="btn" href="#buy-verdant" data-dbuy>Buy · <span data-dp2>460 JOD</span></a><a class="lnk" href="#watches">All twelve watches</a></div></div>
        </div>
        <nav class="jr__nav" aria-label="Chapters">${['Start', 'Dial', 'Layers', 'Calibre', 'Yours', 'Buy'].map((t, i) => `<button type="button" data-ch="${i}" aria-label="${t}"><span>${t}</span></button>`).join('')}</nav>
      </div>
    </section>
    <section class="film dark" data-sc="film"><div class="film__pin"><div class="film__f"><picture><source media="(max-width: 734px)" srcset="img/T-HERO-01-9x16.webp"><img src="img/T-HERO-01-16x9.webp" alt="Verdant resting on dark water" loading="lazy"></picture>
</div></div><div class="film__c wrap rv"><h2 class="h1">Born in green.</h2><p class="intro">A colour that reads as black indoors, and turns to deep forest the moment it meets the sun.</p></div></section>
    <section class="sec hl"><div class="wrap sec__h rv" style="text-align:left;margin-bottom:40px"><h2 class="h1">Get the highlights.</h2></div>
      <div class="hl__track" data-hl>${HL.map(([s, t], i) => `<figure class="hl__c rv" style="--d:${i}"><img src="${s}" alt="" loading="lazy"><p>${t}</p></figure>`).join('')}</div>
      <div class="hl__nav"><div class="dots" data-dots>${HL.map((_, i) => `<button type="button" aria-label="Highlight ${i + 1}" aria-current="${!i}"></button>`).join('')}</div><div class="arrows"><button type="button" aria-label="Previous" data-prev>${I.l}</button><button type="button" aria-label="Next" data-next>${I.r}</button></div></div>
    </section>
    <section class="sec dark turn" data-sc="turn"><div class="wrap sec__h rv"><h2 class="h1">Turn it in your hand.</h2><p class="intro">Eight real photographs, one full turn. Scroll, or drag the watch.</p></div>
      <div class="turn__v" data-turn tabindex="0" role="slider" aria-label="Turn the watch" aria-valuemin="0" aria-valuemax="360" aria-valuenow="0">${[1, 2, 3, 4, 5, 6, 7, 8].map((k) => `<img src="img/T-PROD-02-${k}.webp" alt="${k === 1 ? 'Verdant from the front' : ''}" loading="lazy" draggable="false">`).join('')}
        <div class="turn__deg" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><circle class="a" cx="50" cy="50" r="46" pathLength="360"/></svg><span data-deg>0°</span></div></div>
      <div class="turn__ctl"><button type="button" aria-label="Turn left" data-tl>${I.l}</button><span>Drag to turn</span><button type="button" aria-label="Turn right" data-tr>${I.r}</button></div></section>
    <section class="sec sec--g card" data-sc="card"><div class="wrap"><div class="sec__h rv"><h2 class="h1">Built to be worn<br>for a lifetime.</h2></div><div class="bento">
      <div class="dk rv" data-tilt><p>Power reserve</p><div><span class="n" data-count="72">72<small>h</small></span><p>Take it off on Friday, <b>it is still running on Monday.</b><sup>1</sup></p></div></div>
      <div class="rv" style="--d:1" data-tilt><p>Jewels in the calibre</p><div><span class="n" data-count="28">28</span><p>Synthetic rubies where the metal would wear.</p></div></div>
      <div class="rv" style="--d:2" data-tilt><p>Water resistance</p><div><span class="n" data-count="100">100<small>m</small></span><p>Swim with it. <b>Screw down crown.</b><sup>2</sup></p></div></div>
      <div class="w3 img rv" data-tilt><img src="img/T-LIFE-04.webp" alt="Verdant on a marble table next to a coffee" loading="lazy"><p><b>316L steel, brushed and polished</b> by hand on every link of the bracelet.</p></div>
      <div class="w3 rv" style="--d:1" data-tilt><p>Tested before it leaves</p><div><span class="n" data-count="14">14<small>days</small></span><p>Six positions, three temperatures. <b>Within +4 seconds a day</b> or it goes back to the bench.</p></div></div>
    </div></div></section>
    <section class="sec card" data-sc="card"><div class="wrap"><div class="sec__h rv"><h2 class="h1">Change the band.<br>Change the watch.</h2><p class="intro">Every TEMPUS takes every band. Swap them yourself in seconds, no tools.</p></div>
      <div class="bands">${BANDS.slice(1).map(([t, x, s], i) => `<a class="rv" style="--d:${i}" href="#buy-verdant" data-tilt><img src="${s}" alt="" loading="lazy"><b>${t}</b><span>${x ? `+${x} JOD` : 'Included'}</span></a>`).join('')}</div></div></section>
    <section class="sec sec--g"><div class="wrap"><div class="sec__h rv"><h2 class="h1">Which TEMPUS is right for you?</h2></div>
      <div class="lu">${LU.map((id, i) => { const p = P(id); return `<div class="lu__c rv" style="--d:${i}"><div class="lu__im" data-tilt><img src="${CUT(p)}" alt="" loading="lazy"></div>${sw(p)}<span class="new">${p.badge}</span><h3>${p.name}</h3><p>${p.line}</p><p class="pr">From ${jod(p.price)}</p><div class="cta"><a class="btn" href="#buy-${p.id}">Buy</a><a class="lnk" href="#compare">Compare</a></div>
        <ul class="lu__sp"><li><b>${p.size}</b><span>${p.shape} case</span></li><li><b>${p.wr}</b><span>Water resistance</span></li><li><b>${p.pr}</b><span>Power reserve</span></li><li><b>${p.band}</b><span>Band as shown</span></li></ul></div>`; }).join('')}</div>
      <p class="rv" style="text-align:center;margin-top:48px"><a class="lnk" href="#compare">Compare all models</a> &nbsp; <a class="lnk" href="#watches">See all twelve</a></p></div></section>
    ${why()}`; };

  /* ---------- watches ---------- */
  const watches = (fam) => `<div class="st-bg"><div class="wrap"><div class="st-h"><h1>Watches. <span>Twelve references, each built by one watchmaker in Amman.</span></h1>
      <div class="seg" role="group" aria-label="Family">${['All', 'Classic', 'Sport', 'Or'].map((f) => `<button type="button" data-f="${f}" aria-pressed="${f === fam}">${f}</button>`).join('')}</div></div>
      <div class="grid" data-grid>${W.filter((p) => fam === 'All' || p.cat === fam).map(tile).join('')}</div></div></div>${why()}`;

  /* ---------- buy ---------- */
  const buy = (p) => { const sizes = SIZES(p), shots = [CUT(p), ...pics(p)];
    const bands = [[p.band, 0, ''], ...BANDS.slice(1).filter(([t]) => t !== p.band)];
    return `<div class="wrap"><div class="buy">
      <div class="buy__hd"><div><p class="new">${p.badge}</p><h1>Buy ${p.name}</h1></div><p>From ${jod(p.price)}</p></div>
      <div class="gal"><div class="gal__v"><div data-gal>${shots.map((s, i) => `<figure class="${i ? 'ph' : 'cut'}"><img src="${s}" alt="${i ? '' : `TEMPUS ${p.name}`}" ${i > 1 ? 'loading="lazy"' : ''}></figure>`).join('')}</div>
        <div class="arrows"><button type="button" aria-label="Previous photo" data-gp>${I.l}</button><button type="button" aria-label="Next photo" data-gn>${I.r}</button></div></div>
        <div class="dots" data-gd>${shots.map((_, i) => `<button type="button" aria-label="Photo ${i + 1}" aria-current="${!i}"></button>`).join('')}</div></div>
      <div class="cfg">
        <div class="step"><h2>Case size. <span>Which fits your wrist?</span></h2><div class="opts ${sizes.length > 1 ? 'opts--2' : ''}" data-size>${sizes.map((s, i) => `<button type="button" class="opt opt--c" aria-pressed="${i === sizes.length - 1}" data-v="${s}"><b>${s}</b><small>${i === sizes.length - 1 ? 'Fits most wrists over 16 cm' : 'For wrists under 16 cm'}</small></button>`).join('')}</div></div>
        <div class="step"><h2>Band. <span>Pick one, change it any time.</span></h2><div class="opts" data-band>${bands.map(([t, x, s], i) => `<button type="button" class="opt" aria-pressed="${!i}" data-v="${t}" data-x="${x}"><img src="${s || CUT(p)}" alt=""><span><b>${t}</b><small>${i ? 'Fitted to your wrist size' : 'As photographed'}</small></span><span class="p">${x ? `+${x} JOD` : 'Included'}</span></button>`).join('')}</div></div>
        <div class="step"><h2>Engraving. <span>Make it yours, free.</span></h2><div class="eng"><div class="eng__p"><img src="img/T-EXP-5.webp" alt="Preview of your engraving on the caseback"><span data-engp></span></div>
          <div class="field"><label for="eng">Your message</label><input id="eng" maxlength="18" autocomplete="off" spellcheck="false" placeholder=" "><small>Up to 18 letters. Engraved watches cannot be returned.</small></div></div></div>
        <div class="sum"><h3>Your new ${p.name}</h3><ul data-sum></ul><div class="tot"><span data-tot>${jod(p.price)}</span><small>VAT included</small></div><button type="button" class="btn btn--wide" data-add>Add to Bag</button>
          <div class="del">${I.box}<span><b>Delivery</b>Free in Amman, one to two working days. Outside Amman 3 JOD.</span></div></div>
      </div></div></div>
    <section class="sec sec--g"><div class="wrap"><div class="sec__h rv"><h2 class="h2">Tech specs</h2></div><dl class="specs rv">${[['Reference', `T-${n2(p.n)}`], ['Family', p.cat], ['Case', `${p.size}, ${p.shape.toLowerCase()}`], ['Material', p.mat], ['Crystal', 'Sapphire, anti reflective'], ['Water resistance', p.wr], ['Movement', p.mov], ['Power reserve', p.pr], ['Band as shown', p.band], ['Warranty', 'Two years']].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>
    <section class="sec"><div class="wrap box"><img class="rv" src="img/T-BOX-02.webp" alt="${p.name} in its green presentation box" loading="lazy"><div class="rv"><h2 class="h2">In the box.</h2><ul><li>TEMPUS ${p.name}</li><li>Leather presentation box</li><li>Warranty card with your number</li><li>Band tool and spare pins</li></ul></div></div></section>`; };
  const buyInit = (r, p) => { const st = { size: $('[data-size] [aria-pressed="true"]', r).dataset.v, band: p.band, x: 0, eng: '' };
    const upd = () => { const t = p.price + st.x; $('[data-tot]', r).textContent = jod(t);
      $('[data-sum]', r).innerHTML = [st.size, st.band, st.eng ? `Engraving: “${st.eng}”` : 'No engraving'].map((x) => `<li>${x}</li>`).join(''); $('[data-engp]', r).textContent = st.eng; };
    const pick = (box, f) => box.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $$('button', box).forEach((x) => x.setAttribute('aria-pressed', x === b)); f(b); upd(); });
    pick($('[data-size]', r), (b) => { st.size = b.dataset.v; });
    pick($('[data-band]', r), (b) => { st.band = b.dataset.v; st.x = +b.dataset.x; });
    $('#eng', r).addEventListener('input', (e) => { st.eng = e.target.value.trim(); upd(); });
    $('[data-add]', r).addEventListener('click', () => { const opt = `${st.size} · ${st.band}${st.eng ? ` · “${st.eng}”` : ''}`, ex = bag.find((b) => b.id === p.id && b.opt === opt);
      if (ex) ex.q = Math.min(5, ex.q + 1); else bag.push({ id: p.id, opt, price: p.price + st.x, q: 1 }); save(); fly($('.gal figure img', r), () => { location.hash = 'bag'; }); });
    slider($('[data-gal]', r), $$('[data-gd] button', r), $('[data-gp]', r), $('[data-gn]', r)); upd(); };

  /* ---------- compare ---------- */
  let cmpSel = ['nocturne', 'verdant', 'reef'];
  const ROWS = [['Family', 'cat'], ['Case', 'size'], ['Shape', 'shape'], ['Material', 'mat'], ['Water resistance', 'wr'], ['Movement', 'mov'], ['Power reserve', 'pr'], ['Band as shown', 'band']];
  const ccol = (p, i) => `<div class="cmp__c"><div class="sel"><label class="sr" for="c${i}">Model ${i + 1}</label><select id="c${i}" data-c="${i}">${W.map((w) => `<option value="${w.id}"${w.id === p.id ? ' selected' : ''}>${w.name}</option>`).join('')}</select></div>
      <div class="cmp__im lu__im"><img src="${CUT(p)}" alt="TEMPUS ${p.name}"></div>${sw(p)}<h2>${p.name}</h2><p class="pr">${jod(p.price)}</p><a class="btn btn--sm" href="#buy-${p.id}">Buy</a>
      <dl>${ROWS.map(([a, k]) => `<div><dt>${a}</dt><dd>${p[k]}</dd></div>`).join('')}</dl></div>`;
  const compare = () => `<div class="wrap"><div class="st-h" style="justify-content:center;text-align:center"><h1>Compare TEMPUS models.</h1></div><div class="cmp" data-cmp>${cmpSel.map((id, i) => ccol(P(id), i)).join('')}</div></div>`;

  /* ---------- bag ---------- */
  const bagView = () => { const tot = bag.reduce((a, b) => a + b.price * b.q, 0);
    if (!bag.length) return `<div class="bag"><h1>Your bag is empty.</h1><p>Find a watch you love, and it will wait for you here.</p><div class="cta"><a class="btn" href="#watches">Shop watches</a></div></div>`;
    return `<div class="bag"><h1>Your bag total is ${jod(tot)}.</h1><p>Free delivery in Amman. Engraving included.</p><div class="cta"><button type="button" class="btn" data-co>Check Out</button></div>
      <ul class="bag__l">${bag.map((b, i) => { const p = P(b.id); return `<li class="bag__i"><img src="${CUT(p)}" alt=""><div><h2>TEMPUS ${p.name}</h2><p>${b.opt}</p></div>
        <div class="r"><div class="sel"><label class="sr" for="q${i}">Quantity</label><select id="q${i}" data-q="${i}">${[1, 2, 3, 4, 5].map((n) => `<option${n === b.q ? ' selected' : ''}>${n}</option>`).join('')}</select></div><b>${jod(b.price * b.q)}</b><button type="button" class="rm" data-rm="${i}">Remove</button></div></li>`; }).join('')}</ul>
      <div class="bag__t"><div><span>Subtotal</span><span>${jod(tot)}</span></div><div><span>Delivery</span><span>Free</span></div><div class="g"><span>Total</span><span>${jod(tot)}</span></div><button type="button" class="btn btn--wide" data-co>Check Out</button></div></div>`; };

  /* ---------- sliders ---------- */
  function slider(track, dots, prev, next) { if (!track) return;
    const cards = [...track.children], at = () => { const x = track.scrollLeft; let k = 0, d = 1e9; cards.forEach((c, i) => { const e = Math.abs(c.offsetLeft - track.offsetLeft - x - (parseFloat(getComputedStyle(track).paddingLeft) || 0)); if (e < d) { d = e; k = i; } }); return k; };
    const go = (k) => { const c = cards[clamp(k, 0, cards.length - 1)]; track.scrollTo({ left: c.offsetLeft - track.offsetLeft - (parseFloat(getComputedStyle(track).paddingLeft) || 0), behavior: RM.matches ? 'auto' : 'smooth' }); };
    const sync = () => { const k = at(); dots.forEach((d, i) => d.setAttribute('aria-current', i === k)); if (prev) prev.disabled = track.scrollLeft < 4; if (next) next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 4; };
    let t; track.addEventListener('scroll', () => { cancelAnimationFrame(t); t = requestAnimationFrame(sync); }, { passive: true });
    dots.forEach((d, i) => d.addEventListener('click', () => go(i))); prev && prev.addEventListener('click', () => go(at() - 1)); next && next.addEventListener('click', () => go(at() + 1)); sync(); }

  /* ---------- 360 turn from eight photographs ---------- */
  function turnSet(v) { const im = v._im, a = (((v._scroll || 0) + (v._drag || 0)) % 360 + 360) % 360, f = a / 45, k = Math.floor(f) % 8, t = f - Math.floor(f);
    im.forEach((x, i) => { const o = i === k ? 1 : i === (k + 1) % 8 ? t : 0; x.style.opacity = o.toFixed(3); x.style.zIndex = i === (k + 1) % 8 ? 2 : 1; });
    v.style.setProperty('--tz', (Math.sin(t * Math.PI) * .015).toFixed(4)); v.setAttribute('aria-valuenow', Math.round(a)); v._deg.textContent = `${Math.round(a)}°`; v._arc.style.strokeDasharray = `${a.toFixed(1)} 360`; }
  function turnInit(v, el) { v._init = 1; v._im = $$('img', v); v._deg = $('[data-deg]', v); v._arc = $('.a', v); v._drag = 0; let x0 = null, d0 = 0;
    v.addEventListener('pointerdown', (e) => { x0 = e.clientX; d0 = v._drag; v.setPointerCapture(e.pointerId); v.classList.add('on'); });
    v.addEventListener('pointermove', (e) => { if (x0 === null) return; v._drag = d0 - (e.clientX - x0) * .6; turnSet(v); });
    const up = () => { x0 = null; v.classList.remove('on'); }; v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up);
    const step = (s) => { const go = v._drag + s, t0 = performance.now(), a0 = v._drag; const f = (t) => { const x = clamp((t - t0) / 500); v._drag = a0 + (go - a0) * (1 - Math.pow(1 - x, 3)); turnSet(v); if (x < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    $('[data-tl]', el).addEventListener('click', () => step(-45)); $('[data-tr]', el).addEventListener('click', () => step(45));
    v.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { step(-45); e.preventDefault(); } if (e.key === 'ArrowRight') { step(45); e.preventDefault(); } }); }

  /* ---------- 3D tilt that follows the pointer ---------- */
  const ptr = { x: 0, y: 0 }, FINE = matchMedia('(hover: hover) and (pointer: fine)');
  addEventListener('pointermove', (e) => { if (!FINE.matches || RM.matches) return; ptr.x = e.clientX / innerWidth - .5; ptr.y = e.clientY / innerHeight - .5;
    const t = e.target.closest && e.target.closest('[data-tilt]'); $$('[data-tilt].tl').forEach((x) => { if (x !== t) { x.classList.remove('tl'); x.style.removeProperty('--rx'); x.style.removeProperty('--ry'); } });
    if (t) { const r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height; t.classList.add('tl'); t.style.setProperty('--rx', ((.5 - py) * 9).toFixed(2) + 'deg'); t.style.setProperty('--ry', ((px - .5) * 11).toFixed(2) + 'deg'); t.style.setProperty('--gx', (px * 100).toFixed(1) + '%'); t.style.setProperty('--gy', (py * 100).toFixed(1) + '%'); }
    const h = $('[data-tilt-area] .w'); if (h) { h.style.setProperty('--hry', (ptr.x * 22).toFixed(2) + 'deg'); h.style.setProperty('--hpx', (ptr.y * -10).toFixed(2) + 'deg'); }
    ask(); }, { passive: true });

  /* ---------- the watch flies into the bag ---------- */
  function fly(img, done) { const bagI = $('.gn__ic a'); if (!img || !bagI || RM.matches) return done(); const a = img.getBoundingClientRect(), b = bagI.getBoundingClientRect(), c = img.cloneNode();
    Object.assign(c.style, { position: 'fixed', left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, objectFit: 'contain', zIndex: 90, pointerEvents: 'none', margin: 0 }); document.body.appendChild(c);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    c.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * .45}px, ${dy * .2 - 120}px) scale(.45) rotate(-12deg)`, opacity: 1, offset: .45 }, { transform: `translate(${dx}px, ${dy}px) scale(.04) rotate(-30deg)`, opacity: .4 }], { duration: 820, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => { c.remove(); bagI.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 360, easing: 'cubic-bezier(.2,1.6,.4,1)' }); setTimeout(done, 260); }; }

  /* ---------- scroll scenes ---------- */
  let scenes = [];
  const prog = (el) => { const r = el.getBoundingClientRect(), len = r.height - innerHeight; return len > 0 ? clamp(-r.top / len) : clamp((innerHeight - r.top) / (innerHeight + r.height)); };
  const SCN = {
    hero: (el) => { const r = el.getBoundingClientRect(), p = clamp(-r.top / r.height), w = $('.hero__img .w', el); w.style.setProperty('--hrx', (p * 28).toFixed(2) + 'deg'); w.style.setProperty('--gp', (p * 100 + (ptr.x || 0) * 20).toFixed(1)); w.style.setProperty('--hs', (1 - p * .12).toFixed(4)); w.style.setProperty('--hy', (p * 80).toFixed(1)); el.style.setProperty('--to', (1 - p * 1.6).toFixed(3)); },
    film: (el) => { const pin = $('.film__pin', el), r = el.getBoundingClientRect(), p = clamp(-r.top / (pin.offsetHeight * .9)); el.style.setProperty('--fp', sm(p).toFixed(4)); },
    ex: (el) => { const p = prog(el), e = sm(clamp((p - .1) / .22)) * (1 - sm(clamp((p - .86) / .1))), lo = clamp((p - .06) / .08) * (1 - clamp((p - .94) / .05)), k = p > .3 && p < .84 ? Math.min(4, Math.floor((p - .3) / .108)) : -1;
      el.style.setProperty('--e', e.toFixed(4)); el.style.setProperty('--lo', lo.toFixed(3)); el.style.setProperty('--wo', (1 - lo).toFixed(3)); el.style.setProperty('--ho', (1 - clamp((p - .12) / .1) + clamp((p - .9) / .08)).toFixed(3));
      $$('.ex__ly', el).forEach((x, i) => x.style.setProperty('--dim', ((k < 0 || i === k ? 1 : .28) * (i === 0 ? .6 : 1)).toFixed(2))); $$('.ex__cap li', el).forEach((x, i) => x.classList.toggle('on', i === k)); },
    turn: (el) => { const v = $('[data-turn]', el); if (!v._init) turnInit(v, el); const p = prog(el); v._scroll = p * 360 * 1.4; turnSet(v); },
    jr: (el) => { if (window.TempusScene) window.TempusScene.setP(prog(el)); },
    card: (el) => { const r = el.getBoundingClientRect(), p = sm(clamp(1 - r.top / innerHeight)); el.style.setProperty('--cs', (.92 + p * .08).toFixed(4)); el.style.setProperty('--cr', ((1 - p) * 48).toFixed(1) + 'px'); },
    mv: (el) => { const p = prog(el), i = $('.mv__img', el); i.style.setProperty('--mx', ((1 - sm(clamp(p / .5))) * 62).toFixed(2) + 'deg'); i.style.setProperty('--mr', (-30 + p * 60).toFixed(2)); i.style.setProperty('--ms', (.88 + sm(clamp(p / .6)) * .14).toFixed(4)); }
  };
  const flow = () => $$('[data-hl]', main).forEach((t) => { const c = t.getBoundingClientRect().left + t.clientWidth / 2; $$('.hl__c', t).forEach((x) => { const r = x.getBoundingClientRect(), d = clamp(((r.left + r.width / 2) - c) / t.clientWidth, -1, 1); x.style.setProperty('--fy', (d * -14).toFixed(2) + 'deg'); x.style.setProperty('--fs', (1 - Math.abs(d) * .06).toFixed(4)); }); });
  let raf = 0; const run = () => { raf = 0; scenes.forEach((s) => SCN[s.dataset.sc](s)); flow(); $('#ring').style.setProperty('--sp', clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4)); $('#ring').classList.toggle('on', scrollY > 600); const under = (y) => $$('.dark', main).some((d) => { const r = d.getBoundingClientRect(); return r.top <= y && r.bottom > y; }); const l = $('.ln', ln); if (l) l.classList.toggle('on-dark', under(l.getBoundingClientRect().bottom + 1)); $('#gn').classList.toggle('on-dark', document.body.classList.contains('has-ln')); };
  const ask = () => { if (!raf) raf = requestAnimationFrame(run); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);

  /* reveal and count up */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target); $$('[data-count]', e.target).forEach(countUp); }), { rootMargin: '0px 0px -12% 0px' });
  function countUp(el) { if (RM.matches || el._d) return; el._d = 1; const to = +el.dataset.count, sm2 = el.querySelector('small'), suf = sm2 ? sm2.outerHTML : '', t0 = performance.now();
    const f = (t) => { const x = clamp((t - t0) / 1200), v = Math.round(to * (1 - Math.pow(1 - x, 3))); el.innerHTML = v + suf; if (x < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }

  /* ---------- router ---------- */
  const main = $('#main'), ln = $('#ln');
  const route = () => { const h = decodeURIComponent(location.hash.slice(1)); let html, init = null, cur = h, title = 'TEMPUS';
    if (h.startsWith('buy-') && P(h.slice(4))) { const p = P(h.slice(4)); html = buy(p); init = (r) => buyInit(r, p); title = `Buy ${p.name} · TEMPUS`; cur = p.id === 'verdant' ? 'buy-verdant' : 'watches'; }
    else if (h.startsWith('watches')) { const fam = h.split('-')[1] || 'All'; html = watches(['Classic', 'Sport', 'Or'].includes(fam) ? fam : 'All'); title = 'Watches · TEMPUS'; cur = 'watches';
      init = (r) => $('.seg', r).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $$('.seg button', r).forEach((x) => x.setAttribute('aria-pressed', x === b)); const g = $('[data-grid]', r); g.innerHTML = W.filter((p) => b.dataset.f === 'All' || p.cat === b.dataset.f).map(tile).join(''); $$('.rv', g).forEach((x) => io.observe(x)); }); }
    else if (h === 'compare') { html = compare(); title = 'Compare · TEMPUS';
      init = (r) => r.addEventListener('change', (e) => { const s = e.target.closest('[data-c]'); if (!s) return; const i = +s.dataset.c; cmpSel[i] = s.value; const col = $$('.cmp__c', r)[i]; col.outerHTML = ccol(P(s.value), i); $(`#c${i}`, r).focus(); }); }
    else if (h === 'bag') { html = bagView(); title = 'Bag · TEMPUS';
      init = (r) => { r.addEventListener('change', (e) => { const s = e.target.closest('[data-q]'); if (!s) return; bag[+s.dataset.q].q = +s.value; save(); route(); });
        r.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('data-rm')) { bag.splice(+b.dataset.rm, 1); save(); route(); } else if (b.hasAttribute('data-co')) sheet('This is a demo store.', 'TEMPUS is a design by OVLU. No payment is taken and no order is placed.'); }); }; }
    else { html = home(); cur = h === 'craft' ? 'craft' : ''; }
    const homePage = !init && h !== 'compare';
    if (window.TempusScene) window.TempusScene.unmount(); ln.innerHTML = ''; main.innerHTML = html; document.title = title; split(main);
    if (homePage) { const l = $('.ln', main); ln.appendChild(l); }
    $$('[data-nav]').forEach((a) => (a.dataset.nav === cur ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    document.body.classList.toggle('load', homePage); document.body.classList.toggle('has-ln', homePage);
    if (init) init(main); jrInit(main);
    $$('.rv, .split', main).forEach((x) => io.observe(x)); scenes = $$('[data-sc]', main);
    $$('[data-hl]', main).forEach((t) => slider(t, $$('[data-dots] button', main), $('[data-prev]', main), $('[data-next]', main)));
    if (h === 'craft') requestAnimationFrame(() => { const c = $('#journey'); scrollTo(0, c.getBoundingClientRect().top + scrollY + (c.offsetHeight - innerHeight) * .41); }); else scrollTo(0, 0);
    run(); count(); };
  /* headlines arrive word by word, from soft focus to sharp */
  function split(root) { $$('h1.h1, h2.h1, h2.h2, .st-h h1, .bag h1', root).forEach((h) => { if (h.closest('.hero')) return; let i = 0;
    [...h.childNodes].forEach((n) => { if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach((w) => { if (!w) return; if (/^\s+$/.test(w)) f.append(w); else { const s = document.createElement('span'); s.className = 'wd'; s.style.setProperty('--i', i++); s.textContent = w; f.append(s); } }); n.replaceWith(f); } else if (n.nodeType === 1 && n.tagName !== 'BR') { n.classList.add('wd'); n.style.setProperty('--i', i++); } }); h.classList.add('split'); }); }

  /* page changes open like a watch iris from where you tapped */
  const tap = { x: innerWidth / 2, y: innerHeight / 2 };
  addEventListener('click', (e) => { if (e.target.closest('a[href^="#"]')) { tap.x = e.clientX; tap.y = e.clientY; } }, true);
  let first = true;
  const go = () => { const ok = !first && !RM.matches; first = false;
    if (ok && document.startViewTransition) { const t = document.startViewTransition(route); t.ready.then(() => { const r = Math.hypot(Math.max(tap.x, innerWidth - tap.x), Math.max(tap.y, innerHeight - tap.y));
        document.documentElement.animate({ clipPath: [`circle(0px at ${tap.x}px ${tap.y}px)`, `circle(${r}px at ${tap.x}px ${tap.y}px)`] }, { duration: 820, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
        document.documentElement.animate({ transform: ['none', 'scale(.94)'], filter: ['none', 'brightness(.5)'] }, { duration: 820, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-old(root)' }); }).catch(() => {}); return; }
    route(); if (ok) main.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.16,1,.3,1)' }); };

  /* scroll ring: a small bezel that fills as you read, tap to go back up */
  document.body.insertAdjacentHTML('beforeend', `<button type="button" class="ring" id="ring" aria-label="Back to top"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18"/><circle class="a" cx="22" cy="22" r="18" pathLength="100"/>${Array.from({ length: 12 }, (_, i) => `<line x1="22" y1="5.5" x2="22" y2="${i % 3 ? 7 : 8.5}" transform="rotate(${i * 30} 22 22)"/>`).join('')}<line class="h" x1="22" y1="22" x2="22" y2="10"/></svg></button>`);
  $('#ring').addEventListener('click', () => scrollTo({ top: 0, behavior: RM.matches ? 'auto' : 'smooth' }));

  /* first visit: the hand sweeps once, then the page opens */
  const intro = () => { let seen = false; try { seen = sessionStorage.getItem('tempus-intro'); sessionStorage.setItem('tempus-intro', 1); } catch (e) { /* private mode */ }
    if (seen || RM.matches || location.hash.slice(1)) return; document.body.insertAdjacentHTML('beforeend', `<div class="boot" id="intro" aria-hidden="true"><div class="boot__d">${MARK}<i></i></div><b>TEMPUS</b></div>`);
    const el = $('#intro'); setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 1000); }, 1350); };

  addEventListener('hashchange', go); intro(); go();
})();
