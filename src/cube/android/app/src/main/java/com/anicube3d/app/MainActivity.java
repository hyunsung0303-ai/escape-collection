package com.anicube3d.app;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.util.Base64;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;

import java.io.FileOutputStream;
import java.util.HashMap;
import java.util.Map;

/**
 * 공개 사이트의 게임을 보여주는 앱.
 * 첫 실행은 앱에 담긴 파일로 연다(인터넷이 없어도 된다). 그 사이 서비스워커(cube/sw.js)가 사이트의 최신 파일을 받아 두고,
 * 그 뒤로는 서비스워커가 화면을 맡으므로 사이트에 반영한 내용이 앱 업데이트 없이 유저에게 간다.
 * 주소가 사이트와 같아서 두 경우의 기록(localStorage)도 하나다.
 */
public class MainActivity extends Activity {
    static final String HOST = "hyunsung0303-ai.github.io", PATH = "/escape-collection/cube/", START = "https://" + HOST + PATH;
    FrameLayout root;
    WebView web;
    long lastBack = 0, lastGone = 0;
    int gone = 0;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#2c4fa3"));
        root.setOnApplyWindowInsetsListener((v, in) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            }
            v.setPadding(in.getSystemWindowInsetLeft(), in.getSystemWindowInsetTop(), in.getSystemWindowInsetRight(), in.getSystemWindowInsetBottom());
            return in.consumeSystemWindowInsets();
        });
        setContentView(root);
        if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        open();
    }

    void open() {
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#2c4fa3"));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        s.setUserAgentString(s.getUserAgentString() + " AnicubeApp/" + BuildConfig.VERSION_NAME + " " + BuildConfig.GAME); // 앱에 담긴 버전을 게임에 알린다
        web.setWebChromeClient(new WebChromeClient());
        web.addJavascriptInterface(new Bridge(), "AnicubeApp"); // 이 화면에는 우리 사이트만 열린다(다른 주소는 shouldOverrideUrlLoading이 밖으로 보낸다)
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { // 서비스워커가 맡기 전의 요청만 여기로 온다
                Uri u = r.getUrl();
                String p = u.getPath();
                if (!HOST.equals(u.getHost()) || p == null || !p.startsWith(PATH) || p.endsWith("/sw.js") || !"GET".equals(r.getMethod())) return null;
                p = p.substring(PATH.length());
                if (p.isEmpty()) p = "index.html";
                try {
                    Map<String, String> h = new HashMap<>();
                    h.put("Cache-Control", "no-store");
                    return new WebResourceResponse(mime(p), p.endsWith("png") || p.endsWith("woff2") ? null : "utf-8", 200, "OK", h, getAssets().open("cube/" + p));
                } catch (Exception e) { return null; }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost()) && u.getPath() != null && u.getPath().startsWith(PATH)) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true;
            }

            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { // 메모리가 모자라 화면이 꺼지면 다시 연다. 하던 판은 이어하기로 남아 있다
                if (v != web) return true;
                long now = SystemClock.elapsedRealtime();
                gone = now - lastGone < 60000 ? gone + 1 : 1;
                lastGone = now;
                root.removeAllViews();
                v.destroy();
                web = null;
                if (gone < 3) open(); // 1분 안에 거듭 꺼지면 끝없이 다시 열지 않고 알린다
                else { Toast.makeText(MainActivity.this, "화면을 열지 못했어요. 다른 앱을 닫고 다시 켜 주세요.", Toast.LENGTH_LONG).show(); finish(); }
                return true;
            }
        });
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        String u = BuildConfig.DEBUG ? getIntent().getStringExtra("u") : null; // 시험용 빌드에서만 다른 주소를 열 수 있다
        if (BuildConfig.DEBUG) WebView.setWebContentsDebuggingEnabled(true);
        web.loadUrl(u != null ? u : START);
    }

    /** 게임(cube/share.js)이 부르는 휴대폰 공유 창. png는 'data:image/png;base64,…' 또는 빈 글 */
    class Bridge {
        @JavascriptInterface
        public void share(String png, String text) {
            Intent i = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text);
            if (png != null && png.startsWith("data:image/png;base64,")) {
                try (FileOutputStream f = new FileOutputStream(ShareFile.file(MainActivity.this))) {
                    f.write(Base64.decode(png.substring(22), Base64.DEFAULT));
                    i.setType("image/png").putExtra(Intent.EXTRA_STREAM, ShareFile.URI).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION).setClipData(ClipData.newRawUri("", ShareFile.URI));
                } catch (Exception e) { i.setType("text/plain"); i.removeExtra(Intent.EXTRA_STREAM); } // 그림을 못 만들면 링크만 보낸다
            }
            runOnUiThread(() -> { try { startActivity(Intent.createChooser(i, null)); } catch (Exception ignored) { } });
        }
    }

    static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".webmanifest")) return "application/manifest+json";
        return "application/octet-stream";
    }

    @Override
    protected void onPause() { super.onPause(); if (web != null) web.onPause(); }

    @Override
    protected void onResume() { super.onResume(); if (web != null) web.onResume(); }

    @Override
    protected void onDestroy() { root.removeAllViews(); if (web != null) web.destroy(); super.onDestroy(); }

    @Override
    public void onBackPressed() { back(); }

    void back() { // 게임이나 진열장에서는 첫 화면으로, 첫 화면에서는 두 번 눌러 종료
        if (web != null && web.canGoBack()) { web.goBack(); return; }
        long now = SystemClock.elapsedRealtime();
        if (now - lastBack < 2000) finish();
        else { lastBack = now; Toast.makeText(this, "한 번 더 누르면 종료돼요", Toast.LENGTH_SHORT).show(); }
    }
}
