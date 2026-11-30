/* Wesal TV v1.3.13 — real-Chrome suite (Chrome-for-Testing).
   v1.3.13 adds: form Enter advancement with a REAL keyboard —
   focus order name -> server -> username -> password -> save
   button on the add-account form, no mid-form submission, and
   the rapid double-Enter (IME-echo) guard.
   Proves, against the Xtream-shaped fixture (tests/fixture-server.js):
   v1.3.11 ITEM 1 — a speed trial can NEVER surface the play-error
     screen: twin shapes (a) playlist 200 but segments 404 and
     (b) playlist 200-but-garbage both end in a SILENT revert to the
     original stream at 1x; the failed twin is cached, so a second
     press shows the «speed unavailable» status toast and issues NO
     new twin request; no twin request happens before a press.
   v1.3.11 ITEM 2 — the START phase: a live stream whose first
     frame is delayed ~8s starts with exactly ONE pipeline start;
     a stream that 404s twice then succeeds recovers via backoff
     restarts and plays, the error screen never appearing between.
   v1.3.11 ITEM 3 — designed name tiles: per-name gradient, the
     name centered in the middle band, and ZERO overlap between the
     heart box and the name text box on a long-named no-icon tile.
   v1.3.11 (owner emphasis) — word-level Arabicization: «Max Kids
     HD» renders «ماكس أطفال» in the Arabic UI, «Beout Q» stays
     as-is, and the English UI is untouched; broken server icons on
     the live/movies/series surfaces land on designed name tiles.
   v1.3.12 ITEM 4 — the mini player REBUILT (1.3.11 reparented the
     <video> into a floating frame; webOS's media stack reset the
     pipeline on the move and the owner's TV died on the error
     screen): mini is now a CSS class on the player screen itself.
     With real playback + media-call spies: the video element NEVER
     moves, shrink and grow issue ZERO play/pause/load calls,
     currentSrc is unchanged and currentTime advances continuously
     across both transitions, the error UI never appears during
     them, starting another item takes over fullscreen, close is a
     real stop that releases the stream; live shrinks and keeps
     playing too.
   (Standing 1.3.10 coverage below: ITEM 3 speed twins, ITEM 1
   heart geometry, ITEM 2 logo pack.)
   ITEM 3 — speed on a LIVE .ts stream:
     a) channel 1 (its .m3u8 twin EXISTS and plays with audio):
        after pressing speed, playback is on the hls.js/MSE
        pipeline (blob: currentSrc) at 1.25x, audio bytes keep
        decoding, video not paused;
     b) channel 2 (its .m3u8 twin 404s): after pressing speed,
        playback is BACK on the original .ts URL at exactly 1x,
        still playing (currentTime advancing) — never fast-and-
        silent, never stranded on the dead twin.
   ITEM 1 — the favorite heart's physical corner comes from the
     dir-keyed rules: in RTL it hugs the tile's LEFT edge (+8px),
     in LTR its RIGHT edge.
   ITEM 2 — a dictionary channel with an empty server icon renders
     its bundled logo (img actually loads) and its Arabic name.
   Run: node tests/chrome-test.js */
'use strict';
const { chromium } = require('/home/hatch/workspace/pleione-fork/node_modules/playwright-core');
const { createFixtureServer } = require('./fixture-server');

const CHROME = '/home/hatch/workspace/.cft/chrome-linux64/chrome';
let passed = 0, failed = 0;
function assert(name, cond, extra) {
  if (cond) { passed++; console.log('ok: ' + name); }
  else { failed++; console.log('FAIL: ' + name + (extra !== undefined ? ' -> ' + JSON.stringify(extra) : '')); }
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async function main() {
  const srv = createFixtureServer();
  await new Promise(r => srv.listen(0, r));
  const origin = 'http://127.0.0.1:' + srv.address().port;
  const browser = await chromium.launch({
    executablePath: CHROME,
    args: ['--autoplay-policy=no-user-gesture-required', '--no-sandbox']
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('pageerror', e => console.log('  [pageerror] ' + e.message));
  await page.addInitScript((srvOrigin) => {
    try {
      localStorage.setItem('wesaltv_session_v1',
        JSON.stringify({ server: srvOrigin, username: 'u', password: 'p', name: 'Fixture' }));
    } catch (e) {}
  }, origin);
  await page.goto(origin + '/app/index.html');

  const videoState = () => page.evaluate(() => {
    const v = document.querySelector('video');
    return {
      src: v.currentSrc || '', paused: v.paused, readyState: v.readyState,
      rate: v.playbackRate, ct: v.currentTime,
      audioBytes: (typeof v.webkitAudioDecodedByteCount === 'number') ? v.webkitAudioDecodedByteCount : -1
    };
  });
  async function waitPlaying(wantSrcPart, timeout) {
    const t0 = Date.now();
    for (;;) {
      const s = await videoState();
      if (!s.paused && s.readyState >= 2 && s.src.includes(wantSrcPart)) return s;
      if (Date.now() - t0 > (timeout || 15000)) throw new Error('waitPlaying ' + wantSrcPart + ' got ' + JSON.stringify(s));
      await sleep(300);
    }
  }
  async function back() {
    await page.evaluate(() => {
      const ev = new KeyboardEvent('keydown', { bubbles: true, cancelable: true });
      Object.defineProperty(ev, 'keyCode', { value: 461 });
      document.dispatchEvent(ev);
    });
    await sleep(400);
  }

  /* boot -> home -> live browse (News category is the landing one) */
  await page.waitForSelector('#screen-home.active', { timeout: 15000 });
  await page.click('.home-tile[data-nav="live"]');
  await page.waitForSelector('.tile[data-id="1"]', { timeout: 15000 });

  /* ITEM 2: CBC tile — bundled logo + Arabic name */
  /* the tile img is loading="lazy" — poll until it has really loaded */
  await page.waitForFunction(() => {
    const img = document.querySelector('.tile[data-id="3"] img');
    return img && img.complete && img.naturalWidth > 0;
  }, { timeout: 8000 }).catch(() => {});
  const cbc = await page.evaluate(() => {
    const t = document.querySelector('.tile[data-id="3"]');
    const img = t.querySelector('img');
    return { name: t.querySelector('.tname').textContent, src: img ? img.getAttribute('src') : null,
             loaded: img ? (img.complete && img.naturalWidth > 0) : false };
  });
  assert('CBC HD tile name is Arabic', cbc.name === 'سي بي سي', cbc.name);
  assert('CBC HD tile img is the bundled logo', !!cbc.src && cbc.src.includes('logos/cbc.png'), cbc.src);
  assert('bundled logo actually loads', cbc.loaded);

  /* ITEM 1: heart geometry — RTL: physical LEFT; LTR: physical RIGHT */
  async function heartGaps() {
    return page.evaluate(() => {
      const tile = document.querySelector('.tile[data-id="1"]');
      const heart = tile.querySelector('.fav-heart');
      const tr = tile.getBoundingClientRect(), hr = heart.getBoundingClientRect();
      return { leftGap: hr.left - tr.left, rightGap: tr.right - hr.right, topGap: hr.top - tr.top };
    });
  }
  let g = await heartGaps();
  assert('RTL: heart hugs the LEFT edge (+8)', Math.abs(g.leftGap - 8) <= 3, g);
  assert('RTL: heart at top (+8)', Math.abs(g.topGap - 8) <= 3, g);
  await page.evaluate(() => { document.documentElement.dir = 'ltr'; });
  await sleep(150);
  g = await heartGaps();
  assert('LTR: heart hugs the RIGHT edge (+8)', Math.abs(g.rightGap - 8) <= 3, g);
  await page.evaluate(() => { document.documentElement.dir = 'rtl'; });

  /* ITEM 3a: twin exists -> swap kept, rate + audio */
  await page.click('.tile[data-id="1"]');
  let s = await waitPlaying('/live/u/p/1.ts');
  assert('ch1 starts native on the .ts URL', s.src.includes('/live/u/p/1.ts'), s.src);
  const baseBytes = s.audioBytes;
  /* the bar auto-hides after a few seconds; the speed button's
     handler is a direct listener, so click it through the DOM */
  await page.evaluate(() => document.getElementById('pb-speed').click());
  s = await waitPlaying('blob:', 20000);
  /* wait until the trial has judged and the rate is applied, then
     confirm it is HELD (hls.js's latency controller used to stomp
     it back to 1x within a second) */
  const t0 = Date.now();
  for (;;) {
    s = await videoState();
    if (s.rate === 1.25) break;
    if (Date.now() - t0 > 12000) break;
    await sleep(300);
  }
  await sleep(2500);
  s = await videoState();
  assert('ch1 speed: pipeline swapped to hls.js (blob:)', s.src.startsWith('blob:'), s.src);
  assert('ch1 speed: rate is 1.25x', s.rate === 1.25, s.rate);
  assert('ch1 speed: audio bytes grew past the native baseline', s.audioBytes > baseBytes, { baseBytes, now: s.audioBytes });
  assert('ch1 speed: still playing', !s.paused && s.readyState >= 2, s);
  await back();
  await page.waitForSelector('.tile[data-id="2"]', { timeout: 10000 }).catch(() => {});
  /* browse reopens on News; switch to the Sports category for ch2 */
  await page.click('.side-row[data-cat="11"]');
  await page.waitForSelector('.tile[data-id="2"]', { timeout: 15000 });

  /* ITEM 3b: twin 404s -> revert to the original .ts at 1x, alive */
  await page.click('.tile[data-id="2"]');
  s = await waitPlaying('/live/u/p/2.ts');
  assert('ch2 starts native on the .ts URL', s.src.includes('/live/u/p/2.ts'), s.src);
  await page.evaluate(() => document.getElementById('pb-speed').click());
  await sleep(10000);   /* trial + error path + revert */
  s = await videoState();
  assert('ch2 speed: back on the ORIGINAL .ts URL', s.src.includes('/live/u/p/2.ts'), s.src);
  assert('ch2 speed: rate reverted to exactly 1x', s.rate === 1, s.rate);
  const ct1 = s.ct;
  await sleep(1300);
  const s2 = await videoState();
  assert('ch2 speed: playback alive and advancing after revert', !s2.paused && s2.ct > ct1, { ct1, ct2: s2.ct, paused: s2.paused });

  /* ================= v1.3.11 ================= */
  async function waitHits(pathname, n, timeout) {
    const t0 = Date.now();
    while (Date.now() - t0 < (timeout || 10000)) {
      if ((srv.hits[pathname] || 0) >= n) return true;
      await sleep(120);
    }
    return false;
  }
  /* sticky in-page watcher: did the play-error screen or the retry
     pill EVER become visible since installation? */
  async function watchErrors() {
    await page.evaluate(() => {
      window.__errSeen = false;
      new MutationObserver(() => {
        const e = document.getElementById('play-error');
        if (e && !e.classList.contains('hidden')) window.__errSeen = true;
        const r = document.getElementById('player-retry');
        if (r && !r.classList.contains('hidden')) window.__errSeen = true;
      }).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class'] });
    });
    return { seen: async () => !!(await page.evaluate(() => window.__errSeen).catch(() => false)) };
  }
  async function waitReverted(srcPart, timeout) {
    const t0 = Date.now();
    for (;;) {
      const st = await videoState();
      if (st.src.includes(srcPart) && !st.paused && st.rate === 1 && st.readyState >= 2) return st;
      if (Date.now() - t0 > (timeout || 30000)) return null;
      await sleep(300);
    }
  }
  async function toBrowse() {
    await back();
    await page.waitForSelector('#screen-browse.active', { timeout: 10000 });
  }

  /* ===== ITEM 3: designed name tiles + heart clearance ===== */
  await toBrowse();
  await page.click('.side-row[data-cat="10"]');
  await page.waitForSelector('.tile[data-id="8"]', { timeout: 10000 });
  const geo = await page.evaluate(() => {
    const tile = document.querySelector('.tile[data-id="8"]');
    const nt = tile.querySelector('.nt-name');
    const heart = tile.querySelector('.fav-heart');
    const range = document.createRange();
    range.selectNodeContents(nt);
    const tr = range.getBoundingClientRect();
    const hr = heart.getBoundingClientRect();
    const thumbR = tile.querySelector('.thumb').getBoundingClientRect();
    return {
      bg: nt.style.background || '',
      overlap: !(tr.right <= hr.left || tr.left >= hr.right || tr.bottom <= hr.top || tr.top >= hr.bottom),
      centerOff: Math.abs((tr.top + tr.bottom) / 2 - (thumbR.top + thumbR.bottom) / 2),
      thumbH: thumbR.height
    };
  });
  assert('name tile carries a designed per-name gradient', /linear-gradient/.test(geo.bg), geo.bg.slice(0, 70));
  assert('heart NEVER overlaps the name text (the owner photo case)', geo.overlap === false, geo);
  assert('name text sits in the middle band of the image area', geo.centerOff < geo.thumbH * 0.30, geo);
  const gradPair = await page.evaluate(() => {
    const a = document.querySelector('.tile[data-id="8"] .nt-name');
    const b = document.querySelector('.tile[data-id="9"] .nt-name');
    return [a ? a.style.background : '', b ? b.style.background : ''];
  });
  assert('two different names get two different gradients', !!gradPair[0] && !!gradPair[1] && gradPair[0] !== gradPair[1], gradPair);
  const t9name = await page.textContent('.tile[data-id="9"] .tname');
  assert('«Max Kids HD» renders «ماكس أطفال» (word-level Arabicization)', (t9name || '').trim() === 'ماكس أطفال', t9name);
  const brokenLanded = await page.waitForFunction(() => {
    const t = document.querySelector('.tile[data-id="10"]');
    return t && !t.querySelector('img') && t.querySelector('.thumb').classList.contains('nt-on') &&
      /linear-gradient/.test(t.querySelector('.thumb').style.background || '');
  }, null, { timeout: 10000 }).then(() => true).catch(() => false);
  assert('broken server icon lands on the DESIGNED name tile (gradient painted)', brokenLanded);
  await page.click('.side-row[data-cat="11"]');
  await page.waitForSelector('.tile[data-id="12"]', { timeout: 10000 });
  const t12name = await page.textContent('.tile[data-id="12"] .tname');
  assert('«Beout Q» (no mappable words) stays as-is', (t12name || '').trim() === 'Beout Q', t12name);
  await page.click('.side-row[data-cat="10"]');
  await page.waitForSelector('.tile[data-id="6"]', { timeout: 10000 });

  /* ===== ITEM 1a: twin playlist 200, segments 404 ===== */
  await page.click('.tile[data-id="6"]');
  await waitPlaying('/live/u/p/6.ts');
  assert('no twin request before an explicit speed press', (srv.hits['/live/u/p/6.m3u8'] || 0) === 0, srv.hits['/live/u/p/6.m3u8']);
  const watch6 = await watchErrors();
  await page.evaluate(() => document.getElementById('pb-speed').click());
  assert('bad-segments twin: trial engaged the twin', await waitHits('/live/u/p/6.m3u8', 1, 8000));
  const rev6 = await waitReverted('/live/u/p/6.ts');
  assert('bad-segments twin: silent revert to the original stream at 1x', !!rev6, rev6);
  assert('bad-segments twin: play-error UI NEVER appeared', !(await watch6.seen()));
  const twinHits6 = srv.hits['/live/u/p/6.m3u8'] || 0;
  await page.evaluate(() => document.getElementById('pb-speed').click());
  const toast6 = await page.waitForFunction(
    () => (document.getElementById('player-status').textContent || '').includes('السرعة غير متاحة'),
    null, { timeout: 6000 }).then(() => true).catch(() => false);
  assert('second press: «السرعة غير متاحة لهذه القناة» status toast', toast6);
  assert('second press: NO new twin request (failure cached for the session)',
    (srv.hits['/live/u/p/6.m3u8'] || 0) === twinHits6, { before: twinHits6, after: srv.hits['/live/u/p/6.m3u8'] });
  assert('error UI still never appeared after the second press', !(await watch6.seen()));
  await toBrowse();

  /* ===== ITEM 1b: twin playlist 200-but-garbage ===== */
  await page.click('.tile[data-id="7"]');
  await waitPlaying('/live/u/p/7.ts');
  const watch7 = await watchErrors();
  await page.evaluate(() => document.getElementById('pb-speed').click());
  assert('garbage twin: trial engaged', await waitHits('/live/u/p/7.m3u8', 1, 8000));
  const rev7 = await waitReverted('/live/u/p/7.ts');
  assert('garbage twin: silent revert to the original stream at 1x', !!rev7, rev7);
  assert('garbage twin: play-error UI NEVER appeared', !(await watch7.seen()));
  await toBrowse();

  /* ===== ITEM 2: count PIPELINE STARTS at the app level (video.src
     assignments) — raw HTTP hits also count the browser's own
     media-stack retries/probes, which are not app restarts ===== */
  await page.evaluate(() => {
    window.__srcSets = {};
    const v = document.querySelector('video');
    let p = Object.getPrototypeOf(v), desc = null;
    while (p && !desc) { desc = Object.getOwnPropertyDescriptor(p, 'src'); if (!desc) p = Object.getPrototypeOf(p); }
    Object.defineProperty(p, 'src', {
      configurable: true, enumerable: desc.enumerable, get: desc.get,
      set: function (val) {
        const k = String(val);
        window.__srcSets[k] = (window.__srcSets[k] || 0) + 1;
        return desc.set.call(this, val);
      }
    });
  });
  const srcSets = (part) => page.evaluate((pt) => {
    let n = 0;
    for (const k in window.__srcSets) if (k.includes(pt)) n += window.__srcSets[k];
    return n;
  }, part);

  /* ===== ITEM 2a: first frame delayed ~8s — exactly ONE start ===== */
  await page.click('.tile[data-id="4"]');
  await waitPlaying('/live/u/p/4.ts', 30000);
  assert('delayed start: plays with exactly ONE pipeline start (no watchdog kill)',
    (await srcSets('/live/u/p/4.ts')) === 1, await srcSets('/live/u/p/4.ts'));
  await toBrowse();

  /* ===== ITEM 2b: 404 twice, then success — backoff, no error screen ===== */
  const watch5 = await watchErrors();
  await page.click('.tile[data-id="5"]');
  await waitPlaying('/live/u/p/5.ts', 30000);
  assert('flaky start: succeeds on the third attempt', (await srcSets('/live/u/p/5.ts')) === 3, await srcSets('/live/u/p/5.ts'));
  assert('flaky start: error screen never appeared between attempts', !(await watch5.seen()));
  await toBrowse();

  /* ===== pictures audit: movies + series broken posters ===== */
  await back();
  await page.waitForSelector('#screen-home.active', { timeout: 10000 });
  await page.click('.home-tile[data-nav="movies"]');
  await page.waitForSelector('.tile[data-id="901"]', { timeout: 10000 });
  const movieLanded = await page.waitForFunction(() => {
    const t = document.querySelector('.tile[data-id="901"]');
    return t && !t.querySelector('img') && t.querySelector('.thumb').classList.contains('nt-on');
  }, null, { timeout: 10000 }).then(() => true).catch(() => false);
  assert('movies: broken poster lands on the designed name tile', movieLanded);
  await back();
  await page.waitForSelector('#screen-home.active', { timeout: 10000 });
  await page.click('.home-tile[data-nav="series"]');
  await page.waitForSelector('.tile[data-id="950"]', { timeout: 10000 });
  const seriesLanded = await page.waitForFunction(() => {
    const t = document.querySelector('.tile[data-id="950"]');
    return t && !t.querySelector('img') && t.querySelector('.thumb').classList.contains('nt-on');
  }, null, { timeout: 10000 }).then(() => true).catch(() => false);
  assert('series: broken cover lands on the designed name tile', seriesLanded);

  /* ===== ITEM 4 (v1.3.12): mini player — the video NEVER moves =====
     Media-call spies wrap play/pause/load once; every transition
     asserts a ZERO delta while currentSrc stays identical and
     currentTime advances continuously. The error watcher runs
     across all transitions. */
  await back();
  await page.waitForSelector('#screen-home.active', { timeout: 10000 });
  await page.click('.home-tile[data-nav="movies"]');
  await page.waitForSelector('.tile[data-id="900"]', { timeout: 10000 });
  await page.click('.tile[data-id="900"]');
  await waitPlaying('/movie/u/p/900.mp4');
  await page.evaluate(() => {
    window.__mediaCalls = { play: 0, pause: 0, load: 0 };
    const proto = HTMLMediaElement.prototype;
    ['play', 'pause', 'load'].forEach(m => {
      const orig = proto[m];
      if (!orig || orig.__wesalSpied) return;
      const wrapped = function () { window.__mediaCalls[m]++; return orig.apply(this, arguments); };
      wrapped.__wesalSpied = true;
      proto[m] = wrapped;
    });
  });
  const mediaCalls = () => page.evaluate(() => Object.assign({}, window.__mediaCalls));
  const watchMini = await watchErrors();
  const mini0 = await videoState();
  const calls0 = await mediaCalls();
  await page.evaluate(() => document.getElementById('pb-shrink').click());
  await page.waitForSelector('#screen-browse.active', { timeout: 8000 });
  const mini1 = await page.evaluate(() => {
    const v = document.querySelector('video');
    return { parent: v.parentNode.id, mini: document.getElementById('screen-player').classList.contains('mini'),
             focusedCls: (document.querySelector('.focused') || {}).className || '' };
  });
  const miniS1 = await videoState();
  const calls1 = await mediaCalls();
  assert('mini: player screen carries the mini class (floats over browse)', mini1.mini === true, mini1);
  assert('mini: video element NEVER moved (parent is still the player screen)', mini1.parent === 'screen-player', mini1);
  assert('mini: ZERO media calls on shrink (play/pause/load)',
    JSON.stringify(calls1) === JSON.stringify(calls0), { before: calls0, after: calls1 });
  assert('mini: SAME stream (currentSrc unchanged), still playing', miniS1.src === mini0.src && !miniS1.paused, { a: mini0.src, b: miniS1.src });
  await sleep(1500);
  const miniS2 = await videoState();
  assert('mini: position keeps advancing while browsing', miniS2.ct > miniS1.ct, { a: miniS1.ct, b: miniS2.ct });
  assert('mini: browse focus is live (a tile/side-row holds focus)', /tile|side-row/.test(mini1.focusedCls), mini1.focusedCls);
  await page.evaluate(() => document.getElementById('mini-frame').click());
  await page.waitForSelector('#screen-player.active', { timeout: 8000 });
  const miniS3 = await videoState();
  const calls3 = await mediaCalls();
  const mini3 = await page.evaluate(() => ({
    parent: document.querySelector('video').parentNode.id,
    mini: document.getElementById('screen-player').classList.contains('mini')
  }));
  assert('mini: grow restores fullscreen — mini class gone, video home, position continuous',
    mini3.mini === false && mini3.parent === 'screen-player' && !miniS3.paused && miniS3.src === mini0.src && miniS3.ct >= miniS2.ct - 1,
    { mini3, ct: miniS3.ct });
  assert('mini: ZERO media calls on grow',
    JSON.stringify(calls3) === JSON.stringify(calls0), { before: calls0, after: calls3 });
  assert('mini: error UI NEVER appeared during shrink/grow', !(await watchMini.seen()));

  /* ===== ITEM 4b: mini -> start another item -> fullscreen takeover ===== */
  await page.evaluate(() => document.getElementById('pb-shrink').click());
  await page.waitForSelector('#screen-browse.active', { timeout: 8000 });
  await page.click('.tile[data-id="901"]');
  await waitPlaying('/movie/u/p/901.mp4');
  const take = await page.evaluate(() => ({
    playerActive: document.getElementById('screen-player').classList.contains('active'),
    mini: document.getElementById('screen-player').classList.contains('mini')
  }));
  assert('mini takeover: starting another item exits mini and plays fullscreen',
    take.playerActive && !take.mini, take);
  assert('mini takeover: error UI never appeared', !(await watchMini.seen()));

  /* shrink the new item, then close via remote-style focus navigation */
  await page.evaluate(() => document.getElementById('pb-shrink').click());
  await page.waitForSelector('#screen-browse.active', { timeout: 8000 });
  let closeFocused = false;
  for (let i = 0; i < 24 && !closeFocused; i++) {
    const fid = await page.evaluate(() => (document.querySelector('.focused') || {}).id || '');
    if (fid === 'mini-close') { closeFocused = true; break; }
    /* inside the frame's button row (RTL: grow sits right, close
       left), walk left; everywhere else walk down toward the frame */
    await page.keyboard.press((fid === 'mini-frame' || fid === 'mini-grow') ? 'ArrowLeft' : 'ArrowDown');
    await sleep(120);
  }
  assert('mini: إغلاق reachable by remote focus navigation', closeFocused);
  if (closeFocused) await page.evaluate(() => document.getElementById('mini-close').click());
  await sleep(300);
  /* release is proven by the media element's state: src attribute
     gone, networkState back to NETWORK_EMPTY (0), readyState 0,
     paused. (currentSrc is a historical record in spec terms — it
     keeps the last URL even after a full release, verified against
     raw element semantics.) */
  const mini4 = await page.evaluate(() => {
    const v = document.querySelector('video');
    return {
      mini: document.getElementById('screen-player').classList.contains('mini'), paused: v.paused,
      attr: v.getAttribute('src'), ns: v.networkState, rs: v.readyState, parent: v.parentNode.id
    };
  });
  assert('mini: close stops playback and releases the stream',
    !mini4.mini && mini4.paused && mini4.attr === null && mini4.ns === 0 && mini4.rs === 0 && mini4.parent === 'screen-player', mini4);
  const callsClose = await mediaCalls();
  assert('mini: close DID touch the pipeline (a real stop: pause+load called)',
    callsClose.pause > calls0.pause && callsClose.load > calls0.load, callsClose);
  /* live mini: shrink a live channel, it keeps playing */
  await back();
  await page.waitForSelector('#screen-home.active', { timeout: 10000 });
  await page.click('.home-tile[data-nav="live"]');
  await page.waitForSelector('.tile[data-id="1"]', { timeout: 10000 });
  await page.click('.tile[data-id="1"]');
  await waitPlaying('/live/u/p/1.ts');
  await page.evaluate(() => document.getElementById('pb-shrink').click());
  await page.waitForSelector('#screen-browse.active', { timeout: 8000 });
  const miniLive = await page.evaluate(() => {
    const v = document.querySelector('video');
    return { parent: v.parentNode.id, paused: v.paused,
             mini: document.getElementById('screen-player').classList.contains('mini') };
  });
  assert('mini: LIVE shrinks (mini class on the player screen) and keeps playing',
    miniLive.mini === true && miniLive.parent === 'screen-player' && !miniLive.paused, miniLive);
  await page.evaluate(() => document.getElementById('mini-frame').click());
  await page.waitForSelector('#screen-player.active', { timeout: 8000 });
  assert('mini: live grow restores the fullscreen player', true);
  await toBrowse();

  /* ===== word pass: the English UI is untouched ===== */
  await page.evaluate(() => { localStorage.setItem('wesaltv_lang', 'en'); location.reload(); });
  await page.waitForSelector('#screen-home.active', { timeout: 20000 });
  await page.click('.home-tile[data-nav="live"]');
  await page.waitForSelector('.tile[data-id="9"]', { timeout: 15000 });
  const enName = await page.textContent('.tile[data-id="9"] .tname');
  assert('EN UI untouched by the word pass («Max Kids HD» stays)', (enName || '').trim() === 'Max Kids HD', enName);

  /* ===== v1.3.13: form Enter advancement — REAL keyboard =====
     The owner fills the add-account form field by field with the
     TV remote + on-screen keyboard; Enter must walk the form
     (name -> server -> username -> password -> «حفظ ودخول»),
     never submit mid-way, and a rapid double-Enter (the IME-echo
     shape) must not skip a field. Real focus is asserted through
     document.activeElement after real key presses. */
  await back();
  await page.waitForSelector('#screen-home.active', { timeout: 10000 });
  await page.click('.home-btn[data-nav="accounts"]');
  await page.waitForSelector('#screen-accounts.active', { timeout: 10000 });
  await page.click('#add-account-btn');
  await page.waitForSelector('#screen-add-account.active', { timeout: 10000 });
  const activeId = async () => page.evaluate(() => (document.activeElement || {}).id || '');
  /* unlock the name: a foreign server URL frees the name field */
  await page.fill('#add-server', 'http://foreign.example:8080');
  assert('chrome form: foreign server unlocks the name field',
    await page.evaluate(() => {
      const n = document.getElementById('add-name');
      return !n.readOnly && n.classList.contains('focusable');
    }));
  await page.click('#add-name');
  await page.keyboard.type('Test');
  await sleep(500);
  await page.keyboard.press('Enter');
  await sleep(300);
  assert('chrome form: Enter on name -> server (real DOM focus)', (await activeId()) === 'add-server', await activeId());
  assert('chrome form: visual focus follows to the server field',
    await page.evaluate(() => document.getElementById('add-server').classList.contains('focused')));
  assert('chrome form: no submission after the name Enter',
    await page.evaluate(() => document.getElementById('add-error').textContent === ''));
  await sleep(500);
  await page.keyboard.press('Enter');
  await sleep(300);
  assert('chrome form: Enter on server -> username', (await activeId()) === 'add-user', await activeId());
  await page.keyboard.type('u1');
  await sleep(500);
  await page.keyboard.press('Enter');
  await sleep(300);
  assert('chrome form: Enter on username -> password', (await activeId()) === 'add-pass', await activeId());
  await page.keyboard.type('p1');
  await sleep(500);
  await page.keyboard.press('Enter');
  await sleep(300);
  const landedSave = await page.evaluate(() => ({
    ae: (document.activeElement || {}).tagName || '',
    btn: document.getElementById('add-save-btn').classList.contains('focused'),
    err: document.getElementById('add-error').textContent,
    form: document.getElementById('screen-add-account').classList.contains('active')
  }));
  assert('chrome form: Enter on password lands on the save button (keyboard closed, button focused)',
    landedSave.ae === 'BODY' && landedSave.btn === true, landedSave);
  assert('chrome form: landing on save does NOT submit', landedSave.err === '' && landedSave.form === true, landedSave);
  /* rapid double-Enter with the real keyboard: the second press is
     the echo shape and must be swallowed by the guard */
  await page.click('#add-user');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await sleep(300);
  assert('chrome form: rapid double-Enter does not skip a field (still on password)',
    (await activeId()) === 'add-pass', await activeId());
  await sleep(600);
  await page.keyboard.press('Enter');
  await sleep(300);
  assert('chrome form: Enter after the guard window advances to the save button',
    await page.evaluate(() => document.getElementById('add-save-btn').classList.contains('focused')));

  console.log('\nCHROME: ' + passed + ' passed, ' + failed + ' failed');
  await browser.close();
  srv.close();
  process.exit(failed ? 1 : 0);
})().catch(e => {
  console.log('FAIL: suite error -> ' + (e && e.message));
  process.exit(1);
});
