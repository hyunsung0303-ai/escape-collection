package com.mygagyebu.app;

import android.app.Notification;
import android.content.ComponentName;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.os.Parcelable;
import android.provider.Telephony;
import android.service.notification.NotificationListenerService;
import android.service.notification.StatusBarNotification;
import android.util.Log;

public class Listener extends NotificationListenerService {
    static volatile boolean connected = false;
    static volatile Runnable onNew = null;

    @Override public void onListenerConnected() {
        connected = true;
        // 꺼져 있던 동안 온 알림 중 아직 알림창에 남아 있는 것을 줍는다
        try { StatusBarNotification[] a = getActiveNotifications(); if (a != null) for (StatusBarNotification s : a) handle(s); }
        catch (RuntimeException e) { Log.w("gagyebu", "active", e); }
        if (onNew != null) onNew.run();
    }
    @Override public void onListenerDisconnected() {
        connected = false;
        requestRebind(new ComponentName(this, Listener.class));
    }
    @Override public void onNotificationPosted(StatusBarNotification s) {
        try { if (handle(s) && onNew != null) onNew.run(); } catch (RuntimeException e) { Log.w("gagyebu", "post", e); }
    }

    private static String str(CharSequence c) { return c == null ? "" : c.toString().trim(); }

    private boolean handle(StatusBarNotification s) {
        String pkg = s.getPackageName();
        if (pkg.equals(getPackageName())) return false;
        Notification n = s.getNotification(); Bundle x = n.extras;
        if (x == null) return false;
        String title = str(x.getCharSequence(Notification.EXTRA_TITLE));
        boolean sms = Filter.isSms(pkg, Telephony.Sms.getDefaultSmsPackage(this)), chat = sms || Filter.isKakao(pkg);
        String label = pkg;
        try { PackageManager pm = getPackageManager(); label = pm.getApplicationLabel(pm.getApplicationInfo(pkg, 0)).toString(); } catch (PackageManager.NameNotFoundException ignored) { }

        // 문자·카톡은 한 알림에 여러 메시지가 쌓인다 → 메시지마다 제 시각으로 저장
        Parcelable[] ms = x.getParcelableArray(Notification.EXTRA_MESSAGES);
        boolean any = false;
        if (ms != null && ms.length > 0) {
            for (Parcelable p : ms) if (p instanceof Bundle) {
                Bundle b = (Bundle) p; String t = str(b.getCharSequence("text")); long ts = b.getLong("time", s.getPostTime());
                String who = str(b.getCharSequence("sender")); String ti = title.isEmpty() ? who : title;
                if (!t.isEmpty() && Filter.keep(pkg, sms, chat ? ti : label + " " + ti, t))
                    any |= Db.get(this).addRaw(pkg, label, ti, t, ts, chat, false);
            }
            return any;
        }
        if ((n.flags & Notification.FLAG_GROUP_SUMMARY) != 0 && x.getCharSequenceArray(Notification.EXTRA_TEXT_LINES) != null) return false;
        String text = str(x.getCharSequence(Notification.EXTRA_TEXT)), big = str(x.getCharSequence(Notification.EXTRA_BIG_TEXT));
        if (big.length() > text.length()) text = big;
        if (text.isEmpty() && title.isEmpty()) return false;
        if (!Filter.keep(pkg, sms, chat ? title : label + " " + title, text)) return false;
        return Db.get(this).addRaw(pkg, label, title, text, s.getPostTime(), chat, true);
    }
}
