package io.github.lumiiifox.marginalia;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.speech.tts.TextToSpeech;
import android.util.Base64;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.Callable;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.FutureTask;
import java.util.concurrent.TimeUnit;

/**
 * What the page can ask of the phone, as window.MarginaliaNative (js/native.js wraps it): saving files to Documents, the
 * automatic backup, the clipboard, sharing, keeping the screen on, the phone's voice, a buzz, and the bar colours.
 * Only the app's own page is ever loaded in the WebView; links elsewhere open outside the app.
 */
final class Bridge {
    private final MainActivity app;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final ExecutorService disk = Executors.newSingleThreadExecutor();
    private final Map<String, Outgoing> outgoing = new ConcurrentHashMap<>();
    private TextToSpeech voice;
    private boolean voiceReady;
    private String[] waitingToSpeak;

    private static final class Outgoing {
        final String kind, name, mime;
        final File body;

        Outgoing(String kind, String name, String mime, File body) {
            this.kind = kind;
            this.name = name;
            this.mime = mime;
            this.body = body;
        }
    }

    private final boolean underTest;

    Bridge(MainActivity app, boolean underTest) {
        this.app = app;
        this.underTest = underTest;
    }

    @JavascriptInterface
    public String info() {
        try {
            return new JSONObject()
                    .put("version", BuildConfig.VERSION_NAME)
                    .put("build", BuildConfig.VERSION_CODE)
                    .put("folder", Documents.FOLDER)
                    .put("android", Build.VERSION.RELEASE)
                    .put("test", underTest)
                    .toString();
        } catch (JSONException e) {
            return "{}";
        }
    }

    /* ---------- saving a file: begin, append the bytes in pieces (base64), finish; the page hears back through NATIVE._done (js/native.js) ---------- */

    @JavascriptInterface
    public String begin(String kind, String name, String mime) {
        String id = UUID.randomUUID().toString();
        outgoing.put(id, new Outgoing("auto".equals(kind) ? "auto" : "file", Documents.safeName(name), mime == null ? "" : mime,
                new File(app.getCacheDir(), "saving-" + id)));
        return id;
    }

    @JavascriptInterface
    public boolean append(String id, String base64) {
        Outgoing o = outgoing.get(id);
        if (o == null) return false;
        try (FileOutputStream out = new FileOutputStream(o.body, true)) {
            out.write(Base64.decode(base64, Base64.DEFAULT));
            return true;
        } catch (IOException | IllegalArgumentException e) {
            Log.w(MainActivity.TAG, "saving " + o.name + ": " + e.getMessage());
            return false;
        }
    }

    @JavascriptInterface
    public void finish(String id) {
        Outgoing o = outgoing.remove(id);
        if (o == null) {
            reply(id, false, error("That file was never started."));
            return;
        }
        disk.execute(() -> {
            try {
                String saved = "auto".equals(o.kind) ? Documents.saveAutoBackup(app, o.body) : Documents.save(app, o.body, o.name, o.mime);
                reply(id, true, new JSONObject().put("name", saved).put("folder", Documents.FOLDER));
            } catch (IOException | RuntimeException | JSONException e) {
                Log.w(MainActivity.TAG, "saving " + o.name + " failed", e);
                reply(id, false, error(e.getMessage() == null ? e.toString() : e.getMessage()));
            } finally {
                //noinspection ResultOfMethodCallIgnored
                o.body.delete();
            }
        });
    }

    @JavascriptInterface
    public void cancel(String id) {
        Outgoing o = outgoing.remove(id);
        //noinspection ResultOfMethodCallIgnored
        if (o != null) o.body.delete();
    }

    private static JSONObject error(String message) {
        try {
            return new JSONObject().put("error", message == null ? "unknown" : message);
        } catch (JSONException e) {
            return new JSONObject();
        }
    }

    private void reply(String id, boolean ok, JSONObject detail) {
        String js = "typeof NATIVE!=='undefined'&&NATIVE&&NATIVE._done(" + JSONObject.quote(id) + "," + ok + "," + detail + ")";
        main.post(() -> {
            WebView w = app.web();
            if (w != null) w.evaluateJavascript(js, null);
        });
    }

    /* ---------- the clipboard ---------- */

    @JavascriptInterface
    public boolean copyText(String text) {
        return onMain(() -> {
            clipboard().setPrimaryClip(ClipData.newPlainText("Marginalia", text == null ? "" : text));
            if (BuildConfig.DEBUG) Log.d(MainActivity.TAG, "clipboard: copied " + (text == null ? 0 : text.length()) + " characters");
            return true;
        }, false);
    }

    @JavascriptInterface
    public boolean copyHtml(String html, String text) {
        return onMain(() -> {
            String plain = text == null ? "" : text;
            clipboard().setPrimaryClip(html == null || html.isEmpty() ? ClipData.newPlainText("Marginalia", plain) : ClipData.newHtmlText("Marginalia", plain, html));
            return true;
        }, false);
    }

    @JavascriptInterface
    public String readClipboard() {
        return onMain(() -> {
            ClipData c = clipboard().getPrimaryClip();
            if (BuildConfig.DEBUG) Log.d(MainActivity.TAG, "clipboard: read " + (c == null ? "nothing (has a clip: " + clipboard().hasPrimaryClip() + ", window focused: " + app.hasWindowFocus() + ")" : c.getItemCount() + " item(s)"));
            if (c == null || c.getItemCount() == 0) return "";
            CharSequence t = c.getItemAt(0).coerceToText(app);
            return t == null ? "" : t.toString();
        }, "");
    }

    private ClipboardManager clipboard() {
        return app.getSystemService(ClipboardManager.class);
    }

    /* ---------- sharing text or a link through the phone's share sheet ---------- */

    @JavascriptInterface
    public void share(String title, String text) {
        main.post(() -> {
            Intent send = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text == null ? "" : text);
            if (title != null && !title.isEmpty()) send.putExtra(Intent.EXTRA_SUBJECT, title);
            try {
                app.startActivity(Intent.createChooser(send, title == null || title.isEmpty() ? null : title));
            } catch (RuntimeException e) {
                Log.w(MainActivity.TAG, "share failed", e);
            }
        });
    }

    @JavascriptInterface
    public void open(String url) {
        if (url == null) return;
        main.post(() -> app.openOutside(Uri.parse(url)));
    }

    /* ---------- the screen, the bars, a buzz ---------- */

    @JavascriptInterface
    public void keepAwake(boolean on) {
        main.post(() -> app.keepAwake(on));
    }

    @JavascriptInterface
    public void setBars(String color) {
        final int c;
        try {
            c = Color.parseColor(color == null ? "" : color.trim());
        } catch (IllegalArgumentException e) {
            return;
        }
        main.post(() -> app.setBars(c));
    }

    @JavascriptInterface
    public void vibrate(String pattern) {
        Vibrator v = app.getSystemService(Vibrator.class);
        if (v == null || !v.hasVibrator() || pattern == null) return;
        try {
            if (pattern.trim().startsWith("[")) {
                JSONArray a = new JSONArray(pattern);
                if (a.length() == 0) {
                    v.cancel();
                    return;
                }
                long[] timings = new long[a.length() + 1]; // the web's pattern starts buzzing; Android's starts with a pause
                for (int i = 0; i < a.length(); i++) timings[i + 1] = Math.max(0, a.optLong(i));
                v.vibrate(VibrationEffect.createWaveform(timings, -1));
            } else {
                long ms = Long.parseLong(pattern.trim());
                if (ms <= 0) v.cancel();
                else v.vibrate(VibrationEffect.createOneShot(ms, VibrationEffect.DEFAULT_AMPLITUDE));
            }
        } catch (JSONException | NumberFormatException | SecurityException e) {
            Log.d(MainActivity.TAG, "vibrate: " + e.getMessage());
        }
    }

    /* ---------- the phone's own voice, for "Hear it said" ---------- */

    @JavascriptInterface
    public void speak(String text, String lang, float rate) {
        main.post(() -> {
            if (voice == null) {
                waitingToSpeak = new String[]{text, lang, Float.toString(rate)};
                voice = new TextToSpeech(app, status -> {
                    voiceReady = status == TextToSpeech.SUCCESS;
                    String[] w = waitingToSpeak;
                    waitingToSpeak = null;
                    if (voiceReady && w != null) say(w[0], w[1], Float.parseFloat(w[2]));
                });
            } else if (voiceReady) {
                say(text, lang, rate);
            } else {
                waitingToSpeak = new String[]{text, lang, Float.toString(rate)};
            }
        });
    }

    private void say(String text, String lang, float rate) {
        if (voice == null || text == null) return;
        Locale l = lang == null || lang.isEmpty() ? Locale.ENGLISH : Locale.forLanguageTag(lang);
        if (voice.isLanguageAvailable(l) >= TextToSpeech.LANG_AVAILABLE) voice.setLanguage(l);
        voice.setSpeechRate(rate > 0 ? rate : 1f);
        voice.speak(text, TextToSpeech.QUEUE_FLUSH, null, "marginalia");
    }

    @JavascriptInterface
    public void stopSpeaking() {
        main.post(() -> {
            waitingToSpeak = null;
            if (voice != null) voice.stop();
        });
    }

    void close() {
        disk.shutdown(); // a file being saved still finishes
        if (voice != null) voice.shutdown();
    }

    /** Runs on the main thread and waits a moment for the answer, which the page needs at once. */
    private <T> T onMain(Callable<T> job, T otherwise) {
        FutureTask<T> task = new FutureTask<>(job);
        main.post(task);
        try {
            return task.get(3, TimeUnit.SECONDS);
        } catch (Exception e) {
            Log.w(MainActivity.TAG, "clipboard: " + e.getMessage());
            return otherwise;
        }
    }
}
