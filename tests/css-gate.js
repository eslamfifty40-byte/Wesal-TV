/* Wesal TV v1.3.10 (item 1) — Chromium-53 CSS gate.
   webOS 4.x runs Chromium 53, which does NOT support CSS logical
   properties (inset-inline-*, margin-inline-*, padding-inline-*,
   border-inline-* — they landed around Chrome 87) and silently
   DROPS those declarations. That is why the favorite heart sat at
   the physical top-RIGHT on the owner's TV while every modern-
   Chrome test showed it top-left: the positioning declaration
   never existed on his engine.
   This gate FAILS if:
   - any logical-property declaration reappears in style.css, or
   - any text-align:start/end reappears (also unsupported there), or
   - app.js manipulates a logical property through the style API, or
   - the dir-keyed physical counterparts for the badge-critical
     rules are missing or mirrored wrong (heart: rtl->left,
     ltr->right; tile-x / type-badge: rtl->right, ltr->left).
   Run: node tests/css-gate.js */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let fails = 0;
function fail(msg) { console.log('FAIL: ' + msg); fails++; }
function ok(msg) { console.log('ok: ' + msg); }

const cssRaw = fs.readFileSync(path.join(root, 'app', 'style.css'), 'utf8');
const css = cssRaw.replace(/\/\*[\s\S]*?\*\//g, '');

const LOGICAL = /(inset|margin|padding|border)-inline|inline-start|inline-end|text-align\s*:\s*(start|end)\b/;
const badLines = [];
css.split('\n').forEach((ln, i) => { if (LOGICAL.test(ln)) badLines.push((i + 1) + ': ' + ln.trim()); });
if (badLines.length) {
  badLines.forEach(l => fail('logical property in style.css -> ' + l));
} else ok('style.css contains zero logical-property declarations');

const js = fs.readFileSync(path.join(root, 'app', 'app.js'), 'utf8');
if (/insetInline|marginInline|paddingInline|borderInline|InlineStart|InlineEnd/.test(js)) {
  fail('app.js uses a logical property through the style API');
} else ok('app.js has no logical-property style manipulation');

function ruleFor(selectorRe) {
  const m = css.match(selectorRe);
  return m ? m[1] : null;
}
/* physical side declared in the dir-keyed rule for a selector */
function sideOf(dir, selector) {
  const re = new RegExp('html\\[dir="' + dir + '"\\]\\s+' + selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\{([^}]*)\\}');
  const body = ruleFor(re);
  if (!body) return null;
  const lm = body.match(/(?:^|;)\s*(left|right)\s*:/);
  return lm ? lm[1] : null;
}
const expect = [
  ['.fav-heart', 'rtl', 'left'], ['.fav-heart', 'ltr', 'right'],
  ['.tile-x', 'rtl', 'right'], ['.tile-x', 'ltr', 'left'],
  ['.type-badge', 'rtl', 'right'], ['.type-badge', 'ltr', 'left'],
  ['.player-back', 'rtl', 'right'], ['.player-back', 'ltr', 'left'],
  /* v1.3.12: the mini player IS the player screen shrunk into the
     physical corner — same rule as 1.3.11's frame: rtl->left */
  ['.player-screen.mini', 'rtl', 'left'], ['.player-screen.mini', 'ltr', 'right'],
  ['.vsbar', 'rtl', 'left'], ['.vsbar', 'ltr', 'right'],
  ['.set-version', 'rtl', 'left'], ['.set-version', 'ltr', 'right']
];
expect.forEach(([sel, dir, want]) => {
  const got = sideOf(dir, sel);
  if (got === want) ok(sel + ' in ' + dir + ' -> physical ' + want);
  else fail(sel + ' in ' + dir + ' should be physical ' + want + ', found ' + got);
});

/* every converted selector must have BOTH dir rules (no half-mirrored rule) */
const converted = ['.expiry', '.home-clock', '.vsbar', '.vsbar::before', '.vsbar-thumb',
  '.combo .field', '.combo-arrow', '.tile', '.type-badge', '.fav-heart', '.tile-x',
  '.ep-num', '.season-count', '.set-version', '.acc-del', '.player-back',
  '.field-label', '#search-input', '.accounts-brand'];
converted.forEach(sel => {
  const hasR = css.includes('html[dir="rtl"] ' + sel + ' {') || css.includes('html[dir="rtl"] ' + sel + ',');
  const hasL = css.includes('html[dir="ltr"] ' + sel + ' {') || css.includes('html[dir="ltr"] ' + sel + ',');
  if (hasR && hasL) ok(sel + ' has both dir-keyed rules');
  else fail(sel + ' missing a dir-keyed rule (rtl=' + hasR + ', ltr=' + hasL + ')');
});

console.log(fails ? ('\nCSS GATE: ' + fails + ' FAILURE(S)') : '\nCSS GATE: ALL PASS');
process.exit(fails ? 1 : 0);
