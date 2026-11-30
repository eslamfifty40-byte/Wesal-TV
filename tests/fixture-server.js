/* Wesal TV test fixture — an Xtream-shaped local server.
   - /player_api.php: auth + live categories/streams for a fake
     foreign account (category-first loading, like the owner's
     Show Plus-type server).
   - /live/u/p/1.ts: a «native» live stream whose .m3u8 TWIN EXISTS
     (tests/media/hls1/) — the speed trial must KEEP the swap.
   - /live/u/p/2.ts: a «native» live stream whose .m3u8 twin 404s —
     the speed trial must REVERT to the original at 1x.
   - /live/u/p/3.ts: exists so the CBC tile's stream is real; only
     its tile is asserted.
   NOTE on payloads: desktop Chrome cannot demux raw MPEG-TS in a
   <video> element, so the .ts URLs serve an MP4 payload — the app
   routes purely on URL shape (which is the behaviour under test);
   on webOS the same URLs carry real TS into the TV's native
   pipeline. The HLS twin is genuine TS segments via hls.js/MSE.
   Media responses serve HTTP Range (media fixtures must, or
   Chrome collapses seeks to 0). */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(__dirname, '..', 'app');
const MEDIA = path.join(__dirname, 'media');

const CATS = [
  { category_id: '10', category_name: 'News' },
  { category_id: '11', category_name: 'Sports' }
];
const ITEMS = {
  '10': [
    { stream_id: 1, name: 'Fixture News One', stream_icon: '', category_id: '10', container_extension: 'ts' },
    { stream_id: 3, name: 'CBC HD', stream_icon: '', category_id: '10', container_extension: 'ts' },
    /* v1.3.11 (item 2): first frame delayed ~8s — exactly ONE
       pipeline start may happen, no restart, then it plays */
    { stream_id: 4, name: 'Delayed Start Channel', stream_icon: '', category_id: '10', container_extension: 'ts' },
    /* v1.3.11 (item 2): hard-errors (404) on the first two starts,
       succeeds on the third — backoff restarts, no error screen */
    { stream_id: 5, name: 'Flaky Start Channel', stream_icon: '', category_id: '10', container_extension: 'ts' },
    /* v1.3.11 (item 1): twin playlist is 200 but its segments 404 */
    { stream_id: 6, name: 'Bad Segments Channel', stream_icon: '', category_id: '10', container_extension: 'ts' },
    /* v1.3.11 (item 1): twin playlist is 200-but-garbage */
    { stream_id: 7, name: 'Garbage Twin Channel', stream_icon: '', category_id: '10', container_extension: 'ts' },
    /* v1.3.11 (item 3): long name, no icon — designed name tile +
       heart-clearance geometry */
    { stream_id: 8, name: 'A Very Long Named Channel With No Icon At All', stream_icon: '', category_id: '10', container_extension: 'ts' },
    /* v1.3.11 (owner emphasis): word-level Arabicization fixture */
    { stream_id: 9, name: 'Max Kids HD', stream_icon: '', category_id: '10', container_extension: 'ts' },
    /* v1.3.16 (addendum 12a): an Arabic name carrying its Latin
       form in parentheses — English mode must surface the Latin */
    { stream_id: 13, name: 'الأرنب المشاغب (Big Buck Bunny)', stream_icon: '', category_id: '10', container_extension: 'ts' },
    /* v1.3.11 (pictures audit): server icon URL exists but 404s —
       the tile must still land on the designed name tile */
    { stream_id: 10, name: 'Broken Icon Channel', stream_icon: 'ORIGIN/broken-icon.png', category_id: '10', container_extension: 'ts' }
  ],
  '11': [
    { stream_id: 2, name: 'Fixture Sports Two', stream_icon: '', category_id: '11', container_extension: 'ts' },
    /* v1.3.11 (owner emphasis): no mappable words — stays as-is */
    { stream_id: 12, name: 'Beout Q', stream_icon: '', category_id: '11', container_extension: 'ts' }
  ]
};
/* v1.3.11: VOD + series surfaces for the pictures audit and the
   mini-player test. ORIGIN in icon URLs is replaced with the
   request's own host at serve time. */
const VOD_CATS = [{ category_id: '20', category_name: 'Movies' }];
const VOD_ITEMS = {
  '20': [
    { stream_id: 900, name: 'Fixture Movie', stream_icon: '', category_id: '20', container_extension: 'mp4', rating: '8.5' },
    { stream_id: 901, name: 'Broken Poster Movie', stream_icon: 'ORIGIN/broken-icon.png', category_id: '20', container_extension: 'mp4' },
    /* v1.3.14: a VOD direct file whose .m3u8 TWIN EXISTS with
       audio — a speed press must move it onto hls.js and HOLD
       the rate with sound, position preserved */
    { stream_id: 902, name: 'Twin Audio Movie', stream_icon: '', category_id: '20', container_extension: 'mp4', rating: '7.4' },
    /* v1.3.14: a VOD direct file whose .m3u8 twin 404s — a speed
       press must revert SILENTLY to the file at 1x */
    { stream_id: 903, name: 'No Twin Movie', stream_icon: '', category_id: '20', container_extension: 'mp4' }
  ]
};
const SER_CATS = [{ category_id: '30', category_name: 'Series' }];
const SER_ITEMS = {
  '30': [
    { series_id: 950, name: 'Broken Cover Series', cover: 'ORIGIN/broken-icon.png', category_id: '30' }
  ]
};

function sendFile(req, res, file, type) {
  fs.stat(file, (err, st) => {
    if (err) { res.writeHead(404); return res.end('nf'); }
    const range = req.headers.range;
    if (range) {
      const m = /bytes=(\d+)-(\d*)/.exec(range);
      const start = m ? Number(m[1]) : 0;
      const end = m && m[2] ? Number(m[2]) : st.size - 1;
      res.writeHead(206, {
        'Content-Type': type, 'Content-Length': end - start + 1,
        'Content-Range': 'bytes ' + start + '-' + end + '/' + st.size,
        'Accept-Ranges': 'bytes'
      });
      fs.createReadStream(file, { start, end }).pipe(res);
    } else {
      res.writeHead(200, { 'Content-Type': type, 'Content-Length': st.size, 'Accept-Ranges': 'bytes' });
      fs.createReadStream(file).pipe(res);
    }
  });
}

function createFixtureServer() {
  const hits = {};
  const srv = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://x');
    const p = u.pathname;
    hits[p] = (hits[p] || 0) + 1;
    if (p === '/player_api.php') {
      const action = u.searchParams.get('action');
      const cat = u.searchParams.get('category_id');
      let body;
      if (!action) body = { user_info: { auth: 1, status: 'Active', exp_date: '4102444800' }, server_info: {} };
      else if (action === 'get_live_categories') body = CATS;
      else if (action === 'get_live_streams') body = ITEMS[cat] || [];
      else if (action === 'get_vod_categories') body = VOD_CATS;
      else if (action === 'get_vod_streams') body = VOD_ITEMS[cat] || [];
      else if (action === 'get_series_categories') body = SER_CATS;
      else if (action === 'get_series') body = SER_ITEMS[cat] || [];
      /* v1.3.14: the detail page's metadata endpoint.
         v1.3.15: duration_secs (1800) is the REAL length; the
         free-form duration string is a DECOY ('0:19:03' — the
         phantom value from the owner's photo): the chip must
         render 30:00 from duration_secs, never the string, and
         never a saved resume position. The cast/plot are long
         on purpose — the detail geometry assertions prove the
         text column contains them without overlap. */
      else if (action === 'get_vod_info') body = {
        info: { name: 'Fixture Movie',
                plot: 'A fixture plot about a small crew chasing a lost signal across the desert, through the flooded delta towns and the mountain relay stations, arguing about maps and batteries while the storm season closes every road behind them and the only way home is the old coastal track.',
                cast: 'Actor One, Actor Two, Actor Three, Actor Four, Actor Five, Actor Six, Actor Seven, Actor Eight, Actor Nine, Actor Ten, Actor Eleven, Actor Twelve',
                director: 'Fixture Director', genre: 'Drama',
                duration: '0:19:03', duration_secs: 1800, rating: '8.5', releasedate: '2020-01-15', movie_image: '', backdrop_path: '' },
        movie_data: { stream_id: 900, container_extension: 'mp4' }
      };
      /* v1.3.15: series info for the detail-page series proof —
         two episodes on the same 30s base media */
      else if (action === 'get_series_info') body = {
        info: { name: 'Broken Cover Series', cover: 'ORIGIN/broken-icon.png',
                plot: 'A fixture series plot.', cast: 'Actor One', genre: 'Drama',
                rating: '7.0', releaseDate: '2018-01-01', backdrop_path: [] },
        episodes: { '1': [
          { id: 951, title: 'Episode 1', episode_num: 1, container_extension: 'mp4', info: {} },
          { id: 952, title: 'Episode 2', episode_num: 2, container_extension: 'mp4', info: {} }
        ] },
        seasons: [{ season_number: 1, name: 'Season 1', episode_count: 2, cover: '' }]
      };
      else body = [];
      const s = JSON.stringify(body).split('ORIGIN').join('http://' + req.headers.host);
      res.writeHead(200, { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(s) });
      return res.end(s);
    }
    if (p === '/live/u/p/1.m3u8') return sendFile(req, res, path.join(MEDIA, 'hls1', '1.m3u8'), 'application/vnd.apple.mpegurl');
    if (/^\/live\/u\/p\/seg\d+\.ts$/.test(p)) return sendFile(req, res, path.join(MEDIA, 'hls1', path.basename(p)), 'video/mp2t');
    if (p === '/live/u/p/1.ts' || p === '/live/u/p/3.ts') return sendFile(req, res, path.join(MEDIA, '1.ts'), 'video/mp4');
    if (p === '/live/u/p/2.ts') return sendFile(req, res, path.join(MEDIA, '2.ts'), 'video/mp4');
    if (p === '/live/u/p/2.m3u8') { res.writeHead(404); return res.end('no twin'); }
    /* v1.3.11 (item 2): delayed first frame — the FIRST request
       waits ~8s for its response (a slow-starting channel), later
       requests answer at once: a browser's internal range
       re-requests must not each pay the full delay again, or the
       delay multiplies into something no real server does */
    if (p === '/live/u/p/4.ts') {
      if (hits[p] === 1) {
        return setTimeout(() => sendFile(req, res, path.join(MEDIA, '1.ts'), 'video/mp4'), 8000);
      }
      return sendFile(req, res, path.join(MEDIA, '1.ts'), 'video/mp4');
    }
    /* v1.3.11 (item 2): 404 on starts 1-2, media from start 3 on */
    if (p === '/live/u/p/5.ts') {
      if (hits[p] <= 2) { res.writeHead(404, { 'Cache-Control': 'no-store' }); return res.end('not yet'); }
      return sendFile(req, res, path.join(MEDIA, '2.ts'), 'video/mp4');
    }
    /* v1.3.11 (item 1): twin playlist 200, segments 404 */
    if (p === '/live/u/p/6.ts') return sendFile(req, res, path.join(MEDIA, '1.ts'), 'video/mp4');
    if (p === '/live/u/p/6.m3u8') {
      const pl = '#EXTM3U\n#EXT-X-VERSION:3\n#EXT-X-TARGETDURATION:10\n#EXT-X-MEDIA-SEQUENCE:0\n' +
        '#EXTINF:10.0,\nbadseg0.ts\n#EXTINF:10.0,\nbadseg1.ts\n';
      res.writeHead(200, { 'Content-Type': 'application/vnd.apple.mpegurl', 'Content-Length': Buffer.byteLength(pl) });
      return res.end(pl);
    }
    /* v1.3.11 (item 1): twin playlist 200-but-garbage */
    if (p === '/live/u/p/7.ts') return sendFile(req, res, path.join(MEDIA, '1.ts'), 'video/mp4');
    if (p === '/live/u/p/7.m3u8') {
      const g = 'this is definitely not a playlist, just garbage text';
      res.writeHead(200, { 'Content-Type': 'application/vnd.apple.mpegurl', 'Content-Length': Buffer.byteLength(g) });
      return res.end(g);
    }
    if (p === '/live/u/p/8.ts' || p === '/live/u/p/9.ts' || p === '/live/u/p/10.ts' || p === '/live/u/p/12.ts') {
      return sendFile(req, res, path.join(MEDIA, '1.ts'), 'video/mp4');
    }
    if (p === '/movie/u/p/900.mp4' || p === '/movie/u/p/901.mp4' ||
        p === '/movie/u/p/902.mp4' || p === '/movie/u/p/903.mp4') {
      return sendFile(req, res, path.join(MEDIA, 'base.mp4'), 'video/mp4');
    }
    /* v1.3.15: episode media for the series detail proof */
    if (p === '/series/u/p/951.mp4' || p === '/series/u/p/952.mp4') {
      return sendFile(req, res, path.join(MEDIA, 'base.mp4'), 'video/mp4');
    }
    /* v1.3.14: the 902 twin — a real VOD playlist (ENDLIST) over
       the same audio-carrying segments as hls1; segments resolve
       relative to the playlist URL, i.e. under /movie/u/p/ */
    if (p === '/movie/u/p/902.m3u8') {
      const pl = '#EXTM3U\n#EXT-X-VERSION:3\n#EXT-X-TARGETDURATION:10\n#EXT-X-MEDIA-SEQUENCE:0\n' +
        '#EXTINF:10.0,\nseg0.ts\n#EXTINF:10.0,\nseg1.ts\n#EXTINF:10.0,\nseg2.ts\n#EXT-X-ENDLIST\n';
      res.writeHead(200, { 'Content-Type': 'application/vnd.apple.mpegurl', 'Content-Length': Buffer.byteLength(pl) });
      return res.end(pl);
    }
    if (/^\/movie\/u\/p\/seg\d+\.ts$/.test(p)) return sendFile(req, res, path.join(MEDIA, 'hls1', path.basename(p)), 'video/mp2t');
    if (p === '/movie/u/p/903.m3u8') { res.writeHead(404); return res.end('no twin'); }
    if (p === '/broken-icon.png') { res.writeHead(404); return res.end('no icon'); }
    if (p.startsWith('/app/')) {
      const rel = p.slice(5);
      const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };
      return sendFile(req, res, path.join(APP_DIR, rel), types[path.extname(rel)] || 'application/octet-stream');
    }
    /* hls.js requests the segments relative to the playlist URL */
    if (/^\/app\/seg\d+\.ts$/.test(p)) return sendFile(req, res, path.join(MEDIA, 'hls1', path.basename(p)), 'video/mp2t');
    res.writeHead(404); res.end('nf');
  });
  srv.hits = hits;   /* v1.3.11: per-path request counters for the suites */
  return srv;
}

module.exports = { createFixtureServer };
if (require.main === module) {
  const srv = createFixtureServer();
  srv.listen(8931, () => console.log('fixture on 8931'));
}
