package com.anicube3d.app;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;

import java.io.File;
import java.io.FileNotFoundException;

/** 자랑 카드 그림 한 장만 유저가 고른 앱에 읽기 전용으로 건넨다. 밖에 공개하지 않고(exported=false) 공유할 때만 잠깐 허락한다. */
public class ShareFile extends ContentProvider {
    static final Uri URI = Uri.parse("content://com.anicube3d.app.share/anicube3d.png");

    static File file(Context c) { return new File(c.getCacheDir(), "anicube3d.png"); }

    @Override
    public boolean onCreate() { return true; }

    @Override
    public String getType(Uri u) { return "image/png"; }

    @Override
    public ParcelFileDescriptor openFile(Uri u, String mode) throws FileNotFoundException {
        if (!URI.getPath().equals(u.getPath()) || !"r".equals(mode)) throw new FileNotFoundException();
        return ParcelFileDescriptor.open(file(getContext()), ParcelFileDescriptor.MODE_READ_ONLY);
    }

    @Override
    public Cursor query(Uri u, String[] want, String s, String[] a, String o) {
        String[] cols = want != null ? want : new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE};
        Object[] row = new Object[cols.length];
        for (int i = 0; i < cols.length; i++) row[i] = OpenableColumns.DISPLAY_NAME.equals(cols[i]) ? "anicube3d.png" : OpenableColumns.SIZE.equals(cols[i]) ? (Object) file(getContext()).length() : null;
        MatrixCursor c = new MatrixCursor(cols, 1);
        c.addRow(row);
        return c;
    }

    @Override
    public Uri insert(Uri u, ContentValues v) { return null; }

    @Override
    public int delete(Uri u, String s, String[] a) { return 0; }

    @Override
    public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
}
