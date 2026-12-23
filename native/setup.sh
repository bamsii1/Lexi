#!/usr/bin/env bash
set -eu
if [ ! -d android ]; then npx cap add android; fi
D=android/app/src/main
cp -r native/icons/mipmap-* "$D/res/"
mkdir -p $D/res/xml $D/res/layout $D/res/drawable $D/res/values
cp native/java/*.java $D/java/com/efwords/app/
cp native/res/layout/*.xml $D/res/layout/
cp native/res/drawable/*.xml $D/res/drawable/
cp native/res/xml/*.xml $D/res/xml/
cp native/res/values/*.xml $D/res/values/
python3 native/patch_manifest.py
mkdir -p android/app/src/main/res/drawable
cp extra/ic_stat_lexi.png android/app/src/main/res/drawable/ic_stat_lexi.png
sed -i 's/versionCode [123456789]$/versionCode 10/;s/versionName "[123456789][.0]*"/versionName "10.0.0"/' android/app/build.gradle
npx cap sync android
