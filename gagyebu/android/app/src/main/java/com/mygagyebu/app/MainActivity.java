package com.mygagyebu.app;

import android.app.Activity;
import android.app.NotificationManager;
import android.content.ComponentName;
import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.service.notification.NotificationListenerService;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

public class MainActivity extends Activity {
    private static final int SAVE = 1, OPEN = 2;
    private WebView web;
    private String pending;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        Diag.install(this);
        // 지난번에 화면이 뜨기 전에 앱이 죽었으면, 또 죽지 말고 원인을 보여준다
        if (Diag.pref(this).getBoolean("starting", false)) { diag("지난번에 켜지는 도중 종료됨"); return; }
        open();
    }

    private void diag(String why) {
        if (isFinishing()) return;
        WebView w = web; web = null;
        Diag.show(this, why, () -> { Diag.page.setLength(0); Diag.pref(this).edit().clear().commit(); goneCount = 0; open(); });
        if (w != null) w.destroy();
        Diag.pref(this).edit().putBoolean("starting", false).commit();
    }
    private static int goneCount = 0;
    private boolean ready, backSet;

    private void open() {
        Diag.pref(this).edit().putBoolean("starting", true).commit();
        ready = false;
        try { build(); } catch (RuntimeException | LinkageError e) {
            Diag.pref(this).edit().putString("crash", android.util.Log.getStackTraceString(e)).commit(); diag("화면을 만들다 오류"); return;
        }
        WebView w = web;
        w.postDelayed(() -> { if (web == w && !ready) diag("20초 동안 화면이 뜨지 않음"); }, 20000);
    }

    private void build() {
        boolean dark = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
        int bg = dark ? 0xFF141715 : 0xFFF5F6F4;
        web = new WebView(this);
        web.setBackgroundColor(bg);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "Native");
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onConsoleMessage(android.webkit.ConsoleMessage m) {
                if (m.messageLevel() == android.webkit.ConsoleMessage.MessageLevel.ERROR && Diag.page.length() < 2000)
                    Diag.page.append(m.message()).append(" @").append(m.sourceId()).append(':').append(m.lineNumber()).append('\n');
                return false;
            }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return true; }
            // 화면 엔진이 죽어도 앱까지 죽지 않고 화면만 다시 연다 (기록은 DB에 있어 안전)
            @Override public boolean onRenderProcessGone(WebView v, android.webkit.RenderProcessGoneDetail d) {
                if (web == v) { web = null; ((android.view.ViewGroup) v.getParent()).removeView(v); v.destroy(); if (++goneCount > 1) diag("화면 엔진이 종료됨 (crash=" + d.didCrash() + ")"); else if (!isFinishing()) open(); }
                return true;
            }
        });
        FrameLayout f = new FrameLayout(this);
        f.setBackgroundColor(bg);
        f.addView(web);
        if (Build.VERSION.SDK_INT >= 30) {
            f.setOnApplyWindowInsetsListener((v, in) -> {
                Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        setContentView(f);
        bars(!dark);
        web.loadUrl("file:///android_asset/index.html");
        if (Build.VERSION.SDK_INT >= 33 && !backSet) { backSet = true; getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::back); }
    }
    private void bars(boolean light) {
        if (Build.VERSION.SDK_INT >= 30) {
            int m = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            getWindow().getInsetsController().setSystemBarsAppearance(light ? m : 0, m);
        } else if (!light) getWindow().getDecorView().setSystemUiVisibility(0);
    }

    private void back() { if (web == null) { moveTaskToBack(true); return; } web.evaluateJavascript("window.onBack&&onBack()", r -> { if (!"true".equals(r)) moveTaskToBack(true); }); }
    // 안드로이드 12 이하용. 13 이상은 onCreate에서 등록한 콜백이 받는다
    @android.annotation.SuppressLint("GestureBackNavigation")
    @Override public void onBackPressed() { back(); }

    private void js(String code) { runOnUiThread(() -> { if (web != null) web.evaluateJavascript(code, null); }); }

    @Override protected void onResume() {
        super.onResume();
        if (granted() && !Listener.connected) NotificationListenerService.requestRebind(new ComponentName(this, Listener.class));
        Listener.onNew = () -> js("window.sync&&sync()");
        js("window.sync&&sync()");
    }
    @Override protected void onPause() { Listener.onNew = null; Diag.pref(this).edit().putBoolean("starting", false).apply(); super.onPause(); }
    @Override protected void onDestroy() { WebView w = web; web = null; if (w != null) w.destroy(); super.onDestroy(); }

    private boolean granted() {
        ComponentName me = new ComponentName(this, Listener.class);
        if (Build.VERSION.SDK_INT >= 27) return getSystemService(NotificationManager.class).isNotificationListenerAccessGranted(me);
        String s = Settings.Secure.getString(getContentResolver(), "enabled_notification_listeners");
        return s != null && s.contains(me.flattenToString());
    }

    @Override protected void onActivityResult(int req, int res, Intent d) {
        if (res != RESULT_OK || d == null || d.getData() == null) { pending = null; return; }
        Uri u = d.getData();
        if (req == SAVE && pending != null) {
            try (OutputStream o = getContentResolver().openOutputStream(u, "wt")) {
                o.write(pending.getBytes(StandardCharsets.UTF_8));
                js("window.saved&&saved()");
            } catch (IOException | RuntimeException e) { toast("저장하지 못했습니다: " + e.getMessage()); }
            pending = null;
        } else if (req == OPEN) {
            try (InputStream i = getContentResolver().openInputStream(u)) {
                ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] buf = new byte[8192]; int n;
                while ((n = i.read(buf)) > 0) o.write(buf, 0, n);
                JSONObject j = new JSONObject(new String(o.toByteArray(), StandardCharsets.UTF_8));
                if (!"gagyebu".equals(j.optString("app"))) throw new JSONException("가계부 백업 파일이 아닙니다");
                Db.get(this).restore(j);
                toast("복원했습니다");
                runOnUiThread(() -> { if (web != null) web.reload(); });
            } catch (IOException | JSONException | RuntimeException e) { toast("복원하지 못했습니다: " + e.getMessage()); }
        }
    }
    private void toast(String s) { runOnUiThread(() -> Toast.makeText(this, s, Toast.LENGTH_LONG).show()); }

    class Bridge {
        @JavascriptInterface public void ready() { runOnUiThread(() -> { ready = true; goneCount = 0; Diag.pref(MainActivity.this).edit().clear().apply(); }); }
        @JavascriptInterface public String raws(String after) throws JSONException { return Db.get(MainActivity.this).raws(Long.parseLong(after)).toString(); }
        @JavascriptInterface public String docs() throws JSONException { return Db.get(MainActivity.this).docs().toString(); }
        @JavascriptInterface public void put(String json) throws JSONException { Db.get(MainActivity.this).put(new JSONObject(json)); }
        @JavascriptInterface public boolean granted() { return MainActivity.this.granted(); }
        @JavascriptInterface public boolean connected() { return Listener.connected; }
        @JavascriptInterface public void openAccess() { go(new Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS)); }
        @JavascriptInterface public void openAppInfo() { go(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName()))); }
        @JavascriptInterface public void save(String name, String mime, String body) {
            pending = body;
            runOnUiThread(() -> start(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(mime).putExtra(Intent.EXTRA_TITLE, name), SAVE));
        }
        @JavascriptInterface public void restore() { runOnUiThread(() -> start(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), OPEN)); }
        @JavascriptInterface public void share(String text) { go(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text), null)); }
        private void go(Intent i) { runOnUiThread(() -> start(i, 0)); }
        private void start(Intent i, int req) { try { startActivityForResult(i, req); } catch (RuntimeException e) { toast("화면을 열 수 없습니다"); } }
    }
}
