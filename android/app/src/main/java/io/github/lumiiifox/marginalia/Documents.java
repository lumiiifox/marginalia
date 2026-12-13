package io.github.lumiiifox.marginalia;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.net.Uri;
import android.os.Environment;
import android.provider.MediaStore;
import android.webkit.MimeTypeMap;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.Locale;

/**
 * Files the app saves for you, in the phone's Documents folder under Marginalia, where the Files app finds them and where
 * they stay even if the app is uninstalled: backups, exports and the automatic backup.
 */
final class Documents {
    static final String FOLDER = Environment.DIRECTORY_DOCUMENTS + "/Marginalia";
    static final String AUTO = "marginalia-auto-backup.json";
    static final String AUTO_PREVIOUS = "marginalia-auto-backup-previous.json";
    private static final String AUTO_NEW = "marginalia-auto-backup-new.json";

    private Documents() {
    }

    /** A new file in Documents/Marginalia with the contents of {@code body}; the name it got (Android adds " (1)" to a taken one). */
    static String save(Context c, File body, String name, String mime) throws IOException {
        Uri u = write(c, body, name, mime);
        ContentValues v = new ContentValues();
        v.put(MediaStore.MediaColumns.IS_PENDING, 0);
        c.getContentResolver().update(u, v, null, null);
        return nameOf(c, u, name);
    }

    /**
     * The automatic backup: the newest is marginalia-auto-backup.json and the one before it marginalia-auto-backup-previous.json,
     * so a mistake noticed a day late can still be undone. The new file is written in full before either old one is touched.
     */
    static String saveAutoBackup(Context c, File body) throws IOException {
        ContentResolver cr = c.getContentResolver();
        SharedPreferences sp = c.getSharedPreferences("auto-backup", Context.MODE_PRIVATE);
        Uri fresh = write(c, body, AUTO_NEW, "application/json");
        Uri current = parse(sp.getString("current", null)), previous = parse(sp.getString("previous", null));
        if (previous != null) {
            try {
                cr.delete(previous, null, null);
            } catch (RuntimeException ignored) {
                // already gone (deleted in the Files app, say)
            }
        }
        Uri kept = null;
        if (current != null) {
            try {
                ContentValues v = new ContentValues();
                v.put(MediaStore.MediaColumns.DISPLAY_NAME, AUTO_PREVIOUS);
                if (cr.update(current, v, null, null) > 0) kept = current;
            } catch (RuntimeException ignored) {
                // already gone
            }
        }
        ContentValues v = new ContentValues();
        v.put(MediaStore.MediaColumns.DISPLAY_NAME, AUTO);
        v.put(MediaStore.MediaColumns.IS_PENDING, 0);
        try {
            cr.update(fresh, v, null, null);
        } catch (RuntimeException e) {
            // the name is taken by a file this copy of the app didn't make (from before a reinstall): keep the new one's name
            ContentValues ready = new ContentValues();
            ready.put(MediaStore.MediaColumns.IS_PENDING, 0);
            cr.update(fresh, ready, null, null);
        }
        sp.edit().putString("current", fresh.toString()).putString("previous", kept == null ? null : kept.toString()).apply();
        return nameOf(c, fresh, AUTO);
    }

    /** Writes the file while it is hidden from other apps (pending), so no one ever sees half of it. */
    private static Uri write(Context c, File body, String name, String mime) throws IOException {
        ContentResolver cr = c.getContentResolver();
        ContentValues v = new ContentValues();
        v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
        v.put(MediaStore.MediaColumns.MIME_TYPE, typeFor(name, mime));
        v.put(MediaStore.MediaColumns.RELATIVE_PATH, FOLDER);
        v.put(MediaStore.MediaColumns.IS_PENDING, 1);
        Uri u = cr.insert(MediaStore.Files.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY), v);
        if (u == null) throw new IOException("The phone didn't make a new file in Documents.");
        try (InputStream in = new FileInputStream(body); OutputStream out = cr.openOutputStream(u, "w")) {
            if (out == null) throw new IOException("The phone didn't open the new file.");
            OfflineCopies.copy(in, out);
        } catch (IOException | RuntimeException e) {
            try {
                cr.delete(u, null, null);
            } catch (RuntimeException ignored) {
                // nothing more to do
            }
            throw e instanceof IOException ? (IOException) e : new IOException(e.getMessage(), e);
        }
        return u;
    }

    /**
     * The type Android itself gives the name's extension, so it never adds an extension of its own (".md.txt"); a type it
     * doesn't know (BibTeX, say) goes as plain bytes, which keeps the name as it is.
     */
    static String typeFor(String name, String mime) {
        int dot = name.lastIndexOf('.');
        if (dot > 0) {
            String known = MimeTypeMap.getSingleton().getMimeTypeFromExtension(name.substring(dot + 1).toLowerCase(Locale.ROOT));
            if (known != null) return known;
        }
        return "application/octet-stream";
    }

    private static String nameOf(Context c, Uri u, String fallback) {
        try (Cursor q = c.getContentResolver().query(u, new String[]{MediaStore.MediaColumns.DISPLAY_NAME}, null, null, null)) {
            if (q != null && q.moveToFirst()) return q.getString(0);
        } catch (RuntimeException ignored) {
            // fall back to the name asked for
        }
        return fallback;
    }

    private static Uri parse(String s) {
        return s == null ? null : Uri.parse(s);
    }

    /** A file name that is safe on any phone: no folders, no characters Android refuses. */
    static String safeName(String name) {
        String n = name == null ? "" : name.replaceAll("[\\\\/:*?\"<>|\\p{Cntrl}]", "-").trim();
        if (n.isEmpty() || n.startsWith(".")) n = "marginalia" + n;
        return n.length() > 120 ? n.substring(0, 120) : n;
    }
}
