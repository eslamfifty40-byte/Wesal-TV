# Wesal TV — Android

A thin native wrapper that hosts the Wesal TV web app (`../app/`, the same
code as the webOS build) in a fullscreen WebView. Package `com.wesal.tv`,
versionName 1.3.7. Targets phones and Android TV (LEANBACK launcher entry,
touchscreen not required).

## Build

```bash
./build.sh        # produces ../dist/WESAL-TV.apk
```

Needs a JDK (17 here) and the Android SDK (platform android-33,
build-tools 33.0.2). The build is a direct aapt2 → javac → d8 → zipalign
→ apksigner pipeline; no Gradle. The web app's files are copied verbatim
into the APK's `assets/` at build time — the web app is never modified.
Signing uses `wesaltv-debug.keystore` (generated on first build, password
`android`); keep that keystore — Android only accepts updates to an
installed app when the signature matches.

## How the shell maps to the web app

- **Storage**: DOM storage is enabled — accounts, session, favorites,
  history and resume positions live in the page's `localStorage`.
- **Network**: the page runs from `file:///android_asset/` and talks to
  the user's Xtream server, so universal access from file URLs is on,
  mixed content is always allowed, and the app declares
  `usesCleartextTraffic` (many Xtream servers are plain http).
- **Autoplay**: `mediaPlaybackRequiresUserGesture` is false so live/VOD
  playback starts on selection, like on the TV.
- **Fullscreen video**: `onShowCustomView`/`onHideCustomView` move the
  page's fullscreen video into a native fullscreen holder.
- **Back key**: the app owns all navigation — it listens on `window` for
  keydown `keyCode` 461/10009 and routes it through `goBack()` (dialogs →
  player → nav stack → at a root screen, an exit-confirm dialog whose
  confirm calls `window.close()`). Android's `KEYCODE_BACK` never reaches
  a page as a DOM key, so `MainActivity.onKeyDown` replays it as a
  synthetic `keydown` with `keyCode`/`which` 461 dispatched at `window`,
  and always consumes it. The activity finishes only through the app's
  own exit path: `window.close()` → `WebChromeClient.onCloseWindow()` →
  `finish()` (multiple-windows support is enabled precisely so that call
  is routed to the shell). While an HTML5 fullscreen video is showing,
  BACK first exits fullscreen instead.
