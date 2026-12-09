package com.gyanfield.live;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import org.json.JSONObject;

public class MainActivity extends Activity {
    private WebView web;
    private final Handler main = new Handler(Looper.getMainLooper());

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#0B1020"));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        web.addJavascriptInterface(new Bridge(), "Native");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("file".equals(u.getScheme())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { }
                return true;
            }
        });
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else super.onBackPressed();
    }

    class Bridge {
        @JavascriptInterface
        public void get(final String id, final String url) {
            new Thread(() -> {
                boolean ok = false; String text;
                try {
                    String u = url; int hops = 0; HttpURLConnection c;
                    while (true) {
                        c = (HttpURLConnection) new URL(u).openConnection();
                        c.setConnectTimeout(15000); c.setReadTimeout(20000);
                        c.setInstanceFollowRedirects(false);
                        c.setRequestProperty("User-Agent", "GyanFieldLive/1.0");
                        int code = c.getResponseCode();
                        if (code >= 300 && code < 400 && hops < 5) { u = new URL(new URL(u), c.getHeaderField("Location")).toString(); hops++; c.disconnect(); continue; }
                        if (code != 200) throw new Exception("HTTP " + code);
                        break;
                    }
                    BufferedReader r = new BufferedReader(new InputStreamReader(c.getInputStream(), "UTF-8"));
                    StringBuilder sb = new StringBuilder(); String line;
                    while ((line = r.readLine()) != null) sb.append(line).append('\n');
                    r.close(); text = sb.toString(); ok = true;
                } catch (Exception e) { text = String.valueOf(e.getMessage()); }
                final String js = "window.onNative(" + JSONObject.quote(id) + "," + ok + "," + JSONObject.quote(text) + ")";
                main.post(() -> web.evaluateJavascript(js, null));
            }).start();
        }
    }
}
