#!/usr/bin/env bash
# Installs the debug app on the running emulator, cuts the network, opens the app and waits for the
# line app/shell.js logs once the C++ core has filled the menu.
set -euo pipefail
APP=io.github.aliibrahim996.stepgraphstudy

adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb shell svc wifi disable
adb shell svc data disable
sleep 5
if adb shell ping -c 1 -W 3 8.8.8.8 >/dev/null 2>&1; then echo "The emulator is still online"; exit 1; fi

adb logcat -c
adb shell am start -W -n "$APP/.MainActivity"
for _ in $(seq 1 60); do
  if adb logcat -d | grep "STUDY_READY 27 algorithms"; then ready=1; break; fi
  sleep 2
done
sleep 3
adb exec-out screencap -p > android-screen.png
if [ -z "${ready:-}" ]; then adb logcat -d | tail -200; echo "The simulator did not open"; exit 1; fi
