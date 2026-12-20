package com.efwords.app;

import android.content.Context;
import android.content.SharedPreferences;
import com.getcapacitor.JSArray;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "LexiWidget")
public class LexiWidgetPlugin extends Plugin {

    @PluginMethod
    public void setWords(PluginCall call) {
        JSArray arr = call.getArray("words");
        if (arr == null) {
            call.reject("words yok");
            return;
        }
        Context c = getContext();
        SharedPreferences p = c.getSharedPreferences(LexiWidgetProvider.PREFS, Context.MODE_PRIVATE);
        boolean first = p.getString("words", "").isEmpty();
        p.edit().putString("words", arr.toString()).apply();
        Boolean refresh = call.getBoolean("refresh", true);
        if (first || (refresh != null && refresh)) {
            LexiWidgetProvider.refreshAll(c);
        }
        call.resolve();
    }
}
