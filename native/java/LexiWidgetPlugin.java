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
        String direction=call.getString("direction","en");
        boolean blur=call.getBoolean("blur",true);
        SharedPreferences.Editor edit=p.edit();
        if(!direction.equals(p.getString("direction","en")) || blur!=p.getBoolean("blur",true)){
            for(String key:p.getAll().keySet()) if(key.startsWith("shown_")) edit.remove(key);
        }
        edit.putString("direction",direction).putBoolean("blur",blur)
            .putString("shade",call.getString("shade","mor")).putString("words", arr.toString()).apply();
        LexiWidgetProvider.syncAll(c);
        call.resolve();
    }
}
