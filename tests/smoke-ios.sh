#!/usr/bin/env bash
# Opens the app in an iPhone simulator. The app must be built with `node tools/build.js --device`;
# this waits for the result tests/device/index.html logs. A simulator shares the Mac's network, so this does not test being offline;
# the pages' Content-Security-Policy blocks other hosts, and tests/www.test.js checks that.
set -euo pipefail
APP=io.github.aliibrahim996.stepgraphstudy

# limit <seconds> <command>: simulator commands sometimes hang on the build machines. macOS has no `timeout`.
limit() { python3 -c 'import subprocess, sys
try: sys.exit(subprocess.run(sys.argv[2:], timeout=int(sys.argv[1])).returncode)
except subprocess.TimeoutExpired as error: sys.exit(str(error))' "$@"; }

DEVICE=$(limit 60 xcrun simctl list devices available --json \
  | python3 -c 'import json,sys; print(next(d["udid"] for r in json.load(sys.stdin)["devices"].values() for d in r if d["name"].startswith("iPhone")))')
start() { limit 60 xcrun simctl boot "$DEVICE" || true; limit 240 xcrun simctl bootstatus "$DEVICE" -b; }
start || { echo "The simulator did not start, trying once more"; limit 60 xcrun simctl shutdown "$DEVICE" || true; start; }
echo "The simulator started after $SECONDS s"
limit 180 xcrun simctl install "$DEVICE" build/ios/Build/Products/Debug-iphonesimulator/App.app
xcrun simctl launch --console-pty "$DEVICE" "$APP" > ios-log.txt 2>&1 &
# The job is stopped after 30 minutes and then keeps no log, so give up well before that.
while [ $SECONDS -lt "${DEADLINE:-1320}" ]; do
  if grep -a "DEVICE_TEST \(passed\|failed\)" ios-log.txt; then ready=1; break; fi
  sleep 2
done
echo "The device test ended after $SECONDS s"
sleep 3
limit 60 xcrun simctl io "$DEVICE" screenshot ios-screen.png || true
limit 60 xcrun simctl shutdown "$DEVICE" || true
if [ -z "${ready:-}" ]; then cat ios-log.txt; echo "The device test did not finish"; exit 1; fi
grep -a "DEVICE_TEST problem" ios-log.txt || true
grep -a DEVICE_TEST ios-log.txt | grep -q 'DEVICE_TEST passed' || { echo 'The device test found problems'; exit 1; }
