/* Wesal TV v1.3.13 — jsdom functional suite (items 2 + 4 of
   1.3.10; 1.3.11 adds: i18n parity incl. the new keys, the
   word-level Arabicization pass, the designed name tile, a
   per-surface pictures audit with forcibly-broken icons, and the
   mini-player DOM flow; 1.3.12 rebuilds the mini player as a CSS
   class on the player screen — the media-call spy section below
   proves the <video> element never moves and shrink/grow issue
   ZERO play/pause/load/src calls; 1.3.13 adds the form Enter
   advancement section: focus order on the add-account and
   edit-account forms, no mid-form submission, and the IME-echo
   double-Enter guard).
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
  { category_id: '12', category_name: 'Quran' }
];
const LIVE_ITEMS = {
  '10': [
    { stream_id: 501, name: 'Al Jazeera', stream_icon: '', category_id: '10', container_extension: 'ts' },
    { stream_id: 503, name: 'CBC HD', stream_icon: '', category_id: '10', container_extension: 'ts' },
    { stream_id: 504, name: '[EG] Al Nahar', stream_icon: '', category_id: '10', container_extension: 'ts' },
    { stream_id: 505, name: 'Unknown Channel XYZ', stream_icon: '', category_id: '10', container_extension: 'ts' },
    { stream_id: 506, name: 'Max Kids HD', stream_icon: '', category_id: '10', container_extension: 'ts' },
    { stream_id: 507, name: 'Beout Q', stream_icon: '', category_id: '10', container_extension: 'ts' }
  ],
  '11': [
    { stream_id: 502, name: 'beIN Sports 1', stream_icon: 'http://img.example/bein.png', category_id: '11', container_extension: 'ts' }
  ],
  '12': []
};
const VOD_CATS = [{ category_id: '20', category_name: 'Movies' }];
const VOD_ITEMS = [
  { stream_id: 601, name: 'Some Movie', stream_icon: '', category_id: '20', container_extension: 'mp4' },
  { stream_id: 602, name: 'Max Kids Movie', stream_icon: '', category_id: '20', container_extension: 'mp4' }
];
const SER_CATS = [{ category_id: '30', category_name: 'Series' }];
const SER_ITEMS = [{ series_id: 701, name: 'Some Series', cover: '', category_id: '30' }];

function route(url) {
  const q = url.includes('?') ? url.slice(url.indexOf('?') + 1) : '';
  const params = new URLSearchParams(q);
  const action = params.get('action');
  const cat = params.get('category_id');
  let body;
  if (!action) body = { user_info: { auth: 1, status: 'Active', exp_date: '4102444800' }, server_info: {} };
  else if (action === 'get_live_categories') body = LIVE_CATS;
  else if (action === 'get_live_streams') body = LIVE_ITEMS[cat] || [];
  else if (action === 'get_vod_categories') body = VOD_CATS;
  else if (action === 'get_vod_streams') body = VOD_ITEMS;
  else if (action === 'get_series_categories') body = SER_CATS;
  else if (action === 'get_series') body = SER_ITEMS;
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
  assert('every table has the identical key set (incl. speed_unavailable/mini_*)',
    codes.every(c => Object.keys(tables[c]).sort().join(',') === refKeys) &&
    ['speed_unavailable', 'mini_shrink', 'mini_grow', 'mini_close'].every(k => k in tables.ar));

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
  assert('mini: back on the browse screen while the player floats', $('screen-browse').classList.contains('active'));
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

  console.log('\nFUNCTESTS: ' + passed + ' passed, ' + failed + ' failed');
  window.close();
  process.exit(failed ? 1 : 0);
})().catch(e => {
  console.log('FAIL: suite error -> ' + (e && e.message));
  try { window.close(); } catch (x) {}
  process.exit(1);
});
