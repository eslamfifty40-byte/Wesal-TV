/* Wesal TV v1.3.14 — jsdom functional suite (items 2 + 4 of
   1.3.10; 1.3.11 adds: i18n parity incl. the new keys, the
   word-level Arabicization pass, the designed name tile, a
   per-surface pictures audit with forcibly-broken icons, and the
   mini-player DOM flow; 1.3.12 rebuilds the mini player as a CSS
   class on the player screen — the media-call spy section below
   proves the <video> element never moves and shrink/grow issue
   ZERO play/pause/load/src calls; 1.3.13 adds the form Enter
   advancement section: focus order on the add-account and
   edit-account forms, no mid-form submission, and the IME-echo
   double-Enter guard; 1.3.14 adds the home-redesign section:
   greeting by mocked hour, HH:MM clock, the expiry line from a
   fixture exp_date (+ exp captured into the account record),
   the section picker behind the favorites/history pills, the
   continue-watching pill (presence/absence, label, progress,
   direct play), sidebar counts, «أضيف مؤخرًا» ordering, the
   A-Z sort toggle, header search, and the rating badge;
   1.3.15: hero tiles carry the bundled tile art, the QR tile is
   light with a never-blank fallback, the favorites/history home
   pills are GONE (sections keep their own), the continue pill
   picks the newest resume TIMESTAMP, the detail page gains a
   backdrop + a contained text column + duration from
   duration_secs (a decoy string must lose), and the resume pair
   is proven end-to-end through the player's real write path
   (stubbed media clock), for a movie and for a series episode).
   1.3.16: WhatsApp contact pill (always visible, wa.me off-TV,
   no-op on webOS), continue-pill freshness through REAL A->B->A
   navigation, mini X badge + frame-tap pause, the speed control
   REMOVED (no DOM, no i18n keys), visible «رجوع» buttons on the
   three account screens, the restored «المشاهدة الأخيرة» home
   pill + section picker, the 12-hour clock + centered clock/date
   block, one section-header template on all four sections
   (account chip + search + sort in the bar, template sidebar
   order), canonical history/resume buckets with legacy-spelling
   merge across logins, history recorded at player OPEN with a
   patient VOD start (no resume without a real position), and
   full name localization (the owner's Show Plus category shapes,
   Al Fajr variants, reciter-named channels in any category).
   1.3.17: ANDROID PHONE PARITY — a second boot of the real app
   under an Android UA: touch mode switches itself on, the
   add-account form is complete (the server row was GONE under
   the open name panel on the owner's phone), IME key traffic
   (229 / printable / caret keys) passes through untouched,
   Enter still advances the chain, the v1.3.13 blur net stays
   OFF in touch mode (and alive in the TV boot), and an outside
   tap dismisses an open combo panel.
   1.3.21: the pre-home backdrop + QR caption section — the
   Movies hero art rides faded behind the accounts list and the
   add/edit forms only (never home), every pre-home QR block
   stacks its caption under the code, and the CSS pins hold the
   contain fit, the fade and the column layout.
   1.3.22: SEASONS FIRST — a series tile (grid, search results,
   section favorites) lands directly on its seasons list (2+
   seasons) or its one season's episodes; the series detail page
   is no longer an entry gate, the episode resume rides the home
   continue pill, and Back unwinds to the origin list. Plus the
   detail backdrop gate, driven with stubbed natural sizes +
   dispatched load/error events (its two-layer treatment was
   re-specified as a single layer in 1.3.24, below).
   1.3.23: the touch-viewport orientation decision reads the
   PHYSICAL screen, not the layout shape (the WebView's wide
   canvas deadlocked the old test — a meta stuck at width=1920
   must heal on re-check), and the ORIENTATION LOCK: the
   Settings row exists only in touch mode, boot hands the
   persisted choice to the mocked WesalAndroid bridge, and
   clicking cycles auto/landscape/portrait through storage +
   bridge + row value. The TV boot must show NO row.
   1.3.24: the detail backdrop is ONE layer again — the owner
   rejected the two-layer contain + blurred-fill treatment on
   his TV (the blur read as «the picture hidden»): the single
   layer stays cover-fit, a portrait image only gains the
   top-anchored crop class, and no fill element exists in the
   DOM. Driven with stubbed natural sizes + dispatched
   load/error events, like the 1.3.22 section it replaces.
   1.3.25: the owner rejected the top-anchored cover too (the
   zoomed slice sat UNDER the text): a portrait image now
   gains the PLACEMENT class — the WHOLE picture (contain,
   full opacity) standing in the empty area opposite the
   poster card, the shade re-shaped into the text zone's own
   backing; a wide image keeps the plain cover. The CSS pins
   and the class gate below were re-pointed accordingly.
   1.3.27: the remote's STANDARD SERVICE keys all work in the
   player — media transport (417/412, Chrome 228/227, 415, 19,
   179), volume (447/448 step the stored volume with the value
   bubble, 449 toggles the element's muted flag), channel zap
   (427/428 through the open category's live list, wrapping,
   stacking no Back levels) and stop (413 = exitPlayer). The
   section below drives them all with raw keydowns, in and out
   of the player, on VOD and on live.
   1.3.29: Left/Right SEEK in the player (Up/Down walk the bar
   row), and the bar wakes only on real interaction — a
   pipeline-switch loadedmetadata and pointer jitter under
   ~30px must not pop it (the bar-wake addendum section).
   Boots the REAL app (index.html + portraits.js + logos.js + app.js
   inlined) against a fake Xtream server (stubbed XMLHttpRequest)
   and drives it the way the owner does: home tiles, sidebar rows,
   tile clicks, heart clicks. Assertions read the DOM and the
   localStorage stores — the user-visible surface.
   Run: node tests/functests.js   (needs jsdom — resolved from the
   pleione-fork node_modules used by all previous suites) */
'use strict';
const fs = require('fs');
const path = require('path');
let JSDOM;
try { JSDOM = require('jsdom').JSDOM; }
catch (e) { JSDOM = require('/home/hatch/workspace/pleione-fork/node_modules/jsdom').JSDOM; }

const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, 'app', f), 'utf8');

let html = read('index.html');
html = html.replace('<script src="portraits.js"></script>', () => '<script>' + read('portraits.js') + '</script>');
html = html.replace('<script src="logos.js"></script>', () => '<script>' + read('logos.js') + '</script>');
html = html.replace('<script src="app.js"></script>', () => '<script>' + read('app.js') + '</script>');
html = html.replace('<script src="hls.min.js"></script>', '');
html = html.replace(/<link[^>]*>/g, '');

/* ---------------- fake Xtream server ---------------- */
const LIVE_CATS = [
  { category_id: '10', category_name: 'News' },
  { category_id: '11', category_name: 'beIN Sports' },
  { category_id: '12', category_name: 'Quran' },
  /* v1.3.16 (addendum 12a): the owner's exact Show Plus category
     shapes — in Arabic mode NONE of them may stay Latin */
  { category_id: '13', category_name: 'AR Classic movies 2' },
  { category_id: '14', category_name: 'Animation Movies Dubbed 2' },
  { category_id: '15', category_name: 'Latest Ar Movies' },
  { category_id: '16', category_name: 'Ar Movies Collections' },
  { category_id: '17', category_name: 'Ar Classical Movies' },
  { category_id: '18', category_name: 'Movies Library 2026' },
  { category_id: '19', category_name: 'Netflix' }
];
const LIVE_ITEMS = {
  '10': [
    { stream_id: 501, name: 'Al Jazeera', stream_icon: '', category_id: '10', container_extension: 'ts' },
    { stream_id: 503, name: 'CBC HD', stream_icon: '', category_id: '10', container_extension: 'ts' },
    { stream_id: 504, name: '[EG] Al Nahar', stream_icon: '', category_id: '10', container_extension: 'ts' },
    { stream_id: 505, name: 'Unknown Channel XYZ', stream_icon: '', category_id: '10', container_extension: 'ts' },
    { stream_id: 506, name: 'Max Kids HD', stream_icon: '', category_id: '10', container_extension: 'ts' },
    { stream_id: 507, name: 'Beout Q', stream_icon: '', category_id: '10', container_extension: 'ts' },
    /* v1.3.16 (addendum 12a): Al Fajr in its common spellings, and
       a reciter-named channel filed under NEWS (not a Quran
       category) — all three must render Arabic */
    { stream_id: 508, name: 'Al Fajr TV', stream_icon: '', category_id: '10', container_extension: 'ts' },
    { stream_id: 509, name: 'Alfajr', stream_icon: '', category_id: '10', container_extension: 'ts' },
    { stream_id: 510, name: 'Mishary Rashid Alafasy', stream_icon: '', category_id: '10', container_extension: 'ts' }
  ],
  '11': [
    { stream_id: 502, name: 'beIN Sports 1', stream_icon: 'http://img.example/bein.png', category_id: '11', container_extension: 'ts' }
  ],
  '12': []
};
const VOD_CATS = [{ category_id: '20', category_name: 'Movies' }];
const VOD_ITEMS = [
  { stream_id: 601, name: 'Some Movie', stream_icon: '', category_id: '20', container_extension: 'mp4', rating: '9.1' },
  { stream_id: 602, name: 'Max Kids Movie', stream_icon: '', category_id: '20', container_extension: 'mp4' }
];
const SER_CATS = [{ category_id: '30', category_name: 'Series' }];
const SER_ITEMS = [{ series_id: 701, name: 'Some Series', cover: '', category_id: '30' },
  /* v1.3.22: TWO seasons — the seasons-first entry proof */
  { series_id: 702, name: 'Multi Season Series', cover: '', category_id: '30' }];

function route(url) {
  const q = url.includes('?') ? url.slice(url.indexOf('?') + 1) : '';
  const params = new URLSearchParams(q);
  const action = params.get('action');
  const cat = params.get('category_id');
  const vodId = params.get('vod_id');
  const seriesId = params.get('series_id');
  let body;
  if (!action) body = { user_info: { auth: 1, status: 'Active', exp_date: '1893541200' }, server_info: {} };
  /* v1.3.14: exp_date = 2030-01-01 13:00 UTC — a REAL date (not
     the >=2100 lifetime sentinel) so the home expiry line can be
     asserted as «تاريخ الانتهاء: 01-01-2030» */
  else if (action === 'get_live_categories') body = LIVE_CATS;
  else if (action === 'get_live_streams') body = LIVE_ITEMS[cat] || [];
  else if (action === 'get_vod_categories') body = VOD_CATS;
  else if (action === 'get_vod_streams') body = VOD_ITEMS;
  else if (action === 'get_series_categories') body = SER_CATS;
  else if (action === 'get_series') body = SER_ITEMS;
  /* v1.3.14: the detail page's metadata endpoints.
     v1.3.15: duration_secs (6300) is the REAL length; the duration
     string is a decoy ('0:19:03') that must never reach a chip.
     602's info carries a poster image so the detail backdrop's
     poster fallback is exercised; the series info carries a real
     backdrop_path so the server backdrop wins there. */
  else if (action === 'get_vod_info') body = {
    info: { name: 'Some Movie', plot: 'قصة الفيلم التجريبية عن بطل يبحث عن كنز قديم', cast: 'ممثل أول، ممثل ثان',
            director: 'مخرج تجريبي', genre: 'دراما', duration: '0:19:03', duration_secs: 6300, rating: '9.1',
            releasedate: '2021-05-04',
            movie_image: vodId === '602' ? 'http://img.example/movie602.jpg' : '', backdrop_path: '' },
    movie_data: { stream_id: 601, container_extension: 'mp4' }
  };
  /* v1.3.22: 702 carries TWO seasons for the seasons-first proof */
  else if (action === 'get_series_info' && seriesId === '702') body = {
    info: { name: 'Multi Season Series', cover: '', plot: 'قصة مسلسل بموسمين', cast: 'ممثل أول',
            genre: 'دراما', rating: '8.5', releaseDate: '2022-03-01', backdrop_path: '' },
    episodes: { '1': [{ id: 811, title: 'حلقة أ١', episode_num: 1, container_extension: 'mp4', info: {} },
                      { id: 812, title: 'حلقة أ٢', episode_num: 2, container_extension: 'mp4', info: {} }],
                '2': [{ id: 821, title: 'حلقة ب١', episode_num: 1, container_extension: 'mp4', info: {} }] },
    seasons: [{ season_number: 1, name: 'Season 1', episode_count: 2, cover: '' },
              { season_number: 2, name: 'Season 2', episode_count: 1, cover: '' }]
  };
  else if (action === 'get_series_info') body = {
    info: { name: 'Some Series', cover: '', plot: 'قصة المسلسل التجريبية', cast: 'ممثل أول',
            genre: 'دراما', rating: '8.0', releaseDate: '2019-03-01', backdrop_path: ['http://img.example/bd701.jpg'] },
    episodes: { '1': [{ id: 801, title: 'الحلقة الأولى', episode_num: 1, container_extension: 'mp4', info: {} }] },
    seasons: [{ season_number: 1, name: 'Season 1', episode_count: 1, cover: '' }]
  };
  else body = {};
  return { status: 200, body: JSON.stringify(body) };
}

const ACCOUNT_KEY = 'http://fixture.local|u';
const LEGACY_FAVS = {};
LEGACY_FAVS[ACCOUNT_KEY] = [
  { kind: 'live', id: '502', name: 'beIN Sports 1', logo: '', cat: '11' },
  { kind: 'live', id: '501', name: 'Al Jazeera', logo: '', cat: '10' }
];

const dom = new JSDOM(html, {
  url: 'http://fixture.local/',
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  beforeParse(window) {
    window.XMLHttpRequest = class {
      open(m, url) { this.url = url; }
      setRequestHeader() {}
      send() {
        const self = this;
        setTimeout(() => {
          const r = route(self.url || '');
          self.readyState = 4; self.status = r.status; self.responseText = r.body;
          if (self.onreadystatechange) self.onreadystatechange();
        }, 0);
      }
    };
    window.localStorage.setItem('wesaltv_session_v1',
      JSON.stringify({ server: 'http://fixture.local', username: 'u', password: 'p', name: 'Fixture' }));
    /* v1.3.14: the matching saved account — the boot login must
       capture the auth exp_date into this record */
    window.localStorage.setItem('wesal_accounts',
      JSON.stringify([{ name: 'Fixture', server: 'http://fixture.local', user: 'u', pass: 'p' }]));
    /* a legacy favorite stored by 1.3.9 as kind 'live' from a sports
       category — 1.3.10 must re-file it under Sport */
    window.localStorage.setItem('wesaltv_favs_v1', JSON.stringify(LEGACY_FAVS));
  }
});
const { window } = dom;
const { document } = window;

let passed = 0, failed = 0;
function assert(name, cond, extra) {
  if (cond) { passed++; console.log('ok: ' + name); }
  else { failed++; console.log('FAIL: ' + name + (extra ? ' -> ' + extra : '')); }
}
function waitFor(fn, timeout, label) {
  return new Promise((resolve, reject) => {
    const t0 = Date.now();
    (function poll() {
      let v;
      try { v = fn(); } catch (e) { v = null; }
      if (v) return resolve(v);
      if (Date.now() - t0 > (timeout || 6000)) return reject(new Error('timeout: ' + label));
      setTimeout(poll, 50);
    })();
  });
}
const $ = id => document.getElementById(id);
function tileById(id) {
  return document.querySelector('.tile[data-id="' + id + '"]');
}
function sideRow(view) {
  return document.querySelector('.side-row[data-view="' + view + '"]');
}
function store(key) {
  const raw = window.localStorage.getItem(key);
  const o = raw ? JSON.parse(raw) : {};
  return o[ACCOUNT_KEY] || [];
}
function back() {
  const ev = new window.KeyboardEvent('keydown', { bubbles: true, cancelable: true });
  Object.defineProperty(ev, 'keyCode', { value: 461 });
  document.dispatchEvent(ev);
}

(async function main() {
  /* boot -> home */
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home active');
  assert('boots to home with saved session', true);
  const stamp = document.querySelector('.set-version');
  assert('settings stamp element exists', !!stamp);

  /* ---------- dictionary + logos on rendered Live tiles ---------- */
  document.querySelector('.home-tile[data-nav="live"]').click();
  await waitFor(() => tileById('501'), 6000, 'news tiles render');
  const t501 = tileById('501'), t503 = tileById('503'), t504 = tileById('504'), t505 = tileById('505');
  assert('Al Jazeera tile name localized', t501.querySelector('.tname').textContent === 'الجزيرة',
    t501.querySelector('.tname').textContent);
  assert('Al Jazeera tile shows bundled logo', (t501.querySelector('img') || {}).src?.includes('logos/al-jazeera.png'),
    (t501.querySelector('img') || {}).src);
  assert('CBC HD localized via decoration strip', t503.querySelector('.tname').textContent === 'سي بي سي',
    t503.querySelector('.tname').textContent);
  assert('CBC HD shows bundled logo', (t503.querySelector('img') || {}).src?.includes('logos/cbc.png'));
  assert('[EG] Al Nahar localized, decoration dropped', t504.querySelector('.tname').textContent === 'النهار',
    t504.querySelector('.tname').textContent);
  assert('Al Nahar shows bundled logo', (t504.querySelector('img') || {}).src?.includes('logos/al-nahar.png'));
  assert('unknown channel keeps its name', t505.querySelector('.tname').textContent === 'Unknown Channel XYZ');
  assert('unknown channel has no img (name tile)', !t505.querySelector('img'));

  /* ---------- v1.3.11: designed name tile + word-level Arabicization ---------- */
  const nt505 = t505.querySelector('.nt-name');
  assert('name tile is DESIGNED (per-name gradient inline)', !!nt505 && /linear-gradient\(160deg, hsl\(/.test(nt505.getAttribute('style') || ''),
    nt505 && nt505.getAttribute('style'));
  const t506 = tileById('506'), t507 = tileById('507');
  assert('«Max Kids HD» word-Arabized to «ماكس أطفال»', t506.querySelector('.tname').textContent === 'ماكس أطفال',
    t506.querySelector('.tname').textContent);
  assert('«Beout Q» (no mappable words) stays as-is', t507.querySelector('.tname').textContent === 'Beout Q',
    t507.querySelector('.tname').textContent);
  /* the two name tiles carry DIFFERENT gradients (name-derived) */
  const nt506 = t506.querySelector('.nt-name');
  assert('name-tile gradient is name-derived (differs per name)',
    !!nt506 && nt505 && nt506.getAttribute('style') !== nt505.getAttribute('style'));

  /* ---------- v1.3.11: i18n parity — all 30 tables, identical keys.
     app.js is an IIFE, so STRINGS is not a window global: evaluate
     the literal straight out of the source instead ---------- */
  const appSrc = fs.readFileSync(path.join(__dirname, '..', 'app', 'app.js'), 'utf8');
  const sMatch = appSrc.match(/var STRINGS = (\{[\s\S]*?\n\});/);
  const tables = eval('(' + sMatch[1] + ')');
  const codes = Object.keys(tables);
  const refKeys = Object.keys(tables.ar).sort().join(',');
  assert('30 language tables present', codes.length === 30, codes.length);
  assert('every table has the identical key set (incl. contact_whatsapp/mini_*)',
    codes.every(c => Object.keys(tables[c]).sort().join(',') === refKeys) &&
    ['contact_whatsapp', 'mini_shrink', 'mini_grow', 'mini_close'].every(k => k in tables.ar));
  /* v1.3.16 (item 4): the speed control is REMOVED — no table may
     carry its keys any more */
  assert('i18n: no speed keys survive in any table',
    !('speed' in tables.ar) && !('speed_unavailable' in tables.ar));

  /* ---------- v1.3.11: pictures audit helper — forcibly break every
     icon on a surface; each tile must land on a designed name tile
     (never a bare/empty image area) ---------- */
  function auditSurface(label, rootEl) {
    const tiles = rootEl.querySelectorAll('.tile');
    let okAll = tiles.length > 0, detail = '';
    tiles.forEach(tl => {
      let img = tl.querySelector('img'), guard = 0;
      while (img && guard++ < 4) { window.tileImgErr(img); img = tl.querySelector('img'); }
      const thumb = tl.querySelector('.thumb');
      const landed = !!tl.querySelector('.nt-name') || (thumb && thumb.classList.contains('nt-on'));
      if (!landed) { okAll = false; detail = 'tile ' + tl.getAttribute('data-id') + ' bare'; }
    });
    assert('pictures audit [' + label + ']: every tile lands on icon/logo/portrait/name-tile', okAll, detail);
  }
  auditSurface('live browse grid', $('browse-grid'));

  /* ---------- hearts: section keys on tiles ---------- */
  assert('news tile heart keyed live', t501.querySelector('.fav-heart').getAttribute('data-hk') === 'live');
  /* legacy favs (seeded) light the right hearts: 501 in Live, 502 in Sport */
  assert('legacy live fav lights Al Jazeera heart', t501.querySelector('.fav-heart').classList.contains('on'));
  /* open the sports category */
  document.querySelector('.side-row[data-cat="11"]').click();
  await waitFor(() => tileById('502'), 6000, 'sports tiles render');
  const t502 = tileById('502');
  assert('beIN Sports 1 localized with number kept', t502.querySelector('.tname').textContent === 'بي إن سبورت 1',
    t502.querySelector('.tname').textContent);
  assert('sports tile heart keyed sport', t502.querySelector('.fav-heart').getAttribute('data-hk') === 'sport');
  assert('legacy sports fav re-filed: heart lit in catalog', t502.querySelector('.fav-heart').classList.contains('on'));

  /* ---------- per-section favorites grids ---------- */
  sideRow('favs').click();
  await waitFor(() => tileById('501'), 6000, 'live-session favs render');
  await new Promise(r => setTimeout(r, 400));   /* let any wrong tile land */
  assert('Live session favs contain only Al Jazeera (legacy sports entry filed away)',
    !!tileById('501') && !tileById('502'));
  auditSurface('live favorites (snap tiles)', $('browse-grid'));
  /* heart the movie too, then check Movies favs isolation */
  back(); /* -> home */
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home again');
  document.querySelector('.home-tile[data-nav="sport"]').click();
  await waitFor(() => sideRow('favs'), 6000, 'sport browse renders');
  sideRow('favs').click();
  await waitFor(() => tileById('502'), 6000, 'sport favs render');
  assert('Sport session favs contain beIN only', !!tileById('502') && !tileById('501'));

  /* un-heart beIN inside Sport favs -> stored entry removed */
  tileById('502').querySelector('.fav-heart').click();
  await waitFor(() => store('wesaltv_favs_v1').every(e => String(e.id) !== '502'), 3000, 'fav removed');
  assert('un-heart in Sport favs removes the stored entry', true);
  assert('Al Jazeera fav untouched', store('wesaltv_favs_v1').some(e => String(e.id) === '501'));

  /* ---------- recording kinds: heart + history follow the section ---------- */
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home 3');
  document.querySelector('.home-tile[data-nav="live"]').click();
  await waitFor(() => tileById('501'), 6000, 'news tiles again');
  document.querySelector('.side-row[data-cat="11"]').click();
  await waitFor(() => tileById('502'), 6000, 'sports tiles again');
  tileById('502').querySelector('.fav-heart').click();
  const fav502 = store('wesaltv_favs_v1').find(e => String(e.id) === '502');
  assert('hearting a match stores kind sport', !!fav502 && fav502.kind === 'sport', JSON.stringify(fav502));
  /* play the match -> history kind sport; play news -> history kind live */
  tileById('502').click();
  await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'player opens');
  const hist502 = store('wesaltv_history_v1').find(e => String(e.id) === '502');
  assert('playing a match records history kind sport', !!hist502 && hist502.kind === 'sport', JSON.stringify(hist502));
  back();
  await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'back to browse');
  document.querySelector('.side-row[data-cat="10"]').click();
  await waitFor(() => tileById('501'), 6000, 'news tiles 3');
  tileById('501').click();
  await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'player opens 2');
  const hist501 = store('wesaltv_history_v1').find(e => String(e.id) === '501');
  assert('playing news records history kind live', !!hist501 && hist501.kind === 'live', JSON.stringify(hist501));
  back();
  await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'back to browse 2');
  /* Live history view: only the news entry */
  sideRow('history').click();
  await waitFor(() => tileById('501'), 6000, 'live history renders');
  assert('Live history shows news, not the match', !!tileById('501') && !tileById('502'));
  /* Sport history view: only the match */
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home 4');
  document.querySelector('.home-tile[data-nav="sport"]').click();
  await waitFor(() => sideRow('history'), 6000, 'sport browse 2');
  sideRow('history').click();
  await waitFor(() => tileById('502'), 6000, 'sport history renders');
  assert('Sport history shows the match, not news', !!tileById('502') && !tileById('501'));

  /* ---------- v1.3.11: pictures audit on the remaining surfaces ---------- */
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home 5');
  document.querySelector('.home-tile[data-nav="movies"]').click();
  await waitFor(() => tileById('602'), 6000, 'movies render');
  assert('movie TITLES are never word-translated', tileById('602').querySelector('.tname').textContent === 'Max Kids Movie',
    tileById('602').querySelector('.tname').textContent);
  auditSurface('movies grid', $('browse-grid'));
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home 6');
  document.querySelector('.home-tile[data-nav="series"]').click();
  await waitFor(() => tileById('701'), 6000, 'series render');
  auditSurface('series grid', $('browse-grid'));
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home 7');
  document.querySelector('.home-btn[data-nav="search"]').click();
  await waitFor(() => $('screen-search').classList.contains('active'), 6000, 'search opens');
  $('search-input').value = 'Max';
  $('search-input').dispatchEvent(new window.Event('input', { bubbles: true }));
  await waitFor(() => $('search-grid').querySelector('.tile'), 6000, 'search results render');
  auditSurface('search results', $('search-grid'));
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home 8');
  document.querySelector('.home-tile[data-nav="live"]').click();
  await waitFor(() => sideRow('history'), 6000, 'live browse 3');
  sideRow('history').click();
  await waitFor(() => tileById('501'), 6000, 'live history 2');
  auditSurface('live history (snap tiles)', $('browse-grid'));

  /* ---------- v1.3.12: mini player — the video NEVER moves ----------
     v1.3.11 reparented the <video> into a floating frame; webOS's
     media stack reset the pipeline on the move and the owner's TV
     showed the error screen over a black frame. v1.3.12: mini is a
     class on the player screen itself. Spies on the media element
     prove shrink/grow issue ZERO play/pause/load calls and zero
     src mutations; close is a real stop and MAY touch the pipeline. */
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home 9');
  document.querySelector('.home-tile[data-nav="movies"]').click();
  await waitFor(() => tileById('601'), 6000, 'movies again');
  tileById('601').click();
  /* v1.3.14: a film lands on its detail page first — «شاهد الآن»
     is what starts playback (the mini assertions below are
     unchanged: they begin once the player is up) */
  await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'detail for mini');
  $('detail-watch').click();
  await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'player for mini');
  const vid = document.querySelector('video');
  assert('mini: stream loaded before shrink', (vid.getAttribute('src') || '').includes('/movie/u/p/601'),
    vid.getAttribute('src'));
  const proto = window.HTMLMediaElement.prototype;
  const calls = { play: 0, pause: 0, load: 0 };
  const origMethods = {};
  ['play', 'pause', 'load'].forEach(m => {
    origMethods[m] = proto[m];
    proto[m] = function () { calls[m]++; return origMethods[m].apply(this, arguments); };
  });
  let srcSets = 0;
  const srcObs = new window.MutationObserver(recs => {
    recs.forEach(r => { if (r.attributeName === 'src') srcSets++; });
  });
  srcObs.observe(vid, { attributes: true, attributeFilter: ['src'] });
  const callsNow = () => 'play=' + calls.play + ' pause=' + calls.pause + ' load=' + calls.load + ' srcSets=' + srcSets;
  const zeroCalls = () => calls.play === 0 && calls.pause === 0 && calls.load === 0 && srcSets === 0;
  $('pb-shrink').click();
  assert('mini: player screen carries the mini class after shrink', $('screen-player').classList.contains('mini'));
  assert('mini: video element NEVER moved (still inside the player screen)', vid.parentNode === $('screen-player'));
  /* v1.3.14: the player was opened FROM the detail page, so the
     shrink lands back on the detail screen (the player's origin) */
  assert('mini: back on the detail screen while the player floats', $('screen-detail').classList.contains('active'));
  assert('mini: stream NOT released by shrink', (vid.getAttribute('src') || '').includes('/movie/u/p/601'));
  assert('mini: ZERO media calls on shrink (play/pause/load/src)', zeroCalls(), callsNow());
  $('mini-grow').click();
  assert('mini: grow returns to the player screen', $('screen-player').classList.contains('active'));
  assert('mini: mini class removed after grow', !$('screen-player').classList.contains('mini'));
  assert('mini: video element still home after grow', vid.parentNode === $('screen-player'));
  assert('mini: ZERO media calls on grow', zeroCalls(), callsNow());
  $('pb-shrink').click();
  assert('mini: shrink again — mini class back, video unmoved',
    $('screen-player').classList.contains('mini') && vid.parentNode === $('screen-player'));
  assert('mini: still ZERO media calls after the second shrink', zeroCalls(), callsNow());
  $('mini-close').click();
  assert('mini: close releases the stream', !vid.getAttribute('src'), vid.getAttribute('src'));
  assert('mini: close clears the mini class', !$('screen-player').classList.contains('mini'));
  assert('mini: close is a REAL stop (pause+load went through the pipeline)',
    calls.pause > 0 && calls.load > 0, callsNow());
  srcObs.disconnect();
  ['play', 'pause', 'load'].forEach(m => { proto[m] = origMethods[m]; });

  /* ---------- v1.3.13: form Enter advancement ----------
     The owner: «كل لما بملا أي خانة وبدوس Enter مش بيجيبني للي
     بعديها». Enter on a form field must walk the form:
     name -> server -> user -> password -> «حفظ ودخول» (and
     user -> password -> «حفظ» on the edit form), never submit
     mid-way, and a rapid double-Enter (the webOS IME delivers one
     confirm as two keydowns) must not skip a field. Chain-walk
     Enters are spaced past the 400ms echo guard — typing a field
     takes longer than that in real use; the raw rapid-fire case
     is asserted separately below. */
  function enterOn(el) {
    const ev = new window.KeyboardEvent('keydown', { bubbles: true, cancelable: true });
    Object.defineProperty(ev, 'keyCode', { value: 13 });
    el.dispatchEvent(ev);
  }
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  async function enterKey(el) { el.focus(); enterOn(el); await sleep(500); }
  /* Back out of a form/search screen takes two presses when a field
     holds DOM focus (the first only leaves the field, by design) */
  async function backTo(screenId) {
    for (let i = 0; i < 5 && !$(screenId).classList.contains('active'); i++) { back(); await sleep(350); }
  }
  for (let gi = 0; gi < 4 && !$('screen-home').classList.contains('active'); gi++) { back(); await sleep(350); }
  assert('home before the form tests', $('screen-home').classList.contains('active'));
  /* the search box is in NO chain: Enter there changes nothing */
  document.querySelector('.home-btn[data-nav="search"]').click();
  await waitFor(() => $('screen-search').classList.contains('active'), 6000, 'search opens for Enter check');
  $('search-input').focus();
  enterOn($('search-input'));
  assert('search box: Enter does NOT advance or leave the field', document.activeElement === $('search-input'));
  await backTo('screen-home');
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home after search check');
  /* --- add-account form --- */
  document.querySelector('.home-btn[data-nav="accounts"]').click();
  await waitFor(() => $('screen-accounts').classList.contains('active'), 6000, 'accounts open');
  /* v1.3.21: the pre-home flow (accounts list + add/edit forms)
     carries the Movies hero art as a FADED contain-fit backdrop
     — never on home — and every pre-home QR block stacks its
     caption UNDER the code (the beside layout clipped it at the
     accounts screen's edge in the owner's photo) */
  ['screen-accounts', 'screen-add-account', 'screen-edit-account'].forEach(id => {
    const bd = document.querySelector('#' + id + ' .prehome-backdrop');
    assert('v1.3.21: ' + id + ' carries the faded Movies backdrop',
      !!bd && bd.getAttribute('src') === 'tiles/tile-movies.jpg');
    const qb = document.querySelector('#' + id + ' .qr-block');
    const qImg = qb && qb.querySelector('.qr-img');
    const qCap = qb && qb.querySelector('.qr-caption');
    assert('v1.3.21: ' + id + ' QR caption follows the code inside its block (under it)',
      !!qImg && !!qCap &&
      !!((qImg.compareDocumentPosition(qCap) & window.Node.DOCUMENT_POSITION_FOLLOWING)));
  });
  assert('v1.3.21: home carries NO pre-home backdrop',
    !document.querySelector('#screen-home .prehome-backdrop'));
  const cssPre = fs.readFileSync(path.join(__dirname, '..', 'app', 'style.css'), 'utf8');
  assert('v1.3.21: CSS pins — backdrop absolute + contain + faded, content stacked above, QR block is a column',
    /\.prehome-backdrop\s*\{[^}]*position:\s*absolute/.test(cssPre) &&
    /\.prehome-backdrop\s*\{[^}]*object-fit:\s*contain/.test(cssPre) &&
    /\.prehome-backdrop\s*\{[^}]*opacity:\s*0\./.test(cssPre) &&
    /#screen-accounts \.accounts-list[^{]*\{[^}]*z-index:\s*1/.test(cssPre) &&
    /\.qr-block\s*\{[^}]*flex-direction:\s*column/.test(cssPre));
  $('add-account-btn').click();
  await waitFor(() => $('screen-add-account').classList.contains('active'), 6000, 'add-account form opens');
  assert('form opens on our gateway with the name locked', $('add-name').readOnly === true);
  $('add-server').value = 'http://foreign.example:8080';
  $('add-server').dispatchEvent(new window.Event('input', { bubbles: true }));
  assert('a foreign server unlocks the name field',
    !$('add-name').readOnly && $('add-name').classList.contains('focusable'));
  /* fill everything up front: an accidental submit would flip the
     error line to «checking» synchronously — a hard probe */
  $('add-name').value = 'Test'; $('add-user').value = 'u1'; $('add-pass').value = 'p1';
  const noSubmit = () => $('add-error').textContent === '' && $('screen-add-account').classList.contains('active');
  await enterKey($('add-name'));
  assert('Enter on name advances to server (DOM + visual focus)',
    document.activeElement === $('add-server') && $('add-server').classList.contains('focused'));
  assert('no submission after the name Enter', noSubmit());
  await enterKey($('add-server'));
  assert('Enter on server advances to username', document.activeElement === $('add-user'));
  assert('no submission after the server Enter', noSubmit());
  await enterKey($('add-user'));
  assert('Enter on username advances to password', document.activeElement === $('add-pass'));
  await enterKey($('add-pass'));
  assert('Enter on password lands on «حفظ ودخول» (focused, keyboard closed)',
    $('add-save-btn').classList.contains('focused') && document.activeElement === document.body);
  assert('landing on the save button does NOT submit', noSubmit());
  /* the IME echo: a second Enter landing on the just-advanced-to
     field inside the guard window must not skip a field */
  $('add-name').focus();
  enterOn($('add-name'));
  enterOn($('add-server'));   /* the echo, same confirm */
  assert('rapid double-Enter does not skip a field', document.activeElement === $('add-server'));
  await sleep(500);
  enterOn($('add-server'));
  assert('Enter after the guard window advances normally', document.activeElement === $('add-user'));
  /* with the name locked (our gateway), server -> username directly */
  $('add-server').value = 'https://tv.wesaltv.workers.dev';
  $('add-server').dispatchEvent(new window.Event('input', { bubbles: true }));
  assert('the gateway server re-locks the name',
    $('add-name').readOnly === true && !$('add-name').classList.contains('focusable'));
  await enterKey($('add-server'));
  assert('name locked: Enter on server goes straight to username', document.activeElement === $('add-user'));
  /* --- edit-account form (Settings -> account -> edit credentials) --- */
  await backTo('screen-accounts');
  await waitFor(() => $('screen-accounts').classList.contains('active'), 6000, 'back to accounts');
  await backTo('screen-home');
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home before settings');
  document.querySelector('.home-btn[data-nav="settings"]').click();
  await waitFor(() => $('screen-settings').classList.contains('active'), 6000, 'settings open');
  document.querySelector('.side-row[data-sec="account"]').click();
  await waitFor(() => document.querySelector('.set-opt[data-act="edit-creds"]'), 6000, 'account section renders');
  document.querySelector('.set-opt[data-act="edit-creds"]').click();
  await waitFor(() => $('screen-edit-account').classList.contains('active'), 6000, 'edit-account form opens');
  await enterKey($('edit-user'));
  assert('edit form: Enter on username advances to password', document.activeElement === $('edit-pass'));
  await enterKey($('edit-pass'));
  assert('edit form: Enter on password lands on «حفظ»',
    $('edit-save-btn').classList.contains('focused') && document.activeElement === document.body);
  assert('edit form: landing on save does not submit',
    $('edit-error').textContent === '' && $('screen-edit-account').classList.contains('active'));

  /* ---------- v1.3.14: home redesign ---------- */
  await backTo('screen-home');
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home for 1.3.14');
  const hrNow = new Date().getHours();
  /* v1.3.19 (addendum 8): the greeting carries the LOGIN
     USERNAME, not the account's display name */
  assert('home: greeting shows the time-aware greeting + the login username (not the display name)',
    $('home-greet').textContent.includes(hrNow < 12 ? 'صباح الخير' : 'مساء الخير') &&
    $('home-greet').textContent.includes('، u') &&
    !$('home-greet').textContent.includes('Fixture'), $('home-greet').textContent);
  /* v1.3.16 (addenda 7+8): 12-hour clock, and clock+date live in
     the header CENTER block — no clock element in the buttons block */
  assert('home: clock renders 12-hour with ص/م', /^\d{1,2}:\d{2} (ص|م)$/.test($('home-clock').textContent), $('home-clock').textContent);
  assert('home: clock + date live inside the header center container',
    !!document.querySelector('.home-top-center #home-clock') && !!document.querySelector('.home-top-center #home-date'));
  assert('home: no clock element left in the top-end (buttons) block',
    !document.querySelector('.home-top-end #home-clock') && !document.querySelector('.home-top-end #home-date'));
  assert('home: date line is filled', $('home-date').textContent.length > 3, $('home-date').textContent);
  assert('home: expiry line from the fixture exp_date (2030-01-01)',
    $('home-expire').textContent === 'تاريخ الانتهاء: 01-01-2030' && $('home-expire').style.display !== 'none',
    $('home-expire').textContent);
  const accRec = JSON.parse(window.localStorage.getItem('wesal_accounts') || '[]')[0];
  assert('accounts: exp_date captured into the saved account record',
    !!accRec && accRec.exp === 1893541200, JSON.stringify(accRec));
  assert('home: four top-bar icon buttons (search/accounts/settings/reload)',
    ['search', 'accounts', 'settings', 'reload'].every(n => !!document.querySelector('.hic-btn[data-nav="' + n + '"]')));
  assert('home: hero tiles carry the four sections with Latin subtitles',
    ['live', 'movies', 'series', 'sport'].every(n => !!document.querySelector('.home-tile[data-nav="' + n + '"] .ht-sub')));
  assert('home: QR tile with the scan-to-download caption',
    !!document.querySelector('.home-qr .qr-img') &&
    document.querySelector('.home-qr .qr-caption').textContent === 'امسح الرمز لتحميل التطبيق');
  /* v1.3.15 (item 1): the hero tiles carry the bundled art */
  const artSrcs = Array.from(document.querySelectorAll('.home-tile .ht-art')).map(i => i.getAttribute('src'));
  assert('home: hero tiles use the bundled tile art (live/movies/series/sport)',
    JSON.stringify(artSrcs) === JSON.stringify(['tiles/tile-live.jpg', 'tiles/tile-movies.jpg', 'tiles/tile-series.jpg', 'tiles/tile-sport.jpg']),
    artSrcs.join(','));
  /* v1.3.15 (item 2): the QR tile is LIGHT and never blank — if
     the image is dead (jsdom never loads it, so the boot check
     or this forced call applies the fallback), the short link
     shows in its place */
  const qrImg = document.querySelector('.home-qr .qr-img');
  const qrFb = document.querySelector('.home-qr .qr-fallback');
  /* jsdom does not expand the background shorthand into a
     computed color — assert the stylesheet rule here; the
     Chrome suite asserts the real computed color */
  const cssTxt = fs.readFileSync(path.join(__dirname, '..', 'app', 'style.css'), 'utf8');
  assert('home: QR tile is LIGHT in the stylesheet (#eef2f9 plate, white QR well)',
    /\.home-qr\s*\{[^}]*background:\s*#eef2f9/.test(cssTxt) &&
    /\.home-qr \.qr-img\s*\{[^}]*background:\s*#fff/.test(cssTxt));
  if (qrFb.style.display !== 'flex') window.qrImgErr(qrImg);
  assert('home: QR image failure swaps in the short-link fallback (tile never blank)',
    qrImg.style.display === 'none' && qrFb.style.display === 'flex' && qrFb.textContent.includes('is.gd/wesaltv'),
    qrFb.textContent);
  /* v1.3.19 (addendum 6): BOTH home pills are gone — «المفضلة»
     (1.3.15) and «المشاهدة الأخيرة» + its picker (removed again
     at the owner's order); the WhatsApp label is not a focus
     stop either (addendum 7) */
  assert('home: no «المفضلة» pill, no «المشاهدة الأخيرة» pill, no picker',
    !document.getElementById('home-favs-pill') && !document.getElementById('home-hist-pill') &&
    !document.getElementById('pick-dialog'));
  assert('home: every home control is a focus stop (4 icons + 4 tiles + continue pill)',
    document.querySelectorAll('#screen-home .focusable').length === 9,
    document.querySelectorAll('#screen-home .focusable').length);
  /* greeting by hour — mock the clock; «تحديث» refreshes it */
  const RealDate = window.Date;
  function mockHour(h) {
    const fixed = new RealDate(); fixed.setHours(h, 15, 0, 0);
    window.Date = class extends RealDate {
      constructor(...a) { super(...(a.length ? a : [fixed.getTime()])); }
      static now() { return fixed.getTime(); }
    };
  }
  mockHour(9);
  document.querySelector('.hic-btn[data-nav="reload"]').click();
  assert('home: morning greeting at hour 9', $('home-greet').textContent.includes('صباح الخير'), $('home-greet').textContent);
  assert('home: clock follows the mocked hour in 12-hour form (9:15 ص)', $('home-clock').textContent === '9:15 ص', $('home-clock').textContent);
  mockHour(20);
  document.querySelector('.hic-btn[data-nav="reload"]').click();
  assert('home: evening greeting at hour 20', $('home-greet').textContent.includes('مساء الخير'), $('home-greet').textContent);
  /* v1.3.21: the owner's exact boundary — at 12 midnight the
     greeting is «صباح الخير», from 12 noon onward it is
     «مساء الخير»: hour < 12 morning, hour >= 12 evening */
  mockHour(0);
  document.querySelector('.hic-btn[data-nav="reload"]').click();
  assert('home: hour 0 (midnight) greets «صباح الخير» (owner boundary)',
    $('home-greet').textContent.includes('صباح الخير'), $('home-greet').textContent);
  mockHour(11);
  document.querySelector('.hic-btn[data-nav="reload"]').click();
  assert('home: hour 11 still greets «صباح الخير» (owner boundary)',
    $('home-greet').textContent.includes('صباح الخير'), $('home-greet').textContent);
  mockHour(12);
  document.querySelector('.hic-btn[data-nav="reload"]').click();
  assert('home: hour 12 (noon) greets «مساء الخير» (owner boundary)',
    $('home-greet').textContent.includes('مساء الخير'), $('home-greet').textContent);
  mockHour(23);
  document.querySelector('.hic-btn[data-nav="reload"]').click();
  assert('home: hour 23 greets «مساء الخير» (owner boundary)',
    $('home-greet').textContent.includes('مساء الخير'), $('home-greet').textContent);
  window.Date = RealDate;
  document.querySelector('.hic-btn[data-nav="reload"]').click();
  await sleep(300);

  /* ---------- v1.3.14: continue-watching pill ---------- */
  assert('home: continue pill hidden with no resumable item', $('home-continue').style.display === 'none');
  const resStore = {}; resStore[ACCOUNT_KEY] = { 'movies|601': { pos: 600, dur: 1200 } };
  window.localStorage.setItem('wesaltv_resume_v1', JSON.stringify(resStore));
  const histStore = {}; histStore[ACCOUNT_KEY] = [
    { kind: 'movies', id: '601', name: 'Some Movie', logo: '', cat: '20' },
    { kind: 'live', id: '501', name: 'Al Jazeera', logo: '', cat: '10' }
  ];
  window.localStorage.setItem('wesaltv_history_v1', JSON.stringify(histStore));
  document.querySelector('.home-tile[data-nav="live"]').click();
  await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'browse for pill check');
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home with pill');
  assert('home: continue pill appears for a resumable movie', $('home-continue').style.display !== 'none');
  assert('home: continue pill names the item', $('home-continue-label').textContent === 'أكمل المشاهدة: Some Movie',
    $('home-continue-label').textContent);
  assert('home: continue pill progress bar at 50%', $('home-continue-fill').style.width === '50%',
    $('home-continue-fill').style.width);
  $('home-continue').click();
  await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'continue plays directly');
  const contSrc = document.querySelector('video').getAttribute('src') || '';
  assert('home: continue plays the movie directly', contSrc.includes('/movie/u/p/601'), contSrc);
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home after continue');

  /* ---------- v1.3.15 (item 4): the pill follows the SAVE
     TIMESTAMP — newest save wins across movies AND episodes.
     History order deliberately disagrees with save order. --- */
  const awayBack = async label => {
    document.querySelector('.home-tile[data-nav="live"]').click();
    await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'away ' + label);
    back();
    await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home ' + label);
  };
  const res2 = {}; res2[ACCOUNT_KEY] = {
    'movies|602': { pos: 300, dur: 1200, ts: 1000 },
    'movies|601': { pos: 600, dur: 1200, ts: 2000 }
  };
  window.localStorage.setItem('wesaltv_resume_v1', JSON.stringify(res2));
  const hist2 = {}; hist2[ACCOUNT_KEY] = [
    { kind: 'movies', id: '602', name: 'Max Kids Movie', logo: '', cat: '20' },
    { kind: 'movies', id: '601', name: 'Some Movie', logo: '', cat: '20' }
  ];
  window.localStorage.setItem('wesaltv_history_v1', JSON.stringify(hist2));
  await awayBack('ts order 1');
  assert('pill: newest SAVE wins over history order (601 saved after 602)',
    $('home-continue-label').textContent === 'أكمل المشاهدة: Some Movie', $('home-continue-label').textContent);
  res2[ACCOUNT_KEY]['movies|601'].ts = 500;
  window.localStorage.setItem('wesaltv_resume_v1', JSON.stringify(res2));
  await awayBack('ts order 2');
  assert('pill: after 602 is saved again it replaces 601',
    $('home-continue-label').textContent === 'أكمل المشاهدة: Max Kids Movie', $('home-continue-label').textContent);
  /* owner addendum: an EPISODE saved last beats every movie, is
     named «Series — Episode», and resumes that exact episode */
  res2[ACCOUNT_KEY]['episode|801'] = { pos: 700, dur: 1500, ts: 3000 };
  window.localStorage.setItem('wesaltv_resume_v1', JSON.stringify(res2));
  const hist3 = {}; hist3[ACCOUNT_KEY] = [
    { kind: 'episode', id: '801', name: 'Some Series — الحلقة الأولى', logo: '', cat: '30',
      url: 'http://fixture.local/series/u/p/801.mp4', type: 'mp4' }
  ].concat(hist2[ACCOUNT_KEY]);
  window.localStorage.setItem('wesaltv_history_v1', JSON.stringify(hist3));
  await awayBack('episode newest');
  assert('pill: a newer EPISODE save wins and is named «Series — Episode»',
    $('home-continue-label').textContent === 'أكمل المشاهدة: Some Series — الحلقة الأولى',
    $('home-continue-label').textContent);
  $('home-continue').click();
  await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'pill resumes the episode');
  const epSrc = document.querySelector('video').getAttribute('src') || '';
  assert('pill: clicking resumes that exact episode', epSrc.includes('/series/u/p/801'), epSrc);
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home after episode pill');
  /* restore the single-movie seed the detail section relies on */
  window.localStorage.setItem('wesaltv_resume_v1', JSON.stringify(resStore));
  window.localStorage.setItem('wesaltv_history_v1', JSON.stringify(histStore));
  await awayBack('restore seed');
  assert('pill: seed restored for the detail section',
    $('home-continue-label').textContent === 'أكمل المشاهدة: Some Movie', $('home-continue-label').textContent);

  /* ---------- v1.3.19 (addendum 6): both home pills removed;
     favorites and history still live inside their sections --- */
  assert('home: favorites + history pills and the picker all stay removed',
    !$('home-favs-pill') && !$('home-hist-pill') && !$('pick-dialog'));
  document.querySelector('.home-tile[data-nav="live"]').click();
  await waitFor(() => tileById('501'), 6000, 'live browse for in-section views');
  /* self-contained: favorite 503 from the catalog view first */
  document.querySelector('.side-row[data-view="cat"][data-cat="all"]').click();
  await waitFor(() => tileById('503'), 6000, 'catalog view for the fav toggle');
  tileById('503').querySelector('.fav-heart').click();
  assert('sections: hearting 503 files it under the live section favorites',
    store('wesaltv_favs_v1').some(e => e.kind === 'live' && String(e.id) === '503'));
  sideRow('favs').click();
  await waitFor(() => document.querySelector('.side-row[data-view="favs"].selected'), 6000, 'live favs view selected');
  assert('sections: favorites view works INSIDE the live section (503 there, the movie is not)',
    !!tileById('503') && !tileById('601'));
  tileById('503').querySelector('.fav-heart').click();   /* cleanup: un-heart it again */
  sideRow('history').click();
  await waitFor(() => tileById('501'), 6000, 'live history view');
  assert('sections: history view works INSIDE the live section (news entry, not the movie)',
    !!tileById('501') && !tileById('601'));
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home after in-section views');

  /* ---------- v1.3.14: sidebar counts + «أضيف مؤخرًا» ---------- */
  document.querySelector('.home-tile[data-nav="live"]').click();
  await waitFor(() => sideRow('cat'), 6000, 'live browse for counts');
  document.querySelector('.side-row[data-view="cat"][data-cat="all"]').click();
  await waitFor(() => {
    const c = document.querySelector('.side-row[data-view="cat"][data-cat="all"] .side-count');
    return c && c.textContent === '10';
  }, 8000, 'all-row count settles');
  assert('browse: «الكل» count = the section total (10)', true);
  const catCount = document.querySelector('.side-row[data-cat="10"] .side-count');
  assert('browse: News category count = 9', !!catCount && catCount.textContent === '9', catCount && catCount.textContent);
  const recRow = sideRow('latest');
  assert('browse: the recent row reads «أضيف مؤخرًا»',
    !!recRow && recRow.querySelector('.side-label').textContent === 'أضيف مؤخرًا', recRow && recRow.textContent);
  assert('browse: recent row count = the number it shows (10)',
    !!recRow && recRow.querySelector('.side-count').textContent === '10');
  recRow.click();
  await waitFor(() => tileById('507'), 6000, 'recent view renders');
  const recOrder = Array.from(document.querySelectorAll('#browse-grid .tile')).map(el => el.getAttribute('data-id'));
  assert('browse: «أضيف مؤخرًا» orders by numeric stream id descending',
    JSON.stringify(recOrder.slice(0, 7)) === JSON.stringify(['510', '509', '508', '507', '506', '505', '504']),
    recOrder.join(','));
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home before movies checks');

  /* ---------- v1.3.14: sort toggle + rating badge + header search ---------- */
  document.querySelector('.home-tile[data-nav="movies"]').click();
  await waitFor(() => tileById('601'), 6000, 'movies for sort/rating');
  const defOrder = Array.from(document.querySelectorAll('#browse-grid .tile')).map(el => el.getAttribute('data-id'));
  assert('browse: default order is the server order', JSON.stringify(defOrder) === JSON.stringify(['601', '602']),
    defOrder.join(','));
  const rb601 = tileById('601').querySelector('.rating-badge');
  assert('tile: rating badge shows the item rating', !!rb601 && rb601.textContent.includes('9.1'), rb601 && rb601.textContent);
  assert('tile: no rating badge when the item carries no rating', !tileById('602').querySelector('.rating-badge'));
  assert('browse: sort toggle starts on «افتراضي»', $('browse-sort').textContent === 'افتراضي', $('browse-sort').textContent);
  $('browse-sort').click();
  await waitFor(() => {
    const ids = Array.from(document.querySelectorAll('#browse-grid .tile')).map(el => el.getAttribute('data-id'));
    return ids[0] === '602';
  }, 6000, 'A-Z reorder lands');
  assert('browse: A-Z orders by displayed title (Max Kids Movie before Some Movie)',
    $('browse-sort').textContent === 'A-Z', $('browse-sort').textContent);
  $('browse-sort').click();
  await waitFor(() => {
    const ids = Array.from(document.querySelectorAll('#browse-grid .tile')).map(el => el.getAttribute('data-id'));
    return ids[0] === '601';
  }, 6000, 'default order restored');
  assert('browse: toggling back restores the server order + «افتراضي»', $('browse-sort').textContent === 'افتراضي');
  $('browse-search').value = 'Max';
  $('browse-search').dispatchEvent(new window.Event('input', { bubbles: true }));
  await waitFor(() => $('screen-search').classList.contains('active'), 6000, 'header search opens the search screen');
  assert('browse: header search carries the typed text into the search box',
    $('search-input').value === 'Max', $('search-input').value);
  await waitFor(() => tileById('602'), 6000, 'header search results render');
  assert('browse: header search finds the movie', !!tileById('602'));
  /* the header search handed DOM focus to the search box, so the
     first Back only leaves the field (the standing typing rule) */
  await backTo('screen-browse');
  await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'back to browse from header search');

  /* ---------- v1.3.14: the DETAIL page ----------
     The owner's approved landing page for a film or a series:
     poster card, title, meta chips (duration / rating / year),
     genre + cast, plot, «شاهد الآن» — and when a saved position
     exists, «أكمل المشاهدة» + «ابدأ من البداية» instead, plus
     «المفضلة». The resume entry seeded above (movies|601 at
     600/1200) is still saved, so 601 opens in the resume state. */
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home for detail');
  document.querySelector('.home-tile[data-nav="movies"]').click();
  await waitFor(() => tileById('601'), 6000, 'movies for detail');
  tileById('601').click();
  await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'movie opens its detail page');
  assert('detail: a movie opens the DETAIL page, not the player directly',
    !$('screen-player').classList.contains('active'));
  assert('detail: title is the movie name', $('detail-title').textContent === 'Some Movie',
    $('detail-title').textContent);
  await waitFor(() => $('detail-plot').textContent.length > 0, 6000, 'detail info loads');
  assert('detail: plot arrives from get_vod_info', $('detail-plot').textContent.includes('قصة الفيلم'),
    $('detail-plot').textContent);
  assert('detail: genre + cast lines filled',
    $('detail-genre').textContent === 'دراما' && $('detail-cast').textContent.includes('ممثل أول'),
    $('detail-genre').textContent + ' / ' + $('detail-cast').textContent);
  const chipsTxt = $('detail-chips').textContent;
  assert('detail: meta chips carry duration + rating + year',
    chipsTxt.includes('1س 45د') && chipsTxt.includes('9.1') && chipsTxt.includes('2021'), chipsTxt);
  /* v1.3.15 (item 5c): the duration chip is duration_secs
     (6300 -> «1س 45د» in the v1.3.16 hours+minutes style) — NEVER
     the decoy string the server also
     sent, and NEVER the saved position (600s = 10:00) */
  assert('detail: chips never show the decoy duration string or the saved position',
    !chipsTxt.includes('0:19:03') && !chipsTxt.includes('10:00'), chipsTxt);
  /* v1.3.15 (item 5a): 601 has no backdrop and no poster image,
     so the backdrop layer stays hidden (designed tile instead) */
  assert('detail: no backdrop/poster image -> the backdrop layer stays hidden',
    $('detail-backdrop').style.display === 'none');
  assert('detail: poster card present (image or the designed name tile)',
    $('detail-poster').style.display !== 'none' || $('detail-poster-nt').style.display !== 'none');
  assert('detail: resume state shows «أكمل المشاهدة» + «ابدأ من البداية», «شاهد الآن» hidden',
    $('detail-continue').style.display !== 'none' && $('detail-restart').style.display !== 'none' &&
    $('detail-watch').style.display === 'none');
  assert('detail: continue names the saved position (10:00 of 20:00)',
    $('detail-continue').textContent.includes('10:00'), $('detail-continue').textContent);
  assert('detail: «المفضلة» button present', $('detail-fav').textContent === 'المفضلة');
  $('detail-fav').click();
  assert('detail: «المفضلة» marks the movie as favorite in place',
    $('detail-fav').classList.contains('on') && store('wesaltv_favs_v1').some(e => String(e.id) === '601'));
  $('detail-fav').click();
  assert('detail: «المفضلة» toggles back off',
    !$('detail-fav').classList.contains('on') && !store('wesaltv_favs_v1').some(e => String(e.id) === '601'));
  $('detail-continue').click();
  await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'continue from detail plays');
  const dSrc = document.querySelector('video').getAttribute('src') || '';
  assert('detail: «أكمل المشاهدة» plays the movie', dSrc.includes('/movie/u/p/601'), dSrc);
  back();
  await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'back from player lands on detail');
  assert('detail: Back from the player returns to the detail page', true);
  back();
  await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'back from detail lands on browse');
  /* a fresh movie (no saved position): «شاهد الآن» only */
  tileById('602').click();
  await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'detail for the fresh movie');
  assert('detail: fresh movie shows «شاهد الآن» and no resume pair',
    $('detail-watch').style.display !== 'none' && $('detail-continue').style.display === 'none' &&
    $('detail-restart').style.display === 'none');
  /* v1.3.15 (item 5a): the server sent NO backdrop for 602, so
     the backdrop falls back to the item's poster image */
  await waitFor(() => $('detail-backdrop').getAttribute('src') === 'http://img.example/movie602.jpg',
    6000, 'backdrop falls back to the poster');
  assert('detail: backdrop falls back to the poster image when the server sends none',
    $('detail-backdrop').style.display !== 'none');
  $('detail-watch').click();
  await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'watch-now plays');
  back();
  await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'back to detail 2');
  back();
  await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'back to browse 2');

  /* ---------- v1.3.15 (item 5d): the resume pair, proven through
     the player's REAL write path — nothing is seeded for 602.
     The media clock is stubbed on the element; exiting must
     stamp a real entry (pos + ts), reopening must show the
     pair, «أكمل المشاهدة» resumes, «ابدأ من البداية» wipes. - */
  tileById('602').click();
  await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'e2e: fresh 602 detail');
  assert('e2e: 602 opens fresh («شاهد الآن» only)',
    $('detail-watch').style.display !== 'none' && $('detail-continue').style.display === 'none');
  $('detail-watch').click();
  await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'e2e: 602 plays');
  const mvid = document.querySelector('video');
  let fakeT = 500;
  Object.defineProperty(vid, 'currentTime', { configurable: true, get: () => fakeT, set: v => { fakeT = v; } });
  Object.defineProperty(vid, 'duration', { configurable: true, get: () => 1200 });
  back();   /* exit at t=500 — the player itself writes the entry */
  await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'e2e: exit lands on detail');
  const e2eEntry = (store('wesaltv_resume_v1') || {})['movies|602'];
  assert('e2e: the player stamped a resume entry on exit (pos 500 + numeric ts)',
    !!e2eEntry && e2eEntry.pos === 500 && typeof e2eEntry.ts === 'number' && e2eEntry.ts > 0,
    JSON.stringify(e2eEntry));
  await waitFor(() => $('detail-continue').style.display !== 'none', 6000, 'e2e: pair appears');
  assert('e2e: reopening shows the pair, continue naming the position (8:20)',
    $('detail-restart').style.display !== 'none' && $('detail-watch').style.display === 'none' &&
    $('detail-continue').textContent.includes('8:20'), $('detail-continue').textContent);
  mvid.currentTime = 0;   /* zero the stub clock: the app itself must re-apply 500 */
  $('detail-continue').click();
  await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'e2e: continue plays');
  mvid.dispatchEvent(new window.Event('loadedmetadata'));
  assert('e2e: continue applies the saved position to the player (500)',
    fakeT === 500, String(fakeT));
  back();
  await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'e2e: back to detail');
  mvid.currentTime = 0;   /* via the stub setter — start-over must not re-save 500 on exit */
  $('detail-restart').click();
  await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'e2e: start-over plays');
  assert('e2e: start-over wiped the saved entry first',
    !(store('wesaltv_resume_v1') || {})['movies|602']);
  back();
  await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'e2e: back to detail after start-over');
  await waitFor(() => $('detail-watch').style.display !== 'none' && $('detail-continue').style.display === 'none',
    6000, 'e2e: watch-now state restored');
  assert('e2e: the page is back to the «شاهد الآن» state', true);
  delete mvid.currentTime; delete mvid.duration;
  back();
  await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'e2e: back to browse');
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home after detail');
  /* v1.3.22 (owner's order): SEASONS FIRST — a series tile lands
     DIRECTLY on the seasons/episodes screen; the detail page is
     never a gate for series (the 1.3.15-era series-detail flow
     asserted here before is superseded). 701 has ONE season, so
     it lands on that season's episodes. The episode's resume is
     proven through the home continue pill — the flow that
     replaces the old detail-page «أكمل المشاهدة» pair. */
  document.querySelector('.home-tile[data-nav="series"]').click();
  await waitFor(() => tileById('701'), 6000, 'series for seasons-first');
  tileById('701').click();
  await waitFor(() => $('screen-episodes').classList.contains('active'), 6000, 'series opens episodes directly');
  await waitFor(() => document.querySelector('.ep-row'), 6000, 'episode rows render');
  assert('seasons-first: a single-season series lands on its episodes, NOT a detail page',
    !$('screen-detail').classList.contains('active') && !!document.querySelector('.ep-row'));
  assert('seasons-first: the episodes screen is headed by the series name',
    $('ep-title').textContent === 'Some Series', $('ep-title').textContent);
  /* series resume through the REAL write path — play the
     episode, exit at t=700 (stubbed clock) */
  document.querySelector('.ep-row').click();
  await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'episode plays');
  const evid = document.querySelector('video');
  let eFakeT = 700;
  Object.defineProperty(evid, 'currentTime', { configurable: true, get: () => eFakeT, set: v => { eFakeT = v; } });
  Object.defineProperty(evid, 'duration', { configurable: true, get: () => 1500 });
  back();   /* exit at t=700 — the player writes the entry */
  await waitFor(() => $('screen-episodes').classList.contains('active'), 6000, 'exit lands on episodes');
  const epEntry = (store('wesaltv_resume_v1') || {})['episode|801'];
  assert('series e2e: exiting the episode stamped its resume entry (pos 700 + ts)',
    !!epEntry && epEntry.pos === 700 && typeof epEntry.ts === 'number' && epEntry.ts > 0,
    JSON.stringify(epEntry));
  back();
  await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'back from episodes lands on browse (no detail page)');
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home for the episode pill');
  await waitFor(() => $('home-continue').style.display !== 'none', 6000, 'episode pill appears');
  assert('series e2e: the home continue pill offers the resumable episode',
    $('home-continue-label').textContent.includes('Some Series') &&
    $('home-continue-label').textContent.includes('الحلقة الأولى'),
    $('home-continue-label').textContent);
  evid.currentTime = 0;   /* zero the stub: the app must re-apply 700 */
  $('home-continue').click();
  await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'pill continue plays');
  const ecSrc = document.querySelector('video').getAttribute('src') || '';
  assert('series e2e: the pill resumes episode 801', ecSrc.includes('/series/u/p/801'), ecSrc);
  evid.dispatchEvent(new window.Event('loadedmetadata'));
  assert('series e2e: the pill applies the saved episode position (700)', eFakeT === 700, String(eFakeT));
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'back from episode player lands home');
  delete evid.currentTime; delete evid.duration;

  /* ================= v1.3.22 =================
     (a) SEASONS FIRST from every entry point: a multi-season
     series opens on its SEASONS LIST from the grid, from search
     and from the section favorites — never a detail page, never
     a play step first; Back unwinds one level at a time to where
     the user came from.
     (b) The detail backdrop's single-layer treatment (v1.3.25
     re-spec; the two-layer assertions that stood here for
     1.3.22/1.3.23 and the cover assertions for 1.3.24 were
     replaced), driven with stubbed natural sizes + dispatched
     load events (jsdom never loads images itself): no fill
     element in the DOM; portrait -> the placement class (the
     WHOLE picture, contain + full opacity, anchored to the
     empty side, the shade re-shaped into a text backing);
     wide -> plain cover; error -> the layer hidden, the flat
     fallback untouched. */
  {
    /* --- (a1) grid entry, multi-season --- */
    document.querySelector('.home-tile[data-nav="series"]').click();
    await waitFor(() => tileById('702'), 6000, '702 in the series grid');
    tileById('702').click();
    await waitFor(() => $('screen-episodes').classList.contains('active'), 6000, '702 opens the episodes screen');
    await waitFor(() => document.querySelectorAll('.season-row').length === 2, 6000, 'seasons list renders');
    assert('seasons-first: a 2-season series lands on the SEASONS LIST (no detail, no play step)',
      !$('screen-detail').classList.contains('active') &&
      document.querySelectorAll('.season-row').length === 2 &&
      $('ep-title').textContent === 'Multi Season Series',
      $('ep-title').textContent);
    document.querySelector('.season-row[data-season="2"]').click();
    await waitFor(() => document.querySelector('.ep-row[data-epid="821"]'), 6000, 'season 2 episodes');
    assert('seasons-first: season 2 opens ITS episodes', !!document.querySelector('.ep-row[data-epid="821"]'));
    back();
    await waitFor(() => document.querySelectorAll('.season-row').length === 2, 6000, 'back to the seasons list');
    assert('seasons-first: Back from a season returns to the seasons list', true);
    document.querySelector('.season-row[data-season="1"]').click();
    await waitFor(() => document.querySelector('.ep-row[data-epid="812"]'), 6000, 'season 1 episodes');
    assert('seasons-first: season 1 opens its two episodes',
      !!document.querySelector('.ep-row[data-epid="811"]') && !!document.querySelector('.ep-row[data-epid="812"]'));
    back();
    await waitFor(() => document.querySelectorAll('.season-row').length === 2, 6000, 'back to the seasons list 2');
    back();
    await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'back from seasons to browse');
    assert('seasons-first: Back from the seasons list returns to the section (not a detail page)', true);
    back();
    await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home after seasons-first');

    /* --- (a2) search entry --- */
    document.querySelector('.home-btn[data-nav="search"]').click();
    await waitFor(() => $('screen-search').classList.contains('active'), 6000, 'search opens');
    $('search-input').value = 'Multi';
    $('search-input').dispatchEvent(new window.Event('input', { bubbles: true }));
    await waitFor(() => $('search-grid').querySelector('.tile[data-id="702"]'), 6000, '702 in search results');
    $('search-grid').querySelector('.tile[data-id="702"]').click();
    await waitFor(() => $('screen-episodes').classList.contains('active'), 6000, 'search entry opens the episodes screen');
    await waitFor(() => document.querySelectorAll('.season-row').length === 2, 6000, 'search entry seasons list');
    assert('seasons-first: entry from SEARCH lands on the seasons list too',
      !$('screen-detail').classList.contains('active'));
    back();
    await waitFor(() => $('screen-search').classList.contains('active'), 6000, 'back from seasons returns to SEARCH');
    assert('seasons-first: Back returns to where the user came from (search)', true);
    back();
    await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home after search entry');

    /* --- (a3) favorites entry (inside the series section) --- */
    document.querySelector('.home-tile[data-nav="series"]').click();
    await waitFor(() => tileById('702'), 6000, '702 for hearting');
    tileById('702').querySelector('.fav-heart').click();
    assert('seasons-first: hearting 702 files it under the series favorites',
      store('wesaltv_favs_v1').some(e => e.kind === 'series' && String(e.id) === '702'));
    sideRow('favs').click();
    await waitFor(() => tileById('702'), 6000, '702 in the favs view');
    tileById('702').click();
    await waitFor(() => $('screen-episodes').classList.contains('active'), 6000, 'favs entry opens the episodes screen');
    await waitFor(() => document.querySelectorAll('.season-row').length === 2, 6000, 'favs entry seasons list');
    assert('seasons-first: entry from FAVORITES lands on the seasons list too',
      !$('screen-detail').classList.contains('active'));
    back();
    await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'back from seasons to the favs view');
    await waitFor(() => tileById('702'), 6000, '702 back in the grid');
    tileById('702').querySelector('.fav-heart').click();   /* cleanup: un-heart */
    back();
    await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home after favs entry');

    /* --- (b) detail backdrop: v1.3.25 single layer, portrait placed WHOLE in the empty area --- */
    const cssTxt = fs.readFileSync(path.join(__dirname, '..', 'app', 'style.css'), 'utf8');
    assert('detail v1.3.28: CSS pins — the detail toprow aligns the «رجوع» pill to the inline-start edge (rtl right / ltr left), NOT the middle',
      /html\[dir="rtl"\]\s+\.detail-toprow\s*\{\s*text-align:\s*right/.test(cssTxt) &&
      /html\[dir="ltr"\]\s+\.detail-toprow\s*\{\s*text-align:\s*left/.test(cssTxt));
    assert('backdrop v1.3.26: CSS pins — the base layer stays cover (the wide case); the portrait class places the WHOLE picture (contain) TRANSPARENT under the text (opacity 0.4); no fill, no blur',
      /\.detail-backdrop\s*\{[^}]*object-fit:\s*cover/.test(cssTxt) &&
      /\.detail-backdrop\.is-portrait\s*\{[^}]*object-fit:\s*contain/.test(cssTxt) &&
      /\.detail-backdrop\.is-portrait\s*\{[^}]*opacity:\s*0\.4/.test(cssTxt) &&
      !/detail-backdrop-fill/.test(cssTxt));
    assert('backdrop v1.3.25: CSS pins — the portrait anchor is dir-keyed to the EMPTY side (rtl -> physical left 0%, ltr -> physical right 100%)',
      /html\[dir="rtl"\]\s+\.detail-backdrop\.is-portrait\s*\{[^}]*object-position:\s*0%\s+50%/.test(cssTxt) &&
      /html\[dir="ltr"\]\s+\.detail-backdrop\.is-portrait\s*\{[^}]*object-position:\s*100%\s+50%/.test(cssTxt));
    assert('backdrop v1.3.25: CSS pins — the portrait shade is a TEXT-ZONE BACKING (transparent over the artwork side, solid over the text side; dir-mirrored angles, same stops)',
      /#detail-backdrop\.is-portrait\s*~\s*\.detail-shade\s*\{[^}]*linear-gradient\(90deg,\s*rgba\(11,\s*18,\s*32,\s*0\)\s*0%,\s*rgba\(11,\s*18,\s*32,\s*0\)\s*34%,\s*rgba\(11,\s*18,\s*32,\s*0\.88\)\s*66%,\s*rgba\(11,\s*18,\s*32,\s*0\.97\)\s*100%\)/.test(cssTxt) &&
      /html\[dir="ltr"\]\s+#detail-backdrop\.is-portrait\s*~\s*\.detail-shade\s*\{[^}]*linear-gradient\(270deg/.test(cssTxt));
    document.querySelector('.home-tile[data-nav="movies"]').click();
    await waitFor(() => tileById('602'), 6000, '602 for the backdrop gate');
    tileById('602').click();
    await waitFor(() => $('screen-detail').classList.contains('active'), 6000, '602 detail');
    await waitFor(() => $('detail-backdrop').getAttribute('src') === 'http://img.example/movie602.jpg',
      6000, 'backdrop src set');
    const bdEl = $('detail-backdrop');
    assert('backdrop v1.3.25: NO fill element exists in the DOM (one picture only) and the layer starts un-placed',
      !$('detail-backdrop-fill') && !document.querySelector('.detail-backdrop-fill') &&
      !bdEl.classList.contains('is-portrait'));
    Object.defineProperty(bdEl, 'naturalWidth', { value: 200, configurable: true });
    Object.defineProperty(bdEl, 'naturalHeight', { value: 300, configurable: true });
    bdEl.dispatchEvent(new window.Event('load'));
    assert('backdrop v1.3.25: a PORTRAIT image gains the placement class (whole picture in the empty area)',
      bdEl.classList.contains('is-portrait') && bdEl.style.display !== 'none');
    Object.defineProperty(bdEl, 'naturalWidth', { value: 640, configurable: true });
    Object.defineProperty(bdEl, 'naturalHeight', { value: 360, configurable: true });
    bdEl.dispatchEvent(new window.Event('load'));
    assert('backdrop v1.3.25: a WIDE image keeps the plain cover — portrait class removed',
      !bdEl.classList.contains('is-portrait'));
    bdEl.dispatchEvent(new window.Event('error'));
    assert('backdrop v1.3.25: an image error hides the layer (flat fallback untouched)',
      bdEl.style.display === 'none');
    delete bdEl.naturalWidth; delete bdEl.naturalHeight;
    back();
    await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'back to browse after backdrop');
    /* NB: this section ends on BROWSE, not home — the 1.3.16
       banner below opens with a Back press, and Back AT HOME
       would open the exit-confirm dialog and poison its flows */
  }

  /* ================= v1.3.22 addendum 2: VOLUME =================
     When the luna read-back answers, applyVolume walks the system
     volume to the slider target with RELATIVE volumeUp/Down steps
     (the absolute setVolume is not honored for this sideloaded app
     on the owner's TV). Driven through the REAL UI path — player
     -> volume popup -> arrow keys — with a mock audio service
     whose stored volume the relative calls actually move, like
     the TV's. No bridge -> no stepping, element volume only,
     exactly the pre-1.3.22 behavior. Ends back on browse, like
     the block above. */
  {
    const calls = [];
    let sysVol = 30;
    window.webOS = { service: { request: (uri, opts) => {
      calls.push(opts.method);
      if (opts.method === 'getVolume' && opts.onSuccess) {
        opts.onSuccess({ volume: sysVol, returnValue: true });
      } else if (opts.method === 'volumeUp') { sysVol = Math.min(100, sysVol + 1); }
      else if (opts.method === 'volumeDown') { sysVol = Math.max(0, sysVol - 1); }
    } } };
    const key = (code) => {
      const ev = new window.KeyboardEvent('keydown', { bubbles: true, cancelable: true });
      Object.defineProperty(ev, 'keyCode', { value: code });
      document.dispatchEvent(ev);
    };
    const ups = () => calls.filter(m => m === 'volumeUp').length;
    const downs = () => calls.filter(m => m === 'volumeDown').length;
    document.documentElement.dir = 'ltr';   /* Right = +5 in the popup */
    window.localStorage.setItem('wesaltv_volume', '30');
    tileById('601').click();
    await waitFor(() => $('screen-detail').classList.contains('active'), 6000, '601 detail for volume');
    document.getElementById('detail-watch').click();
    await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'player for volume');
    document.getElementById('pb-vol').click();
    await waitFor(() => document.querySelector('.focused') &&
      document.querySelector('.focused').id === 'pb-pop-slider', 6000, 'volume popup open');
    calls.length = 0;
    key(39);   /* slider 30 -> 35; the read answers 30 */
    assert('volume: the absolute setVolume fires, then the read-back',
      calls[0] === 'setVolume' && calls[1] === 'getVolume', calls);
    assert('volume: read 30, target 35 -> exactly 5 volumeUp steps',
      ups() === 5 && downs() === 0 && sysVol === 35, { calls: calls, sysVol: sysVol });
    calls.length = 0;
    key(39);   /* slider 35 -> 40; the read now answers 35 */
    assert('volume: read 35, target 40 -> exactly 5 more volumeUp steps',
      ups() === 5 && downs() === 0 && sysVol === 40, { calls: calls, sysVol: sysVol });
    calls.length = 0; sysVol = 90;   /* the TV was turned up outside the app */
    key(37);   /* slider 40 -> 35; the read answers 90 */
    assert('volume: read 90, target 35 -> volumeDown steps capped at 20',
      downs() === 20 && ups() === 0, { calls: calls, sysVol: sysVol });
    back();   /* close the popup */
    await sleep(200);
    delete window.webOS;
    document.getElementById('pb-vol').click();
    await waitFor(() => document.querySelector('.focused') &&
      document.querySelector('.focused').id === 'pb-pop-slider', 6000, 'volume popup reopened');
    let threw = false;
    try { key(39); } catch (e) { threw = true; }   /* slider 35 -> 40, no bridge at all */
    const vid = document.getElementById('video');
    assert('volume: NO bridge -> no throw, element volume still follows the slider',
      !threw && window.localStorage.getItem('wesaltv_volume') === '40' &&
      Math.abs(vid.volume - 0.40) < 0.001,
      { threw: threw, v: vid.volume, stored: window.localStorage.getItem('wesaltv_volume') });
    back();   /* close the popup */
    back();   /* exit the player -> detail */
    await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'detail after volume');
    back();   /* -> browse */
    await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'browse after volume');
    document.documentElement.dir = 'rtl';
    window.localStorage.setItem('wesaltv_volume', '100');
  }

  /* ================= v1.3.16 ================= */
  back();
  await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home for 1.3.16');
  const rawStore = k => { const r = window.localStorage.getItem(k); return r ? JSON.parse(r) : {}; };
  const setStore = (k, o) => window.localStorage.setItem(k, JSON.stringify(o));
  function playDetail() {
    const c = $('detail-continue');
    if (c && c.style.display !== 'none') c.click(); else $('detail-watch').click();
  }
  async function toHome(label) {
    for (let i = 0; i < 6 && !$('screen-home').classList.contains('active'); i++) {
      back();
      await sleep(120);
    }
    await waitFor(() => $('screen-home').classList.contains('active'), 6000, label || 'to home');
  }

  /* ----- (11b) a VOD whose media NEVER progresses: history YES
     (recorded when the player opens), resume NO (no position) -- */
  {
    const h = rawStore('wesaltv_history_v1');
    h[ACCOUNT_KEY] = (h[ACCOUNT_KEY] || []).filter(e => String(e.id) !== '602');
    setStore('wesaltv_history_v1', h);
    document.querySelector('.home-tile[data-nav="movies"]').click();
    await waitFor(() => tileById('602'), 6000, 'movies for never-progress');
    tileById('602').click();
    await waitFor(() => $('screen-detail').classList.contains('active'), 6000, '602 detail');
    playDetail();
    await waitFor(() => $('screen-player').classList.contains('active'), 6000, '602 player opens');
    /* no media event, no position stub — the stream never starts */
    back();
    await waitFor(() => $('screen-detail').classList.contains('active'), 6000, '602 exit to detail');
    assert('11b: a never-progressing VOD still lands in history (recorded at player open)',
      store('wesaltv_history_v1').some(e => e.kind === 'movies' && String(e.id) === '602'));
    assert('11b: no resume entry without a real position',
      !(store('wesaltv_resume_v1') || {})['movies|602']);
    await toHome('home after never-progress');
  }

  /* ----- (item 2 + 11b) continue pill freshness through REAL
     navigation: movie A -> episode B -> movie A again, the pill
     re-rendered at EVERY home arrival; slow-start positions save
     on exit through the player's own write path ----- */
  {
    setStore('wesaltv_resume_v1', {}); setStore('wesaltv_history_v1', {});
    const vid = document.querySelector('video');
    let pT = 0;
    Object.defineProperty(vid, 'currentTime', { configurable: true, get: () => pT, set: v => { pT = v; } });
    Object.defineProperty(vid, 'duration', { configurable: true, get: () => 1200 });
    const pill = () => ({ label: $('home-continue-label').textContent, fill: $('home-continue-fill').style.width,
                          shown: $('home-continue').style.display !== 'none' });
    /* play A (movie 601) to 400/1200, exit all the way home */
    document.querySelector('.home-tile[data-nav="movies"]').click();
    await waitFor(() => tileById('601'), 6000, 'movies for pill A');
    tileById('601').click();
    await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'A detail');
    playDetail();
    await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'A plays');
    pT = 400;
    back(); await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'A exit to detail');
    back(); await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'A exit to browse');
    back(); await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'A exit home');
    let p = pill();
    assert('pill: after movie A the pill names A at 33%', p.shown && p.label.includes('Some Movie') && p.fill === '33%', JSON.stringify(p));
    /* play B (series episode 801) to 900/1200, exit home —
       v1.3.22: the series tile lands on the episodes screen
       directly (seasons-first), one Back fewer than the old
       detail-gated flow */
    document.querySelector('.home-tile[data-nav="series"]').click();
    await waitFor(() => tileById('701'), 6000, 'series for pill B');
    tileById('701').click();
    await waitFor(() => $('screen-episodes').classList.contains('active'), 6000, 'B episodes');
    document.querySelector('.ep-row').click();
    await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'B plays');
    pT = 900;
    back(); await waitFor(() => $('screen-episodes').classList.contains('active'), 6000, 'B exit to episodes');
    back(); await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'B exit to browse');
    back(); await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'B exit home');
    p = pill();
    assert('pill: after episode B the pill names the EPISODE at 75%',
      p.shown && p.label.includes('Some Series') && p.label.includes('الحلقة الأولى') && p.fill === '75%', JSON.stringify(p));
    /* play A again to 800/1200, exit home — the pill follows back */
    document.querySelector('.home-tile[data-nav="movies"]').click();
    await waitFor(() => tileById('601'), 6000, 'movies for pill A2');
    tileById('601').click();
    await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'A2 detail');
    playDetail();
    await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'A2 plays');
    pT = 800;
    back(); await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'A2 exit to detail');
    back(); await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'A2 exit to browse');
    back(); await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'A2 exit home');
    p = pill();
    assert('pill: after replaying A the pill names A again at 67%',
      p.shown && p.label.includes('Some Movie') && p.fill === '67%', JSON.stringify(p));
    delete vid.currentTime; delete vid.duration;
  }

  /* ----- (item 1) WhatsApp contact pill — v1.3.19 (addenda
     6+7): the column order is QR -> WhatsApp -> continue, and
     the pill is a PURE DISPLAY label: not focusable, and a
     click opens NOTHING on any platform («تبقى ثابتة») ----- */
  {
    const wa = $('home-whatsapp');
    assert('whatsapp: pill exists with the Arabic label + the owner number',
      !!wa && wa.textContent.includes('للتواصل واتساب') && wa.textContent.includes('01027503464'));
    assert('whatsapp: side-column order is QR -> whatsapp -> continue',
      !!(document.querySelector('.home-qr').compareDocumentPosition(wa) & window.Node.DOCUMENT_POSITION_FOLLOWING &&
         wa.compareDocumentPosition($('home-continue')) & window.Node.DOCUMENT_POSITION_FOLLOWING));
    assert('whatsapp: NOT a focus stop (display label only)',
      !wa.classList.contains('focusable'));
    /* always visible — even with an EMPTY resume store */
    setStore('wesaltv_resume_v1', {});
    document.querySelector('.home-tile[data-nav="live"]').click();
    await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'browse for wa check');
    back();
    await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home for wa check');
    assert('whatsapp: visible with no resumable item (continue pill hidden)',
      wa.style.display !== 'none' && $('home-continue').style.display === 'none');
    let opened = null;
    window.open = function (u) { opened = u; return null; };
    wa.click();
    assert('whatsapp: a click opens NOTHING (pure display, was: wa.me chat)', opened === null, String(opened));
    window.webOS = {};   /* and certainly never on the TV */
    wa.click();
    assert('whatsapp: on webOS a click is equally inert', opened === null);
    delete window.webOS;
  }

  /* ----- (addendum 5) visible «رجوع» on the account screens ----- */
  {
    document.querySelector('.hic-btn[data-nav="accounts"]').click();
    await waitFor(() => $('screen-accounts').classList.contains('active'), 6000, 'accounts open');
    assert('back buttons: accounts list renders its «رجوع»',
      !!$('accounts-back') && $('accounts-back').textContent.includes('رجوع'));
    $('accounts-back').click();
    await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'accounts back -> home');
    document.querySelector('.hic-btn[data-nav="accounts"]').click();
    await waitFor(() => $('screen-accounts').classList.contains('active'), 6000, 'accounts again');
    $('add-account-btn').click();
    await waitFor(() => $('screen-add-account').classList.contains('active'), 6000, 'add form opens');
    assert('back buttons: add form renders its «رجوع»', !!$('add-back'));
    $('add-back').click();
    await waitFor(() => $('screen-accounts').classList.contains('active'), 6000, 'add back -> accounts list');
    await backTo('screen-home');
    document.querySelector('.hic-btn[data-nav="settings"]').click();
    await waitFor(() => $('screen-settings').classList.contains('active'), 6000, 'settings open');
    document.querySelector('.side-row[data-sec="account"]').click();
    await waitFor(() => document.querySelector('.set-opt[data-act="edit-creds"]'), 6000, 'account section');
    document.querySelector('.set-opt[data-act="edit-creds"]').click();
    await waitFor(() => $('screen-edit-account').classList.contains('active'), 6000, 'edit form opens');
    assert('back buttons: edit form renders its «رجوع»', !!$('edit-back'));
    $('edit-back').click();
    await waitFor(() => $('screen-settings').classList.contains('active'), 6000, 'edit back -> settings');
    await backTo('screen-home');
  }

  /* ----- (item 3) mini controls: frame tap = pause toggle,
     X badge = real stop, grow untouched ----- */
  {
    document.querySelector('.home-tile[data-nav="movies"]').click();
    await waitFor(() => tileById('601'), 6000, 'movies for mini 1.3.16');
    tileById('601').click();
    await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'mini detail');
    playDetail();
    await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'mini player');
    const vid = document.querySelector('video');
    const proto = window.HTMLMediaElement.prototype;
    const calls = { play: 0, pause: 0, load: 0 };
    const orig = {};
    ['play', 'pause', 'load'].forEach(m => { orig[m] = proto[m]; proto[m] = function () { calls[m]++; return orig[m].apply(this, arguments); }; });
    $('pb-shrink').click();
    await waitFor(() => $('screen-player').classList.contains('mini'), 6000, 'mini shrinks');
    assert('mini: the round X badge exists on the mini frame', !!$('mini-x'));
    const srcBefore = vid.getAttribute('src');
    calls.play = 0; calls.pause = 0; calls.load = 0;
    $('mini-frame').click();
    assert('mini: tapping the picture toggles play (no grow, no close, no reload)',
      calls.play + calls.pause === 1 && calls.load === 0 &&
      $('screen-player').classList.contains('mini') && vid.getAttribute('src') === srcBefore,
      JSON.stringify(calls));
    assert('mini: the tap FLASHES the state glyph over the picture (addendum 3 clarification)',
      !!$('mini-state') && $('mini-state').className.includes('on') &&
      ($('mini-state').className.includes('st-pause') || $('mini-state').className.includes('st-play')),
      $('mini-state') && $('mini-state').className);
    $('mini-x').click();
    assert('mini: the X badge is a REAL stop (stream released, mini gone)',
      !$('screen-player').classList.contains('mini') && !vid.getAttribute('src') && calls.pause > 0 && calls.load > 0,
      JSON.stringify(calls));
    ['play', 'pause', 'load'].forEach(m => { proto[m] = orig[m]; });
    await toHome('home after mini');
  }

  /* ----- v1.3.27: the remote's STANDARD SERVICE keys — the
     owner: «عايز الريموت يبقى شغال طبيعي على البرنامج ينفذ كل
     الخدمات الطبيعي». Before 1.3.27 the global handler consumed
     NONE of the dedicated keys, so the physical buttons were
     dead: media transport (⏩ 417 / ⏪ 412, Chrome 228 / 227,
     play 415, pause 19, play-pause 179), volume (447 / 448 /
     449 mute), channel zap (427 / 428, live only) and stop
     (413). Player-screen only; outside the player the volume
     keys are not even consumed. ----- */
  {
    const vid = document.querySelector('video');
    let mkT = 0;
    Object.defineProperty(vid, 'currentTime', { configurable: true, get: () => mkT, set: v => { mkT = v; } });
    Object.defineProperty(vid, 'duration', { configurable: true, get: () => 1200 });
    const mediaKey = code => {
      const ev = new window.KeyboardEvent('keydown', { bubbles: true, cancelable: true });
      Object.defineProperty(ev, 'keyCode', { value: code });
      document.dispatchEvent(ev);
      return ev;
    };
    const volStored = () => window.localStorage.getItem('wesaltv_volume');
    const volNow = () => { const s = parseInt(volStored(), 10); return isNaN(s) ? 100 : s; };
    /* outside the player: ⏩ at home seeks nothing */
    mkT = 300;
    mediaKey(417);
    assert('remote: ⏩ (417) at home does nothing (transport keys are player-only)', mkT === 300, 't=' + mkT);
    /* --- a movie in the player --- */
    document.querySelector('.home-tile[data-nav="movies"]').click();
    await waitFor(() => tileById('601'), 6000, 'movies for remote keys');
    tileById('601').click();
    await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'remote detail');
    playDetail();
    await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'remote player');
    const skip = parseInt(($('pb-seek-fwd').textContent || '+30').replace(/[^0-9]/g, ''), 10) || 30;
    mkT = 300;
    const evFf = mediaKey(417);
    assert('remote: ⏩ (417) seeks forward by the skip interval and is consumed',
      mkT === 300 + skip && evFf.defaultPrevented, 't=' + mkT + ' skip=' + skip);
    mediaKey(417);
    assert('remote: a repeated ⏩ (held key repeats the keydown) seeks again', mkT === 300 + 2 * skip, 't=' + mkT);
    mediaKey(412);
    assert('remote: ⏪ (412) seeks back by the skip interval', mkT === 300 + skip, 't=' + mkT);
    mediaKey(228);
    assert('remote: Chrome ⏩ (228) seeks forward too', mkT === 300 + 2 * skip, 't=' + mkT);
    mediaKey(227);
    assert('remote: Chrome ⏪ (227) seeks back too', mkT === 300 + skip, 't=' + mkT);
    /* play / pause / play-pause ride togglePlay() — spy deltas */
    const proto = window.HTMLMediaElement.prototype;
    const calls = { play: 0, pause: 0 };
    const origPlay = proto.play, origPause = proto.pause;
    proto.play = function () { calls.play++; return origPlay.apply(this, arguments); };
    proto.pause = function () { calls.pause++; return origPause.apply(this, arguments); };
    let pausedStub = true;
    Object.defineProperty(vid, 'paused', { configurable: true, get: () => pausedStub });
    let s0 = { play: calls.play, pause: calls.pause };
    mediaKey(415);
    assert('remote: play key (415) plays a paused video', calls.play === s0.play + 1 && calls.pause === s0.pause, JSON.stringify(calls));
    pausedStub = false;
    s0 = { play: calls.play, pause: calls.pause };
    mediaKey(415);
    assert('remote: play key while already playing does not re-play', calls.play === s0.play && calls.pause === s0.pause, JSON.stringify(calls));
    mediaKey(19);
    assert('remote: pause key (19) pauses a playing video', calls.pause === s0.pause + 1 && calls.play === s0.play, JSON.stringify(calls));
    pausedStub = true;
    s0 = { play: calls.play, pause: calls.pause };
    mediaKey(19);
    assert('remote: pause key while already paused does not re-pause', calls.pause === s0.pause && calls.play === s0.play, JSON.stringify(calls));
    mediaKey(179);
    assert('remote: play-pause key (179) toggles paused -> play', calls.play === s0.play + 1, JSON.stringify(calls));
    pausedStub = false;
    s0 = { play: calls.play, pause: calls.pause };
    mediaKey(179);
    assert('remote: play-pause key (179) toggles playing -> pause', calls.pause === s0.pause + 1, JSON.stringify(calls));
    proto.play = origPlay; proto.pause = origPause;
    delete vid.paused;
    /* volume keys: the bar path (stored value + bubble move) */
    const v0 = volNow();
    mediaKey(448);
    const vDown = Math.max(0, v0 - 5);
    assert('remote: volume down (448) steps the stored volume by 5',
      parseInt(volStored(), 10) === vDown, 'stored=' + volStored());
    assert('remote: the value bubble shows the new volume',
      $('pb-bubble').className.includes('show') && $('pb-bubble').textContent.includes(String(vDown)),
      $('pb-bubble').textContent);
    mediaKey(447);
    assert('remote: volume up (447) steps it back', parseInt(volStored(), 10) === Math.min(100, vDown + 5), 'stored=' + volStored());
    /* mute toggles the element flag */
    assert('remote: video starts unmuted', vid.muted === false);
    mediaKey(449);
    assert('remote: mute key (449) mutes the video element', vid.muted === true);
    mediaKey(449);
    assert('remote: mute key again unmutes', vid.muted === false);
    /* volume keys with the volume popup open ride adjustPopup */
    $('pb-vol').click();
    assert('remote: the volume popup opens from its bar button', $('pb-popup').className.includes('open'));
    const v1 = volNow();
    mediaKey(447);
    const vUp = Math.min(100, v1 + 5);
    assert('remote: volume up with the popup open moves the popup value too',
      parseInt(volStored(), 10) === vUp && $('pb-pop-value').textContent === String(vUp),
      'stored=' + volStored() + ' pop=' + $('pb-pop-value').textContent);
    back();   /* closes the popup, stays in the player */
    assert('remote: Back closed the popup, still in the player',
      !$('pb-popup').className.includes('open') && $('screen-player').classList.contains('active'));
    /* channel keys on a VOD context: ignored, nothing changes */
    const titleBefore = $('player-title').textContent, srcBefore = vid.getAttribute('src');
    mediaKey(427);
    assert('remote: channel up (427) on a movie is a no-op',
      $('player-title').textContent === titleBefore && vid.getAttribute('src') === srcBefore &&
      $('screen-player').classList.contains('active'));
    /* stop key: a clean exit, exactly like Back's exitPlayer */
    mediaKey(413);
    assert('remote: stop key (413) exits the player to the detail page',
      $('screen-detail').classList.contains('active') && !$('screen-player').classList.contains('active'));
    assert('remote: stop released the stream (src removed)', !vid.getAttribute('src'));
    await toHome('home after remote VOD');
    /* --- a live channel: seeks are inert, zap walks the list --- */
    document.querySelector('.home-tile[data-nav="live"]').click();
    await waitFor(() => tileById('503'), 6000, 'live for remote keys');
    tileById('503').click();
    await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'remote live player');
    mkT = 300;
    mediaKey(417);
    assert('remote: ⏩ on a LIVE channel does not seek (live is inert)',
      mkT === 300 && (vid.getAttribute('src') || '').includes('/503.ts'), 't=' + mkT + ' src=' + vid.getAttribute('src'));
    mediaKey(427);
    assert('remote: channel up (427) zaps to the next channel in the open category',
      (vid.getAttribute('src') || '').includes('/504.ts') && $('player-title').textContent === '[EG] Al Nahar',
      'src=' + vid.getAttribute('src') + ' title=' + $('player-title').textContent);
    mediaKey(427);
    assert('remote: channel up again zaps onward', (vid.getAttribute('src') || '').includes('/505.ts'), 'src=' + vid.getAttribute('src'));
    mediaKey(428);
    assert('remote: channel down (428) zaps back', (vid.getAttribute('src') || '').includes('/504.ts'), 'src=' + vid.getAttribute('src'));
    mediaKey(428); mediaKey(428);
    assert('remote: channel down reaches the first channel', (vid.getAttribute('src') || '').includes('/501.ts'), 'src=' + vid.getAttribute('src'));
    mediaKey(428);
    assert('remote: channel down at the top WRAPS to the last channel', (vid.getAttribute('src') || '').includes('/510.ts'), 'src=' + vid.getAttribute('src'));
    mediaKey(427);
    assert('remote: channel up at the end WRAPS to the first channel', (vid.getAttribute('src') || '').includes('/501.ts'), 'src=' + vid.getAttribute('src'));
    back();
    assert('remote: ONE Back after zapping leaves the player (zap stacked no nav levels)',
      $('screen-browse').classList.contains('active'), document.querySelector('.screen.active') && document.querySelector('.screen.active').id);
    delete vid.currentTime; delete vid.duration;
    await toHome('home after remote live');
    /* volume keys outside the player: not consumed, no change */
    const vBefore = volStored();
    const evVol = mediaKey(447);
    assert('remote: volume up OUTSIDE the player is not consumed and changes nothing',
      volStored() === vBefore && !evVol.defaultPrevented, 'stored=' + volStored());
  }

  /* ----- v1.3.29: Left/Right SEEK in the player + Up/Down walk
     the bar row + the bar never wakes by itself (addendum).
     The owner's report on 1.3.28: «المفروض لما ادوس يمين وشمال
     علشان أجري بالفيديو مش بيتحرك معايا — لازم ادوس يدوي
     علشان أجري» (Left/Right only walked focus along the bar;
     a seek needed focus standing exactly on the track) and
     «كل شوية الرسالة اللي تحت دي بتظهر — المفروض تظهر لما
     أحرك الماوس» (the bar popped up on its own: pipeline-switch
     loadedmetadata woke it, and any pointer jitter woke it).
     dir is RTL here (restored by the volume section): Left (37)
     is FORWARD, Right (39) is BACK via fwdCode/backCode. ----- */
  {
    const vid = document.querySelector('video');
    let axT = 0;
    Object.defineProperty(vid, 'currentTime', { configurable: true, get: () => axT, set: v => { axT = v; } });
    Object.defineProperty(vid, 'duration', { configurable: true, get: () => 1200 });
    const aKey = code => {
      const ev = new window.KeyboardEvent('keydown', { bubbles: true, cancelable: true });
      Object.defineProperty(ev, 'keyCode', { value: code });
      document.dispatchEvent(ev);
      return ev;
    };
    const focusId = () => (document.querySelector('.focused') || {}).id || '';
    const barOpen = () => $('player-bar').className.includes('open');
    /* --- a movie in the player; focus lands on the toggle --- */
    document.querySelector('.home-tile[data-nav="movies"]').click();
    await waitFor(() => tileById('601'), 6000, 'movies for 1.3.29 arrows');
    tileById('601').click();
    await waitFor(() => $('screen-detail').classList.contains('active'), 6000, '1.3.29 detail');
    playDetail();
    await waitFor(() => $('screen-player').classList.contains('active'), 6000, '1.3.29 player');
    assert('arrows: the player lands focus on the play/pause toggle', focusId() === 'pb-toggle', focusId());
    const skip = parseInt(($('pb-seek-fwd').textContent || '+30').replace(/[^0-9]/g, ''), 10) || 30;
    /* (a) Left/Right seek from the toggle — focus does NOT walk */
    axT = 300;
    aKey(37);
    assert('arrows: Left (forward in RTL) standing on the toggle seeks +skip', axT === 300 + skip, 't=' + axT);
    assert('arrows: the seek did NOT move focus off the toggle', focusId() === 'pb-toggle', focusId());
    aKey(39);
    assert('arrows: Right (back in RTL) standing on the toggle seeks -skip', axT === 300, 't=' + axT);
    /* (b) hidden bar: ONE press wakes AND seeks (the bar is
       hidden through its real 4s auto-hide — the app is
       IIFE-wrapped, its internals are not harness-reachable) */
    const hideBarWait = async label => { await waitFor(() => !barOpen(), 9000, label); };
    await hideBarWait('bar auto-hide before the wake+seek press');
    assert('arrows: the bar auto-hid before the wake+seek press', !barOpen());
    aKey(37);
    assert('arrows: hidden-bar Left wakes the bar AND seeks in one press',
      barOpen() && axT === 300 + skip, 'open=' + barOpen() + ' t=' + axT);
    /* (c) Up/Down walk the bar row in DOM order, wrapping */
    const walk = [];
    for (let i = 0; i < 6; i++) { aKey(40); walk.push(focusId()); }
    assert('arrows: Down walks the whole bar row in DOM order',
      JSON.stringify(walk) === JSON.stringify(['pb-seek-back', 'pb-track', 'pb-seek-fwd', 'pb-vol', 'pb-bright', 'pb-shrink']),
      JSON.stringify(walk));
    aKey(40);
    assert('arrows: Down at the row end WRAPS to the toggle', focusId() === 'pb-toggle', focusId());
    aKey(38);
    assert('arrows: Up at the row start WRAPS to the last control', focusId() === 'pb-shrink', focusId());
    aKey(38);
    assert('arrows: Up walks one control back', focusId() === 'pb-bright', focusId());
    /* (e) standing on brightness, Left/Right still ADJUST (v1.3.6) */
    const b0 = parseInt(window.localStorage.getItem('wesaltv_brightness') || '100', 10);
    aKey(37);
    const b1 = parseInt(window.localStorage.getItem('wesaltv_brightness') || '100', 10);
    assert('arrows: Left on the brightness button still adjusts the value and does NOT seek',
      b1 === Math.min(160, b0 + 5) && axT === 300 + skip, 'b=' + b0 + '->' + b1 + ' t=' + axT);
    aKey(39);
    assert('arrows: Right on the brightness button does NOT seek either', axT === 300 + skip, 't=' + axT);
    /* --- addendum: pointer jitter must not wake the bar --- */
    const mv = (type, x, y) => {
      vid.dispatchEvent(new window.MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y }));
    };
    mv('mousemove', 1000, 600);            /* bar open: the wake anchor syncs here */
    await hideBarWait('bar auto-hide before the jitter probes');
    assert('bar wake: the bar auto-hid before the jitter probes', !barOpen());
    mv('mousemove', 1005, 603);            /* ~6px */
    assert('bar wake: a ~6px pointer jitter does NOT wake the bar', !barOpen());
    mv('mouseover', 1006, 604);            /* the synthetic slide-out twin */
    assert('bar wake: a near-parked mouseover does NOT wake the bar', !barOpen());
    mv('mousemove', 1020, 612);            /* ~23px from the anchor: still under */
    assert('bar wake: a ~23px drift does NOT wake the bar yet', !barOpen());
    mv('mousemove', 1045, 620);            /* ~49px from the anchor */
    assert('bar wake: a real pointer move past ~30px wakes the bar', barOpen());
    await hideBarWait('bar auto-hide before the keydown probe');
    aKey(40);
    assert('bar wake: a keydown still wakes the hidden bar (v1.3.4 lesson)', barOpen());
    await toHome('home after 1.3.29 arrows');
    /* --- (d) LIVE: Left/Right do not seek; the row walk skips
       the context-hidden .pb-vod controls --- */
    document.querySelector('.home-tile[data-nav="live"]').click();
    await waitFor(() => tileById('503'), 6000, 'live for 1.3.29');
    tileById('503').click();
    await waitFor(() => $('screen-player').classList.contains('active'), 6000, '1.3.29 live player');
    axT = 300;
    aKey(37); aKey(39);
    assert('arrows: Left/Right on a LIVE channel do not seek', axT === 300, 't=' + axT);
    const liveWalk = [];
    for (let i = 0; i < 3; i++) { aKey(40); liveWalk.push(focusId()); }
    assert('arrows: the live bar-row walk SKIPS the hidden seek/track controls',
      JSON.stringify(liveWalk) === JSON.stringify(['pb-vol', 'pb-bright', 'pb-shrink']),
      JSON.stringify(liveWalk));
    aKey(40);
    assert('arrows: the live walk WRAPS to the toggle', focusId() === 'pb-toggle', focusId());
    await toHome('home after 1.3.29 live');
    /* --- addendum: the resume-note wake gate. FLOW A (a fresh
       open — the note's metadata is the open's FIRST pipeline):
       the note text lands AND the bar may wake, as today. --- */
    const rs = rawStore('wesaltv_resume_v1');
    rs[ACCOUNT_KEY] = rs[ACCOUNT_KEY] || {};
    rs[ACCOUNT_KEY]['movies|601'] = { pos: 600, dur: 1200, ts: Date.now() };
    setStore('wesaltv_resume_v1', rs);
    document.querySelector('.home-tile[data-nav="movies"]').click();
    await waitFor(() => tileById('601'), 6000, 'movies for note wake');
    tileById('601').click();
    await waitFor(() => $('screen-detail').classList.contains('active'), 6000, 'note detail');
    playDetail();
    await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'note player');
    await hideBarWait('bar auto-hide before the first-pipeline metadata');
    axT = 0;
    vid.dispatchEvent(new window.Event('loadedmetadata'));
    assert('bar wake: the first-pipeline metadata applies the resume seek', axT === 600, 't=' + axT);
    assert('bar wake: the first-pipeline metadata sets the resume note text',
      $('pb-note').textContent.includes('10:00'), $('pb-note').textContent);
    assert('bar wake: the FIRST-pipeline metadata may wake the bar (the open is an interaction)',
      barOpen());
    await toHome('home after first-pipeline note');
    const rsA = rawStore('wesaltv_resume_v1');
    if (rsA[ACCOUNT_KEY]) { delete rsA[ACCOUNT_KEY]['movies|601']; setStore('wesaltv_resume_v1', rsA); }
    /* --- FLOW B (a mid-watch pipeline switch re-fires
       loadedmetadata with the note still unconsumed): the seek
       and the note text still land, but the bar must NOT wake.
       Driven end-to-end with a fake Hls: a crafted episode
       continue entry (episode snapshots carry url+type) opens
       in hls mode; a fatal hls network error then runs the
       REAL switchToNative -> startPlayback re-entry, exactly
       like a watchdog / pipeline restart on the TV. --- */
    let hlsErrHandler = null;
    let hlsMade = 0;
    function FakeHls() { hlsMade++; }
    FakeHls.isSupported = () => true;
    FakeHls.Events = { ERROR: 'hlsError' };
    FakeHls.ErrorTypes = { NETWORK_ERROR: 'networkError', MEDIA_ERROR: 'mediaError' };
    FakeHls.prototype.loadSource = function () {};
    FakeHls.prototype.attachMedia = function () {};
    FakeHls.prototype.on = function (ev, fn) { if (ev === 'hlsError') hlsErrHandler = fn; };
    FakeHls.prototype.destroy = function () {};
    window.Hls = FakeHls;
    const hs = rawStore('wesaltv_history_v1');
    hs[ACCOUNT_KEY] = hs[ACCOUNT_KEY] || [];
    hs[ACCOUNT_KEY] = hs[ACCOUNT_KEY].filter(e => !(e && e.kind === 'episode' && String(e.id) === '777001'));
    hs[ACCOUNT_KEY].unshift({ kind: 'episode', id: '777001', name: 'Crafted Switch Ep', logo: '', cat: null,
                              url: 'http://fixture.invalid/series/u/p/777001.ts', type: 'hls' });
    setStore('wesaltv_history_v1', hs);
    const rsB = rawStore('wesaltv_resume_v1');
    rsB[ACCOUNT_KEY] = rsB[ACCOUNT_KEY] || {};
    rsB[ACCOUNT_KEY]['episode|777001'] = { pos: 600, dur: 1200, ts: Date.now() };
    setStore('wesaltv_resume_v1', rsB);
    /* the pill refreshes when home renders — round-trip out
       and back so it picks up the seeded stores */
    document.querySelector('.home-tile[data-nav="movies"]').click();
    await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'round trip out');
    back();
    await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'round trip home');
    await waitFor(() => $('home-continue').style.display !== 'none' &&
      ($('home-continue-label').textContent || '').includes('Crafted'),
      6000, 'crafted continue pill');
    assert('bar wake: the crafted continue entry shows on the home pill',
      ($('home-continue-label').textContent || '').includes('Crafted'),
      $('home-continue-label').textContent);
    $('home-continue').click();
    await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'switch player');
    assert('bar wake: the fake-Hls open registered its error handler', typeof hlsErrHandler === 'function');
    await hideBarWait('bar auto-hide before the pipeline switch');
    axT = 0;
    /* a fatal hls error during the start phase is a failed
       attempt: failStartAttempt schedules the recovery retry,
       which re-enters startPlayback on the SAME open after the
       backoff — the mid-watch restart this addendum is about */
    hlsErrHandler(null, { fatal: true, type: 'networkError' });
    assert('bar wake: the fatal hls error itself does not wake the bar', !barOpen());
    await waitFor(() => hlsMade >= 2, 6000, 'the recovery retry re-entry');
    assert('bar wake: the recovery retry re-entered playback (a second pipeline started)',
      hlsMade >= 2, 'hlsMade=' + hlsMade);
    assert('bar wake: the recovery re-entry does not wake the bar either', !barOpen());
    vid.dispatchEvent(new window.Event('loadedmetadata'));
    assert('bar wake: the switch metadata still applies the resume seek', axT === 600, 't=' + axT);
    assert('bar wake: the switch metadata still sets the resume note text',
      $('pb-note').textContent.includes('10:00'), $('pb-note').textContent);
    assert('bar wake: a pipeline-switch loadedmetadata does NOT wake the bar', !barOpen());
    vid.dispatchEvent(new window.Event('playing'));   /* close the start phase cleanly */
    delete window.Hls;
    await toHome('home after switch note');
    const rsC = rawStore('wesaltv_resume_v1');
    if (rsC[ACCOUNT_KEY]) { delete rsC[ACCOUNT_KEY]['episode|777001']; setStore('wesaltv_resume_v1', rsC); }
    const hs2 = rawStore('wesaltv_history_v1');
    if (hs2[ACCOUNT_KEY]) {
      hs2[ACCOUNT_KEY] = hs2[ACCOUNT_KEY].filter(e => !(e && e.kind === 'episode' && String(e.id) === '777001'));
      setStore('wesaltv_history_v1', hs2);
    }
    delete vid.currentTime; delete vid.duration;
  }

  /* ----- (item 4) the speed control is GONE ----- */
  assert('speed: no speed button anywhere in the player DOM', !document.getElementById('pb-speed'));
  assert('speed: no speed control in the player bar', !document.querySelector('#player-bar [data-i18n="speed"]'));

  /* ----- (addenda 9 + 11a) ONE section template, with the
     v1.3.19 photo-2 header: «رجوع» pill + «Wesal TV» brand +
     centered title + small search/sort — NO gradient bar and
     NO account name anywhere in the header ----- */
  {
    assert('header: the photo-2 header row is back', !!document.getElementById('browse-head'));
    assert('header: the 1.3.16 merged gradient bar is gone', !document.getElementById('browse-bar'));
    assert('header: no account chip in the header', !document.getElementById('browse-account-name') &&
      !document.getElementById('browse-account'));
    const secs = [['live', 'مباشر'], ['movies', 'أفلام'], ['series', 'مسلسلات'], ['sport', 'رياضة']];
    for (const [nav, title] of secs) {
      document.querySelector('.home-tile[data-nav="' + nav + '"]').click();
      await waitFor(() => $('screen-browse').classList.contains('active'), 6000, nav + ' browse');
      assert('header [' + nav + ']: the brand «Wesal TV» shows, the account name does NOT',
        $('browse-head').textContent.includes('Wesal') && !$('browse-head').textContent.includes('Fixture'),
        $('browse-head').textContent.trim().slice(0, 60));
      assert('header [' + nav + ']: «رجوع» pill + small search + sort live in the header',
        !!document.querySelector('#browse-head #browse-back') &&
        !!document.querySelector('#browse-head #browse-search') &&
        !!document.querySelector('#browse-head #browse-sort'));
      const order = Array.from(document.querySelectorAll('#browse-side .side-row')).slice(0, 5)
        .map(r => r.getAttribute('data-view') + '|' + (r.getAttribute('data-cat') || ''));
      assert('sidebar [' + nav + ']: template order search/all/latest/favs/history',
        JSON.stringify(order) === JSON.stringify(['search|', 'cat|all', 'latest|', 'favs|', 'history|']),
        JSON.stringify(order));
      document.querySelector('.side-row[data-view="cat"][data-cat="all"]').click();
      await waitFor(() => $('browse-title').textContent === title, 6000, nav + ' title');
      assert('header [' + nav + ']: title names the section', $('browse-title').textContent === title,
        $('browse-title').textContent);
      back();
      await waitFor(() => $('screen-home').classList.contains('active'), 6000, nav + ' back home');
    }
    /* v1.3.20: the start zone is a STACK — the brand sits UNDER
       the «رجوع» pill with the small app logo beside it; the
       title is a snug accent pill in the centered zone */
    const bhStart = document.querySelector('#browse-head .bh-start');
    assert('header: the start stack holds the «رجوع» pill and the brand',
      !!bhStart && !!bhStart.querySelector('#browse-back') && !!bhStart.querySelector('.bh-brand'));
    assert('header: the brand is UNDER the «رجوع» pill (second in the stack)',
      !!bhStart && bhStart.children[0].id === 'browse-back' &&
      bhStart.children[1].classList.contains('bh-brand'),
      bhStart ? Array.from(bhStart.children).map(c => c.id || c.className).join(',') : 'no stack');
    assert('header: the brand row carries the small app logo (icon.png)',
      !!document.querySelector('.bh-brand img.bh-logo') &&
      document.querySelector('.bh-brand img.bh-logo').getAttribute('src') === 'icon.png');
    assert('header: the title pill lives in the centered zone',
      !!document.querySelector('.browse-head-center #browse-title'));
    /* CSS-source pins for the geometry jsdom cannot measure:
       the side column is hard-pinned at its 1.3.15 width, and
       the portrait block exists, touch-scoped */
    assert('css: side column pinned (min-width + max-width 302px)',
      /\.home-sidecol\s*\{[^}]*min-width:\s*302px[^}]*max-width:\s*302px/.test(cssTxt));
    assert('css: portrait block present and touch-scoped',
      /@media \(orientation: portrait\)/.test(cssTxt) && /html\.touch \.home-hero\s*\{[^}]*flex-direction:\s*column/.test(cssTxt));
    /* v1.3.30: the no-truncation rule guards the BASE (TV) title
       rule; the ellipsis is a portrait-only exception, pinned
       to the touch scope by the companion assertions below */
    assert('css: header title carries NO ellipsis truncation (the base/TV rule)',
      /\.browse-head-title\s*\{[^}]*display:\s*inline-block[^}]*\}/.test(cssTxt) &&
      !/\.browse-head-title\s*\{[^}]*display:\s*inline-block[^}]*text-overflow/.test(cssTxt));
    assert('css: v1.3.30 — the title ellipsis exists ONLY in the touch portrait scope',
      /html\.touch \.browse-head-title\s*\{[^}]*text-overflow:\s*ellipsis/.test(cssTxt));
    assert('css: v1.3.30 — the portrait header end zone takes its own row and can shrink',
      /html\.touch \.browse-head-end\s*\{[^}]*flex:\s*1 1 100%[^}]*min-width:\s*0/.test(cssTxt));
    assert('css: v1.3.30 — the portrait browse search can shrink below its intrinsic width',
      /html\.touch #browse-search\s*\{[^}]*min-width:\s*0/.test(cssTxt));
    assert('css: v1.3.30 — the portrait player bar is order-arranged (track full-width first, buttons one row)',
      /html\.touch #pb-track\s*\{[^}]*order:\s*1[^}]*flex:\s*1 1 100%/.test(cssTxt) &&
      /html\.touch \.player-bar \.pb-btn\s*\{[^}]*order:\s*3/.test(cssTxt));
    assert('css: the header start stack is a column (brand under back)',
      /\.bh-start\s*\{[^}]*flex-direction:\s*column/.test(cssTxt));
    assert('css: the brand logo is a simple small mark (34px)',
      /\.bh-logo\s*\{[^}]*width:\s*34px[^}]*height:\s*34px/.test(cssTxt));
    assert('css: the title is a snug accent pill (inline-block, accent gradient, pill radius)',
      /\.browse-head-title\s*\{[^}]*display:\s*inline-block/.test(cssTxt) &&
      /\.browse-head-title\s*\{[^}]*background:[^}]*#7c3aed/.test(cssTxt) &&
      /\.browse-head-title\s*\{[^}]*border-radius:\s*999px/.test(cssTxt));
  }

  /* ----- (addendum 12a) full name localization ----- */
  {
    document.querySelector('.home-tile[data-nav="live"]').click();
    await waitFor(() => tileById('501'), 6000, 'live for localization');
    const catLabel = id => { const r = document.querySelector('.side-row[data-cat="' + id + '"] .side-label'); return r ? r.textContent : ''; };
    assert('cats: «AR Classic movies 2» -> «أفلام عربية كلاسيكية 2»', catLabel('13') === 'أفلام عربية كلاسيكية 2', catLabel('13'));
    assert('cats: «Animation Movies Dubbed 2» -> «أفلام رسوم متحركة مدبلجة 2»', catLabel('14') === 'أفلام رسوم متحركة مدبلجة 2', catLabel('14'));
    assert('cats: «Latest Ar Movies» -> «أحدث الأفلام العربية»', catLabel('15') === 'أحدث الأفلام العربية', catLabel('15'));
    assert('cats: «Ar Movies Collections» -> «مجموعات الأفلام العربية»', catLabel('16') === 'مجموعات الأفلام العربية', catLabel('16'));
    assert('cats: «Ar Classical Movies» -> «أفلام عربية كلاسيكية»', catLabel('17') === 'أفلام عربية كلاسيكية', catLabel('17'));
    assert('cats: «Movies Library 2026» leaves no Latin behind', !/[A-Za-z]/.test(catLabel('18')), catLabel('18'));
    assert('cats: «Netflix» -> «نتفليكس»', catLabel('19') === 'نتفليكس', catLabel('19'));
    const tname = id => tileById(id).querySelector('.tname').textContent;
    assert('channels: «Al Fajr TV» -> «قناة الفجر»', tname('508') === 'قناة الفجر', tname('508'));
    assert('channels: «Alfajr» -> «قناة الفجر»', tname('509') === 'قناة الفجر', tname('509'));
    assert('channels: a reciter-named channel renders Arabic in ANY category',
      tname('510') === 'مشاري راشد العفاسي', tname('510'));
    await toHome('home after localization');
  }

  /* ----- (addendum 10) canonical buckets: legacy spellings merge
     at login; a fresh login sees everything; live plays land in
     the Live section history ----- */
  {
    const h = rawStore('wesaltv_history_v1');
    h['http://fixture.local/|u'] = [{ kind: 'live', id: '505', name: 'Unknown Channel XYZ', logo: '', cat: '10' }];
    setStore('wesaltv_history_v1', h);
    const r = rawStore('wesaltv_resume_v1');
    r['fixture.local|u'] = { 'movies|601': { pos: 111, dur: 1200, ts: 5 } };
    /* a NEWER canonical entry for the same item: the merge must
       keep it, not the legacy 111 */
    r[ACCOUNT_KEY] = { 'movies|601': { pos: 800, dur: 1200, ts: Date.now() } };
    setStore('wesaltv_resume_v1', r);
    /* fresh login via the saved account row -> enterApp merges */
    document.querySelector('.hic-btn[data-nav="accounts"]').click();
    await waitFor(() => $('screen-accounts').classList.contains('active'), 6000, 'accounts for merge');
    document.querySelector('.acc-row').click();
    await waitFor(() => $('screen-home').classList.contains('active'), 6000, 're-login home');
    assert('buckets: the legacy-spelling history merged into the canonical bucket',
      store('wesaltv_history_v1').some(e => String(e.id) === '505'));
    assert('buckets: legacy keys are gone after the merge',
      !('http://fixture.local/|u' in rawStore('wesaltv_history_v1')) && !('fixture.local|u' in rawStore('wesaltv_resume_v1')));
    assert('buckets: the merge never clobbers a NEWER canonical resume entry',
      ((store('wesaltv_resume_v1') || {})['movies|601'] || {}).pos === 800);
    /* play a live channel -> it lands in the Live history view */
    document.querySelector('.home-tile[data-nav="live"]').click();
    await waitFor(() => tileById('503'), 6000, 'live for history record');
    tileById('503').click();
    await waitFor(() => $('screen-player').classList.contains('active'), 6000, 'live plays');
    back();
    await waitFor(() => $('screen-browse').classList.contains('active'), 6000, 'live exit to browse');
    sideRow('history').click();
    await waitFor(() => tileById('503'), 6000, 'live history view');
    assert('buckets: the watched live channel is in the Live section history', !!tileById('503'));
    back();
    await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'home after live history');
    /* logout -> fresh login again: everything still there */
    document.querySelector('.hic-btn[data-nav="accounts"]').click();
    await waitFor(() => $('screen-accounts').classList.contains('active'), 6000, 'accounts again');
    document.querySelector('.acc-row').click();
    await waitFor(() => $('screen-home').classList.contains('active'), 6000, 'second re-login home');
    assert('buckets: after a fresh login the history is still present',
      store('wesaltv_history_v1').some(e => String(e.id) === '503') &&
      store('wesaltv_history_v1').some(e => String(e.id) === '505'));
  }


  /* ============ v1.3.16 (addendum 15): the Back matrix ============
     Every screen/state: Back is CONSUMED (defaultPrevented) and
     steps ONE step inside the app; at the home root it opens the
     exit dialog («إغلاق التطبيق؟», «لا» focused by default)
     instead of ever letting the platform close the app. */
  function backEv() {
    const ev = new dom.window.KeyboardEvent('keydown', { bubbles: true, cancelable: true });
    Object.defineProperty(ev, 'keyCode', { value: 461 });
    document.dispatchEvent(ev);
    return ev;
  }
  const exitOpen = () => document.getElementById('exit-dialog').className.includes('open');
  const toHomeSync = () => { for (let i = 0; i < 6 && active() !== 'screen-home'; i++) backEv(); if (exitOpen()) backEv(); };
  const key13 = () => { const ev = new dom.window.KeyboardEvent('keydown', { bubbles: true, cancelable: true }); Object.defineProperty(ev, 'keyCode', { value: 13 }); document.dispatchEvent(ev); };
  const active = () => { const el = document.querySelector('.screen.active'); return el ? el.id : ''; };
  const pscreen = document.getElementById('screen-player');
  const openSection = (k) => document.querySelector('.home-tile[data-nav="' + k + '"]').click();
  assert('back15: suite starts at home', active() === 'screen-home', active());
  let ev15 = backEv();
  assert('back15: home Back is consumed and opens the exit dialog',
    ev15.defaultPrevented && exitOpen() && document.getElementById('exit-dialog').textContent.includes('إغلاق التطبيق؟'));
  assert('back15: exit dialog default focus is «لا»',
    document.querySelector('.focused') && document.querySelector('.focused').id === 'exit-no',
    document.querySelector('.focused') && document.querySelector('.focused').id);
  key13(); /* OK on «لا» */
  assert('back15: «لا» closes the dialog and stays home', !exitOpen() && active() === 'screen-home', active());
  ev15 = backEv();
  assert('back15: home Back reopens the dialog (consumed)', ev15.defaultPrevented && exitOpen());
  ev15 = backEv();
  assert('back15: Back inside the exit dialog cancels it (consumed)',
    ev15.defaultPrevented && !exitOpen() && active() === 'screen-home');
  openSection('live');
  ev15 = backEv();
  assert('back15: section Back lands home (consumed)', ev15.defaultPrevented && active() === 'screen-home', active());
  openSection('movies');
  tileById('601').click();
  ev15 = backEv();
  assert('back15: detail Back lands on the section (consumed)', ev15.defaultPrevented && active() === 'screen-browse', active());
  openSection('series');
  tileById('701').click();
  assert('back15: on episodes (v1.3.22: seasons-first, no detail step)', active() === 'screen-episodes', active());
  ev15 = backEv();
  assert('back15: episodes Back lands on the section, NOT a detail page (consumed)',
    ev15.defaultPrevented && active() === 'screen-browse', active());
  toHomeSync();
  openSection('movies');
  tileById('601').click();
  document.getElementById('detail-watch').click();
  assert('back15: in the player', active() === 'screen-player', active());
  document.getElementById('pb-vol').click();
  assert('back15: volume popup open (focus on its slider)',
    document.querySelector('.focused') && document.querySelector('.focused').id === 'pb-pop-slider',
    document.querySelector('.focused') && document.querySelector('.focused').id);
  ev15 = backEv();
  assert('back15: Back closes ONLY the popup, still in player (consumed)',
    ev15.defaultPrevented && active() === 'screen-player' &&
    !(document.querySelector('.focused') && document.querySelector('.focused').id === 'pb-pop-slider'));
  ev15 = backEv();
  assert('back15: player Back lands on detail (consumed)', ev15.defaultPrevented && active() === 'screen-detail', active());
  document.getElementById('detail-watch').click();
  document.getElementById('pb-shrink').click();
  assert('back15: mini active over detail', pscreen.className.includes('mini') && active() === 'screen-detail');
  ev15 = backEv();
  assert('back15: mini Back steps the underlying screen, mini keeps playing (consumed)',
    ev15.defaultPrevented && active() === 'screen-browse' && pscreen.className.includes('mini'),
    active() + ' / ' + pscreen.className);
  document.getElementById('mini-x').click();
  assert('back15: mini closed after the matrix step', !pscreen.className.includes('mini'));
  toHomeSync();
  document.querySelector('.hic-btn[data-nav="search"]').click();
  assert('back15: on search', active() === 'screen-search', active());
  ev15 = backEv();
  const searchConsumed1 = ev15.defaultPrevented;
  if (active() === 'screen-search') { ev15 = backEv(); }
  assert('back15: search Back reaches home, every press consumed',
    searchConsumed1 && ev15.defaultPrevented && active() === 'screen-home', active());
  document.querySelector('.hic-btn[data-nav="settings"]').click();
  ev15 = backEv();
  assert('back15: settings Back lands home (consumed)', ev15.defaultPrevented && active() === 'screen-home', active());
  document.querySelector('.hic-btn[data-nav="accounts"]').click();
  ev15 = backEv();
  assert('back15: accounts Back lands home (consumed)', ev15.defaultPrevented && active() === 'screen-home', active());
  document.querySelector('.hic-btn[data-nav="accounts"]').click();
  document.getElementById('add-account-btn').click();
  assert('back15: on the add form', active() === 'screen-add-account', active());
  document.getElementById('add-user').focus();
  ev15 = backEv();
  assert('back15: Back while EDITING only blurs, form stays (consumed)',
    ev15.defaultPrevented && active() === 'screen-add-account', active());
  ev15 = backEv();
  assert('back15: second Back leaves the form to accounts (consumed)',
    ev15.defaultPrevented && active() === 'screen-accounts', active());
  toHomeSync();
  document.querySelector('.hic-btn[data-nav="settings"]').click();
  document.querySelector('.side-row[data-sec="account"]').click();
  document.querySelector('.set-opt[data-act="edit-creds"]').click();
  assert('back15: on the edit form', active() === 'screen-edit-account', active());
  document.getElementById('edit-user').focus();
  ev15 = backEv();
  assert('back15: edit-form Back while editing only blurs (consumed)',
    ev15.defaultPrevented && active() === 'screen-edit-account', active());
  ev15 = backEv();
  assert('back15: edit-form second Back lands on settings (consumed)',
    ev15.defaultPrevented && active() === 'screen-settings', active());
  toHomeSync();

  /* ---------- v1.3.17: ANDROID PHONE PARITY (touch boot) ---------- */
  assert('v1.3.17: TV boot is NOT touch mode (no .touch class)',
    !document.documentElement.classList.contains('touch'));
  const cssSrc = fs.readFileSync(path.join(__dirname, '..', 'app', 'style.css'), 'utf8');
  assert('v1.3.17: touch combo panels flow in-form (CSS rule present)',
    /html\.touch \.combo-panel\s*\{[^}]*position:\s*static/.test(cssSrc));
  const dom2 = new JSDOM(html, {
    url: 'http://fixture.local/',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(window) {
      /* jsdom 30 ignores the userAgent constructor option —
         spoof the UA on the navigator instance instead, before
         any app script runs, so the boot-time touch detection
         sees the Android phone it will see on the device */
      Object.defineProperty(window.navigator, 'userAgent', {
        value: 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'
      });
      window.XMLHttpRequest = class {
        open(m, url) { this.url = url; }
        setRequestHeader() {}
        send() {
          const self = this;
          setTimeout(() => {
            const r = route(self.url || '');
            self.readyState = 4; self.status = r.status; self.responseText = r.body;
            if (self.onreadystatechange) self.onreadystatechange();
          }, 0);
        }
      };
    }
  });
  const w2 = dom2.window, d2 = w2.document;
  const $2 = id => d2.getElementById(id);
  await waitFor(() => $2('screen-accounts').classList.contains('active'), 6000, 'touch boot to accounts');
  assert('v1.3.17: Android UA boot enables touch mode (.touch class set)',
    d2.documentElement.classList.contains('touch'));
  $2('add-account-btn').click();
  assert('v1.3.17: add-account form opens on the touch boot',
    $2('screen-add-account').classList.contains('active'));
  assert('v1.3.17: form complete — name/server/user/password/save all present',
    ['add-name', 'add-server', 'add-user', 'add-pass', 'add-save-btn'].every(id => !!$2(id)));
  assert('v1.3.17: server field present, prefilled with the gateway default',
    $2('add-server').value === 'https://tv.wesaltv.workers.dev', $2('add-server').value);
  $2('add-server').value = 'http://example.com:8080';
  $2('add-server').dispatchEvent(new w2.Event('input', { bubbles: true }));
  assert('v1.3.17: server field accepts a typed value; the name unlocks for a foreign server',
    $2('add-server').value === 'http://example.com:8080' && $2('add-name').readOnly === false);
  function key2(el, code) {
    const ev = new w2.KeyboardEvent('keydown', { bubbles: true, cancelable: true });
    Object.defineProperty(ev, 'keyCode', { value: code });
    el.dispatchEvent(ev);
    return ev;
  }
  $2('add-user').focus();
  assert('v1.3.17: 229 (IME composition) on the field is never prevented',
    !key2($2('add-user'), 229).defaultPrevented);
  assert('v1.3.17: a printable key on the field is never prevented',
    !key2($2('add-user'), 85).defaultPrevented);
  assert('v1.3.17: caret Down on the field is never prevented (no spatial steal)',
    !key2($2('add-user'), 40).defaultPrevented);
  $2('add-user').blur();
  assert('v1.3.17: 229 reaching the document (DOM focus dropped mid-composition) is never prevented',
    !key2(d2, 229).defaultPrevented);
  $2('add-user').focus();
  key2($2('add-user'), 13);
  assert('v1.3.17: Enter still advances username -> password in touch mode',
    d2.activeElement === $2('add-pass'), (d2.activeElement || {}).id);
  $2('add-user').click();
  $2('add-user').classList.remove('focused');
  $2('add-user').blur();
  await new Promise(r => setTimeout(r, 60));
  assert('v1.3.17: the blur net does NOT re-assert focus in touch mode',
    !$2('add-user').classList.contains('focused'));
  $2('name-arrow').click();
  assert('v1.3.17: the name panel opens from its arrow',
    $2('name-panel').className.includes('open'), $2('name-panel').className);
  $2('add-user').click();
  assert('v1.3.17: tapping another field dismisses the open panel',
    !$2('name-panel').className.includes('open'), $2('name-panel').className);
  dom2.window.close();
  /* the same blur in the TV boot: the net is alive off-touch */
  document.querySelector('.hic-btn[data-nav="accounts"]').click();
  $('add-account-btn').click();
  $('add-server').focus();
  const evEnter = new window.KeyboardEvent('keydown', { bubbles: true, cancelable: true });
  Object.defineProperty(evEnter, 'keyCode', { value: 13 });
  $('add-server').dispatchEvent(evEnter);
  assert('v1.3.17: TV boot Enter chain lands on username (setup for the net check)',
    document.activeElement === $('add-user'), (document.activeElement || {}).id);
  $('add-user').classList.remove('focused');
  $('add-user').blur();
  await new Promise(r => setTimeout(r, 60));
  assert('v1.3.17: the blur net still re-asserts focus in TV (non-touch) mode',
    $('add-user').classList.contains('focused'));
  toHomeSync();

  /* ---------- v1.3.23: ORIENTATION LOCK — the TV side ----------
     the row must NOT exist where the bridge cannot: the TV boot
     renders Settings > General with NO orient row */
  document.querySelector('.hic-btn[data-nav="settings"]').click();
  assert('v1.3.23: TV settings has NO orientation row (touch-only feature)',
    !document.querySelector('.set-opt[data-act="orient"]'));
  document.querySelector('#screen-settings .back-btn').click();
  assert('v1.3.23: back from TV settings lands home', active() === 'screen-home', active());

  /* ---------- v1.3.23: touch boot with the native bridge ----------
     Android UA + a mocked window.WesalAndroid + a POISONED layout
     shape (innerWidth 1920 x innerHeight 890 — the WebView's
     non-aspect-preserved wide canvas that deadlocked the 1.3.19
     inner-dims test) against a PORTRAIT physical screen
     (400x890): the viewport decision must follow the SCREEN, and
     a meta forced stuck at width=1920 must heal on the next
     re-check. The persisted lock (portrait) must reach the
     bridge at boot, and the Settings row must cycle it. */
  const bridgeCalls = [];
  const dom3 = new JSDOM(html, {
    url: 'http://fixture.local/',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(window) {
      Object.defineProperty(window.navigator, 'userAgent', {
        value: 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'
      });
      Object.defineProperty(window, 'screen', { value: { width: 400, height: 890 }, configurable: true });
      Object.defineProperty(window, 'innerWidth', { value: 1920, configurable: true });
      Object.defineProperty(window, 'innerHeight', { value: 890, configurable: true });
      window.WesalAndroid = { setOrientation(m) { bridgeCalls.push(m); } };
      window.XMLHttpRequest = class {
        open(m, url) { this.url = url; }
        setRequestHeader() {}
        send() {
          const self = this;
          setTimeout(() => {
            const r = route(self.url || '');
            self.readyState = 4; self.status = r.status; self.responseText = r.body;
            if (self.onreadystatechange) self.onreadystatechange();
          }, 0);
        }
      };
      window.localStorage.setItem('wesaltv_session_v1',
        JSON.stringify({ server: 'http://fixture.local', username: 'u', password: 'p', name: 'Fixture' }));
      window.localStorage.setItem('wesal_accounts',
        JSON.stringify([{ name: 'Fixture', server: 'http://fixture.local', user: 'u', pass: 'p' }]));
      window.localStorage.setItem('wesaltv_orient', 'portrait');
    }
  });
  const w3 = dom3.window, d3 = w3.document;
  const $3 = id => d3.getElementById(id);
  await waitFor(() => $3('screen-home').classList.contains('active'), 6000, 'orient boot to home');
  assert('v1.3.23: touch boot with bridge reaches home, touch class on',
    d3.documentElement.classList.contains('touch'));
  assert('v1.3.23: boot hands the persisted lock (portrait) to the bridge',
    bridgeCalls.length >= 1 && bridgeCalls[0] === 'portrait', JSON.stringify(bridgeCalls));
  const meta3 = () => d3.querySelector('meta[name="viewport"]').getAttribute('content');
  assert('v1.3.23: viewport follows the physical screen (portrait), NOT the poisoned layout shape',
    meta3() === 'width=device-width, initial-scale=1', meta3());
  /* force the reported on-device state: the meta stuck at the TV
     canvas — the next re-check (resize) must heal it */
  d3.querySelector('meta[name="viewport"]').setAttribute('content', 'width=1920');
  w3.dispatchEvent(new w3.Event('resize'));
  assert('v1.3.23: a meta stuck at width=1920 HEALS on re-check (no session-long deadlock)',
    meta3() === 'width=device-width, initial-scale=1', meta3());
  d3.querySelector('.hic-btn[data-nav="settings"]').click();
  await waitFor(() => $3('screen-settings').classList.contains('active'), 6000, 'orient settings open');
  const orow = () => d3.querySelector('.set-opt[data-act="orient"]');
  assert('v1.3.23: touch settings SHOWS the orientation row', !!orow());
  assert('v1.3.23: the row shows the persisted value (رأسي)',
    orow() && orow().querySelector('.opt-val').textContent === 'رأسي',
    orow() && orow().querySelector('.opt-val').textContent);
  orow().click();
  assert('v1.3.23: click cycles portrait -> auto (storage + bridge + row value)',
    w3.localStorage.getItem('wesaltv_orient') === 'auto' &&
    bridgeCalls[bridgeCalls.length - 1] === 'auto' &&
    orow().querySelector('.opt-val').textContent === 'تلقائي',
    JSON.stringify(bridgeCalls));
  orow().click();
  assert('v1.3.23: click cycles auto -> landscape (storage + bridge + row value)',
    w3.localStorage.getItem('wesaltv_orient') === 'landscape' &&
    bridgeCalls[bridgeCalls.length - 1] === 'landscape' &&
    orow().querySelector('.opt-val').textContent === 'أفقي',
    JSON.stringify(bridgeCalls));
  dom3.window.close();

  console.log('\nFUNCTESTS: ' + passed + ' passed, ' + failed + ' failed');
  window.close();
  process.exit(failed ? 1 : 0);
})().catch(e => {
  console.log('FAIL: suite error -> ' + (e && e.message));
  try { window.close(); } catch (x) {}
  process.exit(1);
});
