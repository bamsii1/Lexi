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
        p.edit().putString("words", arr.toString()).apply();
        LexiWidgetProvider.syncAll(c);
        call.resolve();
    }
}
