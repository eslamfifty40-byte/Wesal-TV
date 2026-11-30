/* Wesal TV v1.3.10 — real-Chrome suite (Chrome-for-Testing).
   Proves, against the Xtream-shaped fixture (tests/fixture-server.js):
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

  console.log('\nCHROME: ' + passed + ' passed, ' + failed + ' failed');
  await browser.close();
  srv.close();
  process.exit(failed ? 1 : 0);
})().catch(e => {
  console.log('FAIL: suite error -> ' + (e && e.message));
  process.exit(1);
});
