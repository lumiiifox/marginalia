package io.github.lumiiifox.marginalia;

import android.annotation.SuppressLint;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.util.Log;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.MimeTypeMap;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.WebViewAssetLoader;

import java.util.LinkedHashSet;
import java.util.Locale;
import java.util.Set;

/**
 * Marginalia as an Android app. The app's files (the same ones as the website) are packed into the app and shown in a WebView
 * at https://appassets.androidplatform.net, an address Android reserves for an app's own files: nothing is fetched for them,
 * and the library lives in this app's private storage, which only uninstalling the app or clearing its storage removes.
 */
public class MainActivity extends AppCompatActivity {
    static final String HOST = "appassets.androidplatform.net";
    static final String START = "https://" + HOST + "/index.html";
    static final String TAG = "Marginalia";

    private FrameLayout root;
    private WebView web;
    private WebViewAssetLoader files;
    private OfflineCopies offline;
    private Bridge bridge;
    private ValueCallback<Uri[]> pendingChoice;

    // the phone's file picker, for Import, Restore and choosing a cover
    private final ActivityResultLauncher<Intent> picker = registerForActivityResult(
            new ActivityResultContracts.StartActivityForResult(), result -> {
                ValueCallback<Uri[]> cb = pendingChoice;
                pendingChoice = null;
                if (cb != null) cb.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result.getResultCode(), result.getData()));
            });

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        root = new FrameLayout(this);
        root.setBackgroundColor(getColor(R.color.paper));
        setContentView(root);

        WebViewAssetLoader.AssetsPathHandler assets = new WebViewAssetLoader.AssetsPathHandler(this);
        files = new WebViewAssetLoader.Builder()
                .setDomain(HOST)
                .addPathHandler("/", path -> path.contains("..") ? null : assets.handle("www/" + (path.isEmpty() ? "index.html" : path)))
                .build();
        offline = new OfflineCopies(this);
        // the test copy, started by the emulator check with marginalia.test, runs as the website's tests do (no classics at first)
        bridge = new Bridge(this, BuildConfig.DEBUG && getIntent().getBooleanExtra("marginalia.test", false));

        // Back steps back through the app's own screens and sheets; on the first screen it puts the app away, as Android apps do.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (web != null && web.canGoBack()) web.goBack();
                else moveTaskToBack(true);
            }
        });
        if (BuildConfig.DEBUG) WebView.setWebContentsDebuggingEnabled(true);
        openPage();
    }

    @SuppressLint({"SetJavaScriptEnabled", "JavascriptInterface"})
    private void openPage() {
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.paper));
        root.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setBuiltInZoomControls(true); // pinch to zoom, as in Chrome
        s.setDisplayZoomControls(false);
        s.setTextZoom(textZoom(getResources().getConfiguration()));
        s.setSupportMultipleWindows(false); // a link that would open a new tab comes to shouldOverrideUrlLoading instead

        web.addJavascriptInterface(bridge, "MarginaliaNative");
        web.setWebViewClient(new Pages());
        web.setWebChromeClient(new Chrome());
        web.setDownloadListener((url, agent, disposition, mime, length) -> {
            if (url.startsWith("https:") || url.startsWith("http:")) openOutside(Uri.parse(url));
        });
        web.loadUrl(START);
    }

    /** Android's own text size setting scales the page's text, as Chrome does. */
    private static int textZoom(Configuration c) {
        return Math.round(c.fontScale * 100);
    }

    WebView web() {
        return web;
    }

    /** A link to anywhere else opens in the phone's browser or the app that handles it; the app's page never leaves. */
    void openOutside(Uri u) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE));
        } catch (ActivityNotFoundException | SecurityException e) {
            Toast.makeText(this, "No app on this phone opens that link.", Toast.LENGTH_LONG).show();
        }
    }

    /** The status bar and the navigation bar take the page's colour (its theme-color), with dark or light icons to suit. */
    void setBars(int color) {
        root.setBackgroundColor(color);
        getWindow().setStatusBarColor(color);
        getWindow().setNavigationBarColor(color);
        boolean light = Color.luminance(color) > 0.45f;
        WindowInsetsControllerCompat c = new WindowInsetsControllerCompat(getWindow(), getWindow().getDecorView());
        c.setAppearanceLightStatusBars(light);
        c.setAppearanceLightNavigationBars(light);
    }

    /** The screen stays on while a book is open (the reader asks for it and lets go after five minutes without a touch). */
    void keepAwake(boolean on) {
        if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    }

    private class Pages extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (HOST.equals(u.getHost())) return files.shouldInterceptRequest(u);
            if ("GET".equalsIgnoreCase(r.getMethod()) && OfflineCopies.keeps(u)) return offline.get(u);
            return null;
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (HOST.equals(u.getHost())) return false;
            openOutside(u);
            return true;
        }

        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail detail) {
            // Android stopped the page, usually to free memory: open it again rather than close the app. The library is stored, so
            // nothing is lost beyond the screen you were on.
            Log.w(TAG, "page stopped (crashed: " + detail.didCrash() + "), opening it again");
            if (v == web) {
                root.removeView(web);
                web.destroy();
                web = null;
                openPage();
            }
            return true;
        }
    }

    private class Chrome extends WebChromeClient {
        @Override
        public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
            if (pendingChoice != null) pendingChoice.onReceiveValue(null);
            pendingChoice = cb;
            Intent pick = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
            String[] types = mimeTypes(p.getAcceptTypes());
            if (types.length > 0) pick.putExtra(Intent.EXTRA_MIME_TYPES, types);
            if (p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) pick.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
            try {
                picker.launch(pick);
            } catch (ActivityNotFoundException e) {
                pendingChoice = null;
                cb.onReceiveValue(null);
                Toast.makeText(MainActivity.this, "No app on this phone can choose files.", Toast.LENGTH_LONG).show();
            }
            return true;
        }

        @Override
        public boolean onConsoleMessage(ConsoleMessage m) {
            if (BuildConfig.DEBUG) Log.d(TAG, m.messageLevel() + " " + m.message() + " (" + m.sourceId() + ":" + m.lineNumber() + ")");
            return false;
        }
    }

    /**
     * The picker's file types from the page's accept="…": types as they are, extensions (".pdf") turned into types. If any
     * extension has no known type, nothing is filtered, so the right file can always be chosen.
     */
    static String[] mimeTypes(String[] accept) {
        Set<String> out = new LinkedHashSet<>();
        if (accept != null) {
            for (String a : accept) {
                if (a == null) continue;
                for (String t : a.split(",")) {
                    t = t.trim().toLowerCase(Locale.ROOT);
                    if (t.isEmpty()) continue;
                    if (t.startsWith(".")) {
                        String m = MimeTypeMap.getSingleton().getMimeTypeFromExtension(t.substring(1));
                        if (m == null) return new String[0];
                        out.add(m);
                    } else if (t.contains("/")) {
                        out.add(t);
                    }
                }
            }
        }
        if (out.contains("*/*")) return new String[0];
        return out.toArray(new String[0]);
    }

    @Override
    public void onConfigurationChanged(Configuration c) {
        super.onConfigurationChanged(c);
        if (web != null) web.getSettings().setTextZoom(textZoom(c));
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (web != null) web.onPause(); // the page sees itself hidden, so it saves what it was doing
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onDestroy() {
        bridge.close();
        if (web != null) {
            root.removeView(web);
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}
