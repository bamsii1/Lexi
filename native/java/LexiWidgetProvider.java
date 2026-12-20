package com.efwords.app;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.view.View;
import android.widget.RemoteViews;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.Random;

public class LexiWidgetProvider extends AppWidgetProvider {
    static final String PREFS = "lexi_widget";
    static final String ACTION_NEXT = "com.efwords.app.WIDGET_NEXT";

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        for (int id : ids) {
            update(context, manager, id);
        }
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        if (intent != null && ACTION_NEXT.equals(intent.getAction())) {
            refreshAll(context);
        }
    }

    static void refreshAll(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, LexiWidgetProvider.class));
        for (int id : ids) {
            update(context, manager, id);
        }
    }

    static void update(Context c, AppWidgetManager manager, int id) {
        SharedPreferences p = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String en = "Lexi";
        String tr = "Kelimeler i\u00e7in uygulamay\u0131 bir kez a\u00e7";
        String note = "";
        try {
            JSONArray a = new JSONArray(p.getString("words", "[]"));
            if (a.length() > 0) {
                int last = p.getInt("last_" + id, -1);
                int i = new Random().nextInt(a.length());
                if (a.length() > 1 && i == last) {
                    i = (i + 1) % a.length();
                }
                p.edit().putInt("last_" + id, i).apply();
                JSONObject o = a.getJSONObject(i);
                en = o.optString("en", "");
                tr = o.optString("tr", "");
                note = o.optString("n", "");
            }
        } catch (Exception e) {
            // bozuk veri: varsayilan metin gosterilir
        }

        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_lexi);
        v.setTextViewText(R.id.w_en, en);
        v.setTextViewText(R.id.w_tr, tr);
        v.setTextViewText(R.id.w_note, note);
        v.setViewVisibility(R.id.w_note, note.isEmpty() ? View.GONE : View.VISIBLE);

        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= 23) {
            flags |= PendingIntent.FLAG_IMMUTABLE;
        }
        Intent next = new Intent(c, LexiWidgetProvider.class);
        next.setAction(ACTION_NEXT);
        v.setOnClickPendingIntent(R.id.w_next, PendingIntent.getBroadcast(c, 0, next, flags));

        Intent open = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
        if (open != null) {
            v.setOnClickPendingIntent(R.id.root, PendingIntent.getActivity(c, 1, open, flags));
        }
        manager.updateAppWidget(id, v);
    }
}
