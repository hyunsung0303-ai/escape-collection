package com.mygagyebu.app;

import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteOpenHelper;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** raw = 받은 알림 원문(절대 고치지 않음), doc = 장부·설정 JSON */
final class Db extends SQLiteOpenHelper {
    private static Db one;
    static synchronized Db get(Context c) { if (one == null) one = new Db(c.getApplicationContext()); return one; }
    private Db(Context c) { super(c, "gagyebu.db", null, 1); }

    @Override public void onCreate(SQLiteDatabase d) {
        d.execSQL("CREATE TABLE raw(id INTEGER PRIMARY KEY AUTOINCREMENT, pkg TEXT NOT NULL, label TEXT, title TEXT, text TEXT NOT NULL, ts INTEGER NOT NULL, chat INTEGER, UNIQUE(pkg, ts, text))");
        d.execSQL("CREATE TABLE doc(k TEXT PRIMARY KEY, v TEXT NOT NULL)");
    }
    @Override public void onUpgrade(SQLiteDatabase d, int a, int b) { }

    /** @param reposted 같은 알림이 시각만 바뀌어 다시 뜰 수 있는 경우(자체 시각이 없는 알림) */
    synchronized boolean addRaw(String pkg, String label, String title, String text, long ts, boolean chat, boolean reposted) {
        SQLiteDatabase d = getWritableDatabase();
        if (reposted) try (Cursor c = d.rawQuery("SELECT 1 FROM raw WHERE pkg=? AND text=? AND title=? AND abs(ts-?)<60000 LIMIT 1", new String[]{pkg, text, title, "" + ts})) {
            if (c.moveToFirst()) return false;
        }
        ContentValues v = new ContentValues();
        v.put("pkg", pkg); v.put("label", label); v.put("title", title); v.put("text", text); v.put("ts", ts); v.put("chat", chat ? 1 : 0);
        return d.insertWithOnConflict("raw", null, v, SQLiteDatabase.CONFLICT_IGNORE) > 0;
    }

    JSONArray raws(long after) throws JSONException {
        JSONArray a = new JSONArray();
        try (Cursor c = getReadableDatabase().rawQuery("SELECT id,pkg,label,title,text,ts,chat FROM raw WHERE id>? ORDER BY id", new String[]{"" + after})) {
            while (c.moveToNext()) a.put(new JSONObject().put("id", c.getLong(0)).put("pkg", c.getString(1)).put("label", c.getString(2))
                .put("title", c.getString(3)).put("text", c.getString(4)).put("ts", c.getLong(5)).put("chat", c.getInt(6) == 1));
        }
        return a;
    }

    JSONObject docs() throws JSONException {
        JSONObject o = new JSONObject();
        try (Cursor c = getReadableDatabase().rawQuery("SELECT k,v FROM doc", null)) { while (c.moveToNext()) o.put(c.getString(0), c.getString(1)); }
        return o;
    }

    /** {k: 문자열 | null(삭제)} 를 한 번에 저장 — 도중에 꺼져도 반만 저장되지 않는다 */
    synchronized void put(JSONObject o) throws JSONException {
        SQLiteDatabase d = getWritableDatabase();
        d.beginTransaction();
        try { putAll(d, o); d.setTransactionSuccessful(); } finally { d.endTransaction(); }
    }
    private void putAll(SQLiteDatabase d, JSONObject o) throws JSONException {
        for (java.util.Iterator<String> it = o.keys(); it.hasNext(); ) {
            String k = it.next();
            if (o.isNull(k)) d.delete("doc", "k=?", new String[]{k});
            else { ContentValues v = new ContentValues(); v.put("k", k); v.put("v", o.getString(k)); d.insertWithOnConflict("doc", null, v, SQLiteDatabase.CONFLICT_REPLACE); }
        }
    }

    synchronized void restore(JSONObject b) throws JSONException {
        JSONArray r = b.getJSONArray("raws"); JSONObject docs = b.getJSONObject("docs");
        SQLiteDatabase d = getWritableDatabase();
        d.beginTransaction();
        try {
            d.delete("raw", null, null); d.delete("doc", null, null);
            for (int i = 0; i < r.length(); i++) {
                JSONObject x = r.getJSONObject(i); ContentValues v = new ContentValues();
                v.put("id", x.getLong("id")); v.put("pkg", x.getString("pkg")); v.put("label", x.optString("label")); v.put("title", x.optString("title"));
                v.put("text", x.getString("text")); v.put("ts", x.getLong("ts")); v.put("chat", x.optBoolean("chat") ? 1 : 0);
                d.insertOrThrow("raw", null, v);
            }
            putAll(d, docs);
            d.setTransactionSuccessful();
        } finally { d.endTransaction(); }
    }
}
