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
    { stream_id: 3, name: 'CBC HD', stream_icon: '', category_id: '10', container_extension: 'ts' }
  ],
  '11': [
    { stream_id: 2, name: 'Fixture Sports Two', stream_icon: '', category_id: '11', container_extension: 'ts' }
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
  return http.createServer((req, res) => {
    const u = new URL(req.url, 'http://x');
    const p = u.pathname;
    if (p === '/player_api.php') {
      const action = u.searchParams.get('action');
      const cat = u.searchParams.get('category_id');
      let body;
      if (!action) body = { user_info: { auth: 1, status: 'Active', exp_date: '4102444800' }, server_info: {} };
      else if (action === 'get_live_categories') body = CATS;
      else if (action === 'get_live_streams') body = ITEMS[cat] || [];
      else if (action === 'get_vod_categories' || action === 'get_series_categories') body = [];
      else body = [];
      const s = JSON.stringify(body);
      res.writeHead(200, { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(s) });
      return res.end(s);
    }
    if (p === '/live/u/p/1.m3u8') return sendFile(req, res, path.join(MEDIA, 'hls1', '1.m3u8'), 'application/vnd.apple.mpegurl');
    if (/^\/live\/u\/p\/seg\d+\.ts$/.test(p)) return sendFile(req, res, path.join(MEDIA, 'hls1', path.basename(p)), 'video/mp2t');
    if (p === '/live/u/p/1.ts' || p === '/live/u/p/3.ts') return sendFile(req, res, path.join(MEDIA, '1.ts'), 'video/mp4');
    if (p === '/live/u/p/2.ts') return sendFile(req, res, path.join(MEDIA, '2.ts'), 'video/mp4');
    if (p === '/live/u/p/2.m3u8') { res.writeHead(404); return res.end('no twin'); }
    if (p.startsWith('/app/')) {
      const rel = p.slice(5);
      const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };
      return sendFile(req, res, path.join(APP_DIR, rel), types[path.extname(rel)] || 'application/octet-stream');
    }
    /* hls.js requests the segments relative to the playlist URL */
    if (/^\/app\/seg\d+\.ts$/.test(p)) return sendFile(req, res, path.join(MEDIA, 'hls1', path.basename(p)), 'video/mp2t');
    res.writeHead(404); res.end('nf');
  });
}

module.exports = { createFixtureServer };
if (require.main === module) {
  const srv = createFixtureServer();
  srv.listen(8931, () => console.log('fixture on 8931'));
}
