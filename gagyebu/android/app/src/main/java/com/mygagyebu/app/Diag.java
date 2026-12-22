package com.mygagyebu.app;

import android.app.Activity;
import android.app.ActivityManager;
import android.app.ApplicationExitInfo;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.os.Build;
import android.util.Log;
import android.webkit.WebView;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

/** 앱이 안 켜질 때 원인을 화면에 보여준다. 거래 내용은 담지 않는다. */
final class Diag {
    static final StringBuilder page = new StringBuilder();
    static SharedPreferences pref(Context c) { return c.getSharedPreferences("diag", Context.MODE_PRIVATE); }

    static void install(Context c) {
        Context app = c.getApplicationContext();
        Thread.UncaughtExceptionHandler old = Thread.getDefaultUncaughtExceptionHandler();
        if (old instanceof Handler) return;
        Thread.setDefaultUncaughtExceptionHandler(new Handler(app, old));
    }
    private static final class Handler implements Thread.UncaughtExceptionHandler {
        final Context c; final Thread.UncaughtExceptionHandler old;
        Handler(Context c, Thread.UncaughtExceptionHandler old) { this.c = c; this.old = old; }
        @Override public void uncaughtException(Thread t, Throwable e) {
            try { String s = Log.getStackTraceString(e); pref(c).edit().putString("crash", s.substring(0, Math.min(3000, s.length()))).commit(); } catch (Throwable ignored) { }
            if (old != null) old.uncaughtException(t, e);
        }
    }

    static String report(Activity a, String why) {
        StringBuilder s = new StringBuilder("자동 가계부 진단\n").append(why).append("\n\n기종: ").append(Build.MANUFACTURER).append(' ').append(Build.MODEL)
            .append("\n안드로이드: ").append(Build.VERSION.RELEASE).append(" (").append(Build.VERSION.SDK_INT).append(")\n");
        try { s.append("앱: ").append(a.getPackageManager().getPackageInfo(a.getPackageName(), 0).versionName).append('\n'); } catch (Exception ignored) { }
        try { PackageInfo w = WebView.getCurrentWebViewPackage(); s.append("웹뷰: ").append(w == null ? "없음" : w.packageName + " " + w.versionName).append('\n'); } catch (Throwable e) { s.append("웹뷰: ").append(e).append('\n'); }
        String crash = pref(a).getString("crash", "");
        if (!crash.isEmpty()) s.append("\n[오류]\n").append(crash).append('\n');
        if (page.length() > 0) s.append("\n[화면 오류]\n").append(page).append('\n');
        if (Build.VERSION.SDK_INT >= 30) try {
            for (ApplicationExitInfo i : a.getSystemService(ActivityManager.class).getHistoricalProcessExitReasons(null, 0, 3))
                s.append("\n종료: 이유 ").append(i.getReason()).append(", 상태 ").append(i.getStatus()).append(", ").append(i.getProcessName()).append(", ").append(i.getDescription());
        } catch (RuntimeException ignored) { }
        return s.toString();
    }

    static void show(Activity a, String why, Runnable retry) {
        String text = report(a, why);
        LinearLayout l = new LinearLayout(a); l.setOrientation(LinearLayout.VERTICAL); l.setBackgroundColor(0xFFFFFFFF);
        int p = (int) (20 * a.getResources().getDisplayMetrics().density); l.setPadding(p, p * 3, p, p * 3);
        TextView h = new TextView(a); h.setText("화면을 열지 못했습니다.\n이 화면을 캡처하거나 '내용 복사'를 눌러 보내주세요. 거래 내용은 들어 있지 않습니다."); h.setTextSize(17); h.setTextColor(0xFF1B211E); l.addView(h);
        Button copy = new Button(a); copy.setText("내용 복사"); l.addView(copy);
        copy.setOnClickListener(v -> { a.getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("진단", text)); Toast.makeText(a, "복사했습니다", Toast.LENGTH_SHORT).show(); });
        Button again = new Button(a); again.setText("다시 열기"); l.addView(again); again.setOnClickListener(v -> retry.run());
        TextView t = new TextView(a); t.setText(text); t.setTextSize(12); t.setTextColor(0xFF444444); t.setTextIsSelectable(true); l.addView(t);
        ScrollView sv = new ScrollView(a); sv.setBackgroundColor(0xFFFFFFFF); sv.addView(l); a.setContentView(sv);
    }
}
