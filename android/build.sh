#!/usr/bin/env bash
# Builds dist/WESAL-TV.apk — a thin WebView wrapper around ../app/.
# Uses only the Android SDK build-tools + JDK on this machine
# (aapt2 -> javac -> d8 -> zipalign -> apksigner); no Gradle/AGP needed.
set -euo pipefail
cd "$(dirname "$0")"

export JAVA_HOME="${JAVA_HOME:-$HOME/jdk17}"
export PATH="$JAVA_HOME/bin:$PATH"
SDK="${ANDROID_SDK_ROOT:-$HOME/android-sdk}"
BT="$SDK/build-tools/33.0.2"
ANDROID_JAR="$SDK/platforms/android-33/android.jar"
APP_SRC="$(cd .. && pwd)/app"
BUILD=build
OUT="$(cd .. && pwd)/dist/WESAL-TV.apk"
KS=wesaltv-debug.keystore

rm -rf "$BUILD"
mkdir -p "$BUILD/assets" "$BUILD/gen" "$BUILD/classes" "$BUILD/dex"

# Bundle the web app EXACTLY as shipped (same files as the webOS build).
# -r: app/ gained a portraits/ subdirectory in v1.3.8.
cp -r "$APP_SRC"/* "$BUILD/assets/"

echo "== aapt2 compile + link =="
"$BT/aapt2" compile --dir res -o "$BUILD/compiled.zip"
"$BT/aapt2" link -o "$BUILD/unsigned.apk" \
    -I "$ANDROID_JAR" \
    --manifest AndroidManifest.xml \
    --java "$BUILD/gen" \
    -A "$BUILD/assets" \
    "$BUILD/compiled.zip"

echo "== javac =="
# shellcheck disable=SC2046
javac -encoding UTF-8 -source 8 -target 8 -bootclasspath "$ANDROID_JAR" \
    -d "$BUILD/classes" $(find src "$BUILD/gen" -name '*.java')

echo "== d8 =="
# D8 3.3 (build-tools 33.0.2) rejects a bare classes directory — feed it a jar.
jar --create --file "$BUILD/classes.jar" -C "$BUILD/classes" .
"$BT/d8" --min-api 24 --output "$BUILD/dex" "$BUILD/classes.jar"
(cd "$BUILD/dex" && "$BT/aapt" add ../unsigned.apk classes.dex >/dev/null)

echo "== zipalign + sign =="
"$BT/zipalign" -f 4 "$BUILD/unsigned.apk" "$BUILD/aligned.apk"
if [ ! -f "$KS" ]; then
    keytool -genkeypair -keystore "$KS" -alias wesaltv \
        -keyalg RSA -keysize 2048 -validity 10957 \
        -storepass android -keypass android \
        -dname "CN=Wesal TV Debug,O=Wesal,C=EG"
fi
mkdir -p "$(dirname "$OUT")"
"$BT/apksigner" sign --ks "$KS" --ks-pass pass:android --key-pass pass:android \
    --out "$OUT" "$BUILD/aligned.apk"

echo "== verify =="
"$BT/apksigner" verify --print-certs "$OUT"
"$BT/aapt" dump badging "$OUT" | head -8
ls -la "$OUT"
