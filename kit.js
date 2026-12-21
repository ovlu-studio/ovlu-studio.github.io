/* OVLU site kit: wraps a concept demo (demos.js) with a cinematic video hero, a try-it intro,
   a scroll manifesto and a floating nav. mountSite(scroller, demo, config). */
(function () {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  /* "*word*" marks accent words; "|" breaks a line */
  function headline(src, d0) {
    let i = 0;
    let on = false;
    return src.split('|').map((line) => line.trim().split(/\s+/).map((w) => {
      if (w.startsWith('*')) { on = true; w = w.slice(1); }
      const em = on; if (w.endsWith('*')) { on = false; w = w.slice(0, -1); }
      const t = esc(w), dl = (d0 + i++ * 0.08).toFixed(2);
      return `<span class="w" style="--d:${dl}s">${em ? `<em>${t}</em>` : t}</span>`;
    }).join(' ')).join('<br>');
  }

  window.mountSite = function (scroller, d, c) {
    const tone = c.tone === 'light'
      ? { hbg: '#f4f2ee', hfg: '#111111', glass: 'rgb(255 255 255 / .55)', line: 'rgb(0 0 0 / .1)', tsh: 'none', tshb: 'none', scrim: 'linear-gradient(180deg, rgb(255 255 255 / .35), rgb(255 255 255 / 0) 30%, rgb(255 255 255 / 0) 60%, rgb(255 255 255 / .55))' }
      : { hbg: '#050505', hfg: '#ffffff', glass: 'rgb(255 255 255 / .08)', line: 'rgb(255 255 255 / .16)' };
    const v = Object.assign({}, tone, c.vars || {});
    const vars = Object.entries(v).map(([k, x]) => `--${k}:${x}`).join(';');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const media = c.video
      ? `<img src="${c.poster}" alt="" aria-hidden="true"><video muted playsinline loop preload="auto" poster="${c.poster}" aria-hidden="true"><source src="${c.video}" type="video/mp4"></video>`
      : '';
    const hero = `<section class="kh${c.video ? '' : ' kh--type'}" style="${vars};--pos:${c.pos || '50% 50%'};--posm:${c.posm || c.pos || '50% 50%'}" aria-label="${esc(d.name)}">
      <div class="kh__media">${media}</div><div class="kh__grain"></div>
      <header class="kh__top">
        <a class="kh__logo kin" style="--d:.05s" href="#top" aria-label="${esc(d.name)} home">${d.logo}<span>${esc(c.brand || d.name)}</span></a>
        <nav class="kh__nav kin" style="--d:.12s" aria-label="Primary">${c.nav.map(([l, h]) => `<a href="${h}">${esc(l)}</a>`).join('')}</nav>
        <a class="kb kb--solid kb--sm kh__cta kin" style="--d:.18s" href="#k-end">${esc(c.cta)}<i>${arrow}</i></a>
      </header>
      <div class="kh__main">
        <span class="kh__badge kin" style="--d:.25s"><b>${esc(c.badge[0])}</b>${esc(c.badge[1])}</span>
        <h1>${headline(c.h1, .35)}</h1>
        <p class="kh__lede kin" style="--d:.7s">${esc(c.lede)}</p>
        <div class="kh__acts kin" style="--d:.82s"><a class="kb kb--solid" href="#k-end">${esc(c.cta)}<i>${arrow}</i></a><a class="kb kb--glass" href="#k-try">${esc(c.try || 'Try it')}</a></div>
      </div>
      <footer class="kh__stats kin" style="--d:.95s">${c.stats.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</footer>
    </section>`;
    const tryBlock = `<div class="kt" id="k-try"><p>${esc(c.tryEye || 'Try it')}</p><h2>${esc(c.tryTitle || d.line)}</h2>${c.tryNote ? `<span>${esc(c.tryNote)}</span>` : ''}</div>`;
    const words = c.manifesto.split(/\s+/).map((w) => `<span>${esc(w)} </span>`).join('');
    const mani = `<section class="km" aria-label="About ${esc(d.name)}"><p>${esc(c.maniEye || 'Why us')}</p><h2>${words}</h2></section>`;

    scroller.innerHTML = `<div class="dm dm-${d.id} ks" id="top" style="--bg:${d.v.bg};--fg:${d.v.fg};--ac:${d.v.ac};--mu:${d.v.mu};--df:${d.v.df};--bf:${d.v.bf || 'var(--body)'};--acfg:${c.acfg || '#fff'}">${hero}${d.html()}</div>`;
    scroller.scrollTop = 0;
    const root = scroller.firstElementChild;
    const first = root.querySelector('.dm-nav');
    if (first) first.insertAdjacentHTML('afterend', tryBlock);
    const more = root.querySelector('.dm-sec'); if (more && !more.id) more.id = 'k-more';
    root.querySelectorAll(':scope > section:not(.kh) h1').forEach((h) => { h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '2'); });
    const ft = root.querySelector('.dm-foot');
    if (ft) { ft.id = 'k-end'; ft.insertAdjacentHTML('beforebegin', mani); const word = d.name.split(' ')[0]; ft.insertAdjacentHTML('beforeend', `<div class="dm-giant" aria-hidden="true" style="--n:${word.length}">${word}</div>`); }
    root.insertAdjacentHTML('beforeend', `<div class="kf" aria-hidden="true"><b>${d.logo}${esc(c.brand || d.name)}</b><a href="#k-end" tabindex="-1">${esc(c.cta)}</a></div>`);

    /* brand opening transition, then the hero entrance */
    let delay = 60;
    if (!reduce) {
      root.insertAdjacentHTML('beforeend', `<div class="dm-intro tr-${d.id}" aria-hidden="true">${d.logo}<b>${d.name}</b></div>`);
      const intro = root.lastElementChild;
      intro.addEventListener('animationend', (e) => { if (e.target === intro) intro.remove(); });
      setTimeout(() => intro.remove(), 2600);
      delay = 1250;
    }
    setTimeout(() => root.classList.add('ks--in'), delay);

    /* hero video: fade in once it has data, pause when off screen */
    const vid = root.querySelector('.kh video'), heroEl = root.querySelector('.kh');
    if (vid) {
      vid.addEventListener('loadeddata', () => vid.classList.add('on'));
      if (vid.readyState >= 2) vid.classList.add('on');
      if (!reduce) {
        vid.play().catch(() => {});
        new IntersectionObserver(([e]) => { if (e.isIntersecting) vid.play().catch(() => {}); else vid.pause(); }, { root: scroller }).observe(heroEl);
      }
    }

    /* manifesto fill + floating nav */
    const spans = [...root.querySelectorAll('.km h2 span')], kf = root.querySelector('.kf');
    const onScroll = () => {
      const vh = scroller.clientHeight;
      kf.classList.toggle('on', scroller.scrollTop > heroEl.offsetHeight * .85);
      if (!spans.length || reduce) return;
      const r = spans[0].parentNode.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .45)));
      const n = p * spans.length;
      spans.forEach((s, i) => s.style.setProperty('--f', `${18 + 82 * Math.min(1, Math.max(0, n - i))}%`));
    };
    scroller.addEventListener('scroll', onScroll, { passive: true }); onScroll();

    root.addEventListener('click', (e) => { const a = e.target.closest('a[href="#"]'); if (a) e.preventDefault(); });
    const stop = d.init ? d.init(root, scroller) : null;
    return () => { scroller.removeEventListener('scroll', onScroll); if (stop) { try { stop(); } catch (e) {} } };
  };
})();
