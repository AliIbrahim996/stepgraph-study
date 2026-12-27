#!/usr/bin/env bash
# Installs the debug app on the running emulator, cuts the network and opens the app. The app must be
# built with `node tools/build.js --device`; this waits for the result tests/device/index.html logs.
set -euo pipefail
APP=io.github.aliibrahim996.stepgraphstudy

adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb shell svc wifi disable
adb shell svc data disable
sleep 5
if adb shell ping -c 1 -W 3 8.8.8.8 >/dev/null 2>&1; then echo "The emulator is still online"; exit 1; fi

adb logcat -c
adb shell am start -W -n "$APP/.MainActivity"
for _ in $(seq 1 180); do
  if adb logcat -d | grep "DEVICE_TEST \(passed\|failed\)"; then ready=1; break; fi
  sleep 2
done
sleep 3
adb exec-out screencap -p > android-screen.png
if [ -z "${ready:-}" ]; then adb logcat -d | tail -200; echo "The device test did not finish"; exit 1; fi
adb logcat -d | grep "DEVICE_TEST problem" || true
adb logcat -d | grep DEVICE_TEST | grep -q 'DEVICE_TEST passed' || { echo 'The device test found problems'; exit 1; }
