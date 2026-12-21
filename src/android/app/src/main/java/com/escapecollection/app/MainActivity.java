package com.escapecollection.app;

import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.SystemClock;
import android.os.Vibrator;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.view.WindowInsets;
import android.widget.FrameLayout;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;
import android.graphics.Insets;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.InputStream;
import java.io.OutputStream;
import java.util.HashMap;
import java.util.Map;

public class MainActivity extends Activity {
    static final String HOST = "appassets.androidplatform.net";
    static final String START = "https://" + HOST + "/index.html";
    WebView web;
    long lastBack = 0;
    String pendingImg = null;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#070a09"));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        web.addJavascriptInterface(new Bridge(), "Android");
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                String p = u.getPath();
                if (p == null || p.equals("/") || p.isEmpty()) p = "/index.html";
                try {
                    InputStream in = getAssets().open(p.substring(1));
                    Map<String, String> h = new HashMap<String, String>();
                    h.put("Cache-Control", "no-cache");
                    return new WebResourceResponse(mime(p), mime(p).startsWith("text") ? "utf-8" : null, 200, "OK", h, in);
                } catch (Exception e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<String, String>(), null);
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, String url) {
                Uri u = Uri.parse(url);
                if (HOST.equals(u.getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) {}
                return true;
            }
        });
        final FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#070a09"));
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            public WindowInsets onApplyWindowInsets(View v, WindowInsets in) {
                int l, t, r, bt;
                if (Build.VERSION.SDK_INT >= 30) {
                    Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                    l = i.left; t = i.top; r = i.right; bt = i.bottom;
                } else {
                    l = in.getSystemWindowInsetLeft(); t = in.getSystemWindowInsetTop(); r = in.getSystemWindowInsetRight(); bt = in.getSystemWindowInsetBottom();
                }
                v.setPadding(l, t, r, bt);
                return in;
            }
        });
        setContentView(root);
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, new OnBackInvokedCallback() {
                public void onBackInvoked() { handleBack(); }
            });
        }
        if (b != null) web.restoreState(b);
        else web.loadUrl(START);
    }

    static String mime(String p) {
        p = p.toLowerCase();
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }

    @Override
    protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }

    @Override
    protected void onPause() { super.onPause(); web.evaluateJavascript("window.__aPause&&window.__aPause()", null); web.onPause(); }

    @Override
    protected void onResume() { super.onResume(); web.onResume(); web.evaluateJavascript("window.__aResume&&window.__aResume()", null); }

    @Override
    public void onBackPressed() { handleBack(); }

    void handleBack() {
        web.evaluateJavascript("(function(){try{return !!(window.__aBack&&window.__aBack())}catch(e){return false}})()", new ValueCallback<String>() {
            public void onReceiveValue(String v) {
                if ("true".equals(v)) return;
                long now = SystemClock.elapsedRealtime();
                if (now - lastBack < 2000) finish();
                else { lastBack = now; Toast.makeText(MainActivity.this, "한 번 더 누르면 종료돼요", Toast.LENGTH_SHORT).show(); }
            }
        });
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        if (code == 7 && pendingImg != null) {
            boolean ok = res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED;
            final String img = pendingImg; pendingImg = null;
            final boolean saved = ok && store(img) != null;
            web.evaluateJavascript("window.__aSaved&&window.__aSaved(" + saved + ")", null);
        }
    }

    Uri store(String b64) {
        try {
            byte[] data = Base64.decode(b64, Base64.DEFAULT);
            String name = "escape-record-" + System.currentTimeMillis() + ".png";
            if (Build.VERSION.SDK_INT >= 29) {
                ContentValues cv = new ContentValues();
                cv.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
                cv.put(MediaStore.MediaColumns.MIME_TYPE, "image/png");
                cv.put("relative_path", Environment.DIRECTORY_PICTURES + "/방탈출");
                cv.put("is_pending", 1);
                Uri uri = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, cv);
                if (uri == null) return null;
                OutputStream os = getContentResolver().openOutputStream(uri);
                os.write(data); os.close();
                cv.clear(); cv.put("is_pending", 0);
                getContentResolver().update(uri, cv, null, null);
                return uri;
            } else {
                Bitmap bm = BitmapFactory.decodeByteArray(data, 0, data.length);
                String u = MediaStore.Images.Media.insertImage(getContentResolver(), bm, name, "방탈출 기록");
                return u == null ? null : Uri.parse(u);
            }
        } catch (Exception e) { return null; }
    }

    class Bridge {
        @JavascriptInterface
        public void vibrate(String pattern) {
            try {
                Vibrator vb = (Vibrator) getSystemService(VIBRATOR_SERVICE);
                if (vb == null || !vb.hasVibrator()) return;
                String[] parts = pattern.replaceAll("[\\[\\] ]", "").split(",");
                long[] p = new long[parts.length + 1];
                p[0] = 0;
                for (int i = 0; i < parts.length; i++) p[i + 1] = parts[i].isEmpty() ? 0 : Long.parseLong(parts[i]);
                if (p.length == 2 && p[1] == 0) { vb.cancel(); return; }
                vb.vibrate(p, -1);
            } catch (Exception ignored) {}
        }

        @JavascriptInterface
        public String saveImage(String b64) {
            if (Build.VERSION.SDK_INT < 29 && checkSelfPermission(android.Manifest.permission.WRITE_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
                pendingImg = b64;
                runOnUiThread(new Runnable() { public void run() { requestPermissions(new String[]{android.Manifest.permission.WRITE_EXTERNAL_STORAGE}, 7); } });
                return "wait";
            }
            return store(b64) != null ? "ok" : "fail";
        }

        @JavascriptInterface
        public String shareImage(String b64) {
            if (Build.VERSION.SDK_INT < 29 && checkSelfPermission(android.Manifest.permission.WRITE_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
                pendingImg = b64;
                runOnUiThread(new Runnable() { public void run() { requestPermissions(new String[]{android.Manifest.permission.WRITE_EXTERNAL_STORAGE}, 7); } });
                return "wait";
            }
            final Uri u = store(b64);
            if (u == null) return "fail";
            runOnUiThread(new Runnable() { public void run() {
                Intent i = new Intent(Intent.ACTION_SEND);
                i.setType("image/png");
                i.putExtra(Intent.EXTRA_STREAM, u);
                i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                startActivity(Intent.createChooser(i, "기록 카드 공유"));
            } });
            return "ok";
        }
    }
}
