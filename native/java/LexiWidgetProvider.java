package com.efwords.app;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.widget.RemoteViews;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.Random;
import android.graphics.*;

public class LexiWidgetProvider extends AppWidgetProvider {
    static final String PREFS = "lexi_widget";
    static final String ACTION_NEXT = "com.efwords.app.WIDGET_NEXT";

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        // Sistem ne zaman guncelleme isterse istesin mevcut kelime korunur
        for (int id : ids) {
            update(context, manager, id, false);
        }
    }

    @Override
    public void onAppWidgetOptionsChanged(Context context, AppWidgetManager manager, int id, Bundle newOptions) {
        super.onAppWidgetOptionsChanged(context, manager, id, newOptions);
        // Boyut degisince ayni kelime kalir, sadece yerlesim degisir
        update(context, manager, id, false);
    }

    @Override
    public void onDeleted(Context context, int[] ids) {
        super.onDeleted(context, ids);
        SharedPreferences.Editor e = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit();
        for (int id : ids) {
            e.remove("shown_"+id); e.remove("last_" + id);
            e.remove("cur_" + id);
        }
        e.apply();
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        if(intent==null)return;
        boolean next=ACTION_NEXT.equals(intent.getAction());
        if(!next && !ACTION_SHOW.equals(intent.getAction()))return;
        int id=intent.getIntExtra("widgetId",-1);
        if(id<0)return;
        SharedPreferences prefs=context.getSharedPreferences(PREFS,Context.MODE_PRIVATE);
        prefs.edit().putBoolean("shown_"+id,!next && !prefs.getBoolean("shown_"+id,false)).apply();
        update(context,AppWidgetManager.getInstance(context),id,next);
    }

    static final String ACTION_SHOW="com.efwords.app.WIDGET_SHOW";
    static Bitmap mist(String answer,int color){
        Paint paint=new Paint(Paint.ANTI_ALIAS_FLAG);
        paint.setColor(color);
        paint.setTextSize(42f);
        paint.setMaskFilter(new BlurMaskFilter(10f,BlurMaskFilter.Blur.NORMAL));
        int width=Math.max(60,Math.min(840,Math.round(paint.measureText(answer))+24));
        Bitmap image=Bitmap.createBitmap(width,68,Bitmap.Config.ARGB_8888);
        image.setDensity(Bitmap.DENSITY_NONE);
        new Canvas(image).drawText(answer,10f,47f,paint);
        return image;
    }

    static void refreshAll(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, LexiWidgetProvider.class));
        for (int id : ids) {
            update(context, manager, id, true);
        }
    }

    // Kelime listesi degisince: gosterilen kelimeler korunur, bos olanlara kelime konur
    static void syncAll(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, LexiWidgetProvider.class));
        for (int id : ids) {
            update(context, manager, id, false);
        }
    }

    static int pickLayout(AppWidgetManager manager, int id) {
        int w = 250;
        int h = 110;
        Bundle o = manager.getAppWidgetOptions(id);
        if (o != null) {
            w = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 250);
            h = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 110);
        }
        if (w <= 0) w = 250;
        if (h <= 0) h = 110;
        if (h < 80 || w < 110) return R.layout.widget_lexi_mini;
        if (h < 100 || w < 200) return R.layout.widget_lexi_compact;
        return R.layout.widget_lexi;
    }

    static void update(Context c, AppWidgetManager manager, int id, boolean fresh) {
        SharedPreferences p = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String en = "Lexi";
        String tr = "Kelimeler i\u00e7in uygulamay\u0131 bir kez a\u00e7";
        String note = "";
        try {
            String cur = p.getString("cur_" + id, "");
            if (!fresh && !cur.isEmpty()) {
                JSONObject o = new JSONObject(cur);
                en = o.optString("en", "");
                tr = o.optString("tr", "");
                note = o.optString("n", "");
            } else {
                JSONArray a = new JSONArray(p.getString("words", "[]"));
                if (a.length() > 0) {
                    int last = p.getInt("last_" + id, -1);
                    int i = new Random().nextInt(a.length());
                    if (a.length() > 1 && i == last) {
                        i = (i + 1) % a.length();
                    }
                    JSONObject o = a.getJSONObject(i);
                    en = o.optString("en", "");
                    tr = o.optString("tr", "");
                    note = o.optString("n", "");
                    JSONObject s = new JSONObject();
                    s.put("en", en);
                    s.put("tr", tr);
                    s.put("n", note);
                    p.edit().putInt("last_" + id, i).putString("cur_" + id, s.toString()).apply();
                }
            }
        } catch (Exception e) {
            // bozuk veri: varsayilan metin gosterilir
        }

        int layout = pickLayout(manager, id);
        RemoteViews v = new RemoteViews(c.getPackageName(), layout);
        int bg=R.drawable.w_mor, color=Color.parseColor("#bf9fff");
        switch(p.getString("shade","mor")){
            case "mavi": bg=R.drawable.w_mavi; color=Color.parseColor("#83c5ff"); break;
            case "siyah": bg=R.drawable.w_siyah; color=Color.parseColor("#dedede"); break;
            case "yesil": bg=R.drawable.w_yesil; color=Color.parseColor("#75e3c1"); break;
            case "mercan": bg=R.drawable.w_mercan; color=Color.parseColor("#ffa192"); break;
            case "pembe": bg=R.drawable.w_pembe; color=Color.parseColor("#ff9acb"); break;
        }
        v.setInt(R.id.root,"setBackgroundResource",bg);
        v.setInt(R.id.w_next,"setColorFilter",color);
        boolean ready=!p.getString("cur_"+id,"").isEmpty();
        boolean reverse=ready && "tr".equals(p.getString("direction","en"));
        boolean hide=ready && p.getBoolean("blur",true) && !p.getBoolean("shown_"+id,false);
        String answer=reverse?en:tr;
        v.setTextViewText(R.id.w_en,reverse?tr:en);
        v.setTextViewText(R.id.w_tr,hide?"":answer);
        v.setTextColor(R.id.w_tr,color);
        v.setViewVisibility(R.id.w_tr,hide?View.GONE:View.VISIBLE);
        v.setViewVisibility(R.id.mist,hide?View.VISIBLE:View.GONE);
        if(hide)v.setImageViewBitmap(R.id.mist,mist(answer,color));
        if(hide && reverse)note="";
        v.setTextViewText(R.id.w_note, note);
        boolean showNote = layout == R.layout.widget_lexi && !note.isEmpty();
        v.setViewVisibility(R.id.w_note, showNote ? View.VISIBLE : View.GONE);

        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= 23) {
            flags |= PendingIntent.FLAG_IMMUTABLE;
        }
        Intent next = new Intent(c, LexiWidgetProvider.class);
        next.setAction(ACTION_NEXT).putExtra("widgetId",id);
        Intent toggle=new Intent(c,LexiWidgetProvider.class).setAction(ACTION_SHOW).putExtra("widgetId",id);
        PendingIntent tap=PendingIntent.getBroadcast(c,id,toggle,flags);
        v.setOnClickPendingIntent(R.id.mist,tap);
        v.setOnClickPendingIntent(R.id.w_tr,p.getBoolean("blur",true)?tap:null);
        v.setOnClickPendingIntent(R.id.w_next, PendingIntent.getBroadcast(c, id, next, flags));

        Intent open = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
        if (open != null) {
            v.setOnClickPendingIntent(R.id.root, PendingIntent.getActivity(c, 1, open, flags));
        }
        manager.updateAppWidget(id, v);
    }
}
