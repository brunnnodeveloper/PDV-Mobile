#!/bin/bash
set -euo pipefail
node compilar.js
mkdir -p out/classes out/base/{manifest,dex}
java -jar "$ECJ" -8 -nowarn -proc:none -classpath "$ANDROID_JAR" -d out/classes Main.java
"$BT/d8" --min-api 26 --lib "$ANDROID_JAR" --output out/base/dex $(find out/classes -name '*.class')
"$BT/aapt2" compile --dir res -o out/res.zip
"$BT/aapt2" link --proto-format -I "$ANDROID_JAR" --manifest AndroidManifest.xml -o out/base.apk out/res.zip
unzip -oq out/base.apk -d out/base
mv out/base/AndroidManifest.xml out/base/manifest/
cp -r out/assets out/base/
(cd out/base && zip -qr -FS ../base.zip .)
java -jar "$BUNDLE" build-bundle --modules=out/base.zip --output=out/pdv.aab --overwrite
java -m jdk.jartool/sun.security.tools.jarsigner.Main -keystore "$KEYSTORE" -storepass:env STOREPASS out/pdv.aab "$ALIAS"
java -jar "$BUNDLE" validate --bundle=out/pdv.aab
"$BT/aapt" package -f -M AndroidManifest.xml -I "$ANDROID_JAR" -S res -A out/assets -F out/raw.apk
(cd out/base/dex && zip -q ../../raw.apk classes.dex)
"$BT/zipalign" -f 4 out/raw.apk out/aligned.apk
"$BT/apksigner" sign --ks "$KEYSTORE" --ks-pass env:STOREPASS --out out/pdv.apk out/aligned.apk
"$BT/apksigner" verify --verbose out/pdv.apk
