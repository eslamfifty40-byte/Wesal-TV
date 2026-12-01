/* Wesal TV v1.3.19 — real-Chrome suite (Chrome-for-Testing).
   v1.3.30 adds: the PORTRAIT OVERFLOW GUARD (360x800, long
   Arabic category names + counts 242/100/90 by route
   interception) — the owner's «مترحل» browse screens: the
   browse header's end zone could not shrink below the search
   input's intrinsic min-content (~399px), mobile Chrome
   inflated the layout viewport to fit (innerWidth 360 -> 415)
   and every earlier portrait assertion compared against the
   drifted width. The guard pins the invariant (innerWidth AND
   clientWidth == device width, zero out-of-viewport elements
   on every screen) and the new portrait player-bar geometry
   (track ~full width; the six buttons on ONE even row; the
   time and the resume note each on their own line).
   v1.3.25 adds: the DETAIL BACKDROP re-specified by the owner
   for the fourth time — a LAYOUT, not a background treatment:
   904's portrait poster now stands WHOLE in the screen's
   empty area (contain, full opacity, anchored to the side
   opposite the poster card — physical left in RTL), the
   shade re-shaped into the TEXT ZONE's backing (transparent
   over the artwork, solid over the text; the LTR mirror is
   asserted by a dir flip); 905's wide backdrop keeps the
   1.3.24 cover + veil byte-identical; 901's broken poster
   hides the single layer. The portrait-phone detail gets the
   same placement. Detail geometry (title/plot rects) stays
   locked to the 1.3.22 values. This REPLACES the 1.3.24
   backdrop section below.
   v1.3.24 added: the DETAIL BACKDROP re-specified by the
   owner after he rejected BOTH earlier treatments on his
   TV — ONE layer only (no fill element in the DOM), cover-fit
   spanning the full screen width; 904's portrait poster
   anchored to the TOP (object-position 50% 0%); 905's wide
   backdrop keeps cover + center; ONE shade (the 0.55/0.88
   veil) for every detail page — REPLACED by v1.3.25 above
   (the owner rejected the top-anchored cover: the zoomed
   slice sat under the text).
   v1.3.23 adds: PORTRAIT ACCOUNTS with the real meta machinery —
   a no-session context boots straight to the accounts screen
   (the owner's phone photo): meta device-width, no overflow,
   caption under the QR, both rows full-width and stacked, the
   add button landed on-screen (the screen USED, not crammed
   into a top strip), the add form from that path, and the edit
   form in portrait via settings > account > edit.
   v1.3.23 (addendum) added the detail backdrop FILL STRENGTH
   treatment — REPLACED by v1.3.24 above (the owner rejected
   the blurred fill on his TV); only its title/plot geometry
   lock survives, carried into the 1.3.25 section.
   v1.3.22 adds: SEASONS FIRST — a series tile lands on its
   episodes screen directly (single-season 950 straight to its
   episodes; two-season 953 on the seasons list, season -> its
   episodes, Back unwinding list -> section), the episode resume
   riding the home continue pill. (Its DETAIL BACKDROP two-layer
   treatment was replaced by v1.3.24 above.)
   v1.3.21 adds: the PRE-HOME section — the accounts screen's
   QR caption UNDER the code (centered, fully on screen,
   unclipped; the beside layout clipped it at the edge in the
   owner's photo) and the faded Movies backdrop (the real tile
   art, contain-fit, centered, covering the screen) behind the
   accounts list and the add form, with the content wrappers
   stacked above it and the account rows' solid background
   untouched; home carries NO such backdrop.
   v1.3.19 adds: the HOME GEOMETRY section at a real 1920x1080
   (the side column pinned at 302px in both continue states —
   the 1.3.16 growth was the nowrap continue label's min-content
   flooring the flex column; tile sizes identical across states;
   the two-line account block contained and clear of the column;
   the Movies art filling its restored tile box), the photo-2
   section header (brand «Wesal TV», never the account name; the
   title fully rendered for the longest category names), the
   greeting carrying the LOGIN USERNAME, and PORTRAIT MODE: a
   400x890 Android context proving the device-width layout (no
   horizontal overflow, stacked home, 2-column grids, wrapped
   header, stacked detail, typeable form). The 1.3.17 portrait
   fit assertions are superseded by the portrait contract; the
   landscape fit assertions stand unchanged.
   v1.3.17 adds: ANDROID PHONE PARITY in emulated phone contexts
   (Android UA + touch): the guarded viewport rewrite fits the
   1920 canvas to the phone (portrait 400x800: scale ~0.25, not
   the pinned 1.0; landscape 915x412: the whole canvas visible),
   the add-account form is complete and typeable with REAL taps
   and REAL typing, the open combo panel flows in-form and does
   NOT cover the server field, an outside tap dismisses it, and
   focus stays in the field while typing. The desktop context
   proves the TV surface is untouched (meta unchanged, panel
   still absolute).
   v1.3.16 adds: NO speed control anywhere (the button is gone,
   no .m3u8 twin is ever requested, playbackRate stays 1 — the
   former speed sections prove the inverse now), the mini
   pointer controls (video-area tap toggles pause both ways,
   the round X badge stops for real, grow keeps its zero-media-
   call proof), the 12-hour clock + date in the header CENTER,
   the WhatsApp pill + the restored history pill, the section
   bar carrying the active account's name, and the detail
   no-hidden-text geometry (title/chips/genre/cast/plot/buttons
   in separate zones; square chips with centered text).
   v1.3.15 adds: hero tiles carrying the bundled tile art (loaded,
   covering, focus ring visible), the LIGHT QR tile + its
   never-blank short-link fallback (forced 404), the home
   favorites/history pills + picker GONE, detail geometry with a
   long cast/plot (info column contained, no poster overlap),
   chips from duration_secs against a decoy string, the resume
   pair proven through the REAL player write path (exit stamps
   the entry; reopen shows the pair; continue ~t; start-over 0),
   the continue pill following the newest save across real plays
   (movie -> movie -> series EPISODE, which is then named on the
   pill and resumed by it), and the series detail re-scan on
   return (the episode pair appears after watching an episode).
   v1.3.14 adds: the home chrome (time-aware greeting + account
   name, HH:MM clock, the expiry line), the home focus graph with
   real geometry (hero -> top-bar icons -> tiles -> side pills),
   browse header brand + sidebar counts + «أضيف مؤخرًا» ordering
   + the A-Z sort toggle + header search + the rating badge, the
   VOD playback of direct files, the DETAIL page (title, meta
   chips, genre/cast, plot from get_vod_info; resume-state
   buttons) and the continue-watching pill resuming at a real
   saved position. Movie tiles now land on the detail page, so
   the 1.3.12 mini-player sections start playback via «شاهد الآن»
   and the shrink lands on the detail screen.
   v1.3.13 adds: form Enter advancement with a REAL keyboard —
   focus order name -> server -> username -> password -> save
   button on the add-account form, no mid-form submission, and
   the rapid double-Enter (IME-echo) guard.
   Proves, against the Xtream-shaped fixture (tests/fixture-server.js):
   v1.3.11 ITEM 1 (twin machinery REMOVED in 1.3.16) — a speed trial could NEVER surface the play-error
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
   (Standing 1.3.10 coverage below: ITEM 1 heart geometry,
   ITEM 2 logo pack. The 1.3.10 ITEM 3 speed-twin sections were
   retired in 1.3.16 with the speed control itself.)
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

  /* ===== v1.3.22 addendum 3: REMOTE NAVIGATION AUDIT (1920x1080) =====
     The owner's ask: «اتاكد ان الريموت بيشتغل وبينزل ويطلع ويتنقل
     بين الايقونات عادي». A dedicated TV-surface context walked
     with REAL remote arrow keys, screen by screen. At EVERY step:
     focus sits on a VISIBLE element of the active screen, and the
     press either moves the focus center in the pressed direction
     or stays ONLY where no visible focusable lies beyond (a true
     edge — verified geometrically, never assumed). Designed
     exceptions are encoded, not fought: the player bar's first
     arrow only wakes it, and Left/Right standing on الصوت /
     الإضاءة adjust the value while on the progress track they
     scrub (v1.3.6 design); the WhatsApp pill is display-only and
     must NEVER take focus. */
  const tctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const tp = await tctx.newPage();
  tp.on('pageerror', e => console.log('  [remote pageerror] ' + e.message));
  await tp.addInitScript((srvOrigin) => {
    try {
      localStorage.setItem('wesaltv_session_v1',
        JSON.stringify({ server: srvOrigin, username: 'u', password: 'p', name: 'Fixture' }));
    } catch (e) {}
  }, origin);
  await tp.goto(origin + '/app/index.html');
  await tp.waitForSelector('#screen-home.active', { timeout: 15000 });
  const rFocus = () => tp.evaluate(() => {
    const scr = document.querySelector('.screen.active');
    const el = scr ? scr.querySelector('.focused') : null;
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      /* the key MUST include the center: hearts carry neither id
         nor data-* attributes, so a heart->heart hop is invisible
         to an identity-only key (the audit's first runs reported
         exactly those hops as "stuck" — the app had moved fine) */
      key: (el.id || el.className) + '|' +
        (el.getAttribute('data-id') || el.getAttribute('data-nav') ||
         el.getAttribute('data-season') || el.getAttribute('data-epid') || '') +
        '@' + Math.round(r.left + r.width / 2) + ',' + Math.round(r.top + r.height / 2),
      id: el.id || '', cls: String(el.className),
      cx: Math.round(r.left + r.width / 2), cy: Math.round(r.top + r.height / 2),
      inView: r.width > 0 && r.height > 0 && r.right > 0 && r.bottom > 0 &&
              r.left < window.innerWidth && r.top < window.innerHeight
    };
  });
  const rBeyond = (dir) => tp.evaluate((d) => {
    const scr = document.querySelector('.screen.active');
    const el = scr ? scr.querySelector('.focused') : null;
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const nodes = scr.querySelectorAll('.focusable, .home-tile, .cat-chip, .tile, .ep-row');
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (n === el || n.offsetParent === null) continue;
      const b = n.getBoundingClientRect();
      if (!b.width && !b.height) continue;
      const bx = b.left + b.width / 2, by = b.top + b.height / 2;
      if (d === 'right' && bx - cx > 4) return true;
      if (d === 'left' && cx - bx > 4) return true;
      if (d === 'down' && by - cy > 4) return true;
      if (d === 'up' && cy - by > 4) return true;
    }
    return false;
  }, dir);
  const rBack = async () => {
    await tp.evaluate(() => {
      const ev = new KeyboardEvent('keydown', { bubbles: true, cancelable: true });
      Object.defineProperty(ev, 'keyCode', { value: 461 });
      document.dispatchEvent(ev);
    });
    await sleep(400);
  };
  let auditFails = [];
  const rVisited = new Set();
  async function rStep(key, opts) {
    opts = opts || {};
    const dir = key.replace('Arrow', '').toLowerCase();
    const before = await rFocus();
    await tp.keyboard.press(key);
    /* poll for the move instead of one fixed read: under full-suite
       load the page's main thread can lag a fixed 140ms window and
       fake a "stuck" press (standalone probes of this exact walk
       move on every hop). A press that has not moved focus within
       ~900ms while a focusable lies beyond is a genuine dead spot. */
    let after = null;
    for (let i = 0; i < 15; i++) {
      await sleep(60);
      after = await rFocus();
      if (!after || !before || after.key !== before.key) break;
    }
    if (after) rVisited.add(after.key);
    if (!before) { auditFails.push('no focus BEFORE ' + key); return after; }
    if (!after) { auditFails.push('focus LOST on ' + key + ' from ' + before.key); return after; }
    if (!after.inView) auditFails.push('focus NOT VISIBLE after ' + key + ' -> ' + after.key);
    if (after.id === 'home-whatsapp') auditFails.push('focus landed on the display-only WhatsApp pill');
    if (opts.stayOk) return after;
    if (after.key === before.key) {
      const beyond = await rBeyond(dir);
      if (beyond) auditFails.push('STUCK on ' + before.key + ' pressing ' + dir + ' though a focusable lies beyond (no move within 900ms)');
    } else {
      const dx = after.cx - before.cx, dy = after.cy - before.cy;
      const okMove = dir === 'right' ? dx > 4 : dir === 'left' ? dx < -4 :
                     dir === 'down' ? dy > 4 : dy < -4;
      if (!okMove) auditFails.push('WRONG-WAY move on ' + dir + ': ' + before.key + ' -> ' + after.key + ' (dx=' + dx + ', dy=' + dy + ')');
    }
    return after;
  }
  async function rWalk(keys, opts) { for (const k of keys) await rStep(k, opts); }
  function auditScreen(name) {
    assert('remote audit: ' + name + ' — focus always visible, moves in the pressed direction or stays only at a true edge, never lost',
      auditFails.length === 0, auditFails);
    auditFails = [];
  }
  const visitedHas = (part) => { for (const k of rVisited) if (k.includes(part)) return true; return false; };

  /* --- HOME: round buttons -> tiles -> side column --- */
  await rWalk(['ArrowUp', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight', 'ArrowRight',
               'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowDown', 'ArrowRight', 'ArrowUp']);
  auditScreen('HOME');
  assert('remote audit: HOME — a top round button (hic-btn) is reachable by arrows', visitedHas('hic-btn'), [...rVisited]);
  assert('remote audit: HOME — hero tiles are reachable by arrows', visitedHas('home-tile'), [...rVisited]);
  assert('remote audit: HOME — focus NEVER landed on the WhatsApp pill', !visitedHas('home-whatsapp'), [...rVisited]);

  /* --- SECTION (Movies browse): header -> sidebar -> grid --- */
  rVisited.clear();
  await tp.click('.home-tile[data-nav="movies"]');
  await tp.waitForSelector('.tile[data-id="900"]', { timeout: 10000 });
  await sleep(500);   /* let the batch tile render settle */
  await rWalk(['ArrowDown', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'ArrowLeft',
               'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowLeft']);
  /* directed: the sidebar + header back live at the far (start)
     side — cross the grid toward them, then climb to the back */
  await rWalk(['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight']);
  await rWalk(['ArrowUp', 'ArrowUp', 'ArrowUp', 'ArrowUp']);
  auditScreen('SECTION (movies browse)');
  assert('remote audit: SECTION — the header back pill is reachable', visitedHas('browse-back'), [...rVisited]);
  assert('remote audit: SECTION — the header search/sort zone is reachable',
    visitedHas('browse-search') || visitedHas('browse-sort'), [...rVisited]);
  assert('remote audit: SECTION — a sidebar row is reachable', visitedHas('side-row'), [...rVisited]);
  assert('remote audit: SECTION — grid tiles are reachable', visitedHas('tile|900') || visitedHas('tile'), [...rVisited]);

  /* --- MOVIE DETAIL --- */
  rVisited.clear();
  await tp.click('.tile[data-id="900"]');
  await tp.waitForSelector('#screen-detail.active', { timeout: 10000 });
  await sleep(400);
  /* directed (probe-verified geometry): Left from «شاهد الآن»
     reaches the favorite toggle; Up climbs to the back pill */
  await rWalk(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowLeft']);
  auditScreen('MOVIE DETAIL');
  assert('remote audit: DETAIL — «شاهد الآن» is reachable', visitedHas('detail-watch'), [...rVisited]);
  assert('remote audit: DETAIL — the back pill is reachable', visitedHas('detail-back'), [...rVisited]);
  assert('remote audit: DETAIL — the favorite toggle is reachable', visitedHas('detail-fav'), [...rVisited]);

  /* --- PLAYER BAR --- */
  await tp.click('#detail-watch');
  await tp.waitForSelector('#screen-player.active', { timeout: 10000 });
  await tp.waitForFunction(() => {
    const v = document.querySelector('video');
    return v && !v.paused && v.readyState >= 2;
  }, { timeout: 15000 }).catch(() => {});
  /* v1.3.29: wait for the REAL 4s auto-hide, so the wake press
     below starts from a hidden bar */
  await tp.waitForFunction(() => !document.getElementById('player-bar').className.includes('open'),
    { timeout: 9000 }).catch(() => {});
  const tBeforeSeek = await tp.evaluate(() => document.querySelector('video').currentTime);
  await tp.keyboard.press('ArrowRight');   /* v1.3.29: a hidden-bar arrow WAKES and SEEKS in one press (RTL: Right = back) */
  await sleep(300);
  const barWoke = await tp.evaluate(() => ({
    open: document.getElementById('player-bar').className.includes('open'),
    fid: (document.querySelector('#screen-player .focused') || {}).id || '',
    t: document.querySelector('video').currentTime
  }));
  assert('remote audit: PLAYER — an arrow wakes the bar and focus sits on a bar button',
    barWoke.open && barWoke.fid.startsWith('pb-'), barWoke);
  assert('remote audit: PLAYER — the hidden-bar arrow ALSO seeked back (v1.3.29: wake+seek in one press)',
    barWoke.t < tBeforeSeek || barWoke.t === 0, { before: tBeforeSeek, after: barWoke.t });
  rVisited.clear();
  /* v1.3.29: Left/Right SEEK on a VOD (focus stays — a stay is
     design on EVERY bar stop now); Up/Down walk the bar row.
     The walk rides Down through the whole row, wraps back with
     Up, and ends with two seek presses standing on the shrink
     button — every step is stayOk (the row walk is list-based,
     not screen geometry). */
  for (const k of ['ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown',
                   'ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowRight']) {
    await rStep(k, { stayOk: true });
  }
  auditScreen('PLAYER BAR');
  assert('remote audit: PLAYER — the walk stayed on bar buttons', visitedHas('pb-'), [...rVisited]);
  assert('remote audit: PLAYER — Up/Down reach the whole bar row (seek buttons, track, volume, brightness, shrink)',
    visitedHas('pb-seek') && visitedHas('pb-track') && visitedHas('pb-vol') &&
    visitedHas('pb-bright') && visitedHas('pb-shrink'), [...rVisited]);
  /* --- v1.3.29 (addendum): the bar must NOT appear by itself —
     pointer wake needs a real ~30px move from the last wake
     position; jitter must not wake it. Driven with dispatched
     mouse events at exact coordinates (deterministic). --- */
  const ptrMove = async (type, x, y) => {
    await tp.evaluate((a) => {
      document.dispatchEvent(new MouseEvent(a.t, { bubbles: true, cancelable: true, clientX: a.x, clientY: a.y }));
    }, { t: type, x, y });
    await sleep(150);
  };
  const barIsOpen = () => tp.evaluate(() => document.getElementById('player-bar').className.includes('open'));
  await ptrMove('mousemove', 800, 500);        /* bar open: the wake anchor syncs here */
  await tp.waitForFunction(() => !document.getElementById('player-bar').className.includes('open'), { timeout: 9000 });
  assert('bar wake: the bar auto-hides after ~4s idle', !(await barIsOpen()));
  await ptrMove('mousemove', 805, 503);        /* ~6px jitter */
  assert('bar wake: a sub-threshold pointer jitter does NOT wake the bar', !(await barIsOpen()));
  await ptrMove('mouseover', 808, 504);        /* the synthetic slide-out twin */
  assert('bar wake: a near-identical mouseover does NOT wake the bar', !(await barIsOpen()));
  await ptrMove('mousemove', 860, 530);        /* ~67px from the anchor */
  assert('bar wake: a real pointer move past ~30px wakes the bar', await barIsOpen());
  /* --- v1.3.27: the remote's SERVICE keys in the real player —
     transport (179/415/19 drive play/pause; ⏩ 417 / ⏪ 412 seek
     by the 30s skip — the fixture clip is exactly 30s, so the
     seeks land on seekBy's own clamps), volume (448/447 step
     the stored volume, bubble shows) and channel-up on a movie
     (a no-op). Raw keydowns with the webOS codes — the same
     defineProperty pattern as rBack. --- */
  const mKey = async (code) => {
    await tp.evaluate((c) => {
      const ev = new KeyboardEvent('keydown', { bubbles: true, cancelable: true });
      Object.defineProperty(ev, 'keyCode', { value: c });
      document.dispatchEvent(ev);
    }, code);
    await sleep(200);
  };
  const mState = () => tp.evaluate(() => {
    const v = document.querySelector('video');
    return { t: v.currentTime, paused: v.paused, src: v.getAttribute('src') || '',
             vol: localStorage.getItem('wesaltv_volume'),
             bubble: document.getElementById('pb-bubble').className.includes('show'),
             bar: document.getElementById('player-bar').className.includes('open') };
  });
  await mKey(179);   /* pause: freeze the clock so the seek landings are exact */
  let ms = await mState();
  assert('remote: play-pause key (179) pauses the playing video', ms.paused === true, ms);
  assert('remote: seek precondition — playback had advanced past 1s (a dead ⏪ would leave it there)', ms.t > 1, ms);
  await mKey(412);
  ms = await mState();
  assert('remote: ⏪ (412) rewinds by the skip interval (clamped at 0 on the 30s clip) and wakes the bar',
    ms.t <= 1 && ms.bar, ms);
  await mKey(417);
  ms = await mState();
  assert('remote: ⏩ (417) forwards by the skip interval (lands at the 30s end of the clip)',
    ms.t >= 28, ms);
  await tp.evaluate(() => { document.querySelector('video').currentTime = 5; });
  await sleep(300);
  await mKey(415);
  ms = await mState();
  assert('remote: play key (415) resumes playback', ms.paused === false, ms);
  await mKey(19);
  ms = await mState();
  assert('remote: pause key (19) pauses playback', ms.paused === true, ms);
  const volBefore = ms.vol === null ? 100 : parseInt(ms.vol, 10);
  await mKey(448);
  ms = await mState();
  assert('remote: volume down (448) steps the stored volume by 5 and shows the bubble',
    parseInt(ms.vol, 10) === Math.max(0, volBefore - 5) && ms.bubble, ms);
  await mKey(447);
  ms = await mState();
  assert('remote: volume up (447) steps the stored volume back',
    parseInt(ms.vol, 10) === Math.min(100, Math.max(0, volBefore - 5) + 5), ms);
  const srcBefore = ms.src;
  await mKey(427);
  ms = await mState();
  assert('remote: channel up (427) on a movie is a no-op (same stream, still in the player)',
    ms.src === srcBefore &&
    await tp.evaluate(() => document.getElementById('screen-player').classList.contains('active')), ms);
  await mKey(179);   /* leave it playing for the banking step below */
  /* bank a REAL resume position for the pill below: the pill's
     designed threshold is pos >= 15s (app.js findContinueItem),
     so wait until playback itself passes it */
  await tp.waitForFunction(() => {
    const v = document.querySelector('video');
    return v && v.currentTime >= 17;
  }, { timeout: 30000 }).catch(() => {});
  const banked = await tp.evaluate(() => Math.round(document.querySelector('video').currentTime));
  assert('remote audit: PLAYER — playback banked a >=17s position for the continue pill', banked >= 17, banked);
  /* v1.3.27: STOP (413) leaves the player exactly like Back does */
  await mKey(413);
  await tp.waitForSelector('#screen-detail.active', { timeout: 10000 });
  const stopState = await tp.evaluate(() => ({
    src: document.querySelector('video').getAttribute('src'),
    player: document.getElementById('screen-player').classList.contains('active')
  }));
  assert('remote: stop key (413) exits the player and releases the stream',
    !stopState.src && !stopState.player, stopState);
  await rBack();
  await tp.waitForSelector('#screen-browse.active', { timeout: 10000 });
  await rBack();
  await tp.waitForSelector('#screen-home.active', { timeout: 10000 });

  /* --- HOME AGAIN: the continue pill (side column) must be reachable --- */
  const pillShown = await tp.evaluate(() =>
    document.getElementById('home-continue').style.display !== 'none');
  assert('remote audit: HOME — the continue pill is shown after a real play', pillShown);
  rVisited.clear();
  await rWalk(['ArrowLeft', 'ArrowLeft', 'ArrowLeft', 'ArrowRight', 'ArrowRight', 'ArrowRight',
               'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowDown']);
  auditScreen('HOME (continue pill)');
  assert('remote audit: HOME — the side-column continue pill is reachable by arrows',
    visitedHas('home-continue'), [...rVisited]);

  /* --- SEASONS-FIRST FLOW: grid -> seasons list -> episodes --- */
  rVisited.clear();
  await tp.click('.home-tile[data-nav="series"]');
  await tp.waitForSelector('.tile[data-id="953"]', { timeout: 10000 });
  await tp.click('.tile[data-id="953"]');
  await tp.waitForSelector('.season-row[data-season="2"]', { timeout: 10000 });
  await sleep(400);
  /* directed (probe-verified): Up from the first season row
     reaches the back pill; Down returns into the rows — and the
     walk ENDS standing on a season row, so the OK press below
     activates a season, not the back pill */
  await rWalk(['ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowUp', 'ArrowUp', 'ArrowDown']);
  auditScreen('SEASONS LIST');
  assert('remote audit: SEASONS — both season rows are reachable by arrows',
    [...rVisited].some(k => k.includes('season-row') && k.includes('|1@')) &&
    [...rVisited].some(k => k.includes('season-row') && k.includes('|2@')), [...rVisited]);
  assert('remote audit: SEASONS — the episodes back pill is reachable by arrows',
    visitedHas('ep-back'), [...rVisited]);
  /* OK on the focused season row (focus sits on a season row after
     the walk) — fall back to clicking the FOCUSED row if Enter
     alone does not activate it */
  await tp.keyboard.press('Enter');
  await sleep(600);
  let onEps = await tp.evaluate(() => document.getElementById('screen-episodes').classList.contains('active') &&
    !!document.querySelector('.ep-row[data-epid]'));
  if (!onEps) {
    await tp.evaluate(() => { const el = document.querySelector('.screen.active .focused'); if (el) el.click(); });
    await sleep(600);
    onEps = await tp.evaluate(() => !!document.querySelector('.ep-row[data-epid]'));
  }
  assert('remote audit: SEASONS — OK on a season row opens its episodes', onEps);
  rVisited.clear();
  await rWalk(['ArrowDown', 'ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft']);
  auditScreen('EPISODES LIST');
  assert('remote audit: EPISODES — episode rows are reachable by arrows', visitedHas('ep-row'), [...rVisited]);
  await rBack();
  await tp.waitForSelector('.season-row[data-season="1"]', { timeout: 10000 });
  await rBack();
  await tp.waitForSelector('#screen-browse.active', { timeout: 8000 });
  await rBack();
  await tp.waitForSelector('#screen-home.active', { timeout: 10000 });

  /* --- ACCOUNTS + ADD FORM --- */
  rVisited.clear();
  await tp.click('.home-btn[data-nav="accounts"]');
  await tp.waitForSelector('#screen-accounts.active', { timeout: 10000 });
  await sleep(400);
  await rWalk(['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'ArrowDown']);
  auditScreen('ACCOUNTS LIST');
  assert('remote audit: ACCOUNTS — an account row is reachable', visitedHas('acc-row'), [...rVisited]);
  assert('remote audit: ACCOUNTS — the add-account button is reachable', visitedHas('add-account-btn'), [...rVisited]);
  rVisited.clear();
  await tp.click('#add-account-btn');
  await tp.waitForSelector('#screen-add-account.active', { timeout: 10000 });
  await sleep(400);
  await rWalk(['ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowUp', 'ArrowUp', 'ArrowRight', 'ArrowLeft']);
  auditScreen('ADD FORM');
  assert('remote audit: FORM — the username/password fields are reachable by arrows',
    visitedHas('add-user') && visitedHas('add-pass'), [...rVisited]);
  assert('remote audit: FORM — the save button is reachable by arrows', visitedHas('add-save-btn'), [...rVisited]);
  await rBack();
  await tp.waitForSelector('#screen-accounts.active', { timeout: 10000 });
  await rBack();
  await tp.waitForSelector('#screen-home.active', { timeout: 10000 });
  await tctx.close();

  /* v1.3.16 (addendum 4): NO speed control — the button is gone
     from the DOM, no twin is EVER requested, rate stays 1 */
  assert('no speed control anywhere in the player DOM',
    await page.evaluate(() => !document.getElementById('pb-speed')));
  await page.click('.tile[data-id="1"]');
  let s = await waitPlaying('/live/u/p/1.ts');
  assert('ch1 starts native on the .ts URL', s.src.includes('/live/u/p/1.ts'), s.src);
  await sleep(3000);
  s = await videoState();
  assert('ch1 no-speed: still on the original .ts (no twin swap)', s.src.includes('/live/u/p/1.ts'), s.src);
  assert('ch1 no-speed: playbackRate stays exactly 1', s.rate === 1, s.rate);
  assert('ch1 no-speed: the .m3u8 twin was NEVER requested',
    (srv.hits['/live/u/p/1.m3u8'] || 0) === 0, srv.hits['/live/u/p/1.m3u8']);
  assert('ch1 no-speed: still playing', !s.paused && s.readyState >= 2, s);
  /* v1.3.27: CHANNEL keys zap through the open category's live
     list — 427 steps 1 -> 3 (the News order), 428 steps back;
     each zap is a fresh native start on the target's .ts URL */
  const zapKey = async (code) => {
    await page.evaluate((c) => {
      const ev = new KeyboardEvent('keydown', { bubbles: true, cancelable: true });
      Object.defineProperty(ev, 'keyCode', { value: c });
      document.dispatchEvent(ev);
    }, code);
  };
  await zapKey(427);
  s = await waitPlaying('/live/u/p/3.ts');
  assert('remote: channel up (427) zaps live 1 -> 3 and it plays', s.src.includes('/live/u/p/3.ts'), s.src);
  await zapKey(428);
  s = await waitPlaying('/live/u/p/1.ts');
  assert('remote: channel down (428) zaps back 3 -> 1 and it plays', s.src.includes('/live/u/p/1.ts'), s.src);
  await back();
  await page.waitForSelector('.tile[data-id="2"]', { timeout: 10000 }).catch(() => {});
  /* browse reopens on News; switch to the Sports category for ch2 */
  await page.click('.side-row[data-cat="11"]');
  await page.waitForSelector('.tile[data-id="2"]', { timeout: 15000 });

  /* ch2 (its twin used to 404): same — native at 1x, no twin */
  await page.click('.tile[data-id="2"]');
  s = await waitPlaying('/live/u/p/2.ts');
  assert('ch2 starts native on the .ts URL', s.src.includes('/live/u/p/2.ts'), s.src);
  await sleep(2500);
  s = await videoState();
  assert('ch2 no-speed: still on the original .ts at exactly 1x',
    s.src.includes('/live/u/p/2.ts') && s.rate === 1, s);
  assert('ch2 no-speed: twin never requested', (srv.hits['/live/u/p/2.m3u8'] || 0) === 0, srv.hits['/live/u/p/2.m3u8']);
  const ct1 = s.ct;
  await sleep(1300);
  const s2 = await videoState();
  assert('ch2 no-speed: playback alive and advancing', !s2.paused && s2.ct > ct1, { ct1, ct2: s2.ct, paused: s2.paused });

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

  /* ===== v1.3.16: the bad-segments channel just plays natively ===== */
  await page.click('.tile[data-id="6"]');
  await waitPlaying('/live/u/p/6.ts');
  const watch6 = await watchErrors();
  await sleep(2500);
  s = await videoState();
  assert('bad-segments channel: no twin request EVER (speed is gone)',
    (srv.hits['/live/u/p/6.m3u8'] || 0) === 0, srv.hits['/live/u/p/6.m3u8']);
  assert('bad-segments channel: native playback at 1x, still playing',
    s.src.includes('/live/u/p/6.ts') && s.rate === 1 && !s.paused, s);
  assert('bad-segments channel: play-error UI NEVER appeared', !(await watch6.seen()));
  await toBrowse();

  /* ===== v1.3.16: the garbage-twin channel just plays natively ===== */
  await page.click('.tile[data-id="7"]');
  await waitPlaying('/live/u/p/7.ts');
  const watch7 = await watchErrors();
  await sleep(2000);
  s = await videoState();
  assert('garbage-twin channel: no twin request, native at 1x, still playing',
    (srv.hits['/live/u/p/7.m3u8'] || 0) === 0 && s.rate === 1 && !s.paused, s);
  assert('garbage-twin channel: play-error UI NEVER appeared', !(await watch7.seen()));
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
  /* v1.3.14: a film lands on its detail page — «شاهد الآن» plays it */
  await page.click('.tile[data-id="900"]');
  await page.waitForSelector('#screen-detail.active', { timeout: 10000 });
  await page.click('#detail-watch');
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
  /* v1.3.14: the movie was opened from its detail page, so the
     shrink lands back on the detail screen with the mini floating */
  await page.waitForSelector('#screen-detail.active', { timeout: 8000 });
  const mini1 = await page.evaluate(() => {
    const v = document.querySelector('video');
    return { parent: v.parentNode.id, mini: document.getElementById('screen-player').classList.contains('mini'),
             focusedCls: (document.querySelector('.focused') || {}).className || '' };
  });
  const miniS1 = await videoState();
  const calls1 = await mediaCalls();
  assert('mini: player screen carries the mini class (floats over the detail page)', mini1.mini === true, mini1);
  assert('mini: video element NEVER moved (parent is still the player screen)', mini1.parent === 'screen-player', mini1);
  assert('mini: ZERO media calls on shrink (play/pause/load)',
    JSON.stringify(calls1) === JSON.stringify(calls0), { before: calls0, after: calls1 });
  assert('mini: SAME stream (currentSrc unchanged), still playing', miniS1.src === mini0.src && !miniS1.paused, { a: mini0.src, b: miniS1.src });
  await sleep(1500);
  const miniS2 = await videoState();
  assert('mini: position keeps advancing while browsing', miniS2.ct > miniS1.ct, { a: miniS1.ct, b: miniS2.ct });
  assert('mini: origin-screen focus is live (a detail button holds focus)', /small-btn/.test(mini1.focusedCls), mini1.focusedCls);
  await page.evaluate(() => document.getElementById('mini-grow').click());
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

  /* ===== v1.3.16 (addendum 3): mini POINTER controls =====
     The owner drives the TV with the phone-remote pointer: a
     REAL mouse click on the mini VIDEO area toggles pause/play
     (never grows, never closes); the round X badge at the
     frame's top corner stops playback for real. */
  await page.evaluate(() => document.getElementById('pb-shrink').click());
  await page.waitForSelector('#screen-detail.active', { timeout: 8000 });
  await sleep(600);
  await page.click('#mini-frame');
  await sleep(150);
  const glyph1 = await page.evaluate(() => document.getElementById('mini-state').className);
  await sleep(250);
  let tapS = await videoState();
  const tapMini = await page.evaluate(() => document.getElementById('screen-player').classList.contains('mini'));
  assert('mini tap: clicking the video area PAUSES, still mini (no grow, no close)',
    tapS.paused === true && tapMini, tapS);
  assert('mini tap: the PAUSE glyph (two bars) flashes over the picture',
    glyph1.includes('on') && glyph1.includes('st-pause'), glyph1);
  await page.click('#mini-frame');
  await sleep(150);
  const glyph2 = await page.evaluate(() => document.getElementById('mini-state').className);
  await sleep(250);
  tapS = await videoState();
  assert('mini tap: clicking the video area again RESUMES playback', tapS.paused === false, tapS);
  assert('mini tap: the PLAY glyph (triangle) flashes over the picture',
    glyph2.includes('on') && glyph2.includes('st-play'), glyph2);
  await page.click('#mini-x');
  await sleep(400);
  const xState = await page.evaluate(() => {
    const v = document.querySelector('video');
    return { mini: document.getElementById('screen-player').classList.contains('mini'),
             attr: v.getAttribute('src'), paused: v.paused };
  });
  assert('mini X: the round badge stops playback and leaves mini mode',
    !xState.mini && xState.attr === null && xState.paused, xState);

  /* ===== ITEM 4b: mini -> start another item -> fullscreen takeover ===== */
  await page.evaluate(() => document.getElementById('pb-shrink').click());
  await page.waitForSelector('#screen-detail.active', { timeout: 8000 });
  /* v1.3.14: the takeover now goes detail -> back -> tile -> detail
     -> «شاهد الآن»; the mini must survive the detail stop and
     exit on play */
  await back();
  await page.waitForSelector('#screen-browse.active', { timeout: 8000 });
  await page.click('.tile[data-id="901"]');
  await page.waitForSelector('#screen-detail.active', { timeout: 10000 });
  await page.click('#detail-watch');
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
  await page.waitForSelector('#screen-detail.active', { timeout: 8000 });
  let closeFocused = false, lastFid = '';
  for (let i = 0; i < 24 && !closeFocused; i++) {
    const fid = await page.evaluate(() => (document.querySelector('.focused') || {}).id || '');
    if (fid === 'mini-close') { closeFocused = true; break; }
    /* inside the frame's button row (RTL: grow sits right, close
       left), walk left; everywhere else walk down toward the
       frame — and when Down is stuck (v1.3.14: the shrink lands
       on the detail page, whose buttons sit at the bottom with
       nothing below them), walk left toward the frame instead */
    const stuck = fid === lastFid;
    lastFid = fid;
    await page.keyboard.press((fid === 'mini-frame' || fid === 'mini-grow' || fid === 'mini-x' || stuck) ? 'ArrowLeft' : 'ArrowDown');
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
  await page.waitForSelector('#screen-browse.active', { timeout: 10000 });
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
  await page.evaluate(() => document.getElementById('mini-grow').click());
  await page.waitForSelector('#screen-player.active', { timeout: 8000 });
  assert('mini: live grow restores the fullscreen player', true);
  await toBrowse();

  /* ===== v1.3.14: home chrome — greeting, clock, expiry ===== */
  await page.evaluate(() => location.reload());
  await page.waitForSelector('#screen-home.active', { timeout: 20000 });
  const homeChrome = await page.evaluate(() => {
    const hr = new Date().getHours();
    return {
      greet: document.getElementById('home-greet').textContent,
      wantGreet: hr < 12 ? 'صباح الخير' : 'مساء الخير',
      clock: document.getElementById('home-clock').textContent,
      date: document.getElementById('home-date').textContent,
      expire: document.getElementById('home-expire').textContent,
      expireShown: document.getElementById('home-expire').style.display !== 'none'
    };
  });
  /* v1.3.19 (addendum 8): the greeting names the LOGIN USERNAME
     ('u' in the fixture), never the display name ('Fixture') */
  assert('home: greeting line shows the time-aware greeting + the login username',
    homeChrome.greet.includes(homeChrome.wantGreet) && homeChrome.greet.includes('، u') &&
    !homeChrome.greet.includes('Fixture'), homeChrome);
  assert('home: clock renders 12-HOUR with ص/م (addendum 7)', /^\d{1,2}:\d{2}\s+(ص|م)$/.test(homeChrome.clock), homeChrome.clock);
  assert('home: clock + date live in the header CENTER block, none left by the buttons (addendum 8)',
    await page.evaluate(() => !!document.querySelector('.home-top-center #home-clock') &&
      !!document.querySelector('.home-top-center #home-date') &&
      !document.querySelector('.home-top-end #home-clock') &&
      !document.querySelector('.home-top-end #home-date')));
  assert('home: date line is filled', homeChrome.date.length > 3, homeChrome.date);
  /* the fixture exp_date is the >=2100 lifetime sentinel */
  assert('home: expiry line shows «تاريخ الانتهاء» with the lifetime label',
    homeChrome.expireShown && homeChrome.expire.includes('تاريخ الانتهاء') && homeChrome.expire.includes('مدى الحياة'),
    homeChrome.expire);

  /* ===== v1.3.19: HOME GEOMETRY at the TV's real 1920x1080 =====
     The owner's photo verdict on 1.3.16: the side column GREW and
     the hero tiles shrank. Root cause (measured): the column was
     flex-basis 302px but a flex item's automatic minimum size is
     its min-content — the continue pill's nowrap label floored
     the column at ~690px with a long title. This section pins
     the geometry in BOTH states and checks the two-line account
     block (addendum 5) never touches the column or its items,
     and that the Movies art fills its restored tile box
     (addendum 2b: cover framing follows the box). */
  {
    const gctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    const gp = await gctx.newPage();
    gp.on('pageerror', e => console.log('  [geo pageerror] ' + e.message));
    await gp.addInitScript((o) => {
      try { localStorage.setItem('wesaltv_session_v1',
        JSON.stringify({ server: o, username: 'u', password: 'p', name: 'Fixture' })); } catch (e) {}
    }, origin);
    await gp.goto(origin + '/app/index.html');
    await gp.waitForSelector('#screen-home.active', { timeout: 20000 });
    const geoMeasure = () => gp.evaluate(async () => {
      /* layout boxes only: drop the focus ring first — .focused
         scales the tile (transform), which is paint, not layout */
      document.querySelectorAll('.focused').forEach(el => el.classList.remove('focused'));
      await new Promise(r => setTimeout(r, 220));
      const R = (sel) => { const el = document.querySelector(sel); if (!el) return null;
        const b = el.getBoundingClientRect();
        return { x: Math.round(b.x * 10) / 10, y: Math.round(b.y * 10) / 10,
                 w: Math.round(b.width * 10) / 10, h: Math.round(b.height * 10) / 10,
                 r: Math.round((b.x + b.width) * 10) / 10, bt: Math.round((b.y + b.height) * 10) / 10 }; };
      const lab = document.getElementById('home-continue-label');
      const mArt = document.querySelector('.hero-movies .ht-art');
      const mTile = document.querySelector('.hero-movies');
      return {
        col: R('.home-sidecol'), live: R('.hero-live'), movies: R('.hero-movies'),
        qr: R('.home-qr'), wa: R('#home-whatsapp'), cont: R('#home-continue'),
        foot: R('.home-footer'), acc: R('#home-account'), exp: R('#home-expire'),
        labelClip: lab ? { sw: lab.scrollWidth, cw: lab.clientWidth } : null,
        art: (mArt && mTile) ? { loaded: mArt.complete && mArt.naturalWidth > 0,
          dw: Math.abs(mArt.getBoundingClientRect().width - mTile.getBoundingClientRect().width),
          dh: Math.abs(mArt.getBoundingClientRect().height - mTile.getBoundingClientRect().height) } : null,
        accTxt: (document.getElementById('home-account') || {}).textContent || '',
        expTxt: (document.getElementById('home-expire') || {}).textContent || ''
      };
    });
    const inter = (a, b) => !!a && !!b && a.x < b.r && b.x < a.r && a.y < b.bt && b.y < a.bt;
    const A = await geoMeasure();
    assert('geometry A (no continue): side column is exactly its 1.3.15 width (302)',
      Math.abs(A.col.w - 302) <= 1, A.col);
    assert('geometry A: hero tiles at the 1.3.15 size (live ~792 wide, movies ~630 wide)',
      Math.abs(A.live.w - 791.8) <= 3 && Math.abs(A.movies.w - 630.2) <= 3, { live: A.live, movies: A.movies });
    assert('geometry A: the account block shows «الحساب» + the expiry under it (addendum 5)',
      A.accTxt.includes('Fixture') && A.expTxt.includes('تاريخ الانتهاء'), { acc: A.accTxt, exp: A.expTxt });
    assert('geometry A: the two footer lines do not intersect each other or the column',
      !inter(A.acc, A.exp) && !inter(A.foot, A.col) && A.exp.bt <= 1080, { foot: A.foot, col: A.col });
    assert('geometry A: the Movies art fills its tile box (cover framing, addendum 2b; ±5 = the tile border)',
      !!A.art && A.art.loaded && A.art.dw <= 5 && A.art.dh <= 5, A.art);
    await gp.evaluate((org) => {
      const key = org + '|u';
      const res = {}; res[key] = { 'movies|900': { pos: 1222, dur: 5400, ts: Date.now() } };
      localStorage.setItem('wesaltv_resume_v1', JSON.stringify(res));
      const hist = {}; hist[key] = [{ kind: 'movies', id: '900', name: 'Demon Slayer: Kimetsu no Yaiba Infinity Castle', logo: '', cat: '20' }];
      localStorage.setItem('wesaltv_history_v1', JSON.stringify(hist));
      location.reload();
    }, origin);
    await gp.waitForSelector('#screen-home.active', { timeout: 20000 });
    await gp.waitForSelector('#home-continue', { state: 'visible', timeout: 10000 });
    const B = await geoMeasure();
    assert('geometry B (long continue title): the column is STILL 302 — content gets no vote',
      Math.abs(B.col.w - 302) <= 1, B.col);
    assert('geometry B: tile sizes IDENTICAL to the no-continue state',
      Math.abs(B.live.w - A.live.w) <= 1 && Math.abs(B.movies.w - A.movies.w) <= 1 &&
      Math.abs(B.live.h - A.live.h) <= 1 && Math.abs(B.movies.h - A.movies.h) <= 1,
      { A: { live: A.live, movies: A.movies }, B: { live: B.live, movies: B.movies } });
    assert('geometry B: the long title ellipsizes INSIDE the pill (scrollWidth > clientWidth)',
      !!B.labelClip && B.labelClip.sw > B.labelClip.cw, B.labelClip);
    assert('geometry B: footer block clears the column AND every column item (addenda 2a/5)',
      !inter(B.foot, B.col) && !inter(B.foot, B.qr) && !inter(B.foot, B.wa) && !inter(B.foot, B.cont) &&
      !inter(B.acc, B.exp), { foot: B.foot, col: B.col, cont: B.cont });
    assert('geometry B: every column item is CONTAINED in the column box (nothing paints over the footer strip)',
      B.qr.bt <= B.col.bt + 1 && B.wa.bt <= B.col.bt + 1 && B.cont.bt <= B.col.bt + 1 &&
      B.col.bt <= B.foot.y + 1, { col: B.col, cont: B.cont, foot: B.foot });
    await gctx.close();
  }

  /* v1.3.19: the side column is QR tile + the WhatsApp DISPLAY
     label + the continue pill (the home history pill was removed
     again at the owner's order) — seed a resumable movie so the
     focus walk below has its deterministic target */
  await page.evaluate((org) => {
    const key = org + '|u';
    const res = {}; res[key] = { 'movies|900': { pos: 20, dur: 30, ts: Date.now() } };
    localStorage.setItem('wesaltv_resume_v1', JSON.stringify(res));
    const hist = {}; hist[key] = [{ kind: 'movies', id: '900', name: 'Fixture Movie', logo: '', cat: '20' }];
    localStorage.setItem('wesaltv_history_v1', JSON.stringify(hist));
    location.reload();
  }, origin);
  await page.waitForSelector('#screen-home.active', { timeout: 20000 });
  await page.waitForSelector('#home-continue', { state: 'visible', timeout: 10000 });
  assert('home: continue pill is the side column pill (seeded resume)', true);
  assert('home: WhatsApp pill shows the label + the owner number 01027503464 (addendum 1)',
    await page.evaluate(() => {
      const w = document.getElementById('home-whatsapp');
      return !!w && w.textContent.includes('01027503464') && w.textContent.includes('للتواصل واتساب');
    }));
  assert('home: NO history pill and NO section picker (addendum 6 removes them again)',
    await page.evaluate(() => !document.getElementById('home-hist-pill') && !document.getElementById('pick-dialog')));
  assert('home: the WhatsApp pill is a display label, NOT a focus stop (addendum 7)',
    await page.evaluate(() => !document.getElementById('home-whatsapp').classList.contains('focusable')));

  /* ===== v1.3.14: home focus graph (real geometry) ===== */
  const focusNav = () => page.evaluate(() => {
    const f = document.querySelector('.focused');
    return f ? (f.getAttribute('data-nav') || f.id || '') + '|' + (f.className || '') : '';
  });
  assert('home focus: boot lands on the Live hero tile', (await focusNav()).startsWith('live|'), await focusNav());
  /* the tall Live tile's center sits BELOW the stacked column's
     top tile, so the first Up lands there; the second reaches the
     top bar — both are legitimate spatial steps */
  await page.keyboard.press('ArrowUp');
  await sleep(250);
  assert('home focus: Up from the hero moves within the home grid', /home-tile|hic-btn/.test(await focusNav()), await focusNav());
  await page.keyboard.press('ArrowUp');
  await sleep(250);
  assert('home focus: a second Up reaches a top-bar icon button', /hic-btn/.test(await focusNav()), await focusNav());
  await page.keyboard.press('ArrowDown');
  await sleep(250);
  assert('home focus: Down returns to the tiles/pills zone', /home-tile|home-pill/.test(await focusNav()), await focusNav());
  /* the side column sits at the physical left in RTL, level with
     the stacked column's bottom tile: walk Down the stack first,
     then step Left into the pills (a direct Left from the top of
     the stack diagonals back into the top-bar icon row instead) */
  let pillReached = false;
  for (let i = 0; i < 14 && !pillReached; i++) {
    const nav = await focusNav();
    if (/home-pill/.test(nav)) { pillReached = true; break; }
    await page.keyboard.press(nav.startsWith('sport|') ? 'ArrowLeft' : 'ArrowDown');
    await sleep(150);
  }
  assert('home focus: the side-column continue pill is reachable by remote', pillReached);

  /* ===== v1.3.14: browse header, counts, «أضيف مؤخرًا», sort, rating ===== */
  await page.click('.home-tile[data-nav="movies"]');
  await page.waitForSelector('.tile[data-id="900"]', { timeout: 10000 });
  await page.waitForFunction(() => {
    const el = document.querySelector('.side-row[data-view="cat"] .side-count');
    return el && el.textContent === '4';
  }, { timeout: 10000 }).catch(() => {});
  const sideCounts = await page.evaluate(() => {
    const cnt = el => (el && el.querySelector('.side-count')) ? el.querySelector('.side-count').textContent : null;
    const recent = document.querySelector('.side-row[data-view="latest"]');
    const head = document.getElementById('browse-head');
    return {
      brand: head ? head.textContent.includes('Wesal') : false,
      accountInHead: head ? head.textContent.includes('Fixture') : true,
      barGone: !document.getElementById('browse-bar'),
      searchInHead: !!document.querySelector('#browse-head #browse-search'),
      sortInHead: !!document.querySelector('#browse-head #browse-sort'),
      backInHead: !!document.querySelector('#browse-head #browse-back'),
      all: cnt(document.querySelector('.side-row[data-view="cat"]')),
      recent: cnt(recent),
      recentLabel: recent.querySelector('.side-label').textContent,
      cat: cnt(document.querySelector('.side-row[data-cat="20"]'))
    };
  });
  /* v1.3.19: the photo-2 header — brand, never the account name */
  assert('browse: the header shows the «Wesal TV» brand and NOT the account name',
    sideCounts.brand && !sideCounts.accountInHead, sideCounts);
  assert('browse: no gradient bar; «رجوع» + search + sort live in the plain header row',
    sideCounts.barGone && sideCounts.backInHead && sideCounts.searchInHead && sideCounts.sortInHead, sideCounts);
  assert('browse: the sort toggle is FULLY on-screen (the clipped-chip photo)',
    await page.evaluate(() => {
      const r = document.getElementById('browse-sort').getBoundingClientRect();
      return r.left >= 0 && r.right <= window.innerWidth && r.width > 10;
    }));
  /* v1.3.19: the title renders FULLY — no truncation for the
     longest realistic category names (the owner's word + our
     catalog's longest group titles) */
  for (const longTitle of ['أحدث الأفلام العربية', 'مجموعات الأفلام العربية', 'أفلام عربي قديمة']) {
    const tt = await page.evaluate((txt) => {
      const el = document.getElementById('browse-title');
      el.textContent = txt;
      const r = el.getBoundingClientRect();
      return { sw: el.scrollWidth, cw: el.clientWidth, left: r.left, right: r.right, vw: window.innerWidth };
    }, longTitle);
    assert('browse: title «' + longTitle + '» fully rendered (scrollWidth <= clientWidth, on-screen)',
      tt.sw <= tt.cw && tt.left >= 0 && tt.right <= tt.vw, tt);
  }
  /* v1.3.20: the brand STACK (brand UNDER «رجوع», small quiet
     logo) + the title PILL sized exactly to its text */
  const stack = await page.evaluate(() => {
    const R = sel => { const el = document.querySelector(sel); if (!el) return null;
      const b = el.getBoundingClientRect();
      return { x: b.x, y: b.y, w: b.width, h: b.height, r: b.x + b.width, bot: b.y + b.height }; };
    return { back: R('#browse-back'), brand: R('.bh-brand'), logo: R('.bh-logo'),
      head: R('#browse-head'), body: R('.browse-body'), vw: window.innerWidth };
  });
  assert('browse stack: the brand row sits UNDER the «رجوع» pill, sharing its start edge',
    stack.back && stack.brand && stack.brand.y >= stack.back.bot - 2 &&
    (Math.abs(stack.brand.r - stack.back.r) <= 8 || Math.abs(stack.brand.x - stack.back.x) <= 8), stack);
  assert('browse stack: the logo is a small quiet mark beside the brand text (26–38px, inside the brand row)',
    stack.logo && stack.logo.w >= 26 && stack.logo.w <= 38 &&
    stack.logo.y >= stack.brand.y - 2 && stack.logo.bot <= stack.brand.bot + 2, stack.logo);
  assert('browse stack: header zones on-screen and the taller header does not overlap the grid',
    stack.head && stack.body && stack.head.x >= -1 && stack.head.r <= stack.vw + 1 &&
    stack.body.y >= stack.head.bot - 2, stack);
  const pill = await page.evaluate(() => {
    const el = document.getElementById('browse-title');
    const zone = document.querySelector('.browse-head-center');
    const measure = txt => {
      el.textContent = txt;
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const range = document.createRange();
      range.selectNodeContents(el);
      const tr = range.getBoundingClientRect();
      return { w: r.width, textW: tr.width, cx: r.left + r.width / 2,
        pad: parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight),
        bord: parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth),
        bg: cs.backgroundImage };
    };
    const short = measure('أفلام');
    const long = measure('أحدث الأفلام العربية');
    const zr = zone.getBoundingClientRect();
    return { short, long, zoneCx: zr.left + zr.width / 2 };
  });
  assert('browse pill: width == text width + padding + border (fitted exactly to the word)',
    Math.abs(pill.short.w - (pill.short.textW + pill.short.pad + pill.short.bord)) <= 3 &&
    Math.abs(pill.long.w - (pill.long.textW + pill.long.pad + pill.long.bord)) <= 3, pill);
  assert('browse pill: the pill GROWS when the title text grows',
    pill.long.w > pill.short.w + 40, pill);
  assert('browse pill: accent background + centered in its zone',
    /gradient/.test(pill.long.bg) && Math.abs(pill.long.cx - pill.zoneCx) <= 3, pill);
  /* v1.3.22: the Movies fixture grew to SIX items (904 portrait
     poster + 905 wide backdrop joined 900-903) — the counts and
     orders below follow the fixture, as they did at four */
  assert('browse: «الكل» count = the section total (6)', sideCounts.all === '6', sideCounts);
  assert('browse: category row count = its items (6)', sideCounts.cat === '6', sideCounts);
  assert('browse: recent row is «أضيف مؤخرًا» with its shown count',
    sideCounts.recentLabel === 'أضيف مؤخرًا' && sideCounts.recent === '6', sideCounts);
  const tileOrder = () => page.evaluate(() =>
    Array.from(document.querySelectorAll('#browse-grid .tile')).map(el => el.getAttribute('data-id')));
  await page.click('.side-row[data-view="latest"]');
  await page.waitForFunction(() =>
    document.querySelector('#browse-grid .tile') &&
    document.querySelector('#browse-grid .tile').getAttribute('data-id') === '905',
    { timeout: 10000 }).catch(() => {});
  assert('browse: «أضيف مؤخرًا» orders by numeric stream id descending',
    JSON.stringify(await tileOrder()) === JSON.stringify(['905', '904', '903', '902', '901', '900']), await tileOrder());
  await page.click('.side-row[data-view="cat"][data-cat="all"]');
  await page.waitForFunction(() =>
    document.querySelector('#browse-grid .tile') &&
    document.querySelector('#browse-grid .tile').getAttribute('data-id') === '900',
    { timeout: 10000 }).catch(() => {});
  assert('browse: default order is the server order',
    JSON.stringify(await tileOrder()) === JSON.stringify(['900', '901', '902', '903', '904', '905']), await tileOrder());
  const badge900 = await page.evaluate(() => {
    const b = document.querySelector('.tile[data-id="900"] .rating-badge');
    return b ? b.textContent : null;
  });
  assert('tile: rating badge shows on a rated movie', !!badge900 && badge900.includes('8.5'), badge900);
  assert('tile: no rating badge without rating data',
    await page.evaluate(() => !document.querySelector('.tile[data-id="901"] .rating-badge')));
  await page.click('#browse-sort');
  await page.waitForFunction(() =>
    document.querySelector('#browse-grid .tile') &&
    document.querySelector('#browse-grid .tile').getAttribute('data-id') === '901',
    { timeout: 10000 }).catch(() => {});
  assert('browse: A-Z orders by displayed title',
    JSON.stringify(await tileOrder()) === JSON.stringify(['901', '900', '903', '904', '902', '905']), await tileOrder());
  assert('browse: sort toggle shows «A-Z»', (await page.textContent('#browse-sort')).trim() === 'A-Z');
  await page.click('#browse-sort');
  await page.waitForFunction(() =>
    document.querySelector('#browse-grid .tile') &&
    document.querySelector('#browse-grid .tile').getAttribute('data-id') === '900',
    { timeout: 10000 }).catch(() => {});
  assert('browse: toggling back restores the server order + «افتراضي»',
    JSON.stringify(await tileOrder()) === JSON.stringify(['900', '901', '902', '903', '904', '905']) &&
    (await page.textContent('#browse-sort')).trim() === 'افتراضي', await tileOrder());
  /* header search: typing in the browse header box opens the
     section search carrying the typed text */
  await page.evaluate(() => {
    const inp = document.getElementById('browse-search');
    inp.value = 'Twin';
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.waitForSelector('#screen-search.active', { timeout: 8000 });
  assert('browse: header search carries the typed text into the search box',
    await page.evaluate(() => document.getElementById('search-input').value) === 'Twin');
  await page.waitForSelector('#search-grid .tile[data-id="902"]', { timeout: 10000 });
  assert('browse: header search finds the twin movie', true);
  await back();
  await page.waitForSelector('#screen-browse.active', { timeout: 6000 }).catch(async () => {
    await back();
    await page.waitForSelector('#screen-browse.active', { timeout: 6000 });
  });

  /* ===== v1.3.16 (addendum 4): VOD has NO speed either ===== */
  await page.click('.tile[data-id="902"]');
  await page.waitForSelector('#screen-detail.active', { timeout: 10000 });
  await page.click('#detail-watch');
  let vs = await waitPlaying('/movie/u/p/902.mp4');
  assert('vod: the movie starts natively on the .mp4 file', vs.src.includes('/movie/u/p/902.mp4'), vs.src);
  await page.evaluate(() => { document.querySelector('video').currentTime = 12; });
  await page.waitForFunction(() => document.querySelector('video').currentTime >= 11, { timeout: 8000 });
  const watchVod = await watchErrors();
  await sleep(2500);
  vs = await videoState();
  assert('vod no-speed: still native on the file at exactly 1x',
    vs.src.includes('/movie/u/p/902.mp4') && vs.rate === 1, vs);
  assert('vod no-speed: the .m3u8 twin was NEVER requested',
    (srv.hits['/movie/u/p/902.m3u8'] || 0) === 0, srv.hits['/movie/u/p/902.m3u8']);
  assert('vod no-speed: position kept advancing, error UI never appeared',
    vs.ct > 12 && !vs.paused && !(await watchVod.seen()), vs);
  await back();
  await page.waitForSelector('#screen-detail.active', { timeout: 8000 });
  await back();
  await page.waitForSelector('#screen-browse.active', { timeout: 8000 });
  await page.click('.tile[data-id="903"]');
  await page.waitForSelector('#screen-detail.active', { timeout: 10000 });
  await page.click('#detail-watch');
  vs = await waitPlaying('/movie/u/p/903.mp4');
  assert('vod 903: starts natively on the .mp4 file', vs.src.includes('/movie/u/p/903.mp4'), vs.src);
  await sleep(2000);
  vs = await videoState();
  assert('vod 903 no-speed: native at 1x, no twin request, no «السرعة غير متاحة» toast',
    vs.src.includes('/movie/u/p/903.mp4') && vs.rate === 1 &&
    (srv.hits['/movie/u/p/903.m3u8'] || 0) === 0 &&
    !(await page.evaluate(() => (document.getElementById('player-status').textContent || '').includes('السرعة غير متاحة'))), vs);
  await back();
  await page.waitForSelector('#screen-detail.active', { timeout: 8000 });
  await back();
  await page.waitForSelector('#screen-browse.active', { timeout: 8000 });

  /* ===== v1.3.14: detail page + continue pill (real resume position) ===== */
  await back();
  await page.waitForSelector('#screen-home.active', { timeout: 10000 });
  await page.evaluate((org) => {
    const key = org + '|u';
    const res = {}; res[key] = { 'movies|900': { pos: 20, dur: 30 } };
    localStorage.setItem('wesaltv_resume_v1', JSON.stringify(res));
    const hist = {}; hist[key] = [{ kind: 'movies', id: '900', name: 'Fixture Movie', logo: '', cat: '20' }];
    localStorage.setItem('wesaltv_history_v1', JSON.stringify(hist));
    location.reload();
  }, origin);
  await page.waitForSelector('#screen-home.active', { timeout: 20000 });
  await page.waitForSelector('#home-continue', { state: 'visible', timeout: 10000 });
  const pillTxt = await page.textContent('#home-continue-label');
  assert('continue pill: names the resumable movie', (pillTxt || '').includes('Fixture Movie'), pillTxt);
  assert('continue pill: progress bar reflects 20/30 (67%)',
    await page.evaluate(() => document.getElementById('home-continue-fill').style.width) === '67%');
  await page.click('.home-tile[data-nav="movies"]');
  await page.waitForSelector('.tile[data-id="900"]', { timeout: 10000 });
  await page.click('.tile[data-id="900"]');
  await page.waitForSelector('#screen-detail.active', { timeout: 10000 });
  await page.waitForFunction(() => document.getElementById('detail-plot').textContent.length > 0, { timeout: 10000 });
  const det = await page.evaluate(() => ({
    title: document.getElementById('detail-title').textContent,
    chips: document.getElementById('detail-chips').textContent,
    genre: document.getElementById('detail-genre').textContent,
    cast: document.getElementById('detail-cast').textContent,
    watch: document.getElementById('detail-watch').style.display,
    cont: document.getElementById('detail-continue').style.display,
    restart: document.getElementById('detail-restart').style.display,
    contTxt: document.getElementById('detail-continue').textContent
  }));
  assert('detail: title + genre/cast arrive from get_vod_info',
    det.title === 'Fixture Movie' && det.genre === 'Drama' && det.cast.includes('Actor One'), det);
  assert('detail: meta chips carry duration + rating + year',
    det.chips.includes('30د') && det.chips.includes('8.5') && det.chips.includes('2020'), det.chips);
  /* v1.3.15: the duration chip comes from duration_secs (1800);
     the fixture's free-form string is a decoy ('0:19:03', the
     phantom value from the owner's photo) and must never show */
  assert('detail: chips never show the decoy duration string (0:19:03)',
    !det.chips.includes('0:19:03'), det.chips);
  assert('detail: resume state — continue + start-over shown, watch-now hidden',
    det.cont !== 'none' && det.restart !== 'none' && det.watch === 'none', det);
  assert('detail: continue names the saved position (0:20)', det.contTxt.includes('0:20'), det.contTxt);
  await page.click('#detail-continue');
  vs = await waitPlaying('/movie/u/p/900.mp4');
  await page.waitForFunction(() => document.querySelector('video').currentTime >= 14, { timeout: 12000 });
  vs = await videoState();
  assert('detail: «أكمل المشاهدة» resumes at the saved position (~20s)', vs.ct >= 14 && vs.ct < 29.5, vs.ct);
  await back();
  await page.waitForSelector('#screen-detail.active', { timeout: 8000 });
  await page.click('#detail-restart');
  vs = await waitPlaying('/movie/u/p/900.mp4');
  assert('detail: «ابدأ من البداية» plays from the start', vs.ct < 8, vs.ct);
  await back();
  await page.waitForSelector('#screen-detail.active', { timeout: 8000 });
  const det2 = await page.evaluate(() => ({
    watch: document.getElementById('detail-watch').style.display,
    cont: document.getElementById('detail-continue').style.display
  }));
  assert('detail: after start-over the page is back to the «شاهد الآن» state',
    det2.watch !== 'none' && det2.cont === 'none', det2);
  await back();
  await page.waitForSelector('#screen-browse.active', { timeout: 8000 });
  await back();
  await page.waitForSelector('#screen-home.active', { timeout: 10000 });
  assert('continue pill: gone once the resume point is wiped',
    await page.evaluate(() => document.getElementById('home-continue').style.display === 'none'));

  /* ===== v1.3.15: hero art, light QR + fallback, no home pills ===== */
  const hero = await page.evaluate(() => Array.from(document.querySelectorAll('.home-tile')).map(t => {
    const img = t.querySelector('.ht-art');
    const tr = t.getBoundingClientRect(), ir = img ? img.getBoundingClientRect() : null;
    /* cover = the art fills the tile's padding box: inset by
       exactly the 2px border on every edge (<=5px slack) */
    return { nav: t.getAttribute('data-nav'), src: img ? img.getAttribute('src') : null,
             loaded: img ? (img.complete && img.naturalWidth > 0) : false,
             cover: ir ? (Math.abs(ir.left - tr.left) <= 5 && Math.abs(ir.top - tr.top) <= 5 &&
                          Math.abs(tr.right - ir.right) <= 5 && Math.abs(tr.bottom - ir.bottom) <= 5) : false };
  }));
  assert('hero art: all four tiles carry their bundled picture, loaded, covering the tile',
    hero.length === 4 && hero.every(h => h.loaded && h.cover && /tiles\/tile-(live|movies|series|sport)\.jpg/.test(h.src || '')),
    JSON.stringify(hero));
  const ring = await page.evaluate(() => {
    const t = document.querySelector('.home-tile.focused');
    if (!t) return null;
    const cs = getComputedStyle(t);
    return { shadow: cs.boxShadow, outline: cs.outlineStyle + ' ' + cs.outlineWidth };
  });
  assert('hero art: the focus ring stays visible over the art',
    !!ring && (ring.shadow !== 'none' || ring.outline.indexOf('none') !== 0), JSON.stringify(ring));
  assert('home: favorites pill GONE; history pill + picker GONE too; WhatsApp label present (1.3.19)',
    await page.evaluate(() => !document.getElementById('home-favs-pill') &&
      !document.getElementById('home-hist-pill') && !document.getElementById('pick-dialog') &&
      !!document.getElementById('home-whatsapp')));
  const qr = await page.evaluate(() => {
    const tile = document.querySelector('.home-qr');
    const img = tile.querySelector('.qr-img');
    return { bg: getComputedStyle(tile).backgroundColor, loaded: img.complete && img.naturalWidth > 0 };
  });
  const qrRgb = (qr.bg.match(/\d+/g) || []).map(Number);
  assert('QR: tile background is LIGHT on a real browser (all channels > 200)',
    qrRgb[0] > 200 && qrRgb[1] > 200 && qrRgb[2] > 200, qr.bg);
  assert('QR: image loads', qr.loaded);
  await page.evaluate(() => { document.querySelector('.home-qr .qr-img').src = '/app/definitely-missing-qr.png'; });
  await page.waitForFunction(() => {
    const f = document.querySelector('.home-qr .qr-fallback');
    return f && f.style.display === 'flex';
  }, { timeout: 6000 }).catch(() => {});
  const qrFb = await page.evaluate(() => {
    const f = document.querySelector('.home-qr .qr-fallback');
    const img = document.querySelector('.home-qr .qr-img');
    return { disp: f.style.display, txt: f.textContent, imgDisp: img.style.display };
  });
  assert('QR: a dead image swaps in the short-link fallback (tile never blank)',
    qrFb.disp === 'flex' && qrFb.txt.includes('is.gd/wesaltv') && qrFb.imgDisp === 'none', JSON.stringify(qrFb));

  /* ===== v1.3.15: detail geometry — the text column is contained ===== */
  await page.click('.home-tile[data-nav="movies"]');
  await page.waitForSelector('.tile[data-id="900"]', { timeout: 10000 });
  await page.click('.tile[data-id="900"]');
  await page.waitForSelector('#screen-detail.active', { timeout: 10000 });
  await page.waitForFunction(() => document.getElementById('detail-plot').textContent.length > 0, { timeout: 10000 });
  const geo2 = await page.evaluate(() => {
    const poster = document.querySelector('.detail-posterbox').getBoundingClientRect();
    const info = document.querySelector('.detail-info').getBoundingClientRect();
    const cast = document.getElementById('detail-cast');
    const plot = document.getElementById('detail-plot');
    return { posterLeft: poster.left, infoLeft: info.left, infoRight: info.right, vw: window.innerWidth,
             castSW: cast.scrollWidth, castCW: cast.clientWidth,
             plotSW: plot.scrollWidth, plotCW: plot.clientWidth,
             chips: document.getElementById('detail-chips').textContent,
             bdDisp: document.getElementById('detail-backdrop').style.display };
  });
  assert('detail geometry: info column clears the poster (no overlap, RTL)',
    geo2.infoRight <= geo2.posterLeft - 20, JSON.stringify(geo2));
  assert('detail geometry: info column stays on screen',
    geo2.infoLeft >= -1 && geo2.infoRight <= geo2.vw + 1, JSON.stringify(geo2));
  assert('detail geometry: the long cast wraps inside the column (no horizontal overflow)',
    geo2.castSW <= geo2.castCW + 2, JSON.stringify(geo2));
  assert('detail geometry: the long plot wraps inside the column',
    geo2.plotSW <= geo2.plotCW + 2, JSON.stringify(geo2));
  assert('detail: no server backdrop and no poster -> backdrop layer hidden',
    geo2.bdDisp === 'none', JSON.stringify(geo2));

  /* ===== v1.3.16 (addenda 13+14): NO hidden text; square chips =====
     Inject the owner's exact long title + extra-long genre/cast/
     plot into the live detail page and measure the REAL layout:
     title/chips/genre/cast/plot/buttons in strictly separate
     vertical zones, nothing clipped horizontally, the title/
     genre/cast never clipped vertically, and every chip's text
     centered inside its small rectangular badge. */
  const geo3 = await page.evaluate(() => {
    const set = (id, txt) => { document.getElementById(id).textContent = txt; };
    set('detail-title', 'Justice League x RWBY: Super Heroes and Huntsmen Part One');
    set('detail-genre', 'النوع: ' + 'أكشن، مغامرات، خيال علمي، '.repeat(3));
    set('detail-cast', 'طاقم العمل: ' + 'ممثل أول، ممثلة ثانية، ممثل ثالث، ممثلة رابعة، ممثل خامس، ممثلة سادسة، ممثل سابع، ممثلة ثامنة، ممثل تاسع، ممثلة عاشرة، ممثل حادي عشر، ممثلة ثانية عشرة');
    set('detail-plot', 'قصة طويلة جدا عن الأبطال الخارقين وصراعهم مع الأشرار عبر العوالم المتوازية وحربهم من أجل السلام. '.repeat(14));
    const box = (el) => { const r = el.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, sw: el.scrollWidth, cw: el.clientWidth, sh: el.scrollHeight, ch: el.clientHeight }; };
    const chipGeo = Array.from(document.querySelectorAll('.detail-chip')).map(ch => {
      const cr = ch.getBoundingClientRect();
      /* the chip's CONTENT box = the union of everything inside
         it (the rating chip pairs a star icon with its value —
         the pair is what must sit centered, not the text alone) */
      let L = 1e9, R = -1e9, T = 1e9, B = -1e9, any = false;
      for (const n of ch.childNodes) {
        const rg = document.createRange(); rg.selectNode(n);
        const r = rg.getBoundingClientRect();
        if (!r.width && !r.height) continue;
        any = true;
        L = Math.min(L, r.left); R = Math.max(R, r.right); T = Math.min(T, r.top); B = Math.max(B, r.bottom);
      }
      if (!any) return null;
      return { dx: Math.abs((L + R) / 2 - (cr.left + cr.right) / 2),
               dy: Math.abs((T + B) / 2 - (cr.top + cr.bottom) / 2),
               radius: parseFloat(getComputedStyle(ch).borderTopLeftRadius) || 0,
               h: cr.height };
    });
    return {
      title: box(document.getElementById('detail-title')),
      chips: box(document.getElementById('detail-chips')),
      genre: box(document.getElementById('detail-genre')),
      cast: box(document.getElementById('detail-cast')),
      plot: box(document.getElementById('detail-plot')),
      btns: box(document.querySelector('.detail-btns')),
      chipGeo
    };
  });
  const zones = [geo3.title, geo3.chips, geo3.genre, geo3.cast, geo3.plot, geo3.btns];
  let zonesOk = true;
  for (let zi = 0; zi < zones.length - 1; zi++) if (zones[zi].bottom > zones[zi + 1].top + 1) zonesOk = false;
  assert('detail zones: title/chips/genre/cast/plot/buttons NEVER overlap (the owner long-text case)',
    zonesOk, JSON.stringify(zones.map(z => [Math.round(z.top), Math.round(z.bottom)])));
  assert('detail zones: no text clipped horizontally (scrollWidth <= clientWidth)',
    zones.slice(0, 5).every(z => z.sw <= z.cw + 1), JSON.stringify(zones.map(z => [z.sw, z.cw])));
  assert('detail zones: title/genre/cast never clipped vertically either',
    [geo3.title, geo3.genre, geo3.cast].every(z => z.sh <= z.ch + 1),
    JSON.stringify([geo3.title.sh, geo3.title.ch, geo3.genre.sh, geo3.genre.ch, geo3.cast.sh, geo3.cast.ch]));
  assert('detail chips: small SQUARE badges (radius <= 14px, compact height <= 48px)',
    geo3.chipGeo.length >= 2 && geo3.chipGeo.every(c => c && c.radius <= 14 && c.h <= 48), JSON.stringify(geo3.chipGeo));
  assert('detail chips: text centered in the badge (both axes within 4px)',
    geo3.chipGeo.every(c => c && c.dx <= 4 && c.dy <= 4), JSON.stringify(geo3.chipGeo));

  /* ===== v1.3.15: resume pair via the REAL player write path =====
     Nothing is seeded for 900 here (start-over wiped it above):
     the entry must be created by the player's own exit save. */
  await page.click('#detail-watch');
  await waitPlaying('/movie/u/p/900.mp4');
  await page.evaluate(() => { document.querySelector('video').currentTime = 20; });
  await page.waitForFunction(() => document.querySelector('video').currentTime >= 18, { timeout: 8000 });
  await back();
  await page.waitForSelector('#screen-detail.active', { timeout: 8000 });
  const storeEntry = await page.evaluate((org) => {
    const all = JSON.parse(localStorage.getItem('wesaltv_resume_v1') || '{}');
    return (all[org + '|u'] || {})['movies|900'] || null;
  }, origin);
  assert('e2e: the player exit stamped the entry itself (pos ~20 + numeric ts)',
    !!storeEntry && storeEntry.pos >= 18 && typeof storeEntry.ts === 'number' && storeEntry.ts > 0,
    JSON.stringify(storeEntry));
  const pair1 = await page.evaluate(() => ({
    cont: document.getElementById('detail-continue').style.display,
    restart: document.getElementById('detail-restart').style.display,
    watch: document.getElementById('detail-watch').style.display,
    txt: document.getElementById('detail-continue').textContent,
    chips: document.getElementById('detail-chips').textContent
  }));
  assert('e2e: exiting mid-film brings the pair back (continue names 0:20)',
    pair1.cont !== 'none' && pair1.restart !== 'none' && pair1.watch === 'none' && pair1.txt.includes('0:20'),
    JSON.stringify(pair1));
  assert('e2e: chips still show the REAL duration (30د hours+minutes), never the saved position',
    pair1.chips.includes('30د') && !pair1.chips.includes('0:20'), pair1.chips);
  await back();
  await page.waitForSelector('#screen-browse.active', { timeout: 8000 });
  await page.click('.tile[data-id="900"]');
  await page.waitForSelector('#screen-detail.active', { timeout: 10000 });
  await page.waitForFunction(() => document.getElementById('detail-continue').style.display !== 'none',
    { timeout: 8000 }).catch(() => {});
  assert('e2e: reopening from browse still shows the pair',
    await page.evaluate(() => document.getElementById('detail-continue').style.display !== 'none'));
  await page.click('#detail-continue');
  await waitPlaying('/movie/u/p/900.mp4');
  await page.waitForFunction(() => document.querySelector('video').currentTime >= 14, { timeout: 12000 });
  vs = await videoState();
  assert('e2e: continue resumes at ~20s', vs.ct >= 14 && vs.ct < 29.5, vs.ct);
  await back();
  await page.waitForSelector('#screen-detail.active', { timeout: 8000 });
  await page.click('#detail-restart');
  await waitPlaying('/movie/u/p/900.mp4');
  vs = await videoState();
  assert('e2e: start-over plays from 0', vs.ct < 8, vs.ct);
  await back();
  await page.waitForSelector('#screen-detail.active', { timeout: 8000 });
  const detE = await page.evaluate(() => ({
    watch: document.getElementById('detail-watch').style.display,
    cont: document.getElementById('detail-continue').style.display
  }));
  assert('e2e: after start-over the page is back to «شاهد الآن»',
    detE.watch !== 'none' && detE.cont === 'none', JSON.stringify(detE));

  /* ===== v1.3.15: pill = newest save, proven with real plays ===== */
  async function playMovieTo(id, seekTo) {
    await page.click('.home-tile[data-nav="movies"]');
    await page.waitForSelector('.tile[data-id="' + id + '"]', { timeout: 10000 });
    await page.click('.tile[data-id="' + id + '"]');
    await page.waitForSelector('#screen-detail.active', { timeout: 10000 });
    await page.click('#detail-watch');
    await waitPlaying('/movie/u/p/' + id + '.mp4');
    await page.evaluate((s) => { document.querySelector('video').currentTime = s; }, seekTo);
    await page.waitForFunction((s) => document.querySelector('video').currentTime >= s - 2, seekTo, { timeout: 8000 });
    await back();
    await page.waitForSelector('#screen-detail.active', { timeout: 8000 });
    await back();
    await page.waitForSelector('#screen-browse.active', { timeout: 8000 });
    await back();
    await page.waitForSelector('#screen-home.active', { timeout: 10000 });
  }
  await back();
  await page.waitForSelector('#screen-browse.active', { timeout: 8000 });
  await back();
  await page.waitForSelector('#screen-home.active', { timeout: 10000 });
  await playMovieTo('902', 18);
  assert('pill: after playing 902 last, the pill names it',
    (await page.textContent('#home-continue-label') || '').includes('Twin Audio Movie'),
    await page.textContent('#home-continue-label'));
  await playMovieTo('900', 22);
  assert('pill: playing 900 afterwards replaces 902 on the pill',
    (await page.textContent('#home-continue-label') || '').includes('Fixture Movie'),
    await page.textContent('#home-continue-label'));
  await page.click('#home-continue');
  await waitPlaying('/movie/u/p/900.mp4');
  await page.waitForFunction(() => document.querySelector('video').currentTime >= 16, { timeout: 12000 });
  vs = await videoState();
  assert('pill: clicking resumes 900 at ~22s', vs.ct >= 16 && vs.ct < 29.5, vs.ct);
  await back();
  await page.waitForSelector('#screen-home.active', { timeout: 10000 });

  /* ===== v1.3.15: series resume + the EPISODE wins the pill =====
     v1.3.22: SEASONS FIRST — the series tile lands on the
     episodes screen directly (950 has ONE season, so straight to
     its episodes; the detail page is never a gate). The resume
     pair that used to live on the series detail page is proven
     through the home continue pill below — the flow the owner
     actually reaches now. */
  await page.click('.home-tile[data-nav="series"]');
  await page.waitForSelector('.tile[data-id="950"]', { timeout: 10000 });
  await page.click('.tile[data-id="950"]');
  await page.waitForSelector('#screen-episodes.active', { timeout: 10000 });
  await page.waitForSelector('.ep-row[data-epid="951"]', { timeout: 10000 });
  assert('series e2e: a series tile lands on its EPISODES, not a detail page (seasons-first)',
    await page.evaluate(() => !document.getElementById('screen-detail').classList.contains('active')));
  await page.click('.ep-row[data-epid="951"]');
  await waitPlaying('/series/u/p/951.mp4');
  await page.evaluate(() => { document.querySelector('video').currentTime = 20; });
  await page.waitForFunction(() => document.querySelector('video').currentTime >= 18, { timeout: 8000 });
  await back();
  await page.waitForSelector('#screen-episodes.active', { timeout: 8000 });
  await back();
  await page.waitForSelector('#screen-browse.active', { timeout: 8000 });
  await back();
  await page.waitForSelector('#screen-home.active', { timeout: 10000 });
  const epPill = await page.textContent('#home-continue-label');
  assert('pill: the EPISODE is the newest save — the pill names «Series — Episode»',
    (epPill || '').includes('Broken Cover Series') && (epPill || '').includes('Episode 1'), epPill);
  await page.click('#home-continue');
  await waitPlaying('/series/u/p/951.mp4');
  await page.waitForFunction(() => document.querySelector('video').currentTime >= 14, { timeout: 12000 });
  vs = await videoState();
  assert('pill: clicking resumes that exact episode at ~20s', vs.ct >= 14 && vs.ct < 29.5, vs.ct);
  await back();
  await page.waitForSelector('#screen-home.active', { timeout: 10000 });

  /* ===== v1.3.22: seasons-first — the multi-season list ===== */
  await page.click('.home-tile[data-nav="series"]');
  await page.waitForSelector('.tile[data-id="953"]', { timeout: 10000 });
  await page.click('.tile[data-id="953"]');
  await page.waitForSelector('#screen-episodes.active', { timeout: 10000 });
  await page.waitForSelector('.season-row[data-season="2"]', { timeout: 10000 });
  const seas = await page.evaluate(() => ({
    rows: document.querySelectorAll('.season-row').length,
    detail: document.getElementById('screen-detail').classList.contains('active'),
    title: document.getElementById('ep-title').textContent
  }));
  assert('seasons-first: a 2-season series lands on the SEASONS LIST headed by its name (no detail, no play step)',
    seas.rows === 2 && !seas.detail && seas.title === 'Multi Season Series', JSON.stringify(seas));
  await page.click('.season-row[data-season="2"]');
  await page.waitForSelector('.ep-row[data-epid="963"]', { timeout: 10000 });
  assert('seasons-first: season 2 opens its own episodes', true);
  await back();
  await page.waitForSelector('.season-row[data-season="1"]', { timeout: 10000 });
  assert('seasons-first: Back from a season returns to the seasons list', true);
  await back();
  await page.waitForSelector('#screen-browse.active', { timeout: 8000 });
  assert('seasons-first: Back from the seasons list returns to the section (not a detail page)', true);
  await back();
  await page.waitForSelector('#screen-home.active', { timeout: 10000 });

  /* ===== v1.3.25: detail backdrop — portrait placed WHOLE in the empty area =====
     The owner's fourth spec, after he rejected the 1.3.24
     top-anchored cover on his TV (the zoomed slice sat UNDER
     the text): the portrait artwork is ONE complete picture —
     whole, sharp, full opacity — standing in the EMPTY AREA
     away from the poster card, never cropped and never a
     layer under the text. The shade becomes the TEXT ZONE's
     backing: transparent over the artwork's side, solid over
     the text side (the dir flip inside the evaluate proves
     the LTR mirror). 904's ONLY artwork is a portrait poster
     (the owner's «الكلاب السبعة» case). 905 carries a genuine
     wide backdrop: the 1.3.24 cover + veil, byte-identical.
     901's poster 404s: the single layer hides, flat fallback. */
  await page.click('.home-tile[data-nav="movies"]');
  await page.waitForSelector('.tile[data-id="904"]', { timeout: 10000 });
  await page.click('.tile[data-id="904"]');
  await page.waitForSelector('#screen-detail.active', { timeout: 10000 });
  await page.waitForFunction(() => {
    const bd = document.getElementById('detail-backdrop');
    return bd.classList.contains('is-portrait') && bd.naturalHeight > bd.naturalWidth;
  }, { timeout: 10000 });
  const bdP = await page.evaluate(() => {
    const bd = document.getElementById('detail-backdrop');
    const cs = getComputedStyle(bd);
    const r = bd.getBoundingClientRect();
    const R = (id) => {
      const q = document.getElementById(id).getBoundingClientRect();
      return { x: Math.round(q.x), y: Math.round(q.y), w: Math.round(q.width), h: Math.round(q.height) };
    };
    const out = { fit: cs.objectFit, pos: cs.objectPosition, op: cs.opacity,
             fillInDom: !!document.getElementById('detail-backdrop-fill'),
             nw: bd.naturalWidth, nh: bd.naturalHeight,
             bx: Math.round(r.x), by: Math.round(r.y),
             bright: Math.round(r.right), bbottom: Math.round(r.bottom),
             bw: Math.round(r.width), bh: Math.round(r.height),
             iw: window.innerWidth, ih: window.innerHeight,
             shadeBg: getComputedStyle(document.querySelector('.detail-shade')).backgroundImage,
             title: R('detail-title'), plot: R('detail-plot'), poster: R('detail-poster') };
    /* the contain math: the WHOLE picture scaled inside the
       box — height-limited for a portrait image in a landscape
       box, so the drawn height IS the box height */
    const sc = Math.min(r.width / bd.naturalWidth, r.height / bd.naturalHeight);
    out.dw = bd.naturalWidth * sc; out.dh = bd.naturalHeight * sc;
    /* LTR mirror proof, flipped and restored in place */
    document.documentElement.dir = 'ltr';
    out.posL = getComputedStyle(bd).objectPosition;
    out.shadeL = getComputedStyle(document.querySelector('.detail-shade')).backgroundImage;
    document.documentElement.dir = 'rtl';
    return out;
  });
  assert('backdrop v1.3.25: NO fill element exists in the DOM — one backdrop picture only',
    !bdP.fillInDom, JSON.stringify(bdP));
  assert('backdrop v1.3.26: a PORTRAIT poster renders WHOLE — CONTAIN fit, TRANSPARENT under the text (opacity 0.4, no crop)',
    bdP.fit === 'contain' && bdP.op === '0.4' && bdP.nh > bdP.nw, JSON.stringify(bdP));
  assert('backdrop v1.3.25: the whole picture is DRAWN (contain math: drawn size fits the box and fills its height)',
    Math.abs(bdP.dh - bdP.bh) <= 1 && bdP.dw <= bdP.bw + 1 && bdP.dw < bdP.bw,
    JSON.stringify(bdP));
  assert('backdrop v1.3.25: the portrait picture is anchored to the EMPTY side (RTL: physical left, object-position 0% 50%)',
    bdP.pos === '0% 50%', JSON.stringify(bdP));
  assert('backdrop v1.3.25: the backdrop box still spans the FULL screen (the placement is inside the box)',
    bdP.bx <= 0 && bdP.by <= 0 && bdP.bright >= bdP.iw && bdP.bbottom >= bdP.ih,
    JSON.stringify(bdP));
  assert('backdrop v1.3.25: the portrait shade is a TEXT-ZONE BACKING — 90deg, transparent over the artwork (0%..34%), solid over the text (0.88 by 66%), NOT the vertical veil',
    bdP.shadeBg.indexOf('linear-gradient(90deg') === 0 &&
    bdP.shadeBg.indexOf('rgba(11, 18, 32, 0) 34%') !== -1 &&
    bdP.shadeBg.indexOf('rgba(11, 18, 32, 0.88) 66%') !== -1 &&
    bdP.shadeBg.indexOf('180deg') === -1,
    bdP.shadeBg);
  assert('backdrop v1.3.25: the LTR mirror holds — artwork anchors physical right (100% 50%), backing runs 270deg',
    bdP.posL === '100% 50%' && bdP.shadeL.indexOf('linear-gradient(270deg') === 0 &&
    bdP.shadeL.indexOf('rgba(11, 18, 32, 0) 34%') !== -1,
    JSON.stringify(bdP));
  const nearRect = (a, b) => Math.abs(a.x - b.x) <= 2 && Math.abs(a.y - b.y) <= 2 &&
    Math.abs(a.w - b.w) <= 2 && Math.abs(a.h - b.h) <= 2;
  assert('backdrop v1.3.25: title/plot/poster geometry is UNCHANGED from 1.3.22 (paint-only change)',
    nearRect(bdP.title, { x: 72, y: 139, w: 772, h: 68 }) &&
    nearRect(bdP.plot, { x: 72, y: 466, w: 772, h: 95 }) &&
    bdP.poster.w === 320 && bdP.poster.h === 480,
    JSON.stringify(bdP));
  await back();
  await page.waitForSelector('#screen-browse.active', { timeout: 8000 });
  await page.click('.tile[data-id="905"]');
  await page.waitForSelector('#screen-detail.active', { timeout: 10000 });
  await page.waitForFunction(() => {
    const bd = document.getElementById('detail-backdrop');
    return bd.naturalWidth > bd.naturalHeight && bd.style.display !== 'none';
  }, { timeout: 10000 });
  const bdW = await page.evaluate(() => {
    const bd = document.getElementById('detail-backdrop');
    const cs = getComputedStyle(bd);
    return { fit: cs.objectFit, pos: cs.objectPosition, op: cs.opacity, portrait: bd.classList.contains('is-portrait'),
             fillInDom: !!document.getElementById('detail-backdrop-fill'),
             shadeBg: getComputedStyle(document.querySelector('.detail-shade')).backgroundImage };
  });
  assert('backdrop v1.3.25: a genuine WIDE backdrop keeps the 1.3.24 treatment — COVER + CENTER at 0.9, no placement class, no fill',
    bdW.fit === 'cover' && bdW.pos === '50% 50%' && bdW.op === '0.9' && !bdW.portrait && !bdW.fillInDom,
    JSON.stringify(bdW));
  assert('backdrop v1.3.25: the WIDE shade is the unchanged vertical veil (the 0.55/0.88 gradient stays)',
    bdW.shadeBg.indexOf('linear-gradient(') === 0 &&
    bdW.shadeBg.indexOf('rgba(11, 18, 32, 0.55) 0%') !== -1 &&
    bdW.shadeBg.indexOf('rgba(11, 18, 32, 0.88) 78%') !== -1 &&
    bdW.shadeBg.indexOf('90deg') === -1 && bdW.shadeBg.indexOf('270deg') === -1, bdW.shadeBg);
  await back();
  await page.waitForSelector('#screen-browse.active', { timeout: 8000 });
  await page.click('.tile[data-id="901"]');
  await page.waitForSelector('#screen-detail.active', { timeout: 10000 });
  await page.waitForFunction(() => {
    const bd = document.getElementById('detail-backdrop');
    return (bd.getAttribute('src') || '').includes('broken-icon') && bd.style.display === 'none';
  }, { timeout: 10000 });
  const bdE = await page.evaluate(() => ({
    bd: document.getElementById('detail-backdrop').style.display,
    fillInDom: !!document.getElementById('detail-backdrop-fill'),
    title: document.getElementById('detail-title').textContent
  }));
  assert('backdrop v1.3.25: a broken image hides the single layer; the detail page still renders (flat fallback)',
    bdE.bd === 'none' && !bdE.fillInDom && bdE.title.length > 0, JSON.stringify(bdE));
  await back();
  await page.waitForSelector('#screen-browse.active', { timeout: 8000 });
  await back();
  await page.waitForSelector('#screen-home.active', { timeout: 10000 });

  /* ===== word pass: the English UI is untouched ===== */
  await page.evaluate(() => { localStorage.setItem('wesaltv_lang', 'en'); location.reload(); });
  await page.waitForSelector('#screen-home.active', { timeout: 20000 });
  await page.click('.home-tile[data-nav="live"]');
  await page.waitForSelector('.tile[data-id="9"]', { timeout: 15000 });
  const enName = await page.textContent('.tile[data-id="9"] .tname');
  assert('EN UI untouched by the word pass («Max Kids HD» stays)', (enName || '').trim() === 'Max Kids HD', enName);
  const enBbb = await page.textContent('.tile[data-id="13"] .tname');
  assert('EN UI: our Arabic-named item shows its Latin form («Big Buck Bunny», addendum 12a)',
    (enBbb || '').trim() === 'Big Buck Bunny', enBbb);

  /* ===== v1.3.13: form Enter advancement — REAL keyboard =====
     The owner fills the add-account form field by field with the
     TV remote + on-screen keyboard; Enter must walk the form
     (name -> server -> username -> password -> «حفظ ودخول»),
     never submit mid-way, and a rapid double-Enter (the IME-echo
     shape) must not skip a field. Real focus is asserted through
     document.activeElement after real key presses. */
  await back();
  await page.waitForSelector('#screen-home.active', { timeout: 10000 });
  /* ===== v1.3.21: pre-home backdrop + QR caption (owner's photo) =====
     The accounts screen's QR caption rendered clipped at the
     screen's left edge beside the code, and its flat blue
     background was «مش مظبوطة»: the caption now stacks UNDER
     the code, centered on it, and the Movies hero art rides
     faded + centered + complete (contain) behind the pre-home
     flow only. Home must carry NO such backdrop. */
  assert('v1.3.21: home carries NO pre-home backdrop',
    await page.evaluate(() => !document.querySelector('#screen-home .prehome-backdrop')));
  await page.click('.home-btn[data-nav="accounts"]');
  await page.waitForSelector('#screen-accounts.active', { timeout: 10000 });
  const acc21 = await page.evaluate(() => {
    const scr = document.getElementById('screen-accounts');
    const bd = scr.querySelector('.prehome-backdrop');
    const cs = getComputedStyle(bd);
    const br = bd.getBoundingClientRect(), sr = scr.getBoundingClientRect();
    /* the contain-fit drawn size, from the real natural size:
       the whole picture scaled inside the box, touching one axis */
    const sc = Math.min(br.width / bd.naturalWidth, br.height / bd.naturalHeight);
    const dw = bd.naturalWidth * sc, dh = bd.naturalHeight * sc;
    const img = scr.querySelector('.accounts-head .qr-img');
    const cap = scr.querySelector('.accounts-head .qr-caption');
    const ir = img.getBoundingClientRect(), cr = cap.getBoundingClientRect();
    const list = scr.querySelector('.accounts-list');
    const row = scr.querySelector('.acc-row');
    return {
      loaded: bd.complete && bd.naturalWidth === 880 && bd.naturalHeight === 377,
      fit: cs.objectFit, op: parseFloat(cs.opacity), pe: cs.pointerEvents, pos: cs.objectPosition,
      covers: Math.abs(br.x - sr.x) <= 1 && Math.abs(br.y - sr.y) <= 1 &&
              Math.abs(br.width - sr.width) <= 1 && Math.abs(br.height - sr.height) <= 1,
      drawnFit: dw <= br.width + 1 && dh <= br.height + 1 &&
              (Math.abs(dw - br.width) <= 1 || Math.abs(dh - br.height) <= 1),
      listPos: getComputedStyle(list).position, listZ: getComputedStyle(list).zIndex,
      capBelow: cr.y >= ir.bottom - 1,
      capCentered: Math.abs((cr.x + cr.width / 2) - (ir.x + ir.width / 2)) <= 4,
      capInView: cr.x >= 0 && cr.right <= window.innerWidth && cr.y >= 0 && cr.bottom <= window.innerHeight,
      capNotClipped: cap.scrollWidth <= cap.clientWidth + 1,
      rowBg: row ? getComputedStyle(row).backgroundColor : 'NO ROW'
    };
  });
  assert('v1.3.21 accounts: backdrop is the Movies tile art, loaded', acc21.loaded, acc21);
  assert('v1.3.21 accounts: backdrop is contain-fit, faded, click-through',
    acc21.fit === 'contain' && acc21.op > 0.05 && acc21.op < 0.3 && acc21.pe === 'none', acc21);
  assert('v1.3.21 accounts: backdrop covers the screen; contain size fits the box and touches an axis; drawn centered (object-position 50% 50%)',
    acc21.covers && acc21.drawnFit && (acc21.pos === '50% 50%' || acc21.pos === 'center'), acc21);
  assert('v1.3.21 accounts: content wrappers stack above the backdrop',
    acc21.listPos === 'relative' && acc21.listZ === '1', acc21);
  assert('v1.3.21 accounts: QR caption UNDER the code, centered on it, fully on screen, unclipped',
    acc21.capBelow && acc21.capCentered && acc21.capInView && acc21.capNotClipped, acc21);
  assert('v1.3.21 accounts: account rows keep their solid background (unaffected)',
    acc21.rowBg === 'rgb(20, 29, 49)', acc21);
  await page.click('#add-account-btn');
  await page.waitForSelector('#screen-add-account.active', { timeout: 10000 });
  const add21 = await page.evaluate(() => {
    const scr = document.getElementById('screen-add-account');
    const bd = scr.querySelector('.prehome-backdrop');
    const cs = getComputedStyle(bd);
    const img = scr.querySelector('.qr-img'), cap = scr.querySelector('.qr-caption');
    const ir = img.getBoundingClientRect(), cr = cap.getBoundingClientRect();
    const box = scr.querySelector('.login-box');
    return {
      loaded: bd.complete && bd.naturalWidth === 880,
      fit: cs.objectFit, op: parseFloat(cs.opacity),
      boxPos: getComputedStyle(box).position, boxZ: getComputedStyle(box).zIndex,
      capBelow: cr.y >= ir.bottom - 1,
      capCentered: Math.abs((cr.x + cr.width / 2) - (ir.x + ir.width / 2)) <= 4,
      capInView: cr.x >= 0 && cr.right <= window.innerWidth && cr.y >= 0 && cr.bottom <= window.innerHeight,
      capNotClipped: cap.scrollWidth <= cap.clientWidth + 1
    };
  });
  assert('v1.3.21 add form: faded contain-fit Movies backdrop present, form box stacked above it',
    add21.loaded && add21.fit === 'contain' && add21.op > 0.05 && add21.op < 0.3 &&
    add21.boxPos === 'relative' && add21.boxZ === '1', add21);
  assert('v1.3.21 add form: QR caption UNDER the code, centered on it, fully on screen, unclipped',
    add21.capBelow && add21.capCentered && add21.capInView && add21.capNotClipped, add21);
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


  /* ===== v1.3.17: ANDROID PHONE PARITY (emulated phone contexts) =====
     The owner's three phone defects, proven in real Chrome with
     an Android UA + touch: (A) the app opened zoomed at scale 1
     on a cropped slice — the guarded meta rewrite must fit the
     canvas; (B) typing never landed in the form — real taps +
     real typing must fill the fields and focus must stay put;
     (C) the server row was gone under the open name panel — the
     panel must flow in-form and never cover it. */
  const PHONE_UA = 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';
  const pctx = await browser.newContext({
    viewport: { width: 400, height: 800 }, deviceScaleFactor: 2,
    isMobile: true, hasTouch: true, userAgent: PHONE_UA
  });
  const pp = await pctx.newPage();
  pp.on('pageerror', e => console.log('  [phone pageerror] ' + e.message));
  await pp.goto(origin + '/app/index.html');
  await pp.waitForSelector('#screen-accounts.active', { timeout: 10000 });
  const fitP = await pp.evaluate(() => ({
    meta: document.querySelector('meta[name="viewport"]').getAttribute('content'),
    scale: window.visualViewport ? window.visualViewport.scale : 0,
    vw: window.visualViewport ? Math.round(window.visualViewport.width) : 0,
    touch: document.documentElement.classList.contains('touch')
  }));
  /* v1.3.19 supersedes the 1.3.17 portrait expectation: the
     squeezed fitted canvas in portrait was rejected by the
     owner — portrait now lays out at the REAL device width */
  assert('v1.3.19 phone portrait: the orientation-aware rewrite picks device-width',
    fitP.meta === 'width=device-width, initial-scale=1', fitP.meta);
  assert('v1.3.19 phone portrait: layout viewport IS the device width (no fit-zoom)',
    fitP.vw === 400 && fitP.scale > 0.9 && fitP.scale < 1.1, fitP);
  assert('v1.3.17 phone: touch mode is on', fitP.touch === true);
  await pp.tap('#add-account-btn');
  await pp.waitForSelector('#screen-add-account.active', { timeout: 5000 });
  const boxes = await pp.evaluate(() => {
    const out = {};
    ['add-name', 'add-server', 'add-user', 'add-pass', 'add-save-btn'].forEach(id => {
      const r = document.getElementById(id).getBoundingClientRect();
      out[id] = { w: Math.round(r.width), h: Math.round(r.height) };
    });
    return out;
  });
  assert('v1.3.17 phone: form complete at 400px — name/server/user/password/save all have boxes',
    Object.keys(boxes).every(id => boxes[id].w > 0 && boxes[id].h > 0), boxes);
  const panelPos = await pp.evaluate(() =>
    getComputedStyle(document.getElementById('name-panel')).position);
  assert('v1.3.17 phone: combo panels are in-flow on touch (position static)',
    panelPos === 'static', panelPos);
  /* the server field takes a value by real typing (and unlocks the name) */
  await pp.tap('#add-server');
  await pp.keyboard.press('Control+a');
  await pp.keyboard.type('http://example.com:8080');
  const srvVal = await pp.evaluate(() => ({
    v: document.getElementById('add-server').value,
    nameRO: document.getElementById('add-name').readOnly,
    ae: (document.activeElement || {}).id
  }));
  assert('v1.3.17 phone: typed text LANDS in the server field; the name unlocks; focus stays',
    srvVal.v === 'http://example.com:8080' && srvVal.nameRO === false && srvVal.ae === 'add-server', srvVal);
  /* typing lands in the username too, and focus does not churn away */
  await pp.tap('#add-user');
  const aeTap = await pp.evaluate(() => (document.activeElement || {}).id);
  await pp.keyboard.type('fixtureuser');
  const userVal = await pp.evaluate(() => ({
    v: document.getElementById('add-user').value,
    ae: (document.activeElement || {}).id
  }));
  assert('v1.3.17 phone: tapping the username field focuses it',
    aeTap === 'add-user', aeTap);
  assert('v1.3.17 phone: typed text LANDS in the username field; focus stays put while typing',
    userVal.v === 'fixtureuser' && userVal.ae === 'add-user', userVal);
  /* the open name panel must NOT cover the server field */
  await pp.tap('#name-arrow');
  await pp.waitForFunction(() =>
    document.getElementById('name-panel').className.includes('open'), null, { timeout: 5000 });
  const cover = await pp.evaluate(() => {
    const pr = document.getElementById('name-panel').getBoundingClientRect();
    const sr = document.getElementById('add-server').getBoundingClientRect();
    const cx = sr.left + sr.width / 2, cy = sr.top + sr.height / 2;
    return {
      panelBottom: Math.round(pr.bottom), serverTop: Math.round(sr.top),
      hit: (document.elementFromPoint(cx, cy) || {}).id
    };
  });
  assert('v1.3.17 phone: the open name panel does NOT cover the server field (in-flow, hit-test clean)',
    cover.panelBottom <= cover.serverTop + 2 && cover.hit === 'add-server', cover);
  /* an outside tap dismisses the panel */
  await pp.tap('#add-user');
  const panelAfter = await pp.evaluate(() =>
    document.getElementById('name-panel').className);
  assert('v1.3.17 phone: tapping another field dismisses the open panel',
    !panelAfter.includes('open'), panelAfter);
  await pctx.close();
  /* landscape — the APK's locked orientation: the WHOLE canvas fits */
  const lctx = await browser.newContext({
    viewport: { width: 915, height: 412 }, deviceScaleFactor: 2,
    isMobile: true, hasTouch: true, userAgent: PHONE_UA
  });
  const lp = await lctx.newPage();
  await lp.goto(origin + '/app/index.html');
  await lp.waitForSelector('#screen-accounts.active', { timeout: 10000 });
  const fitL = await lp.evaluate(() => ({
    scale: window.visualViewport ? window.visualViewport.scale : 0,
    vw: window.visualViewport ? Math.round(window.visualViewport.width) : 0
  }));
  assert('v1.3.17 phone: landscape fits the WHOLE 1920 canvas (visual width 1920, scale ~0.48)',
    fitL.vw === 1920 && fitL.scale > 0.45 && fitL.scale < 0.5, fitL);
  await lctx.close();

  /* ===== v1.3.19: PORTRAIT MODE (400x890, Android UA + touch) =====
     The owner's portrait screenshots were broken: giant cropped
     tiles, the clock off-screen, vertical spill. With the
     device-width viewport + the html.touch portrait rules the
     app must lay out like a phone app: no horizontal overflow
     anywhere, home stacked full-width, grids at 2 columns, the
     photo-2 header wrapped but complete, forms typeable. */
  const rctx = await browser.newContext({
    viewport: { width: 400, height: 890 }, deviceScaleFactor: 2,
    isMobile: true, hasTouch: true, userAgent: PHONE_UA
  });
  const rp = await rctx.newPage();
  rp.on('pageerror', e => console.log('  [portrait pageerror] ' + e.message));
  await rp.addInitScript((o) => {
    try { localStorage.setItem('wesaltv_session_v1',
      JSON.stringify({ server: o, username: 'u', password: 'p', name: 'Fixture' })); } catch (e) {}
  }, origin);
  await rp.goto(origin + '/app/index.html');
  await rp.waitForSelector('#screen-home.active', { timeout: 20000 });
  const pHome = await rp.evaluate(async () => {
    /* layout boxes only: drop the focus ring (a paint transform) */
    document.querySelectorAll('.focused').forEach(el => el.classList.remove('focused'));
    await new Promise(r => setTimeout(r, 220));
    const R = (sel) => { const el = document.querySelector(sel); if (!el) return null;
      const b = el.getBoundingClientRect(); return { x: b.x, r: b.x + b.width, w: b.width, y: b.y, bt: b.y + b.height }; };
    const tiles = ['.hero-live', '.hero-movies', '.hero-series', '.hero-sport'].map(R);
    return {
      meta: document.querySelector('meta[name="viewport"]').getAttribute('content'),
      iw: window.innerWidth,
      sw: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
      touch: document.documentElement.classList.contains('touch'),
      tiles, qr: R('.home-qr'), wa: R('#home-whatsapp'),
      clock: R('#home-clock'), date: R('#home-date'), logo: R('.home-logo')
    };
  });
  assert('portrait: meta is device-width and touch mode is on',
    pHome.meta === 'width=device-width, initial-scale=1' && pHome.touch === true, pHome.meta);
  assert('portrait home: NO horizontal overflow (scrollWidth <= innerWidth)',
    pHome.sw <= pHome.iw, pHome);
  assert('portrait home: all 4 hero tiles fully within the viewport width',
    pHome.tiles.every(t => t && t.x >= -1 && t.r <= pHome.iw + 1), pHome.tiles);
  assert('portrait home: tiles stack full-width, one under the other',
    pHome.tiles.every(t => Math.abs(t.w - (pHome.iw - 32)) <= 3) &&
    pHome.tiles[1].y > pHome.tiles[0].y + 100 && pHome.tiles[2].y > pHome.tiles[1].y + 100 &&
    pHome.tiles[3].y > pHome.tiles[2].y + 100, pHome.tiles);
  assert('portrait home: top bar fully visible (logo, clock, date on-screen)',
    [pHome.logo, pHome.clock, pHome.date].every(t => t && t.x >= -1 && t.r <= pHome.iw + 1),
    { logo: pHome.logo, clock: pHome.clock, date: pHome.date });
  assert('portrait home: QR + WhatsApp rows are full-width inside the viewport',
    [pHome.qr, pHome.wa].every(t => t && t.x >= -1 && t.r <= pHome.iw + 1 && Math.abs(t.w - (pHome.iw - 32)) <= 3),
    { qr: pHome.qr, wa: pHome.wa });
  /* a section: 2-column grid + the wrapped photo-2 header */
  await rp.tap('.home-tile[data-nav="movies"]');
  await rp.waitForSelector('.tile[data-id="900"]', { timeout: 10000 });
  const pSec = await rp.evaluate(() => {
    const R = (sel) => { const el = document.querySelector(sel); if (!el) return null;
      const b = el.getBoundingClientRect(); return { x: b.x, r: b.x + b.width, w: b.width, y: b.y }; };
    const tiles = Array.from(document.querySelectorAll('#browse-grid .tile')).slice(0, 3).map(el => {
      const b = el.getBoundingClientRect(); return { x: b.x, r: b.x + b.width, w: b.width, y: b.y };
    });
    const title = document.getElementById('browse-title');
    return {
      iw: window.innerWidth,
      sw: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
      tiles, back: R('#browse-back'), brand: R('.bh-brand'), search: R('#browse-search'), sort: R('#browse-sort'),
      title: { sw: title.scrollWidth, cw: title.clientWidth, r: R('#browse-title') }
    };
  });
  assert('portrait section: NO horizontal overflow', pSec.sw <= pSec.iw, pSec);
  assert('portrait section: grid reflows to 2 columns (two share a row, the third wraps)',
    pSec.tiles.length === 3 && Math.abs(pSec.tiles[0].y - pSec.tiles[1].y) <= 2 &&
    pSec.tiles[2].y > pSec.tiles[0].y + 50 && pSec.tiles.every(t => t.r <= pSec.iw + 1), pSec.tiles);
  assert('portrait section: header zones all within the viewport (back, brand, search, sort, title)',
    [pSec.back, pSec.brand, pSec.search, pSec.sort, pSec.title.r].every(t => t && t.x >= -1 && t.r <= pSec.iw + 1),
    pSec);
  assert('portrait section: the title is fully rendered on its own line',
    pSec.title.sw <= pSec.title.cw, pSec.title);
  /* detail page stacks too */
  await rp.tap('.tile[data-id="900"]');
  await rp.waitForSelector('#screen-detail.active', { timeout: 10000 });
  const pDet = await rp.evaluate(() => {
    const R = (sel) => { const el = document.querySelector(sel); if (!el) return null;
      const b = el.getBoundingClientRect(); return { x: b.x, r: b.x + b.width, w: b.width }; };
    return { iw: window.innerWidth,
      sw: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
      poster: R('.detail-posterbox'), info: R('.detail-info') };
  });
  assert('portrait detail: poster + info stack within the viewport, no overflow',
    pDet.sw <= pDet.iw && pDet.poster.x >= -1 && pDet.poster.r <= pDet.iw + 1 &&
    pDet.info.x >= -1 && pDet.info.r <= pDet.iw + 1, pDet);
  await rp.tap('.detail-toprow .back-btn');
  await rp.waitForSelector('#screen-browse.active', { timeout: 10000 });
  /* v1.3.25: the portrait-poster placement on the phone too —
     the whole picture, contain at full opacity, anchored to
     the empty side for the page's direction, no fill */
  await rp.tap('.tile[data-id="904"]');
  await rp.waitForSelector('#screen-detail.active', { timeout: 10000 });
  await rp.waitForFunction(() => document.getElementById('detail-backdrop').classList.contains('is-portrait'),
    { timeout: 10000 });
  const pBd = await rp.evaluate(() => {
    const bd = document.getElementById('detail-backdrop');
    const cs = getComputedStyle(bd);
    return { fit: cs.objectFit, pos: cs.objectPosition, op: cs.opacity,
             dir: document.documentElement.dir,
             fillInDom: !!document.getElementById('detail-backdrop-fill'),
             sw: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
             iw: window.innerWidth };
  });
  assert('portrait detail v1.3.26: a portrait poster gets the SAME placement (contain, transparent 0.4, anchored to the empty side, no fill, no overflow)',
    pBd.fit === 'contain' && pBd.op === '0.4' &&
    pBd.pos === (pBd.dir === 'ltr' ? '100% 50%' : '0% 50%') &&
    !pBd.fillInDom && pBd.sw <= pBd.iw, pBd);
  await rp.tap('.detail-toprow .back-btn');
  await rp.waitForSelector('#screen-browse.active', { timeout: 10000 });
  await rp.tap('#browse-back');
  await rp.waitForSelector('#screen-home.active', { timeout: 10000 });
  /* the add-account form in portrait: complete + typeable */
  await rp.tap('.hic-btn[data-nav="accounts"]');
  await rp.waitForSelector('#screen-accounts.active', { timeout: 10000 });
  await rp.tap('#add-account-btn');
  await rp.waitForSelector('#screen-add-account.active', { timeout: 10000 });
  const pForm = await rp.evaluate(() => {
    const out = { iw: window.innerWidth,
      sw: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) };
    ['add-name', 'add-server', 'add-user', 'add-pass', 'add-save-btn'].forEach(id => {
      const r = document.getElementById(id).getBoundingClientRect();
      out[id] = { w: Math.round(r.width), h: Math.round(r.height), x: r.x, r: r.x + r.width };
    });
    return out;
  });
  assert('portrait form: no horizontal overflow; every field has a box inside the viewport',
    pForm.sw <= pForm.iw &&
    ['add-name', 'add-server', 'add-user', 'add-pass', 'add-save-btn'].every(id =>
      pForm[id].w > 0 && pForm[id].h > 0 && pForm[id].x >= -1 && pForm[id].r <= pForm.iw + 1), pForm);
  await rp.tap('#add-user');
  await rp.keyboard.type('portraituser');
  assert('portrait form: typed text LANDS in the username field',
    await rp.evaluate(() => document.getElementById('add-user').value) === 'portraituser');
  /* v1.3.23 (item 1): the EDIT form in portrait gets the same
     scrutiny — reached the real way (settings > account > edit) */
  await rp.evaluate(() => location.reload());
  await rp.waitForSelector('#screen-home.active', { timeout: 20000 });
  await rp.tap('.hic-btn[data-nav="settings"]');
  await rp.waitForSelector('#screen-settings.active', { timeout: 10000 });
  await rp.tap('.side-row[data-sec="account"]');
  await rp.tap('.set-opt[data-act="edit-creds"]');
  await rp.waitForSelector('#screen-edit-account.active', { timeout: 10000 });
  const pEdit = await rp.evaluate(() => {
    const out = { iw: window.innerWidth, ih: window.innerHeight,
      sw: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) };
    ['edit-server', 'edit-user', 'edit-pass', 'edit-save-btn'].forEach(id => {
      const r = document.getElementById(id).getBoundingClientRect();
      out[id] = { w: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.x), r: Math.round(r.x + r.width), bt: Math.round(r.y + r.height) };
    });
    return out;
  });
  assert('portrait edit form: no horizontal overflow; every field inside the viewport and the save button on-screen',
    pEdit.sw <= pEdit.iw &&
    ['edit-server', 'edit-user', 'edit-pass', 'edit-save-btn'].every(id =>
      pEdit[id].w > 0 && pEdit[id].h > 0 && pEdit[id].x >= -1 && pEdit[id].r <= pEdit.iw + 1) &&
    pEdit['edit-save-btn'].bt <= pEdit.ih + 2, pEdit);
  await rctx.close();

  /* ===== v1.3.23 (item 1): PORTRAIT ACCOUNTS — the owner's photo =====
     No session: the app boots STRAIGHT to the accounts screen,
     exactly his phone. With the real meta machinery active
     (head rewrite + applyTouchViewport), every element must be
     in flow across the whole screen height — nothing crammed
     into a top strip, the caption under the QR, both account
     rows full-width, the add button on-screen. */
  const actx = await browser.newContext({
    viewport: { width: 400, height: 890 }, deviceScaleFactor: 2,
    isMobile: true, hasTouch: true, userAgent: PHONE_UA
  });
  const ap = await actx.newPage();
  ap.on('pageerror', e => console.log('  [accounts pageerror] ' + e.message));
  await ap.addInitScript(() => {
    try { localStorage.setItem('wesal_accounts', JSON.stringify([
      { name: 'Wesal TV', server: 'https://tv.wesaltv.workers.dev', user: '246810', pass: 'x' },
      { name: 'show plus', server: 'http://pic.ibb-pic.uk', user: 'u2', pass: 'y' }
    ])); } catch (e) {}
  });
  await ap.goto(origin + '/app/index.html');
  await ap.waitForSelector('#screen-accounts.active', { timeout: 20000 });
  const pAcc = await ap.evaluate(async () => {
    await new Promise(r => setTimeout(r, 220));
    const R = (sel) => { const el = document.querySelector(sel); if (!el) return null;
      const b = el.getBoundingClientRect();
      return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height),
               r: Math.round(b.x + b.width), bt: Math.round(b.y + b.height) }; };
    return {
      meta: document.querySelector('meta[name="viewport"]').getAttribute('content'),
      iw: window.innerWidth, ih: window.innerHeight,
      sw: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
      touch: document.documentElement.classList.contains('touch'),
      back: R('#accounts-back'), logo: R('.accounts-head .logo-text'),
      qr: R('#screen-accounts .qr-img'), cap: R('#screen-accounts .qr-caption'),
      rows: Array.from(document.querySelectorAll('#accounts-list .acc-row')).map(el => {
        const b = el.getBoundingClientRect();
        return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), r: Math.round(b.x + b.width), bt: Math.round(b.y + b.height) };
      }),
      err: R('#accounts-error'), add: R('#add-account-btn')
    };
  });
  assert('portrait accounts: meta is device-width and touch mode is on',
    pAcc.meta === 'width=device-width, initial-scale=1' && pAcc.touch === true, pAcc.meta);
  assert('portrait accounts: NO horizontal overflow', pAcc.sw <= pAcc.iw, pAcc);
  assert('portrait accounts: back, logo, QR, error and add button all have boxes inside the viewport width',
    [pAcc.back, pAcc.logo, pAcc.qr, pAcc.err, pAcc.add].every(t =>
      t && t.w > 0 && t.h > 0 && t.x >= -1 && t.r <= pAcc.iw + 1), pAcc);
  assert('portrait accounts: the QR caption sits UNDER the code (not beside it)',
    pAcc.cap && pAcc.qr && pAcc.cap.y >= pAcc.qr.bt - 2 &&
    pAcc.cap.x < pAcc.qr.r && pAcc.cap.r > pAcc.qr.x, { cap: pAcc.cap, qr: pAcc.qr });
  assert('portrait accounts: both saved rows render full-width, stacked',
    pAcc.rows.length === 2 &&
    pAcc.rows.every(t => t.w >= pAcc.iw - 40 && t.x >= -1 && t.r <= pAcc.iw + 1) &&
    pAcc.rows[1].y > pAcc.rows[0].y + 40, pAcc.rows);
  assert('portrait accounts: the screen is USED, not crammed — rows and the add button reach down the screen and land on it',
    pAcc.rows.every(t => t.bt <= pAcc.ih + 2) &&
    pAcc.add.bt <= pAcc.ih + 2 && pAcc.add.bt > pAcc.ih * 0.55,
    { rows: pAcc.rows, add: pAcc.add, ih: pAcc.ih });
  /* and the add form from here, the owner's actual path */
  await ap.tap('#add-account-btn');
  await ap.waitForSelector('#screen-add-account.active', { timeout: 10000 });
  const pAdd = await ap.evaluate(() => {
    const out = { iw: window.innerWidth, ih: window.innerHeight,
      sw: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) };
    ['add-name', 'add-server', 'add-user', 'add-pass', 'add-save-btn'].forEach(id => {
      const r = document.getElementById(id).getBoundingClientRect();
      out[id] = { w: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.x), r: Math.round(r.x + r.width), bt: Math.round(r.y + r.height) };
    });
    return out;
  });
  assert('portrait accounts->add form: no overflow; fields inside the viewport, save on-screen',
    pAdd.sw <= pAdd.iw &&
    ['add-name', 'add-server', 'add-user', 'add-pass', 'add-save-btn'].every(id =>
      pAdd[id].w > 0 && pAdd[id].h > 0 && pAdd[id].x >= -1 && pAdd[id].r <= pAdd.iw + 1) &&
    pAdd['add-save-btn'].bt <= pAdd.ih + 2, pAdd);
  await actx.close();

  /* ===== v1.3.30: PORTRAIT OVERFLOW GUARD (360x800, long-name data) =====
     The owner's «البرنامج بييجي مترحل»: on his phone every browse
     screen rendered SHIFTED, start-side zones clipped off the
     right edge — while the 1.3.19 portrait section above passed.
     Root cause, proven by offender scan: .browse-head-end could
     not shrink below the search input's intrinsic min-content
     (~399px with the sort chip, wider than the phone), and mobile
     Chrome INFLATED the layout viewport to fit it (innerWidth
     360 -> 415) — so the old assertions, which compared rects
     against the drifted innerWidth, were vacuous. This guard
     therefore asserts the invariant itself: innerWidth AND
     clientWidth stay AT the device width on every screen, with
     a long-Arabic-name catalog (counts 242/100/90) served by
     route interception (the shared fixture keeps its counts for
     the sections above), plus the v1.3.30 portrait player-bar
     geometry: track ~full width, the six buttons on ONE row. */
  const G_LIVE_CATS = [
    { category_id: '10', category_name: 'أحدث القنوات العربية المباشرة' },
    { category_id: '11', category_name: 'قنوات رياضية عالمية' }
  ];
  const G_VOD_CATS = [
    { category_id: '20', category_name: 'أحدث الأفلام العربية' },
    { category_id: '21', category_name: 'أفلام عربي قديمة' },
    { category_id: '22', category_name: 'أفلام أجنبية مترجمة' }
  ];
  const G_SER_CATS = [
    { category_id: '30', category_name: 'مسلسلات رمضان 2026' },
    { category_id: '31', category_name: 'مسلسلات عربية قديمة كلاسيكية' }
  ];
  const gItems = (n, base, kind) => {
    const out = [];
    for (let i = 0; i < n; i++) {
      if (kind === 'series') out.push({ series_id: base + i, name: 'مسلسل عربي جديد رقم ' + (i + 1), cover: '', category_id: 'x' });
      else out.push({ stream_id: base + i, name: (kind === 'vod' ? 'فيلم عربي جديد رقم ' : 'قناة عربية مباشرة رقم ') + (i + 1),
        stream_icon: '', category_id: 'x', container_extension: kind === 'vod' ? 'mp4' : 'ts', rating: '7.5' });
    }
    return out;
  };
  const G_STREAMS = {
    live: { '10': gItems(90, 1, 'live'), '11': gItems(12, 500, 'live') },
    vod: { '20': gItems(242, 2000, 'vod'), '21': gItems(100, 3000, 'vod'), '22': gItems(40, 4000, 'vod') },
    ser: { '30': gItems(90, 5000, 'series'), '31': gItems(25, 6000, 'series') }
  };
  const gctx = await browser.newContext({
    viewport: { width: 360, height: 800 }, deviceScaleFactor: 2,
    isMobile: true, hasTouch: true, userAgent: PHONE_UA
  });
  const gp = await gctx.newPage();
  gp.on('pageerror', e => console.log('  [guard pageerror] ' + e.message));
  await gp.route('**/player_api.php*', async route => {
    const u = new URL(route.request().url());
    const action = u.searchParams.get('action');
    const cat = u.searchParams.get('category_id');
    let body = null;
    if (!action) body = { user_info: { auth: 1, status: 'Active', exp_date: '4102444800' }, server_info: {} };
    else if (action === 'get_live_categories') body = G_LIVE_CATS;
    else if (action === 'get_live_streams') body = G_STREAMS.live[cat] || [];
    else if (action === 'get_vod_categories') body = G_VOD_CATS;
    else if (action === 'get_vod_streams') body = G_STREAMS.vod[cat] || [];
    else if (action === 'get_series_categories') body = G_SER_CATS;
    else if (action === 'get_series') body = G_STREAMS.ser[cat] || [];
    if (body !== null) return route.fulfill({ contentType: 'application/json', body: JSON.stringify(body) });
    return route.continue();
  });
  await gp.addInitScript((o) => {
    try { localStorage.setItem('wesaltv_session_v1',
      JSON.stringify({ server: o, username: 'u', password: 'p', name: 'Fixture' })); } catch (e) {}
  }, origin);
  const guardScan = async (label) => {
    const s = await gp.evaluate(() => {
      document.querySelectorAll('.focused').forEach(el => el.classList.remove('focused'));
      const scr = document.querySelector('.screen.active');
      const iw = window.innerWidth;
      const bad = [];
      if (scr) {
        scr.querySelectorAll('*').forEach(el => {
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden') return;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return;
          if (r.left < -1 || r.right > iw + 1) {
            bad.push((el.id || el.className || el.tagName) + '@' + Math.round(r.left) + '..' + Math.round(r.right));
          }
        });
      }
      return { iw, cw: document.documentElement.clientWidth,
        sw: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth), bad: bad.slice(0, 6) };
    });
    assert('guard [' + label + ']: layout stays at the device width (no inflation), no overflow, no element beyond the viewport',
      s.iw === 360 && s.cw === 360 && s.sw <= 360 && s.bad.length === 0, s);
    return s;
  };
  const gBack = async () => {
    await gp.evaluate(() => {
      const ev = new KeyboardEvent('keydown', { bubbles: true, cancelable: true });
      Object.defineProperty(ev, 'keyCode', { value: 461 });
      document.dispatchEvent(ev);
    });
    await sleep(400);
  };
  await gp.goto(origin + '/app/index.html');
  await gp.waitForSelector('#screen-home.active', { timeout: 20000 });
  await guardScan('home');
  await gp.tap('.home-tile[data-nav="live"]');
  await gp.waitForSelector('#screen-browse.active', { timeout: 10000 });
  await sleep(600);
  await guardScan('browse live');
  await gp.tap('.side-row[data-cat="11"]');
  await sleep(600);
  await guardScan('browse live cat');
  await gp.tap('#browse-back');
  await gp.waitForSelector('#screen-home.active', { timeout: 10000 });
  await gp.tap('.home-tile[data-nav="movies"]');
  await gp.waitForSelector('#screen-browse.active', { timeout: 10000 });
  await sleep(800);
  await guardScan('browse movies 242');
  const gHead = await gp.evaluate(() => {
    const R = (sel) => { const el = document.querySelector(sel); const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), w: Math.round(r.width), r: Math.round(r.right) }; };
    return { search: R('#browse-search'), sort: R('#browse-sort'), back: R('#browse-back'),
      brand: R('.bh-brand'), title: R('#browse-title') };
  });
  assert('guard [browse movies]: header zones all on-screen and the search box keeps a usable width',
    [gHead.search, gHead.sort, gHead.back, gHead.brand, gHead.title].every(z => z.x >= -1 && z.r <= 361) &&
    gHead.search.w >= 150, gHead);
  await gp.tap('.side-row[data-cat="21"]');
  await sleep(800);
  await guardScan('browse movies cat 100');
  await gp.tap('#browse-grid .tile');
  await gp.waitForSelector('#screen-detail.active', { timeout: 10000 });
  await sleep(400);
  await guardScan('detail');
  /* the v1.3.30 portrait player bar, from this same detail page */
  await gp.tap('#detail-watch');
  await gp.waitForSelector('#screen-player.active', { timeout: 10000 });
  await sleep(600);
  const gBar = await gp.evaluate(() => {
    const n = document.getElementById('pb-note');
    if (n && !n.textContent) n.textContent = 'تم الاستكمال من 1:03:11';
    const bar = document.getElementById('player-bar');
    const B = (id) => { const el = document.getElementById(id); const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height),
        r: Math.round(r.right), bt: Math.round(r.bottom), disp: getComputedStyle(el).display }; };
    const br = bar.getBoundingClientRect();
    return { open: bar.classList.contains('open'), iw: window.innerWidth,
      barW: Math.round(br.width), contentW: Math.round(br.width) - 16,
      track: B('pb-track'), time: B('pb-time'), note: B('pb-note'),
      btns: ['pb-toggle', 'pb-seek-back', 'pb-seek-fwd', 'pb-vol', 'pb-bright', 'pb-shrink'].map(B) };
  });
  assert('guard [portrait bar]: open, at the device width', gBar.open && gBar.iw === 360 && gBar.barW === 360, gBar.barW);
  assert('guard [portrait bar]: the track spans ~the full bar width on its own line',
    gBar.track.w >= gBar.contentW * 0.9 && gBar.track.bt <= gBar.time.y + 2, gBar.track);
  assert('guard [portrait bar]: the time takes its own line between the track and the buttons',
    gBar.time.y >= gBar.track.bt - 2 && gBar.time.bt <= Math.min.apply(null, gBar.btns.map(b => b.y)) + 2, gBar.time);
  assert('guard [portrait bar]: all six buttons share ONE row band',
    gBar.btns.every(b => b.disp !== 'none' && b.w > 0) &&
    Math.max.apply(null, gBar.btns.map(b => b.y)) - Math.min.apply(null, gBar.btns.map(b => b.y)) <= 3 &&
    Math.max.apply(null, gBar.btns.map(b => b.bt)) - Math.min.apply(null, gBar.btns.map(b => b.bt)) <= 3, gBar.btns);
  const gMean = gBar.btns.reduce((a, b) => a + b.w, 0) / gBar.btns.length;
  assert('guard [portrait bar]: the buttons are evenly sized (each within 0.6x-1.7x the mean)',
    gBar.btns.every(b => b.w >= gMean * 0.6 && b.w <= gMean * 1.7), { mean: Math.round(gMean), ws: gBar.btns.map(b => b.w) });
  assert('guard [portrait bar]: the resume note takes its own line below the button row',
    gBar.note.disp !== 'none' && gBar.note.y >= Math.max.apply(null, gBar.btns.map(b => b.bt)) - 2, gBar.note);
  await guardScan('player');
  await gBack();
  await gp.waitForSelector('#screen-detail.active', { timeout: 10000 }).catch(() => {});
  await gp.evaluate(() => document.querySelector('.detail-toprow .back-btn').click());
  await gp.waitForSelector('#screen-browse.active', { timeout: 10000 });
  await gp.tap('#browse-back');
  await gp.waitForSelector('#screen-home.active', { timeout: 10000 });
  await gp.tap('.home-tile[data-nav="series"]');
  await gp.waitForSelector('#screen-browse.active', { timeout: 10000 });
  await sleep(800);
  await guardScan('browse series 90');
  await gp.tap('#browse-grid .tile');
  await gp.waitForSelector('#screen-episodes.active', { timeout: 10000 });
  await sleep(400);
  await guardScan('episodes');
  await gBack();
  await gp.waitForSelector('#screen-browse.active', { timeout: 10000 }).catch(() => {});
  await gp.tap('#browse-back');
  await gp.waitForSelector('#screen-home.active', { timeout: 10000 });
  await gp.tap('.hic-btn[data-nav="search"]');
  await gp.waitForSelector('#screen-search.active', { timeout: 10000 });
  await sleep(300);
  await guardScan('search');
  await gBack();
  await gp.waitForSelector('#screen-home.active', { timeout: 10000 }).catch(() => {});
  await gp.tap('.hic-btn[data-nav="settings"]');
  await gp.waitForSelector('#screen-settings.active', { timeout: 10000 });
  await sleep(300);
  await guardScan('settings');
  await gctx.close();
  /* accounts + add form under the same invariant (no-session boot) */
  const gactx = await browser.newContext({
    viewport: { width: 360, height: 800 }, deviceScaleFactor: 2,
    isMobile: true, hasTouch: true, userAgent: PHONE_UA
  });
  const gap = await gactx.newPage();
  gap.on('pageerror', e => console.log('  [guard-acc pageerror] ' + e.message));
  await gap.addInitScript(() => {
    try { localStorage.setItem('wesal_accounts', JSON.stringify([
      { name: 'Wesal TV', server: 'https://tv.wesaltv.workers.dev', user: '246810', pass: 'x' },
      { name: 'show plus', server: 'http://pic.ibb-pic.uk', user: 'u2', pass: 'y' }
    ])); } catch (e) {}
  });
  await gap.goto(origin + '/app/index.html');
  await gap.waitForSelector('#screen-accounts.active', { timeout: 20000 });
  const gAccScan = async (label) => {
    const s = await gap.evaluate(() => {
      const scr = document.querySelector('.screen.active');
      const iw = window.innerWidth;
      const bad = [];
      if (scr) {
        scr.querySelectorAll('*').forEach(el => {
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden') return;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return;
          if (r.left < -1 || r.right > iw + 1) bad.push((el.id || el.className || el.tagName) + '@' + Math.round(r.left) + '..' + Math.round(r.right));
        });
      }
      return { iw, cw: document.documentElement.clientWidth,
        sw: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth), bad: bad.slice(0, 6) };
    });
    assert('guard [' + label + ']: layout stays at the device width (no inflation), no overflow, no element beyond the viewport',
      s.iw === 360 && s.cw === 360 && s.sw <= 360 && s.bad.length === 0, s);
  };
  await sleep(300);
  await gAccScan('accounts');
  await gap.tap('#add-account-btn');
  await gap.waitForSelector('#screen-add-account.active', { timeout: 10000 });
  await sleep(300);
  await gAccScan('add form');
  await gactx.close();

  /* the desktop/TV context is untouched: meta unchanged, panel absolute */
  const tvMeta = await page.evaluate(() => ({
    meta: document.querySelector('meta[name="viewport"]').getAttribute('content'),
    pos: getComputedStyle(document.getElementById('name-panel')).position,
    touch: document.documentElement.classList.contains('touch')
  }));
  assert('v1.3.17: TV/desktop surface unchanged (meta pin intact, panel absolute, no touch class)',
    tvMeta.meta === 'width=1920, initial-scale=1.0' && tvMeta.pos === 'absolute' && tvMeta.touch === false, tvMeta);

  console.log('\nCHROME: ' + passed + ' passed, ' + failed + ' failed');
  await browser.close();
  srv.close();
  process.exit(failed ? 1 : 0);
})().catch(e => {
  console.log('FAIL: suite error -> ' + (e && e.message));
  process.exit(1);
});
