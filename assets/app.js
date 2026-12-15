/* ============================================================
   Portfolio · lógica
   - Vistas por perfil: ?view=product | graphic | pm (sin parámetro = todo)
   - Idioma: ?lang=es | en (si falta, usa el del navegador)
   - Caso de estudio: #p/<slug>
   No hace falta tocar este archivo para cambiar textos: van en data.js
   ============================================================ */
(() => {
  'use strict';

  const D = window.PORTFOLIO;
  const VIEWS = ['all', 'product', 'graphic', 'pm'];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canVT = typeof document.startViewTransition === 'function' && !reduced;
  const state = { view: 'all', filter: 'all', limit: 3, lang: 'es', open: null, openedByPush: false };
  const bySlug = Object.fromEntries(D.projects.map((p) => [p.slug, p]));

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const t = (o) => (o == null ? '' : typeof o === 'string' ? o : (o[state.lang] ?? o.es ?? ''));
  const ui = (path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), D.ui);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const view = () => D.views[state.view];
  const pick = (obj, v = state.view) => (obj ? (obj[v] ?? obj.all) : undefined); // valor por vista con respaldo en "all"

  const BADGES = {
    live: { cls: 'badge-live', label: { es: 'En vivo', en: 'Live' } },
    course: { cls: '', label: { es: 'Proyecto de formación · Coderhouse', en: 'Course project · Coderhouse' } },
    bootcamp: { cls: 'badge-bootcamp', label: { es: 'Bootcamp', en: 'Bootcamp' } },
    concept: { cls: '', label: { es: 'Proyecto conceptual', en: 'Concept project' } }
  };
  const ICONS = {
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750"/>',
    eye: '<path d="M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    heart: '<path d="M19 14c1.490-1.460 3-3.210 3-5.500A5.500 5.500 0 0 0 16.500 3c-1.760 0-3 .500-4.500 2-1.500-1.500-2.740-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4.050 3 5.500l7 7z"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
    swap: '<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
    down: '<path d="m3 7 6 6 4-4 8 8"/><path d="M21 10v7h-7"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.010M4 12h.010M4 18h.010"/>',
    note: '<path d="M4 4h16v12l-4 4H4z"/><path d="M16 20v-4h4M8 9h8M8 13h5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.010"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    spark: '<path d="M12 3c.600 5.200 3.800 8.400 9 9-5.200.600-8.400 3.800-9 9-.600-5.200-3.800-8.400-9-9 5.200-.600 8.400-3.800 9-9z"/>'
  };
  const icon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ICONS.spark}</svg>`;
  const EXP_COLORS = ['#A98AF0', '#FFB38F', '#D3F36B', '#171A36', '#C9D6F5'];
  const ICON_ARROW = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  /* ---------------- URL ---------------- */
  function readURL() {
    const q = new URLSearchParams(location.search);
    const v = q.get('view');
    state.view = VIEWS.includes(v) ? v : 'all';
    const l = q.get('lang');
    if (l === 'es' || l === 'en') state.lang = l;
    else {
      let saved = null;
      try { saved = localStorage.getItem('cfg-lang'); } catch (e) { /* sin storage */ }
      state.lang = saved || ((navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en');
    }
  }
  function viewURL(withHash = '') {
    const q = new URLSearchParams();
    if (state.view !== 'all') q.set('view', state.view);
    q.set('lang', state.lang);
    return `${location.pathname}?${q.toString()}${withHash}`;
  }
  function syncURL() {
    history.replaceState(history.state, '', viewURL(state.open ? `#p/${state.open}` : ''));
  }

  /* ---------------- transiciones ---------------- */
  // si una transición se interrumpe por otra (clics rápidos), no es un error
  function quiet(vt) {
    if (vt) { vt.ready.catch(() => {}); vt.finished.catch(() => {}); }
    return vt;
  }
  function transition(fn) {
    if (canVT) return quiet(document.startViewTransition(fn));
    fn();
    return null;
  }

  /* ---------------- render ---------------- */
  function renderI18n() {
    document.documentElement.lang = state.lang === 'es' ? 'es-AR' : 'en';
    $$('[data-i18n]').forEach((el) => {
      const v = ui(el.dataset.i18n);
      if (v && typeof v === 'object') el.innerHTML = t(v);
    });
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));
    $('.js-back-label').textContent = t(D.ui.back);
    $('.js-prev').setAttribute('aria-label', t(D.ui.prev));
    $('.js-next').setAttribute('aria-label', t(D.ui.next));
    $('.js-close').setAttribute('aria-label', t(D.ui.close));
    $('.js-top').setAttribute('aria-label', t(D.ui.toTop));
  }

  function renderHero() {
    const v = view();
    document.body.dataset.view = state.view;
    document.title = `${D.person.name} · ${t(v.role)}`;
    $('.js-role').textContent = t(v.role);
    $('.js-h1').innerHTML = t(v.h1);
    $('.js-lede').textContent = t(v.lede);

    const isHome = state.view === 'all';
    document.body.classList.toggle('is-home', isHome);
    // home: foto + años de experiencia
    const st = D.views.all.stats[0];
    $('.js-sticker').innerHTML = `<b>${esc(st.n)}</b><span>${esc(t(st.l))}</span>`;
    // perfiles: tarjeta con proyectos y habilidades del perfil
    $('.js-profile').innerHTML = isHome ? '' : `
      <p class="profile-kicker">${esc(t(D.ui.profileTitle))}</p>
      <p class="profile-role">${esc(t(v.label))}</p>
      <p class="profile-sub">${esc(t(D.ui.profileProjects))}</p>
      <ol class="profile-list">${v.order.slice(0, 4).map((slug) => `<li><a href="${viewURL(`#p/${slug}`)}" class="js-open" data-slug="${slug}"><span>${esc(t(bySlug[slug].title))}</span>${ICON_ARROW}</a></li>`).join('')}</ol>
      <ul class="profile-skills">${t(v.skills).slice(0, 6).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;

    // selector de perfil
    $('.js-lens').innerHTML = VIEWS.filter((k) => k !== 'all').map((k) => {
      const n = D.views[k].order.length;
      const on = k === state.view;
      return `<button type="button" class="pf-card" data-v="${k}" aria-pressed="${on}">
        <span class="pc-dot" aria-hidden="true"></span>
        <b>${esc(t(D.views[k].label))}</b>
        <span class="pc-blurb">${esc(t(D.views[k].blurb))}</span>
        <span class="pc-foot"><span>${esc(ui('projectsCount')[state.lang](n))}</span><span aria-hidden="true">→</span></span>
      </button>`;
    }).join('');


    // CV según vista e idioma
    const cv = D.cvs[v.cv];
    $$('.js-cv').forEach((a) => { a.href = cv[state.lang]; });
    $('.js-cv-es').href = cv.es;
    $('.js-cv-en').href = cv.en;
  }

  function cardHTML(p, featured) {
    const badge = p.badge ? `<span class="badge ${BADGES[p.badge].cls}">${esc(t(BADGES[p.badge].label))}</span>` : '';
    const kind = [t(p.kind), t(p.year)].filter(Boolean).join(' · ');
    const tags = (t(p.tags) || []).slice(0, featured ? 4 : 3).map((x) => `<li>${esc(x)}</li>`).join('');
    return `<a class="card${featured ? ' is-featured' : ''}" href="${viewURL(`#p/${p.slug}`)}" data-slug="${p.slug}" style="view-transition-name: card-${p.slug}">
      <div class="card-media" style="--tint:${p.tint || 'var(--cream)'}">${badge}<img src="${p.cover}" alt="" width="808" height="632" loading="lazy"></div>
      <div class="card-body">
        <p class="card-kind">${esc(kind)}</p>
        <h3 class="card-title">${esc(t(p.title))}</h3>
        <p class="card-sum">${esc(t(p.summary))}</p>
        <div class="card-foot"><ul class="tags">${tags}</ul><span class="go" aria-hidden="true">${ICON_ARROW}</span></div>
      </div></a>`;
  }

  function renderFilter() {
    if (state.view !== 'all') { state.filter = 'all'; $('.js-filter').innerHTML = ''; return; }
    const items = [['all', { es: 'Todos', en: 'All' }], ['product', D.views.product.label], ['graphic', D.views.graphic.label], ['pm', D.views.pm.label]];
    $('.js-filter').innerHTML = items.map(([k, label]) => `<button type="button" class="chip-btn" data-f="${k}" aria-pressed="${k === state.filter}">${esc(t(label))}</button>`).join('');
  }

  function renderGrid() {
    renderFilter();
    const full = state.filter === 'all' ? view().order : D.views[state.filter].order;
    const onHome = state.view === 'all';
    const order = onHome ? full.slice(0, state.limit) : full;
    const restOdd = (order.length - 1) % 2 === 1;
    $('.js-grid').innerHTML = order.map((slug, i) => cardHTML(bySlug[slug], i === 0 || (restOdd && i === order.length - 1))).join('');
    $('.js-count').textContent = ui('projectsCount')[state.lang](full.length);
    const total = D.views.all.order.length;
    const more = onHome && full.length > order.length;
    const loadMore = { es: 'Cargar más', en: 'Load more' };
    $('.js-see-all').innerHTML = more
      ? `<button type="button" class="btn btn-ghost js-more">${esc(t(loadMore))} <span class="n">${full.length - order.length}</span></button>`
      : (onHome ? '' : `<button type="button" class="btn btn-ghost js-all">${esc(ui('seeAll')[state.lang](total))}</button>`);
  }

  function renderProcess() {
    const v = view();
    $('.js-process-title').innerHTML = t(D.ui.processTitle);
    $('.js-steps').innerHTML = v.process.map((s) => `<li class="step"><h3>${esc(t(s.t))}</h3><p>${esc(t(s.d))}</p></li>`).join('');
    const T = D.testimonial;
    const L = T.letter;
    const letter = L ? `<button type="button" class="letter-toggle js-letter" aria-expanded="false" aria-controls="letter-full">${esc(t(D.ui.readLetter))}</button>
      <div class="letter" id="letter-full" hidden>
        <p class="letter-date">${esc(t(L.date))}</p>
        ${t(L.body).map((x) => `<p>${esc(x)}</p>`).join('')}
        <p class="letter-sign">${esc(t(L.sign))}</p>
        ${t(L.note) ? `<p class="letter-note">${esc(t(L.note))}</p>` : ''}
      </div>` : '';
    $('.js-testimonial').innerHTML = `<blockquote>${esc(t(pick(T.quote)))}</blockquote>
      <figcaption><b>${esc(T.author)}</b> · ${esc(t(T.role))}<span>${esc(t(T.note))}</span></figcaption>${letter}`;
  }

  function renderAbout() {
    const v = view();
    $('.js-about-title').innerHTML = t(D.ui.aboutTitle);
    $('.js-about').innerHTML = t(v.about).map((p) => `<p>${esc(p)}</p>`).join('');
    $('.js-skills').innerHTML = t(v.skills).map((s) => `<li>${esc(s)}</li>`).join('');
    $('.js-langs').textContent = t(D.ui.languages);
    const tools = D.tools.map((x) => `<span>${esc(x)}</span>`).join('');
    $('.js-tools').innerHTML = tools + tools.replace(/<span>/g, '<span aria-hidden="true">');
  }

  function initials(name) {
    return name.split(/\s+/).filter((w) => /^[\wÁÉÍÓÚÑ0-9]/i.test(w)).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  }

  function renderExperience() {
    const v = state.view;
    $('.js-exp').innerHTML = D.experience.map((e, idx) => {
      const key = v !== 'all' && e.views.includes(v);
      const dim = v !== 'all' && !key;
      return `<li class="exp${key ? ' is-key' : ''}${dim ? ' is-dim' : ''}">
        <span class="exp-av" aria-hidden="true" style="background:${EXP_COLORS[idx % EXP_COLORS.length]};color:${EXP_COLORS[idx % EXP_COLORS.length] === '#171A36' ? '#fff' : 'var(--ink)'}">${esc(initials(e.company))}</span>
        <div>
          <h3 class="exp-title">${esc(t(pick(e.title, v)))}</h3>
          <p class="exp-meta"><strong>${esc(e.company)}</strong><span>${esc(t(e.dates))}</span>${key ? `<span class="exp-key">${esc(t(D.ui.relevant))}</span>` : ''}</p>
        </div>
        <p class="exp-text">${esc(t(pick(e.text, v)))}</p>
      </li>`;
    }).join('');
    $('.js-edu').innerHTML = D.education.map((e) => {
      const dim = v !== 'all' && !e.views.includes(v);
      return `<li${dim ? ' class="is-dim"' : ''}><b>${esc(t(e.t))}</b><span>${esc(t(e.s))} · ${esc(e.y)}</span><em class="edu-status">${icon('check')}${esc(t(D.ui.finished))}</em></li>`;
    }).join('');
  }

  function renderContact() {
    const P = D.person;
    const subject = state.lang === 'es' ? 'Contacto desde tu portfolio' : 'Hello from your portfolio';
    $('.js-mail').href = `mailto:${P.email}?subject=${encodeURIComponent(subject)}`;
    $('.js-linkedin').href = P.linkedin;
    const bh = $('.js-behance'); if (bh) bh.href = P.behance;
  }

  function renderAll() {
    renderI18n();
    renderHero();
    renderGrid();
    renderProcess();
    renderAbout();
    renderExperience();
    renderContact();
    if (state.open) renderCase(bySlug[state.open]);
  }

  /* ---------------- caso de estudio ---------------- */
  const caseEl = $('#case');
  let lastFocus = null;

  function sectionHTML(s, i) {
    let body = '';
    if (s.p) body += t(s.p).map((x) => `<p>${x}</p>`).join('');
    if (s.list) body += `<ul class="case-list">${t(s.list).map((x) => `<li>${x}</li>`).join('')}</ul>`;
    if (s.callout) body += `<p class="callout">${t(s.callout)}</p>`;
    if (s.quote) body += `<p class="case-quote">${t(s.quote)}</p>`;
    return `<section class="case-sec reveal"><h2><span class="num">${String(i + 1).padStart(2, '0')}</span>${esc(t(s.h))}</h2><div class="case-content">${body}</div></section>`;
  }

  function galleryHTML(g, i) {
    const cap = `<figcaption>${esc(t(g.cap))}</figcaption>`;
    const dim = g.w && g.h ? ` width="${g.w}" height="${g.h}"` : '';
    const img = `<img src="${g.src}" alt="${esc(t(g.cap))}"${dim} loading="lazy" decoding="async">`;
    if (g.kind === 'phone') return `<figure class="g g-phone"><div class="phone-panel"><div class="phone">${img}</div></div>${cap}</figure>`;
    if (g.kind === 'page') {
      return `<figure class="g g-page is-wide"><div class="frame"><div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span></span></div>${img}</div>${cap}</figure>`;
    }
    const kind = g.kind === 'tall' ? 'shot' : g.kind;
    const wide = g.wide || (kind === 'shot' && i === 0) ? ' is-wide' : '';
    return `<figure class="g g-${kind}${wide}"><div class="frame">${img}</div>${cap}</figure>`;
  }

  function neighbors(slug) {
    let order = view().order;
    if (!order.includes(slug)) order = D.views.all.order;
    const i = order.indexOf(slug);
    return { prev: order[(i - 1 + order.length) % order.length], next: order[(i + 1) % order.length] };
  }

  function renderCase(p) {
    const badge = p.badge ? `<span class="badge ${BADGES[p.badge].cls}">${esc(t(BADGES[p.badge].label))}</span>` : '';
    const kind = [t(p.kind), p.client, t(p.year)].filter(Boolean).join(' · ');
    const metaItems = [['role', p.meta.role], ['team', p.meta.team], ['clients', p.meta.clients], ['toolsMeta', p.meta.tools]].filter((m) => m[1]);
    const meta = metaItems.map(([k, val]) => `<div><dt>${esc(t(D.ui[k]))}</dt><dd>${esc(t(val))}</dd></div>`).join('');
    const nums = (p.numbers || []).map((n) => `<li><span class="metric-ic">${icon(n.i)}</span><span class="metric-txt"><b>${esc(n.n)}</b><span>${esc(t(n.l))}</span></span></li>`).join('');
    const links = (p.links || []).map((l) => `<a class="btn ${l.type === 'live' ? 'btn-lime' : 'btn-ghost'}" href="${l.href}" target="_blank" rel="noopener">${esc(t(D.ui[l.type]))} ↗</a>`).join('');
    const { next } = neighbors(p.slug);
    const np = bySlug[next];

    $('.js-case').innerHTML = `<div class="wrap">
      <header class="case-hero">
        <p class="case-kind">${badge}<span>${esc(kind)}</span></p>
        <h1 class="case-title" id="case-title">${esc(t(p.title))}</h1>
        <p class="case-sum">${esc(t(p.summary))}</p>
        <dl class="case-meta">${meta}</dl>
        ${nums ? `<ul class="case-numbers" style="--n:${p.numbers.length}">${nums}</ul>` : ''}
        ${p.note ? `<p class="case-note">${esc(t(p.note))}</p>` : ''}
      </header>
      <div class="case-sections">${p.sections.map(sectionHTML).join('')}</div>
      ${p.gallery && p.gallery.length ? `<section class="case-gallery"><h2>${esc(t(D.ui.gallery))}</h2><div class="gal is-stack">${p.gallery.map(galleryHTML).join('')}</div></section>` : ''}
      ${links ? `<div class="case-links">${links}</div>` : ''}
      <button type="button" class="next-card js-next-card" data-slug="${next}">
        <span><small>${esc(t(D.ui.nextProject))}</small><strong>${esc(t(np.title))}</strong></span>
        <span class="go" aria-hidden="true">${ICON_ARROW}</span>
      </button>
    </div>`;
    $('.js-bar-title').textContent = t(p.title);
    observeReveal($$('.reveal', caseEl));
    // lo que ya está a la vista aparece de entrada (evita una pantalla vacía al cambiar de proyecto)
    $$('.reveal', caseEl).forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-in'); });
  }

  function openCase(slug, { push = true, fromImg = null, instant = false } = {}) {
    const p = bySlug[slug];
    if (!p) return;
    const wasOpen = !!state.open;
    if (!wasOpen) lastFocus = document.activeElement;
    const show = () => {
      state.open = slug;
      renderCase(p);
      caseEl.hidden = false;
      caseEl.scrollTop = 0;
      document.body.classList.add('is-locked');
      if (fromImg) fromImg.style.viewTransitionName = '';
      updateProgress();
    };
    if (push) {
      history.pushState({ case: slug }, '', viewURL(`#p/${slug}`));
      if (!wasOpen) state.openedByPush = true;
    }
    if (instant) {
      show();
    } else if (wasOpen) {
      swapCase(slug);
    } else {
      transition(show);
    }
    setTimeout(() => $('.js-close').focus({ preventScroll: true }), 30);
  }

  function hideCase() {
    const slug = state.open;
    if (!slug) return;
    const cardImg = $(`.card[data-slug="${slug}"] .card-media img`);
    const cover = $('.js-case-cover');
    const done = () => {
      caseEl.hidden = true;
      state.open = null;
      state.openedByPush = false;
      document.body.classList.remove('is-locked');
      if (cover) cover.style.viewTransitionName = '';
      if (cardImg) cardImg.style.viewTransitionName = 'case-cover';
    };
    if (canVT && cover && cardImg && isInViewport(cardImg)) {
      cover.style.viewTransitionName = 'case-cover';
      quiet(document.startViewTransition(done)).finished.finally(() => { cardImg.style.viewTransitionName = ''; }).catch(() => {});
    } else {
      transition(done);
      if (cardImg) cardImg.style.viewTransitionName = '';
    }
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }

  function closeCase() {
    if (!state.open) return;
    if (state.openedByPush) { history.back(); return; } // popstate se encarga
    history.replaceState(null, '', viewURL());
    hideCase();
  }

  function isInViewport(el) {
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight;
  }

  function slugFromHash() {
    const m = location.hash.match(/^#p\/([\w-]+)/);
    return m && bySlug[m[1]] ? m[1] : null;
  }

  function updateProgress() {
    const max = caseEl.scrollHeight - caseEl.clientHeight;
    const r = max > 0 ? caseEl.scrollTop / max : 0;
    $('.js-progress').style.transform = `scaleX(${r})`;
    caseEl.classList.toggle('is-scrolled', caseEl.scrollTop > 260);
  }

  /* ---------------- acciones ---------------- */
  function setView(v) {
    if (!VIEWS.includes(v) || v === state.view) return;
    transition(() => {
      state.view = v;
      state.filter = 'all';
      state.limit = 3;
      renderHero();
      renderGrid();
      renderProcess();
      renderAbout();
      renderExperience();
      syncURL();
    });
  }

  function setLang(l) {
    if (l === state.lang) return;
    try { localStorage.setItem('cfg-lang', l); } catch (e) { /* sin storage */ }
    transition(() => { state.lang = l; renderAll(); syncURL(); });
  }

  let toastTimer;
  function toast(msg) {
    const el = $('.js-toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
  }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e2) { /* nada */ }
      ta.remove();
    }
    toast(msg);
  }

  function bind() {
    document.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip-btn');
      if (chip) { state.filter = chip.dataset.f; state.limit = 3; transition(() => renderGrid()); return; }

      const more = e.target.closest('.js-more');
      if (more) { state.limit += 4; renderGrid(); return; }

      const lens = e.target.closest('.lens-btn, .pf-card');
      if (lens) { setView(lens.dataset.v === state.view ? 'all' : lens.dataset.v); return; }

      const all = e.target.closest('.js-all');
      if (all) { setView('all'); return; }

      const langBtn = e.target.closest('.lang button');
      if (langBtn) { setLang(langBtn.dataset.lang); return; }

      const card = e.target.closest('.card');
      if (card && !(e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) {
        e.preventDefault();
        openCase(card.dataset.slug, { fromImg: card.querySelector('.card-media img') });
        return;
      }

      const menuBtn = e.target.closest('.js-menu');
      if (menuBtn) {
        const open = !document.body.classList.contains('menu-open');
        document.body.classList.toggle('menu-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        return;
      }
      if (document.body.classList.contains('menu-open') && (e.target.closest('.nav a') || !e.target.closest('.site-header'))) {
        document.body.classList.remove('menu-open');
        $('.js-menu').setAttribute('aria-expanded', 'false');
      }
      const openLink = e.target.closest('.js-open');
      if (openLink) { e.preventDefault(); openCase(openLink.dataset.slug); return; }
      if (e.target.closest('.js-home') || e.target.closest('.brand')) {
        e.preventDefault();
        if (state.view !== 'all') setView('all');
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        return;
      }
      if (e.target.closest('.js-top')) { window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); return; }

      if (e.target.closest('.js-next-card')) {
        const slug = e.target.closest('.js-next-card').dataset.slug;
        goTo(slug);
        return;
      }
      if (e.target.closest('.js-close')) { closeCase(); return; }
      if (e.target.closest('.js-prev')) { goTo(neighbors(state.open).prev); return; }
      if (e.target.closest('.js-next')) { goTo(neighbors(state.open).next); return; }

      const letterBtn = e.target.closest('.js-letter');
      if (letterBtn) {
        const box = document.getElementById('letter-full');
        const open = box.hidden;
        box.hidden = !open;
        letterBtn.setAttribute('aria-expanded', String(open));
        letterBtn.textContent = t(open ? D.ui.hideLetter : D.ui.readLetter);
        return;
      }
      if (e.target.closest('.js-copy-mail')) { copy(D.person.email, t(D.ui.emailCopied)); }
    });

    window.addEventListener('popstate', () => {
      const slug = slugFromHash();
      if (slug) openCase(slug, { push: false });
      else hideCase();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { document.body.classList.remove('menu-open'); $('.js-menu').setAttribute('aria-expanded', 'false'); $('.js-menu').focus(); }
      if (!state.open) return;
      if (e.key === 'Escape') closeCase();
      if (e.key === 'ArrowRight' && !e.target.closest('.scroller, .frame')) goTo(neighbors(state.open).next);
      if (e.key === 'ArrowLeft' && !e.target.closest('.scroller, .frame')) goTo(neighbors(state.open).prev);
    });
    // mantener el foco dentro del caso abierto
    document.addEventListener('focusin', (e) => {
      if (state.open && !caseEl.contains(e.target)) $('.js-close').focus();
    });
    caseEl.addEventListener('scroll', updateProgress, { passive: true });
  }

  // cambio de proyecto dentro del caso: sin transición de página (no deja ver la Home de fondo ni una pantalla vacía)
  function swapCase(slug) {
    state.open = slug;
    caseEl.scrollTop = 0;
    renderCase(bySlug[slug]);
    caseEl.scrollTop = 0;
    updateProgress();
    const w = $('.js-case > .wrap');
    if (w && !reduced) { w.classList.toggle('swap-in', false); void w.offsetWidth; w.classList.toggle('swap-in', true); }
  }

  function goTo(slug) {
    if (!slug) return;
    history.replaceState({ case: slug }, '', viewURL(`#p/${slug}`));
    swapCase(slug);
  }

  /* ---------------- detalles interactivos ---------------- */
  let revealObs;
  function observeReveal(els) {
    if (reduced || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
    if (!revealObs) {
      revealObs = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); revealObs.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    els.forEach((el) => revealObs.observe(el));
  }

  function setupScrollSpy() {
    const links = $$('.nav a');
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          if (en.target.id === 'top' && state.view !== 'all') return;
          links.forEach((a) => a.classList.remove('is-active'));
          const a = map.get(en.target.id);
          if (a) a.classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['top', 'work', 'about', 'experience', 'contact'].forEach((id) => { const s = document.getElementById(id); if (s) obs.observe(s); });
  }

  function setupCursor() {
    if (reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const c = document.createElement('div');
    c.className = 'cursor';
    c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    let x = 0, y = 0, raf = 0;
    document.addEventListener('pointermove', (e) => {
      x = e.clientX; y = e.clientY;
      const over = !state.open && e.target.closest('.card');
      if (over) c.textContent = t(D.ui.seeCase);
      c.classList.toggle('on', !!over);
      if (!raf) raf = requestAnimationFrame(() => { c.style.transform = `translate(${x}px, ${y}px)`; raf = 0; });
    });
  }

  function setupParallax() {
    const art = $('.hero-art');
    if (!art || reduced) return;
    art.addEventListener('pointermove', (e) => {
      const r = art.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5;
      const dy = (e.clientY - r.top) / r.height - 0.5;
      $$('.stack-inner', art).forEach((el, i) => {
        const d = (i + 1) * 6;
        el.style.transform = `translate(${dx * d}px, ${dy * d}px) scale(1.04)`;
      });
    });
    art.addEventListener('pointerleave', () => $$('.stack-inner', art).forEach((el) => { el.style.transform = ''; }));
  }

  /* ---------------- inicio ---------------- */
  readURL();
  const initial = slugFromHash();
  bind();
  renderAll();
  if (initial) openCase(initial, { push: false, instant: true });
  syncURL();
  observeReveal($$('.reveal'));
  setupScrollSpy();
  setupCursor();
  // botón flotante para volver arriba
  const topBtn = $('.js-top');
  const onScroll = () => { topBtn.hidden = window.scrollY < 700; };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
