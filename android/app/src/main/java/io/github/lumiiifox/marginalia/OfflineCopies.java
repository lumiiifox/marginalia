package io.github.lumiiifox.marginalia;

import android.content.Context;
import android.net.Uri;
import android.util.Log;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.HashMap;
import java.util.Map;
import java.util.Set;

/**
 * The fonts (Google Fonts) and the reading libraries (cdnjs) the page loads, kept in the app's own storage the first time they
 * come, so the app looks and works the same with no connection. The website's service worker does this job in Chrome; in the
 * app there is no service worker. Every address kept is versioned and never changes, and each library is still checked against
 * its SHA-384 by the page itself.
 */
final class OfflineCopies {
    private static final Set<String> HOSTS = Set.of("cdnjs.cloudflare.com", "fonts.googleapis.com", "fonts.gstatic.com");
    private final File dir;
    private final String agent;

    OfflineCopies(Context c) {
        dir = new File(c.getFilesDir(), "offline");
        //noinspection ResultOfMethodCallIgnored
        dir.mkdirs();
        String a;
        try {
            a = WebSettings.getDefaultUserAgent(c);
        } catch (RuntimeException e) {
            a = null;
        }
        agent = a;
    }

    static boolean keeps(Uri u) {
        return "https".equals(u.getScheme()) && HOSTS.contains(u.getHost());
    }

    /** The kept copy, fetched and kept first if there is none yet; null lets the WebView load it as usual. */
    WebResourceResponse get(Uri u) {
        String url = u.toString();
        String key = sha1(url);
        File body = new File(dir, key), type = new File(dir, key + ".type");
        try {
            if (!body.exists() || !type.exists()) fetch(url, body, type);
            String contentType = read(type);
            String mime = contentType.split(";")[0].trim();
            String charset = null;
            int at = contentType.toLowerCase().indexOf("charset=");
            if (at >= 0) charset = contentType.substring(at + 8).trim().replace("\"", "");
            WebResourceResponse r = new WebResourceResponse(mime.isEmpty() ? "application/octet-stream" : mime, charset, new FileInputStream(body));
            Map<String, String> h = new HashMap<>();
            h.put("Access-Control-Allow-Origin", "*"); // the page loads these with crossorigin, as on the website
            h.put("Cache-Control", "public, max-age=31536000, immutable");
            h.put("Content-Type", contentType);
            r.setResponseHeaders(h);
            return r;
        } catch (IOException e) {
            Log.d(MainActivity.TAG, "no copy of " + url + ": " + e.getMessage());
            return null;
        }
    }

    private synchronized void fetch(String url, File body, File type) throws IOException {
        if (body.exists() && type.exists()) return; // another request kept it meanwhile
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(8000);
        c.setReadTimeout(20000);
        if (agent != null) c.setRequestProperty("User-Agent", agent); // Google Fonts picks the font format by browser
        try {
            if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode());
            String contentType = c.getContentType();
            File part = new File(body.getPath() + ".part");
            try (InputStream in = c.getInputStream(); OutputStream out = new FileOutputStream(part)) {
                copy(in, out);
            }
            try (OutputStream out = new FileOutputStream(type)) {
                out.write((contentType == null ? "application/octet-stream" : contentType).getBytes(StandardCharsets.UTF_8));
            }
            if (!part.renameTo(body)) throw new IOException("couldn't keep the copy");
        } finally {
            c.disconnect();
        }
    }

    static void copy(InputStream in, OutputStream out) throws IOException {
        byte[] buf = new byte[64 * 1024];
        for (int n; (n = in.read(buf)) > 0; ) out.write(buf, 0, n);
    }

    private static String read(File f) throws IOException {
        try (InputStream in = new FileInputStream(f)) {
            byte[] b = new byte[(int) f.length()];
            int off = 0;
            for (int n; off < b.length && (n = in.read(b, off, b.length - off)) > 0; ) off += n;
            return new String(b, 0, off, StandardCharsets.UTF_8);
        }
    }

    private static String sha1(String s) {
        try {
            byte[] d = MessageDigest.getInstance("SHA-1").digest(s.getBytes(StandardCharsets.UTF_8));
            StringBuilder b = new StringBuilder();
            for (byte x : d) b.append(String.format("%02x", x));
            return b.toString();
        } catch (Exception e) {
            return Integer.toHexString(s.hashCode());
        }
    }
}
