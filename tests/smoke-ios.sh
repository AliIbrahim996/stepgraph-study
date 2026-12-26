#!/usr/bin/env bash
# Opens the app in an iPhone simulator. The app must be built with `node tools/build.js --device`;
# this waits for the result tests/device/index.html logs. A simulator shares the Mac's network, so this does not test being offline;
# the pages' Content-Security-Policy blocks other hosts, and tests/www.test.js checks that.
set -euo pipefail
APP=io.github.aliibrahim996.stepgraphstudy

DEVICE=$(xcrun simctl list devices available --json \
  | python3 -c 'import json,sys; print(next(d["udid"] for r in json.load(sys.stdin)["devices"].values() for d in r if d["name"].startswith("iPhone")))')
xcrun simctl boot "$DEVICE" || true
xcrun simctl bootstatus "$DEVICE" -b
xcrun simctl install "$DEVICE" build/ios/Build/Products/Debug-iphonesimulator/App.app
xcrun simctl launch --console-pty "$DEVICE" "$APP" > ios-log.txt 2>&1 &
for _ in $(seq 1 180); do
  if grep -a "DEVICE_TEST \(passed\|failed\)" ios-log.txt; then ready=1; break; fi
  sleep 2
done
sleep 3
xcrun simctl io "$DEVICE" screenshot ios-screen.png
xcrun simctl shutdown "$DEVICE" || true
if [ -z "${ready:-}" ]; then cat ios-log.txt; echo "The device test did not finish"; exit 1; fi
grep -a DEVICE_TEST ios-log.txt | grep -q 'DEVICE_TEST passed' || { echo 'The device test found problems'; exit 1; }
