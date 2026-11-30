/* =========================================================
   APP — router por hash, vistas, búsqueda, idioma y spoilers
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const main = $('#main');
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('mt-' + k)) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem('mt-' + k, JSON.stringify(v)); } catch {} } };

  let lang = store.get('lang', (navigator.language || 'es').startsWith('es') ? 'es' : 'en');
  let spoilers = store.get('spoilers', false);
  const U = () => MT.ui[lang];
  const L = o => o == null ? '' : typeof o === 'string' ? o : (o[lang] ?? o.es ?? '');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // índices
  const byId = (arr) => Object.fromEntries(arr.map(x => [x.id, x]));
  const C = byId(MT.characters), P = byId(MT.places), N = byId(MT.nations), RC = byId(MT.races), E = byId(MT.events), ER = byId(MT.eras), CT = byId(MT.continents);
  const charLink = id => C[id] ? `#/character/${id}` : '#/characters';
  const placeName = id => P[id] ? L(P[id].n) : CT[id] ? L(CT[id].n) : '—';
  const placeHref = id => P[id] ? `#/place/${id}` : CT[id] ? `#/map?c=${id}` : '#/map';
  const spWrap = (flag, html, tag = 'div', cls = '') => flag
    ? `<${tag} class="spoiler ${cls}" data-sp="${esc(U().spoilerTag)}"><div class="sp-c">${html}</div></${tag}>` : html;
  const mini = c => `<span class="mini">${Art.portrait(c)}</span>`;
  const rankName = i => L(MT.ranks[i]);
  const evArt = (e, ratio) => { const art = Art.eventArt(e, P[e.loc]?.type, ratio), img = e.img || P[e.loc]?.img; return img ? Art.photo(img, art) : art; };
  const eventsOf = cid => MT.events.filter(e => e.who.includes(cid));

  /* ---------- Navegación ---------- */
  const NAV = ['map', 'characters', 'family', 'timeline', 'events', 'rankings', 'nations', 'cosmos', 'magic', 'swords'];
  function renderNav() {
    $('#mainnav').innerHTML = NAV.map(k => `<a href="#/${k}" data-k="${k}">${Art.icon(k)}<span>${U().nav[k]}</span></a>`).join('');
    markNav();
  }
  function markNav() {
    const seg = (location.hash.split('/')[1] || '').split('?')[0];
    const map = { character: 'characters', place: 'map', event: 'events' };
    $$('#mainnav a').forEach(a => a.classList.toggle('on', a.dataset.k === (map[seg] || seg)));
  }
  function applyChrome() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(el => el.textContent = U()[el.dataset.i18n]);
    $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
    $('#searchInput').placeholder = U().searchPh;
    document.body.classList.toggle('show-spoilers', spoilers);
    $('#spoilerBtn').setAttribute('aria-pressed', spoilers);
    $('#spoilerLbl').textContent = spoilers ? U().spoilersOn : U().spoilersOff;
    $('#spoilerBtn').title = spoilers ? U().spoilersOn : U().spoilersOff;
    renderNav();
  }

  /* ---------- Vistas ---------- */
  const page = (eyebrow, title, lead, body) => `<section class="page"><header class="page-head"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1>${lead ? `<p>${lead}</p>` : ''}</div></header>${body}</section>`;

  function viewHome() {
    const u = U();
    const pt = { map: ['mountain', 'm'], characters: ['night', 'c'], family: ['capital', 'f'], timeline: ['myth', 't'], events: ['war', 'e'], rankings: ['catastrophe', 'r'], nations: ['capital', 'n'], cosmos: ['myth', 'k'], magic: ['school', 'g'], swords: ['war', 's'] };
    const sym = { characters: 'star', rankings: 'swords', cosmos: 'circle', magic: 'flame', timeline: 'candle', events: 'eye', nations: 'crown', map: 'path' };
    return `<section class="hero"><div class="hero-art">${Art.hero()}</div>
      <div class="hero-inner"><div class="eyebrow">${u.heroEyebrow}</div><h1>${u.heroTitle}</h1><p class="lead">${u.heroLead}</p>
      <div class="cta"><a class="btn" href="#/map">${Art.icon('map')} ${u.ctaMap}</a><a class="btn ghost" href="#/characters">${u.ctaChars}</a></div>
      <div class="stats">${[[MT.characters.length, u.statChars], [MT.places.length, u.statPlaces], [MT.events.length, u.statEvents], [MT.nations.length, u.statNations]].map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join('')}</div></div></section>
      <section class="page"><h2 class="sec">${u.portalsTitle}</h2><div class="portals">
      ${NAV.map(k => `<a class="portal frame" href="#/${k}"><div class="pa">${Art.scene(pt[k][0], pt[k][1])}</div>
        <div class="pb"><h3>${u.nav[k]}</h3><p>${u.portals[k]}</p></div></a>`).join('')}
      </div>
      <h2 class="sec">${u.featured}</h2>
      <div class="grid">${MT.characters.filter(c => ['rudeus', 'roxy', 'eris', 'sylphiette', 'ruijerd', 'orsted'].includes(c.id)).map(charCard).join('')}</div>
      </section>`;
  }

  function charCard(c) {
    const inner = `<div class="art">${Art.portrait(c)}<span class="badge tag">${c.tier}</span></div>
      <div class="body"><h3>${esc(c.n)}</h3><div class="sub">${L(RC[c.race]?.n)} · ${L(c.role)}</div></div>`;
    return c.sp ? `<a class="card frame spoiler" data-sp="${esc(U().spoilerTag)}" href="#/character/${c.id}"><div class="sp-c">${inner}</div></a>`
      : `<a class="card frame" href="#/character/${c.id}">${inner}</a>`;
  }

  let charFilter = { race: 'all', group: 'all', q: '' };
  function viewCharacters() {
    const u = U();
    const races = [...new Set(MT.characters.map(c => c.race))];
    const groups = Object.keys(MT.groups);
    const body = `<div class="toolbar">
        <input class="filter-input" id="cq" placeholder="${u.filterPh}" value="${esc(charFilter.q)}" aria-label="${u.filterPh}">
        <button class="chip ${charFilter.race === 'all' && charFilter.group === 'all' ? 'on' : ''}" data-f="all">${u.all}</button>
        ${races.map(r => `<button class="chip ${charFilter.race === r ? 'on' : ''}" data-race="${r}"><span class="dot" style="background:${RC[r].col}"></span>${L(RC[r].n)}</button>`).join('')}
      </div>
      <div class="toolbar">${groups.map(g => `<button class="chip ${charFilter.group === g ? 'on' : ''}" data-group="${g}">${L(MT.groups[g])}</button>`).join('')}</div>
      <div class="grid" id="cgrid"></div>`;
    return page(u.nav.characters, u.charsTitle, u.charsLead, body);
  }
  function fillCharGrid() {
    const q = charFilter.q.toLowerCase();
    const list = MT.characters.filter(c => (charFilter.race === 'all' || c.race === charFilter.race) && (charFilter.group === 'all' || c.group.includes(charFilter.group)) && (!q || (c.n + L(c.alias) + L(c.role)).toLowerCase().includes(q)));
    $('#cgrid').innerHTML = list.length ? list.map(charCard).join('') : `<p class="empty">${U().noResults}</p>`;
  }
  function bindCharacters() {
    fillCharGrid();
    $('#cq').addEventListener('input', e => { charFilter.q = e.target.value; fillCharGrid(); });
    $$('.toolbar .chip').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.f) charFilter = { ...charFilter, race: 'all', group: 'all' };
      if (b.dataset.race) charFilter.race = charFilter.race === b.dataset.race ? 'all' : b.dataset.race;
      if (b.dataset.group) charFilter.group = charFilter.group === b.dataset.group ? 'all' : b.dataset.group;
      route();
    }));
  }

  function viewCharacter(idc) {
    const c = C[idc]; if (!c) return viewNotFound();
    const u = U();
    const steps = i => `<div class="rank-steps">${MT.ranks.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>`;
    const facts = [
      [u.race, `<a href="#/race/${c.race}">${L(RC[c.race]?.n)}</a>`],
      [u.origin, c.from ? `<a href="${placeHref(c.from)}">${placeName(c.from)}</a>` : '—'],
      [u.affiliation, c.nation ? `<a href="#/nations">${L(N[c.nation]?.n)}</a>` : '—'],
      [u.role, L(c.role)],
      c.magic ? [u.magicRank, `${rankName(c.magic[0])} · ${u.elems[c.magic[1]] || ''}${steps(c.magic[0])}`] : null,
      c.sword ? [u.swordRank, `${rankName(c.sword[1])} · ${u.styles[c.sword[0]]}${steps(c.sword[1])}`] : null,
      [u.tier, `${c.tier} · ${u.tierNames[c.tier]}`],
      [u.power, `<div class="meter"><div class="bar"><i style="width:${c.pw}%"></i></div><b>${c.pw}</b></div>`]
    ].filter(Boolean);
    const rels = c.rel.filter(([r]) => C[r]).map(([r, l]) => spWrap(C[r].sp, `<a class="rel" href="#/character/${r}">${mini(C[r])}<span><b>${esc(C[r].n)}</b><small>${L(l)}</small></span></a>`)).join('');
    const evs = eventsOf(c.id);
    const content = `<div class="crumbs"><a href="#/">${u.nav.home}</a>›<a href="#/characters">${u.nav.characters}</a>›<span>${esc(c.n)}</span></div>
      <div class="detail"><div class="portrait frame">${Art.portrait(c)}${c.mal ? `<a class="credit" href="https://myanimelist.net/character/${c.mal}" target="_blank" rel="noopener">${u.imgCredit} · MyAnimeList ↗</a>` : ''}</div>
      <div><div class="eyebrow">${L(RC[c.race]?.n)} · ${c.group.map(g => L(MT.groups[g])).join(' · ')}</div>
        <h1>${esc(c.n)}</h1><p class="alias">${L(c.alias)}</p>${MT.family.people.some(p => p.c === c.id) ? `<p><a class="btn ghost small" href="#/family?f=${c.id}">${Art.icon('family')} ${u.inTree}</a></p>` : ''}
        <div class="parch sheet"><dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
        <div class="parch sheet"><h3>${u.bioT}</h3><div class="bio"><p>${L(c.bio)}</p></div></div>
        ${loreBlock(c)}
        ${rels ? `<h2 class="sec">${u.relations}</h2><div class="rel-list">${rels}</div>` : ''}
        ${evs.length ? `<h2 class="sec">${u.appearsIn}</h2><div class="ev-list">${evs.map(evCard).join('')}</div>` : ''}
      </div></div>`;
    return `<section class="page">${spWrap(c.sp, content)}</section>`;
  }

  function loreBlock(c) {
    const u = U(), lo = MT.charLore && MT.charLore[c.id];
    if (!lo) return '';
    const li = arr => `<ul class="lore-list">${arr.map(x => `<li>${L(x)}</li>`).join('')}</ul>`;
    return `<div class="lore-grid">
      ${lo.p ? `<div class="parch sheet lore"><h3>${u.personalityT}</h3><p>${L(lo.p)}</p></div>` : ''}
      ${lo.a ? `<div class="parch sheet lore"><h3>${u.abilitiesT}</h3>${li(lo.a)}</div>` : ''}
      ${lo.s ? spWrap(lo.ssp, `<div class="parch sheet lore"><h3>${u.storyT}</h3><p>${L(lo.s)}</p></div>`) : ''}
      ${lo.t ? `<div class="parch sheet lore"><h3>${u.triviaT}</h3>${li(lo.t)}</div>` : ''}</div>`;
  }

  /* --- Razas --- */
  function viewRace(rid) {
    const r = RC[rid]; if (!r) return viewNotFound();
    const u = U(), lo = (MT.raceLore || {})[rid] || {};
    const members = MT.characters.filter(c => c.race === rid);
    const pic = lo.img ? Art.photo(lo.img, Art.emblem('star', r.col, Art.hash(rid))) : Art.emblem('star', r.col, Art.hash(rid));
    const li = arr => `<ul class="lore-list">${arr.map(x => `<li>${L(x)}</li>`).join('')}</ul>`;
    const homes = (lo.home || []).map(h => `<a href="${placeHref(h)}">${placeName(h)}</a>`).join(' · ');
    const others = MT.races.filter(x => x.id !== rid).map(x => `<a class="chip" href="#/race/${x.id}"><span class="dot" style="background:${x.col}"></span>${L(x.n)}</a>`).join('');
    const content = `<div class="crumbs"><a href="#/">${u.nav.home}</a>›<a href="#/nations">${u.nav.nations}</a>›<span>${L(r.n)}</span></div>
      <div class="race-head frame" style="--c:${r.col}"><div class="rh-img">${pic}</div>
        <div class="rh-txt"><div class="eyebrow">${u.racesT}</div><h1>${L(r.n)}</h1><p>${L(r.d)}</p>
          <dl class="facts"><div><dt>${u.lifespan}</dt><dd>${L(r.life)}</dd></div>${homes ? `<div><dt>${u.raceHome}</dt><dd>${homes}</dd></div>` : ''}${lo.lang ? `<div><dt>${u.raceLang}</dt><dd>${L(lo.lang)}</dd></div>` : ''}<div><dt>${u.raceMembers}</dt><dd>${members.length}</dd></div></dl></div></div>
      <div class="lore-grid" style="margin-top:1.2rem">
        ${lo.look ? `<div class="parch sheet lore"><h3>${u.raceLook}</h3><p>${L(lo.look)}</p></div>` : ''}
        ${lo.traits ? `<div class="parch sheet lore"><h3>${u.raceTraits}</h3>${li(lo.traits)}</div>` : ''}
        ${lo.history ? `<div class="parch sheet lore wide"><h3>${u.raceHistory}</h3><p>${L(lo.history)}</p></div>` : ''}
        ${lo.culture ? `<div class="parch sheet lore"><h3>${u.raceCulture}</h3><p>${L(lo.culture)}</p></div>` : ''}
        ${lo.sub ? `<div class="parch sheet lore"><h3>${u.raceSub}</h3><ul class="lore-list">${lo.sub.map(x => `<li><b>${L(x.n)}</b> — ${L(x.d)}</li>`).join('')}</ul></div>` : ''}
      </div>
      ${members.length ? `<h2 class="sec">${u.raceMembers}</h2><div class="grid">${members.map(charCard).join('')}</div>` : ''}
      <h2 class="sec">${u.otherRaces}</h2><div class="toolbar">${others}</div>`;
    return `<section class="page">${content}</section>`;
  }

  /* --- Mapa --- */
  let mapState = { c: 'all', sel: null, s: 1, x: 0, y: 0 };
  function viewMap(params) {
    const u = U();
    if (params.get('c')) mapState.c = params.get('c');
    if (params.get('p')) mapState.sel = params.get('p');
    const body = `<div class="map-wrap"><div class="map-stage parch" id="stage">${Art.worldMap(MT.continents)}
        <div class="map-controls"><button id="zin" aria-label="Zoom +">+</button><button id="zout" aria-label="Zoom −">−</button><button id="zreset" aria-label="Reset">⟲</button></div>
        <div class="map-legend">${[{ id: 'all', n: { es: u.allPlaces, en: u.allPlaces } }, ...MT.continents].map(c => `<button class="chip ${mapState.c === c.id ? 'on' : ''}" data-c="${c.id}">${L(c.n)}</button>`).join('')}</div></div>
      <aside class="side-panel parch" id="side"></aside></div>
      <p class="note">${u.mapNote}</p>
      <h2 class="sec">${u.placesIn} ${mapState.c === 'all' ? u.allPlaces : L(CT[mapState.c].n)}</h2>
      <div class="place-grid">${MT.places.filter(p => mapState.c === 'all' || p.c === mapState.c).map(placeCard).join('')}</div>`;
    return page(u.nav.map, u.mapTitle, u.mapLead, body);
  }
  function placeCard(p) {
    return spWrap(p.sp, `<a class="place card frame" href="#/place/${p.id}"><div class="art">${Art.placeArt(p)}</div>
      <div class="body"><h3>${L(p.n)}</h3><div class="sub">${U().places[p.type]} · ${p.c ? L(CT[p.c].n) : '—'}</div></div></a>`);
  }
  function sidePanel(pid) {
    const u = U(), p = P[pid], side = $('#side'); if (!side) return;
    if (!p) {
      const c = CT[mapState.c];
      const sc = c && Art.scene({ demon: 'ruin', milis: 'forest', central: 'village', begaritt: 'desert', heaven: 'sky' }[c.id], c.id);
      side.innerHTML = c ? `<div class="sp-art">${c.img ? Art.photo(c.img, sc) : sc}</div><div class="sp-body"><div class="eyebrow">${u.continent}</div><h3>${L(c.n)}</h3><p>${L(c.d)}</p></div>`
        : `<div class="sp-art">${Art.scene('mountain', 'side')}</div><div class="sp-body"><h3>${u.mapTitle}</h3><p>${MT.continents.map(c => `<a href="#/map?c=${c.id}">${L(c.n)}</a>`).join(' · ')}</p></div>`;
      return;
    }
    const people = MT.characters.filter(c => c.from === p.id);
    side.innerHTML = spWrap(p.sp, `<div class="sp-art">${Art.placeArt(p)}</div><div class="sp-body"><div class="eyebrow">${u.places[p.type]} · ${p.c ? L(CT[p.c].n) : ''}</div><h3>${L(p.n)}</h3><p>${L(p.d)}</p>
      ${people.length ? `<div class="avatars">${people.map(c => `<a href="#/character/${c.id}" title="${esc(c.n)}">${Art.portrait(c)}</a>`).join('')}</div>` : ''}
      <p><a href="#/place/${p.id}">${u.seeMore} →</a></p></div>`);
  }
  function bindMap() {
    const svg = $('#worldsvg'), view = $('#mapview'), stage = $('#stage');
    $$('[data-i18n-cont]', svg).forEach(t => t.textContent = L(CT[t.dataset.i18nCont].n).toUpperCase());
    const pins = $('#pins');
    pins.innerHTML = MT.places.map(p => `<g class="pin ${mapState.c !== 'all' && p.c !== mapState.c ? 'dim' : ''} ${mapState.sel === p.id ? 'sel' : ''}" data-p="${p.id}" tabindex="0" role="button" aria-label="${esc(L(p.n))}">
      <circle cx="${p.x}" cy="${p.y}" r="22" fill="#d4ac55" opacity=".3"/>
      <circle class="p" cx="${p.x}" cy="${p.y}" r="9" fill="${p.type === 'capital' ? '#8d2b2b' : p.type === 'dungeon' ? '#3a2550' : '#2a1d12'}" stroke="#f3d78f" stroke-width="2"/>
      <text x="${p.x + 15}" y="${p.y + 5}">${esc(L(p.n))}</text></g>`).join('');
    const apply = () => view.setAttribute('transform', `translate(${mapState.x} ${mapState.y}) scale(${mapState.s})`);
    const MW = Art.MAP.w, MH = Art.MAP.h;
    const zoom = (f, cx = MW / 2, cy = MH / 2) => { const ns = Math.min(5, Math.max(1, mapState.s * f)); mapState.x = cx - (cx - mapState.x) * (ns / mapState.s); mapState.y = cy - (cy - mapState.y) * (ns / mapState.s); mapState.s = ns; clamp(); apply(); };
    const clamp = () => { const s = mapState.s; mapState.x = Math.min(0, Math.max(MW - MW * s, mapState.x)); mapState.y = Math.min(0, Math.max(MH - MH * s, mapState.y)); };
    const toSvg = (e) => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * MW, (e.clientY - r.top) / r.height * MH]; };
    apply();
    $('#zin').onclick = () => zoom(1.4); $('#zout').onclick = () => zoom(1 / 1.4); $('#zreset').onclick = () => { mapState.s = 1; mapState.x = 0; mapState.y = 0; apply(); };
    stage.addEventListener('wheel', e => { e.preventDefault(); const [x, y] = toSvg(e); zoom(e.deltaY < 0 ? 1.2 : 1 / 1.2, x, y); }, { passive: false });
    let drag = null, moved = false;
    svg.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, ox: mapState.x, oy: mapState.y }; moved = false; });
    window.onpointermove = e => { if (!drag) return; const r = svg.getBoundingClientRect(), k = MW / r.width; const dx = (e.clientX - drag.x) * k, dy = (e.clientY - drag.y) * k; if (Math.abs(dx) + Math.abs(dy) > 4) { moved = true; stage.classList.add('drag'); } mapState.x = drag.ox + dx; mapState.y = drag.oy + dy; clamp(); apply(); };
    window.onpointerup = () => { drag = null; stage.classList.remove('drag'); };
    const select = id => { mapState.sel = id; $$('.pin', pins).forEach(g => g.classList.toggle('sel', g.dataset.p === id)); sidePanel(id); };
    $$('.pin', pins).forEach(g => {
      g.addEventListener('click', () => { if (!moved) select(g.dataset.p); });
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(g.dataset.p); } });
    });
    $$('.cont', svg).forEach(g => g.addEventListener('click', e => { if (moved || e.target.closest('.pin')) return; mapState.c = g.dataset.c; mapState.sel = null; location.hash = `#/map?c=${g.dataset.c}`; }));
    $$('.map-legend .chip').forEach(b => b.onclick = () => { mapState.c = b.dataset.c; mapState.sel = null; location.hash = b.dataset.c === 'all' ? '#/map' : `#/map?c=${b.dataset.c}`; });
    sidePanel(mapState.sel);
  }

  function viewPlace(pid) {
    const p = P[pid]; if (!p) return viewNotFound();
    const u = U();
    const people = MT.characters.filter(c => c.from === p.id || (p.nation && c.nation === p.nation && N[p.nation]?.cap === p.id));
    const evs = MT.events.filter(e => e.loc === p.id);
    const content = `<div class="crumbs"><a href="#/">${u.nav.home}</a>›<a href="#/map">${u.nav.map}</a>›${p.c ? `<a href="#/map?c=${p.c}">${L(CT[p.c].n)}</a>›` : ''}<span>${L(p.n)}</span></div>
      <div class="frame" style="overflow:hidden;aspect-ratio:21/8">${Art.placeArt(p, '21/8')}</div>
      <div class="two" style="margin-top:1.4rem"><div><div class="eyebrow">${u.places[p.type]}</div><h1 style="font:700 clamp(2rem,4vw,3rem)/1.05 var(--f-title);color:var(--gold-2);margin:.2rem 0 1rem">${L(p.n)}</h1>
        <div class="parch sheet"><div class="bio"><p>${L(p.d)}</p></div></div></div>
        <div class="parch sheet"><dl class="facts"><div><dt>${u.continent}</dt><dd>${p.c ? `<a href="#/map?c=${p.c}">${L(CT[p.c].n)}</a>` : '—'}</dd></div>
          <div><dt>${u.nation}</dt><dd>${p.nation ? `<a href="#/nations">${L(N[p.nation].n)}</a>` : '—'}</dd></div><div><dt>${u.type}</dt><dd>${u.places[p.type]}</dd></div></dl>
          <p style="margin-top:1rem"><a href="#/map?p=${p.id}${p.c ? '&c=' + p.c : ''}">${Art.icon('map').replace('<svg', '<svg style="width:18px;display:inline;vertical-align:-3px;stroke:currentColor;fill:none;stroke-width:1.8"')} ${u.ctaMap}</a></p></div></div>
      ${people.length ? `<h2 class="sec">${u.notable}</h2><div class="grid">${people.map(charCard).join('')}</div>` : ''}
      ${evs.length ? `<h2 class="sec">${u.nav.events}</h2><div class="ev-list">${evs.map(evCard).join('')}</div>` : ''}`;
    return `<section class="page">${spWrap(p.sp, content)}</section>`;
  }

  /* --- Cronología --- */
  function viewTimeline() {
    const u = U();
    const evs = [...MT.events].sort((a, b) => a.yr - b.yr);
    const body = `<nav class="era-nav" aria-label="Eras">${MT.eras.map(e => `<a class="chip" href="#era-${e.id}" data-era="${e.id}"><span class="dot" style="background:${e.col}"></span>${L(e.n)}</a>`).join('')}</nav>
      <div class="timeline">${MT.eras.map(er => `<div class="era" id="era-${er.id}"><div class="era-banner parch" style="box-shadow:inset 0 0 0 2px ${er.col},0 10px 30px -10px #000"><div class="when">${L(er.when)}</div><h2>${L(er.n)}</h2><p>${L(er.d)}</p></div></div>
        <div class="tl-group">${evs.filter(e => e.era === er.id).map(e => `<div class="tl-item"><span class="node">${Art.icon(e.type)}</span>
          ${spWrap(e.sp, `<a class="tl-card parch" href="#/event/${e.id}"><div class="ta">${evArt(e)}</div><div class="tb"><div class="when">${L(e.when)} · ${u.types[e.type]}</div><h3>${L(e.t)}</h3><p>${L(e.d).split('. ')[0]}.</p></div></a>`)}
        </div>`).join('')}</div>`).join('')}</div>`;
    return page(u.nav.timeline, u.tlTitle, u.tlLead, body);
  }
  function bindTimeline() {
    $$('.era-nav a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.getElementById(a.getAttribute('href').slice(1)).scrollIntoView({ behavior: 'smooth' }); }));
  }

  /* --- Eventos --- */
  function evCard(e) {
    const u = U();
    const who = e.who.filter(w => C[w]);
    return spWrap(e.sp, `<article class="ev parch"><a class="ea" href="#/event/${e.id}" aria-label="${esc(L(e.t))}">${evArt(e, '16/9')}</a>
      <div class="eb"><div class="tags"><span class="tag">${u.types[e.type]}</span><span class="tag">${L(ER[e.era].n)}</span></div>
      <h3><a href="#/event/${e.id}" style="color:inherit">${L(e.t)}</a></h3><p style="margin:0">${L(e.d)}</p>
      <dl class="w4"><div><dt>${u.when}</dt><dd>${L(e.when)}</dd></div><div><dt>${u.where}</dt><dd>${e.loc ? `<a href="${placeHref(e.loc)}">${placeName(e.loc)}</a>` : '—'}</dd></div>
      <div><dt>${u.who}</dt><dd>${who.length ? `<div class="avatars">${who.map(w => `<a href="${charLink(w)}" title="${esc(C[w].n)}">${Art.portrait(C[w])}</a>`).join('')}</div>` : '—'}</dd></div></dl></div></article>`);
  }
  let evFilter = 'all';
  function viewEvents() {
    const u = U();
    const types = [...new Set(MT.events.map(e => e.type))];
    const list = MT.events.filter(e => evFilter === 'all' || e.type === evFilter).sort((a, b) => a.yr - b.yr);
    const body = `<div class="toolbar"><button class="chip ${evFilter === 'all' ? 'on' : ''}" data-t="all">${u.all}</button>${types.map(t => `<button class="chip ${evFilter === t ? 'on' : ''}" data-t="${t}">${u.types[t]}</button>`).join('')}</div>
      <div class="ev-list">${list.map(evCard).join('')}</div>`;
    return page(u.nav.events, u.evTitle, u.evLead, body);
  }
  function bindEvents() { $$('.toolbar .chip').forEach(b => b.onclick = () => { evFilter = b.dataset.t; route(); }); }

  function viewEvent(eid) {
    const e = E[eid]; if (!e) return viewNotFound();
    const u = U(), who = e.who.filter(w => C[w]);
    const sorted = [...MT.events].sort((a, b) => a.yr - b.yr), i = sorted.indexOf(e), prev = sorted[i - 1], next = sorted[i + 1];
    const content = `<div class="crumbs"><a href="#/">${u.nav.home}</a>›<a href="#/timeline">${u.nav.timeline}</a>›<span>${L(e.t)}</span></div>
      <div class="frame" style="overflow:hidden;aspect-ratio:21/8">${evArt(e)}</div>
      <div style="max-width:900px;margin:1.4rem auto 0"><div class="tags"><span class="tag">${u.types[e.type]}</span><span class="tag">${L(ER[e.era].n)}</span></div>
      <h1 style="font:700 clamp(2rem,4vw,3rem)/1.05 var(--f-title);color:var(--gold-2);margin:.5rem 0 1rem">${L(e.t)}</h1>
      <div class="parch sheet"><dl class="w4"><div><dt>${u.what}</dt><dd>${u.types[e.type]}</dd></div><div><dt>${u.when}</dt><dd>${L(e.when)}</dd></div>
        <div><dt>${u.where}</dt><dd>${e.loc ? `<a href="${placeHref(e.loc)}">${placeName(e.loc)}</a>` : '—'}</dd></div></dl>
        <div class="bio" style="margin-top:1rem"><p>${L(e.d)}</p></div></div>
      ${who.length ? `<h2 class="sec">${u.who}</h2><div class="rel-list">${who.map(w => spWrap(C[w].sp, `<a class="rel" href="#/character/${w}">${mini(C[w])}<span><b>${esc(C[w].n)}</b><small>${L(C[w].role)}</small></span></a>`)).join('')}</div>` : ''}
      <div class="cta" style="justify-content:space-between;margin-top:2rem">${prev ? `<a class="btn ghost" href="#/event/${prev.id}">← ${L(prev.t)}</a>` : '<span></span>'}${next ? `<a class="btn ghost" href="#/event/${next.id}">${L(next.t)} →</a>` : ''}</div></div>`;
    return `<section class="page">${spWrap(e.sp, content)}</section>`;
  }

  /* --- Rankings --- */
  function viewRankings() {
    const u = U();
    const seven = MT.sevenPowers.map(p => {
      const h = p.holder && C[p.holder];
      const fb = h ? Art.portrait(h) : Art.emblem(p.sym, '#d4ac55', p.n);
      const pic = p.img ? Art.photo(p.img, fb) : fb;
      return spWrap(p.sp, `<div class="power frame"><div class="num">${p.n}</div><div class="emb${p.img ? ' wide' : ''}">${pic}</div>
        <div><div class="ptitle"><h3>${L(p.title)}</h3><span class="jp">${p.jp || ''}</span>${p.status ? `<span class="tag">${L(p.status)}</span>` : ''}</div>
        <div class="holder">${h ? spWrap(h.sp, `<a href="#/character/${h.id}">${esc(h.n)}</a>`, 'span') : u.vacant}</div><p>${L(p.d)}</p></div>
        ${p.motif ? `<img class="motif" src="${p.motif}" alt="" loading="lazy" onerror="this.remove()">` : ''}</div>`);
    }).join('');
    const seat = ([n, t, who]) => { const c = C[who]; return spWrap(c && c.sp, `<a class="seat" href="${c ? `#/character/${c.id}` : '#'}"><b>${n}</b>${c ? `<span class="mini">${Art.portrait(c)}</span>` : ''}<span><small>${L(MT.powerTitles[t])}</small>${c ? esc(c.n.split(' (')[0]) : '—'}</span></a>`, 'span'); };
    const history = `<div class="phist">${MT.powerHistory.map(r => spWrap(r.sp, `<div class="prow parch"><div class="pwhen">${L(r.when)}${r.note ? `<p>${L(r.note)}</p>` : ''}</div><div class="pseats">${r.seats.map(seat).join('')}</div></div>`)).join('')}</div>`;
    const gods = `<div class="godtier">${MT.godTier.map(g => { const c = g.who && C[g.who]; return spWrap(g.sp, `<${c ? `a href="#/character/${c.id}"` : 'div'} class="gcard parch"><span class="mini">${c ? Art.portrait(c) : Art.emblem('star', '#d4ac55', 3)}</span><div><b>${c ? esc(c.n) : esc(g.name)}</b><small>${L(g.title)}</small><p>${L(g.d)}</p></div></${c ? 'a' : 'div'}>`); }).join('')}</div>`;
    const tierCols = { SSS: '#f3d78f', SS: '#e8a25a', S: '#d4605a', A: '#b07be0', B: '#6aa8e8', C: '#7fd6a0', D: '#a79f8c' };
    const tiers = Object.keys(tierCols).map(t => {
      const cs = MT.characters.filter(c => c.tier === t).sort((a, b) => b.pw - a.pw);
      return `<div class="tier frame"><div class="tl" style="background:${tierCols[t]}">${t}<small>${u.tierNames[t]}</small></div>
        <div class="tr">${cs.map(c => spWrap(c.sp, `<a class="tchar" href="#/character/${c.id}"><span class="mini">${Art.portrait(c)}</span><span>${esc(c.n.split(' ')[0])}</span></a>`)).join('')}</div></div>`;
    }).join('');
    const scale = `<div class="parch sheet table-scroll"><table class="scale-table"><thead><tr><th>#</th><th>${u.magicRank} / ${u.swordRank}</th><th>${u.practitioners}</th></tr></thead><tbody>
      ${MT.ranks.map((r, i) => { const who = MT.characters.filter(c => (c.magic && c.magic[0] === i) || (c.sword && c.sword[1] === i)); return `<tr><td>${i + 1}</td><td><b>${L(r)}</b></td><td>${who.map(c => spWrap(c.sp, `<a href="#/character/${c.id}">${esc(c.n)}</a>`, 'span')).join(', ') || '—'}</td></tr>`; }).join('')}
      </tbody></table></div>`;
    const body = `<h2 class="sec">${u.sevenTitle}</h2><p class="note">${u.sevenNote}</p><div class="powers">${seven}</div>
      <h2 class="sec">${u.phTitle}</h2><p class="note">${u.phNote}</p>${history}
      <h2 class="sec">${u.gtTitle}</h2><p class="note">${u.gtNote}</p>${gods}
      <h2 class="sec">${u.tierTitle}</h2><p class="note">${u.tierNote}</p><div class="tiers">${tiers}</div>
      <h2 class="sec">${u.scaleTitle}</h2>${scale}`;
    return page(u.nav.rankings, u.rkTitle, u.rkLead, body);
  }

  /* --- Naciones y razas --- */
  function viewNations() {
    const u = U();
    const nations = MT.nations.map(n => spWrap(n.sp, `<article class="nation parch" id="n-${n.id}"><div class="crest">${Art.crest(n)}</div>
      <div><div class="eyebrow" style="color:var(--blood)">${L(CT[n.c]?.n)}</div><h3>${L(n.n)}</h3><p>${L(n.d)}</p>
      <dl class="facts" style="margin-top:.6rem"><div><dt>${u.gov}</dt><dd>${L(n.gov)}</dd></div><div><dt>${u.capital}</dt><dd><a href="#/place/${n.cap}">${placeName(n.cap)}</a></dd></div></dl>
      ${n.who.length ? `<div style="margin-top:.7rem"><dt style="font:600 .68rem var(--f-ui);letter-spacing:.12em;text-transform:uppercase;color:#8a6a3a">${u.notable}</dt><div class="avatars" style="margin-top:.3rem">${n.who.filter(w => C[w]).map(w => `<a href="#/character/${w}" title="${esc(C[w].n)}">${Art.portrait(C[w])}</a>`).join('')}</div></div>` : ''}</div></article>`)).join('');
    const races = MT.races.map(r => {
      const ex = MT.characters.filter(c => c.race === r.id && !c.sp).slice(0, 6), lo = (MT.raceLore || {})[r.id] || {};
      const pic = lo.img ? Art.photo(lo.img, ex[0] ? Art.portrait(ex[0]) : Art.emblem('star', r.col, Art.hash(r.id))) : ex[0] ? Art.portrait(ex[0]) : Art.emblem('star', r.col, Art.hash(r.id));
      return `<article class="god parch race-card"><a class="emb" href="#/race/${r.id}">${pic}</a>
        <div><h3><a href="#/race/${r.id}">${L(r.n)}</a></h3><div class="tag" style="margin:.3rem 0">${u.lifespan}: ${L(r.life)}</div><p style="margin:.3rem 0">${L(r.d)}</p>
        ${ex.length ? `<div class="avatars">${ex.map(c => `<a href="#/character/${c.id}" title="${esc(c.n)}">${Art.portrait(c)}</a>`).join('')}</div>` : ''}
        <p style="margin:.5rem 0 0"><a href="#/race/${r.id}">${u.seeRace} →</a></p></div></article>`;
    }).join('');
    return page(u.nav.nations, u.nTitle, u.nLead, `<h2 class="sec">${u.nationsT}</h2><div class="n-grid">${nations}</div><h2 class="sec">${u.racesT}</h2><div class="god-grid">${races}</div>`);
  }

  /* --- Cosmos --- */
  function viewCosmos() {
    const u = U();
    const myth = MT.events.filter(e => e.era === 'mythic' || e.era === 'wars');
    const body = `<div class="cosmos"><div class="cosmos-art">${Art.cosmos(MT.worlds)}</div><div id="worldInfo" class="parch sheet"></div></div>
      <h2 class="sec">${u.worldsT}</h2><div class="god-grid">${MT.worlds.map(w => `<article class="god parch"><div class="emb">${Art.emblem({ 'w-human': 'hand', 'w-dragon': 'dragon', 'w-demon': 'horn', 'w-beast': 'paw', 'w-sea': 'drop', 'w-heaven': 'wing' }[w.id], w.col, Art.hash(w.id))}</div><div><h3>${L(w.n)}</h3><div class="tag" style="margin:.3rem 0">${u.ruler}: ${L(w.god)}</div><p style="margin:.3rem 0">${L(w.d)}</p></div></article>`).join('')}</div>
      <h2 class="sec">${u.godsT}</h2><div class="god-grid">${MT.gods.map(g => spWrap(g.sp, `<article class="god frame"><div class="emb">${g.char ? Art.portrait(C[g.char]) : Art.emblem('cross', g.col, 4)}</div><div><h3 style="color:var(--gold-2)">${g.char ? `<a href="#/character/${g.char}">${L(g.n)}</a>` : L(g.n)}</h3><p style="margin:.3rem 0;color:var(--muted)">${L(g.d)}</p></div></article>`)).join('')}</div>
      <h2 class="sec">${u.nav.events}</h2><div class="ev-list">${myth.map(evCard).join('')}</div>`;
    return page(u.nav.cosmos, u.cTitle, u.cLead, body);
  }
  function bindCosmos() {
    const info = $('#worldInfo'), byW = byId(MT.worlds);
    $$('[data-wname]').forEach(t => t.textContent = L(byW[t.dataset.wname].n));
    const show = w => { info.innerHTML = `<div class="eyebrow" style="color:var(--blood)">${U().ruler}: ${L(w.god)}</div><h3 style="font:700 1.6rem var(--f-title);color:var(--ink);text-transform:none;letter-spacing:0">${L(w.n)}</h3><div class="bio"><p>${L(w.d)}</p></div>`; };
    show(MT.worlds[0]);
    $$('.world-face').forEach(g => { const w = byW[g.dataset.w]; g.addEventListener('mouseenter', () => show(w)); g.addEventListener('focus', () => show(w)); g.addEventListener('click', () => show(w)); });
  }

  /* --- Magia --- */
  function viewMagic() {
    const u = U();
    const cols = ['#a79f8c', '#7fd6a0', '#6aa8e8', '#b07be0', '#d4605a', '#e8a25a', '#f3d78f'];
    const ladder = `<div class="ranks-ladder">${MT.ranks.map((r, i) => `<div class="rung" style="background:${cols[i]};height:${60 + i * 18}px">${L(r)}<small>${i + 1}</small></div>`).join('')}</div><p class="note">${u.ranksNote}</p>`;
    const methods = `<div class="methods">${MT.castMethods.map(m => `<article class="method frame"><span class="mi">${Art.icon(m.icon)}</span><h3>${L(m.n)}</h3><p>${L(m.d)}</p></article>`).join('')}</div>`;
    const facts = `<div class="facts-grid">${MT.magicFacts.map(f => `<div class="fact parch"><h4>${L(f.t)}</h4><p>${L(f.d)}</p></div>`).join('')}</div>`;
    const schools = MT.magic.map(m => `<article class="school parch"><div class="art">${Art.schoolArt(m)}</div><div class="sb"><h3>${L(m.n)}</h3><p>${L(m.d)}</p></div></article>`).join('');
    const tabs = `<div class="spell-tabs" role="tablist">${MT.spellSchools.map((s, i) => `<button class="chip ${i ? '' : 'on'}" role="tab" data-school="${s.id}" aria-selected="${!i}"><i style="background:${s.col}"></i>${L(s.n)} <small>${MT.spells.filter(x => x.school === s.id).length}</small></button>`).join('')}</div>`;
    const eyes = `<div class="eyes-intro parch">${MT.demonEyesIntro.img ? `<div class="ei-img">${Art.photo(MT.demonEyesIntro.img, Art.emblem('eye', '#9b7be0', 7))}</div>` : ''}<p>${L(MT.demonEyesIntro.d)}</p></div>
      <div class="eyes">${MT.demonEyes.map(e => `<article class="eye frame"><div class="em">${e.img ? Art.photo(e.img, Art.emblem('eye', '#9b7be0', Art.hash(e.id))) : Art.emblem('eye', '#9b7be0', Art.hash(e.id))}</div>
        <div class="eb"><h3>${L(e.n)}</h3><p>${L(e.d)}</p>${whoList(e.who, e.names)}</div></article>`).join('')}</div>`;
    return page(u.nav.magic, u.mTitle, u.mLead, `<h2 class="sec">${u.ranksT}</h2>${ladder}
      <h2 class="sec">${u.castT}</h2>${methods}
      <h2 class="sec">${u.factsT}</h2>${facts}
      <h2 class="sec">${u.schoolsT}</h2><div class="schools">${schools}</div>
      <h2 class="sec" id="grimoire">${u.grimoireT}</h2><p class="note">${u.grimoireNote}</p><div class="grimoire">${tabs}<div id="spellList"></div></div>
      <h2 class="sec" id="eyes">${u.eyesT}</h2>${eyes}
      <p style="margin-top:2rem"><a class="btn" href="#/swords">${Art.icon('swords')} ${u.toSwords}</a></p>`);
  }
  const whoList = (ids = [], names = []) => {
    const cs = (ids || []).filter(w => C[w]).map(w => C[w]);
    if (!cs.length && !(names || []).length) return '';
    return `<div class="who-line">${cs.map(c => spWrap(c.sp, `<a href="#/character/${c.id}" title="${esc(c.n)}" class="wl"><span class="mini">${Art.portrait(c)}</span><span>${esc(c.n.split(' ')[0])}</span></a>`, 'span')).join('')}${(names || []).map(n => `<span class="wl nm">${esc(n)}</span>`).join('')}</div>`;
  };
  function bindMagic() {
    const u = U(), box = $('#spellList'); if (!box) return;
    const sym = { water: 'drop', fire: 'flame', wind: 'leaf', earth: 'rock', melded: 'circle', healing: 'heal', detox: 'leaf', barrier: 'rings', divine: 'sun', summon: 'circle', unique: 'spark' };
    const render = id => {
      const sc = MT.spellSchools.find(s => s.id === id), list = MT.spells.filter(s => s.school === id);
      const groups = [0, 1, 2, 3, 4, 5, 6, null].map(r => [r, list.filter(s => s.rank === r)]).filter(([, l]) => l.length);
      box.innerHTML = groups.map(([r, l]) => `<div class="rank-group"><div class="rg-head"><span class="rg-badge" style="--c:${sc.col}">${r === null ? '?' : r + 1}</span>${r === null ? u.rankNone : L(MT.ranks[r])}</div>
        <div class="spells">${l.map(s => spWrap(s.sp, `<article class="spell frame"><div class="sm">${s.img ? Art.photo(s.img, Art.emblem(sym[id] || 'star', sc.col, Art.hash(s.n.en))) : Art.emblem(sym[id] || 'star', sc.col, Art.hash(s.n.en))}${s.img ? `<span class="anim">GIF</span>` : ''}</div>
          <div class="sb"><h4>${L(s.n)}${lang === 'es' && s.n.en !== s.n.es ? ` <small>${esc(s.n.en)}</small>` : ''}</h4><p>${L(s.d)}</p>${whoList(s.who)}</div></article>`)).join('')}</div></div>`).join('');
      bindSpoilers();
    };
    $$('.spell-tabs .chip').forEach(b => b.onclick = () => { $$('.spell-tabs .chip').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); render(b.dataset.school); });
    render(MT.spellSchools[0].id);
  }
  function viewSwords() {
    const u = U();
    const aura = `<div class="aura parch"><div class="tri">${Art.emblem('swords', '#d4ac55', 5)}</div><div><h3>${u.auraT}</h3><p>${L(MT.battleAura)}</p></div></div>`;
    const nav = `<nav class="era-nav">${MT.swordSchools.map(s => `<a class="chip" href="#ss-${s.id}"><span class="dot" style="background:${s.col}"></span>${L(s.n)}</a>`).join('')}</nav>`;
    const schools = MT.swordSchools.map(s => {
      const tech = `<div class="techs">${s.techniques.map(t => `<article class="tech frame"><div class="tm">${t.img ? Art.photo(t.img, Art.emblem(s.sym, s.col, Art.hash(t.n.en))) : Art.emblem(s.sym, s.col, Art.hash(t.n.en))}</div>
        <div class="tb"><h4>${L(t.n)}</h4><p>${L(t.d)}</p>${whoList(t.who)}</div></article>`).join('')}</div>`;
      const ranks = `<div class="sranks">${[6, 5, 4, 3, 2, 1, 0].map(r => { const d = s.ranks[r], ro = s.roster[r] || {};
        if (!d && !ro.who && !ro.names) return ''; return `<div class="srank"><div class="sr-name" style="--c:${s.col}"><b>${r + 1}</b>${L(MT.swordRanks[r])}</div><div class="sr-body">${d ? `<p>${L(d)}</p>` : ''}${whoList(ro.who, ro.names)}</div></div>`; }).join('')}</div>`;
      return `<section class="sschool" id="ss-${s.id}" style="--c:${s.col}">
        <div class="ss-head frame"><div class="ss-img">${Art.photo(s.img, Art.emblem(s.sym, s.col, Art.hash(s.id)))}</div>
          <div class="ss-txt"><div class="eyebrow">${u.hq}: <a href="#/place/${s.hq}">${placeName(s.hq)}</a></div><h2>${L(s.n)}</h2><p class="motto">${L(s.motto)}</p><p>${L(s.d)}</p></div></div>
        <h3 class="sub">${u.techniquesT}</h3>${tech}<h3 class="sub">${u.rosterT}</h3>${ranks}</section>`;
    }).join('');
    return page(u.nav.swords, u.swTitle, u.swLead, `${aura}${nav}${schools}`);
  }

  const viewNotFound = () => `<section class="page"><div class="empty"><div style="max-width:260px;margin:0 auto">${Art.emblem('circle', '#6fe0d2', 9)}</div><p>${U().notFound}</p><a class="btn" href="#/">${U().nav.home}</a></div></section>`;

  /* --- Árbol genealógico --- */
  let ftZoom = null, ftHouse = null;
  const HEART = 'M0 7C-8 1-12-3-12-7a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 4-4 8-12 14z';
  function viewFamily() {
    const u = U(), F = MT.family, H = F.houses, RR = F.races, R = 38;
    const pos = Object.fromEntries(F.people.map(p => [p.id, p]));
    const rad = p => p.big ? 48 : R;
    const nm = p => p.c && C[p.c] ? C[p.c].n : L(p.n);
    const silhouette = col => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${Art.light(col, .55)}"/><circle cx="50" cy="40" r="18" fill="${Art.mix(col, '#ffffff', .25)}"/><path d="M16 100c2-22 16-34 34-34s32 12 34 34z" fill="${Art.mix(col, '#ffffff', .25)}"/></svg>`;
    const raceDot = r => { const n = r.length; return `conic-gradient(${r.map((k, i) => `${RR[k].col} ${i / n * 100}% ${(i + 1) / n * 100}%`).join(',')})`; };
    let lines = '', hearts = '';
    F.unions.forEach((un, i) => {
      const A = pos[un.a], B = pos[un.b]; if (!A || !B) return;
      const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
      const kids = un.kids.map(k => pos[k]).filter(Boolean);
      let d = '';
      if (kids.length) {
        const top = k => k.y - rad(k) - 4;
        const by = un.by ?? Math.min(...kids.map(top)) - 22;
        if (by > my + 10) {
          const xs = kids.map(k => k.x).concat(mx);
          d += `M${mx} ${my}V${by}M${Math.min(...xs)} ${by}H${Math.max(...xs)}`;
          kids.forEach(k => d += `M${k.x} ${by}V${top(k)}`);
        } else kids.forEach(k => d += `M${mx} ${my}H${k.x}V${top(k)}`);
      }
      lines += `<g class="fu" data-u="${i}"><path class="couple" d="M${A.x} ${A.y}L${B.x} ${B.y}"/>${d ? `<path class="kids" d="${d}"/>` : ''}</g>`;
      hearts += `<path class="heart fu${un.sp ? ' sp-line' : ''}" data-u="${i}" transform="translate(${mx} ${my - 1}) scale(1.15)" d="${HEART}"/>`;
    });
    const nodes = F.people.map(p => {
      const ch = p.c && C[p.c], col = H[p.h].col;
      const av = ch ? Art.portrait(ch) : (p.img || p.mal) ? `<img src="${p.img || 'https://cdn.myanimelist.net' + p.mal}" alt="" loading="lazy">` : silhouette(col);
      const inner = `<${ch ? `a href="#/character/${ch.id}"` : 'div'} class="fnode${p.unk ? ' unk' : ''}${p.multi ? ' multi' : ''}${p.big ? ' big' : ''}" data-id="${p.id}" tabindex="0" style="--hc:${col}">
        <span class="fav">${av}${p.unk && !p.multi ? '<i>?</i>' : ''}</span><span class="frace" style="background:${raceDot(p.r)}" title="${p.r.map(k => L(RR[k].n)).join(' · ')}"></span>
        <span class="fname">${esc(nm(p))}</span></${ch ? 'a' : 'div'}>`;
      return `<div class="fpos${p.big ? ' big' : ''}" style="left:${p.x}px;top:${p.y}px">${spWrap(p.sp || (ch && ch.sp), inner)}</div>`;
    }).join('');
    const banners = Object.values(H).filter(h => h.banner).map(h => `<div class="ft-banner" style="left:${h.banner[0]}px;top:${h.banner[1]}px;--hc:${h.col}">${L(h.n)}</div>`).join('');
    const svgL = (cls, inner) => `<svg class="${cls}" viewBox="0 0 ${F.w} ${F.h}" width="${F.w}" height="${F.h}">${inner}</svg>`;
    return `<section class="ft-page"><div class="ft-shell" id="ftShell">
      <div class="ft-bar">
        <h1 class="ft-title">${u.ftTitle}</h1>
        <div class="ft-chips" role="group" aria-label="${u.ftHouses}">${Object.entries(H).map(([k, h]) => `<button class="chip ${ftHouse === k ? 'on' : ''}" data-h="${k}" aria-pressed="${ftHouse === k}"><i style="background:${h.col}"></i>${L(h.n)}</button>`).join('')}</div>
        <div class="ft-tools"><button id="ftOut" aria-label="Zoom −">−</button><button id="ftIn" aria-label="Zoom +">+</button><button id="ftFit">${u.ftFit}</button></div>
      </div>
      <div class="ft-wrap">
        <div class="ft-view parch" id="ftView"><div class="ft-sizer" id="ftSizer"><div class="ft-canvas" id="ftCanvas" style="width:${F.w}px;height:${F.h}px">
          ${banners}${svgL('ft-lines', lines)}${nodes}${svgL('ft-hearts', hearts)}
        </div></div></div>
      </div>
      <div class="ft-keys"><b>${u.ftRaces}</b>${Object.values(RR).map(r => `<span><i style="background:${r.col}"></i>${L(r.n)}</span>`).join('')}
          <span><svg viewBox="-13 -10 26 26" width="14" height="14"><path fill="#e2287a" d="${HEART}"/></svg>${u.ftUnion}</span><span><i class="dash"></i>${u.ftUnknown}</span>
        <small>${u.ftHint}</small></div>
      </div></section>`;
  }
  function bindFamily(params) {
    const F = MT.family, shell = $('#ftShell'), view = $('#ftView'), sizer = $('#ftSizer'), canvas = $('#ftCanvas');
    if (!view) return;
    // el módulo ocupa exactamente la pantalla disponible
    const size = () => { const top = shell.getBoundingClientRect().top + window.scrollY; shell.style.height = Math.max(420, window.innerHeight - top - 10) + 'px'; };
    size(); window.onresize = () => { if ($('#ftShell')) size(); };
    const fit = () => { const z = Math.min((view.clientWidth - 16) / F.w, (view.clientHeight - 16) / F.h); return Math.max(view.clientWidth < 700 ? .34 : .3, Math.min(1, z)); };
    const center = () => { view.scrollLeft = (sizer.offsetWidth - view.clientWidth) / 2; view.scrollTop = 0; };
    const set = z => { ftZoom = Math.max(.25, Math.min(1.6, z)); canvas.style.transform = `scale(${ftZoom})`; sizer.style.width = F.w * ftZoom + 'px'; sizer.style.height = F.h * ftZoom + 'px';
      sizer.style.marginLeft = Math.max(0, (view.clientWidth - F.w * ftZoom) / 2) + 'px'; };
    const zoomAt = (z, cx = view.clientWidth / 2, cy = view.clientHeight / 2) => {
      const ml = parseFloat(sizer.style.marginLeft) || 0, ox = (view.scrollLeft + cx - ml) / ftZoom, oy = (view.scrollTop + cy) / ftZoom; set(z);
      view.scrollLeft = ox * ftZoom - cx + (parseFloat(sizer.style.marginLeft) || 0); view.scrollTop = oy * ftZoom - cy; };
    set(ftZoom ?? fit()); center();
    $('#ftIn').onclick = () => zoomAt(ftZoom * 1.25); $('#ftOut').onclick = () => zoomAt(ftZoom / 1.25); $('#ftFit').onclick = () => { set(fit()); center(); };
    view.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); const r = view.getBoundingClientRect(); zoomAt(ftZoom * (e.deltaY < 0 ? 1.12 : 1 / 1.12), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    // arrastrar para desplazarse (ratón)
    let drag = null, moved = false;
    view.onpointerdown = e => { if (e.pointerType !== 'mouse' || e.button !== 0) return; drag = { x: e.clientX, y: e.clientY, l: view.scrollLeft, t: view.scrollTop }; moved = false; };
    view.onpointermove = e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 5) { moved = true; view.classList.add('drag'); } if (moved) { view.scrollLeft = drag.l - dx; view.scrollTop = drag.t - dy; } };
    view.onpointerup = view.onpointerleave = () => { drag = null; view.classList.remove('drag'); };
    view.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    // parientes directos
    const rel = id => { const ids = new Set([id]), us = new Set();
      F.unions.forEach((u, i) => { if (u.a === id || u.b === id || u.kids.includes(id)) { us.add(i); ids.add(u.a); ids.add(u.b); if (u.a === id || u.b === id) u.kids.forEach(k => ids.add(k)); } });
      return { ids, us }; };
    // casa: miembros + toda su descendencia + las uniones que la forman
    const house = h => { const ids = new Set(F.people.filter(p => p.h === h).map(p => p.id)), us = new Set();
      let grew = true; while (grew) { grew = false; F.unions.forEach((u, i) => { if (ids.has(u.a) || ids.has(u.b)) { us.add(i); u.kids.forEach(k => { if (!ids.has(k)) { ids.add(k); grew = true; } }); } }); }
      return { ids, us }; };
    const clear = () => { canvas.classList.remove('focus'); $$('.hl', canvas).forEach(x => x.classList.remove('hl')); };
    const focus = ({ ids, us }) => { clear(); canvas.classList.add('focus');
      $$('.fnode', canvas).forEach(n => ids.has(n.dataset.id) && n.closest('.fpos').classList.add('hl'));
      $$('.fu', canvas).forEach(g => us.has(+g.dataset.u) && g.classList.add('hl')); };
    const rest = () => ftHouse ? focus(house(ftHouse)) : clear();
    let pinned = null;
    $$('.fnode', canvas).forEach(n => {
      n.addEventListener('mouseenter', () => !pinned && focus(rel(n.dataset.id)));
      n.addEventListener('mouseleave', () => !pinned && rest());
      n.addEventListener('focus', () => focus(rel(n.dataset.id)));
      n.addEventListener('blur', () => !pinned && rest());
    });
    const chips = $$('.ft-chips .chip');
    chips.forEach(b => b.onclick = () => {
      ftHouse = ftHouse === b.dataset.h ? null : b.dataset.h; pinned = null;   // segundo clic: deselecciona
      chips.forEach(x => { const on = x.dataset.h === ftHouse; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      rest();
    });
    view.addEventListener('click', e => { if (e.target.closest('.fnode') || !pinned) return; pinned = null; rest(); });
    rest();
    // ?f=id → centrar y resaltar
    const f = params.get && params.get('f'), p = f && F.people.find(x => x.id === f || x.c === f);
    if (p) { pinned = p.id; if (ftZoom < .6) set(.6); focus(rel(p.id)); const ml = parseFloat(sizer.style.marginLeft) || 0;
      view.scrollLeft = p.x * ftZoom + ml - view.clientWidth / 2; view.scrollTop = p.y * ftZoom - view.clientHeight / 2; }
  }

  /* ---------- Router ---------- */
  const ROUTES = {
    '': [viewHome], map: [viewMap, bindMap], characters: [viewCharacters, bindCharacters], character: [viewCharacter], race: [viewRace], family: [viewFamily, bindFamily],
    place: [viewPlace], timeline: [viewTimeline, bindTimeline], events: [viewEvents, bindEvents], event: [viewEvent],
    rankings: [viewRankings], nations: [viewNations], cosmos: [viewCosmos, bindCosmos], magic: [viewMagic, bindMagic], swords: [viewSwords]
  };
  let lastPath = null;
  function route() {
    const raw = location.hash.replace(/^#\/?/, '');
    const [path, qs] = raw.split('?');
    const [seg, arg] = path.split('/');
    const params = new URLSearchParams(qs || '');
    const r = ROUTES[seg] || [viewNotFound];
    if (seg !== 'map') { mapState = { ...mapState, s: 1, x: 0, y: 0 }; }
    document.body.dataset.route = seg || 'home';
    main.innerHTML = r[0](arg || params);
    if (r[1]) r[1](params);
    bindSpoilers();
    markNav();
    if (path !== lastPath) { window.scrollTo({ top: 0, behavior: 'instant' }); lastPath = path; }
    $('#mainnav').classList.remove('open');
    const h1 = $('h1', main); document.title = (h1 ? h1.textContent + ' · ' : '') + 'Mushoku Tensei Atlas';
  }
  function bindSpoilers() {
    $$('.spoiler', main).forEach(s => s.addEventListener('click', e => { if (!document.body.classList.contains('show-spoilers') && !s.classList.contains('revealed')) { e.preventDefault(); e.stopPropagation(); s.classList.add('revealed'); } }, true));
  }

  /* ---------- Búsqueda ---------- */
  const index = () => [
    ...MT.characters.map(c => ({ k: 'char', href: `#/character/${c.id}`, t: c.n, s: L(c.alias), art: Art.portrait(c), sp: c.sp })),
    ...MT.places.map(p => ({ k: 'place', href: `#/place/${p.id}`, t: L(p.n), s: U().places[p.type], art: Art.placeArt(p), sp: p.sp })),
    ...MT.events.map(e => ({ k: 'event', href: `#/event/${e.id}`, t: L(e.t), s: L(e.when), art: evArt(e, '16/9'), sp: e.sp })),
    ...MT.nations.map(n => ({ k: 'nation', href: `#/nations`, t: L(n.n), s: L(n.gov), art: Art.crest(n), sp: n.sp }))
  ];
  let sel = 0, results = [];
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function openSearch() { $('#searchLayer').hidden = false; const i = $('#searchInput'); i.value = ''; doSearch(''); i.focus(); }
  function closeSearch() { $('#searchLayer').hidden = true; }
  function doSearch(q) {
    const nq = norm(q.trim());
    results = index().filter(r => !nq || norm(r.t + ' ' + r.s).includes(nq)).filter(r => spoilers || !r.sp || nq).slice(0, 12);
    sel = 0;
    $('#searchResults').innerHTML = results.length ? results.map((r, i) => `<li class="${i === sel ? 'on' : ''}" role="option"><a href="${r.href}"><span class="mini">${r.art}</span><span>${esc(r.t)}<small>${U().kind[r.k]} · ${esc(r.s)}</small></span></a></li>`).join('') : `<li class="empty">${U().noResults}</li>`;
  }
  $('#searchBtn').onclick = openSearch;
  $('#searchLayer').addEventListener('click', e => { if (e.target.id === 'searchLayer' || e.target.closest('a')) closeSearch(); });
  $('#searchInput').addEventListener('input', e => doSearch(e.target.value));
  $('#searchInput').addEventListener('keydown', e => {
    const lis = $$('#searchResults li');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + lis.length) % lis.length; lis.forEach((l, i) => l.classList.toggle('on', i === sel)); lis[sel]?.scrollIntoView({ block: 'nearest' }); }
    if (e.key === 'Enter' && results[sel]) { location.hash = results[sel].href; closeSearch(); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSearch();
    if ((e.key === '/' || (e.key === 'k' && (e.ctrlKey || e.metaKey))) && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  });

  /* ---------- Controles globales ---------- */
  $$('.lang button').forEach(b => b.onclick = () => { lang = b.dataset.lang; store.set('lang', lang); applyChrome(); route(); });
  $('#spoilerBtn').onclick = () => { spoilers = !spoilers; store.set('spoilers', spoilers); applyChrome(); };
  $('#menuBtn').onclick = () => $('#mainnav').classList.toggle('open');
  window.addEventListener('hashchange', route);

  applyChrome();
  route();
})();
