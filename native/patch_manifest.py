p = 'android/app/src/main/AndroidManifest.xml'
s = open(p, encoding='utf-8').read()
if 'LexiWidgetProvider' not in s:
    r = '''    <receiver android:name="com.efwords.app.LexiWidgetProvider" android:exported="false">
        <intent-filter>
            <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
        </intent-filter>
        <meta-data android:name="android.appwidget.provider" android:resource="@xml/lexi_widget_info" />
    </receiver>
    '''
    assert '</application>' in s
    s = s.replace('</application>', r + '</application>', 1)
open(p, 'w', encoding='utf-8').write(s)
print('manifest ok')
