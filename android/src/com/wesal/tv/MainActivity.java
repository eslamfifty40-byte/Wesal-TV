package com.wesal.tv;

import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ActivityInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;


/**
 * Wesal TV for Android — a thin native shell around the bundled web app
 * (assets/index.html, the exact same code as the webOS build).
 *
 * Back key: the web app owns ALL navigation. It listens on window for a
 * keydown with keyCode 461 / 10009 (the webOS Back codes) and routes it
 * through goBack(): dialogs/player/nav-stack first, and at a root screen
 * it asks "exit?" — the dialog's confirm calls doExitApp(), which does
 * window.close(). Android's KEYCODE_BACK never reaches a page as a DOM
 * key, so onKeyDown replays it into the page as a synthetic keydown 461
 * and NEVER finishes the activity itself. The only way out is the app's
 * own path: window.close() -> WebChromeClient.onCloseWindow() -> finish().
 */
public class MainActivity extends Activity {

    /** Replays one Android BACK press as the webOS Back key (461). The
     *  app's handler reads ev.keyCode || ev.which, so set both: via the
     *  KeyboardEvent init dict where Blink accepts it, and via an own
     *  property shadowing the prototype getter where it does not. The
     *  event is dispatched AT window, so the app's window listener sees
     *  it in the at-target phase regardless of its capture flag. */
    private static final String JS_BACK =
            "(function(){try{" +
            "var e=new KeyboardEvent('keydown',{keyCode:461,which:461,bubbles:true,cancelable:true});" +
            "if(e.keyCode!==461){try{Object.defineProperty(e,'keyCode',{value:461});}catch(x){}}" +
            "if(e.which!==461){try{Object.defineProperty(e,'which',{value:461});}catch(x){}}" +
            "window.dispatchEvent(e);}catch(x){}})();";

    private WebView webView;
    private FrameLayout fullscreenHolder;
    private View customView;
    private WebChromeClient.CustomViewCallback customViewCallback;

    /* v1.3.23: the page's «اتجاه الشاشة» (screen orientation)
       setting — auto / landscape / portrait — persisted natively
       so the lock is applied in onCreate, before the page loads,
       and survives restarts. Default auto = the manifest's
       fullSensor behavior (the activity follows the phone). */
    private static final String PREFS_NAME = "wesaltv";
    private static final String PREF_ORIENT = "orient";

    private int orientationConstant(String mode) {
        if ("landscape".equals(mode)) return ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE;
        if ("portrait".equals(mode)) return ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT;
        return ActivityInfo.SCREEN_ORIENTATION_FULL_SENSOR;
    }

    private void applySavedOrientation() {
        SharedPreferences p = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
        setRequestedOrientation(orientationConstant(p.getString(PREF_ORIENT, "auto")));
    }

    /** The page-facing bridge (window.WesalAndroid). The page
     *  calls setOrientation('auto'|'landscape'|'portrait') on boot
     *  (with its persisted choice) and on every change in Settings;
     *  unknown values degrade to auto. */
    public class WesalAndroidBridge {
        @JavascriptInterface
        public void setOrientation(final String mode) {
            final String m = ("landscape".equals(mode) || "portrait".equals(mode)) ? mode : "auto";
            getSharedPreferences(PREFS_NAME, MODE_PRIVATE).edit().putString(PREF_ORIENT, m).apply();
            runOnUiThread(new Runnable() {
                @Override public void run() {
                    setRequestedOrientation(orientationConstant(m));
                }
            });
        }

        /** v1.3.33: in-app updater — download the new APK INSIDE
            the app with progress, then install from inside. */
        @JavascriptInterface
        public void downloadUpdate(final String url) {
            if (url == null || !url.startsWith("https://")) return;
            new Thread(new Runnable() {
                @Override public void run() {
                    try {
                        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
                        c.setInstanceFollowRedirects(true);
                        c.setConnectTimeout(15000); c.setReadTimeout(30000);
                        int total = c.getContentLength();
                        InputStream in = c.getInputStream();
                        File out = new File(getCacheDir(), "wesal-update.apk");
                        FileOutputStream fos = new FileOutputStream(out);
                        byte[] buf = new byte[65536]; int n; long done = 0; int last = -1;
                        while ((n = in.read(buf)) > 0) {
                            fos.write(buf, 0, n); done += n;
                            if (total > 0) {
                                final int pct = (int) (done * 100 / total);
                                if (pct != last) { last = pct;
                                    runOnUiThread(new Runnable() { @Override public void run() {
                                        webView.evaluateJavascript("window.__wesalUpdateProgress(" + pct + ")", null);
                                    }});
                                }
                            }
                        }
                        fos.close(); in.close();
                        runOnUiThread(new Runnable() { @Override public void run() {
                            webView.evaluateJavascript("window.__wesalUpdateProgress(100)", null);
                        }});
                    } catch (Exception e) {
                        runOnUiThread(new Runnable() { @Override public void run() {
                            webView.evaluateJavascript("window.__wesalUpdateError()", null);
                        }});
                    }
                }
            }).start();
        }

        @JavascriptInterface
        public void installUpdate() {
            runOnUiThread(new Runnable() {
                @Override public void run() {
                    try {
                        Uri uri = Uri.parse("content://com.wesal.tv.updateprovider/wesal-update.apk");
                        Intent i = new Intent(Intent.ACTION_VIEW);
                        i.setDataAndType(uri, "application/vnd.android.package-archive");
                        i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                        startActivity(i);
                    } catch (Exception ignored) {}
                }
            });
        }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        /* v1.3.23: the saved orientation lock goes on BEFORE the
           page loads, so a locked app never flashes the other way */
        applySavedOrientation();
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        FrameLayout root = new FrameLayout(this);
        webView = new WebView(this);
        fullscreenHolder = new FrameLayout(this);
        fullscreenHolder.setVisibility(View.GONE);
        fullscreenHolder.setBackgroundColor(Color.BLACK);
        root.addView(webView, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        root.addView(fullscreenHolder, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(root);

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        // Accounts, session, favorites, history and resume positions all
        // live in the page's localStorage — without DOM storage nothing
        // persists between launches.
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        // Streams must autoplay with sound (live TV / VOD start on select).
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setJavaScriptCanOpenWindowsAutomatically(true);
        // Multiple-windows support is what routes the page's
        // window.close() (the app's exit confirm) to onCloseWindow().
        s.setSupportMultipleWindows(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        // The page runs from file:///android_asset and fetches playlists
        // and streams from the user's Xtream server; universal access
        // from file URLs lets those cross-origin calls through.
        s.setAllowFileAccessFromFileURLs(true);
        s.setAllowUniversalAccessFromFileURLs(true);
        // Xtream servers are frequently plain http — allow mixed content.
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        // The page is a fixed 1920-wide TV canvas; fit it to the screen.
        // v1.3.17 root-cause note: these two settings were already
        // here and correct, yet the app opened at 100% on a cropped
        // slice of the canvas (a giant QR filled the phone screen).
        // The page's viewport meta pinned initial-scale=1.0, and an
        // explicit initial-scale OVERRIDES overview-mode fit in the
        // WebView. The page now drops that pin itself, on Android
        // only, via a UA-guarded inline script in index.html (the
        // TV/webOS meta is untouched), so with the wide viewport
        // honoring width=1920, overview mode fits the whole canvas
        // on load — no manual pinch-out.
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        webView.setBackgroundColor(Color.BLACK);
        // D-pad / remote focus must land in the page, not the shell.
        webView.setFocusable(true);
        webView.setFocusableInTouchMode(true);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                if (url.startsWith("http://") || url.startsWith("https://")
                        || url.startsWith("file://") || url.startsWith("about:")) {
                    return false; // load inside the WebView
                }
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); }
                catch (Exception ignored) { }
                return true;
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onCreateWindow(WebView view, boolean isDialog,
                                          boolean isUserGesture, android.os.Message resultMsg) {
                // Single window only: any window the page opens reuses
                // this WebView (keeps window.close() routed to us).
                WebView.WebViewTransport transport = (WebView.WebViewTransport) resultMsg.obj;
                transport.setWebView(view);
                resultMsg.sendToTarget();
                return true;
            }

            @Override
            public void onCloseWindow(WebView window) {
                // The app's own exit path: doExitApp() -> window.close().
                finish();
            }

            @Override
            public void onShowCustomView(View view, CustomViewCallback callback) {
                if (customView != null) { callback.onCustomViewHidden(); return; }
                customView = view;
                customViewCallback = callback;
                webView.setVisibility(View.GONE);
                fullscreenHolder.setVisibility(View.VISIBLE);
                fullscreenHolder.addView(view, new FrameLayout.LayoutParams(
                        FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
                setFullscreenUi(true);
            }

            @Override
            public void onHideCustomView() {
                hideCustomView();
            }
        });

        /* v1.3.23: expose window.WesalAndroid (orientation lock) */
        webView.addJavascriptInterface(new WesalAndroidBridge(), "WesalAndroid");

        webView.requestFocus();
        webView.loadUrl("file:///android_asset/index.html");
    }

    private void hideCustomView() {
        if (customView == null) return;
        fullscreenHolder.removeView(customView);
        fullscreenHolder.setVisibility(View.GONE);
        webView.setVisibility(View.VISIBLE);
        customView = null;
        if (customViewCallback != null) {
            customViewCallback.onCustomViewHidden();
            customViewCallback = null;
        }
        setFullscreenUi(true);
        webView.requestFocus();
    }

    private void setFullscreenUi(boolean fullscreen) {
        View decor = getWindow().getDecorView();
        if (fullscreen) {
            decor.setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
        } else {
            decor.setSystemUiVisibility(0);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) setFullscreenUi(true);
    }

    /** Android BACK (remote, phone button, or ESC on a keyboard) is
     *  forwarded to the web app as its native Back key (461) and always
     *  consumed here — the activity finishes only when the app itself
     *  asks to exit via window.close() (see onCloseWindow). While an
     *  HTML5 fullscreen video is up, BACK first leaves fullscreen,
     *  which is what every Android video player does. */
    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_BACK) {
            if (customView != null) {
                hideCustomView();
                return true;
            }
            webView.evaluateJavascript(JS_BACK, null);
            return true;
        }
        return super.onKeyDown(keyCode, event);
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (webView != null) webView.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) webView.onResume();
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
