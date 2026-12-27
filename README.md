# Stepgraph Study

An Android and iPhone app for studying algorithms step by step, with no connection needed. It is
built on [Stepgraph](https://github.com/AliIbrahim996/stepgraph).

**Status:** in development. The app has 47 lessons, the Stepgraph simulator and its real-world
examples, all offline, in English and Arabic. The first three lessons have a quiz (BFS, Dijkstra and
Caesar); the others are [next](https://github.com/AliIbrahim996/stepgraph-study/issues).

## How it fits together

| Folder | What it holds |
| --- | --- |
| `vendor/stepgraph` | Stepgraph, pinned to one commit (git submodule) |
| `app` | The app's own pages, styles and scripts |
| `quizzes` | The questions, in English and Arabic ([format](quizzes/README.md)) |
| `tools/build.js` | Checks the quizzes and builds `www/` from the three above |
| `android`, `ios` | The phone projects, made by [Capacitor](https://capacitorjs.com) |
| `tests` | Checks of `www/`, and a device test that plays every lesson and quiz in an emulator or simulator |

The app loads nothing from the internet: a Content-Security-Policy on every screen blocks
other hosts. "Report a bug" opens the phone's browser.

## Build

You need Node 24 or newer, and [Emscripten](https://emscripten.org) with CMake for the C++ core.

```
git clone --recurse-submodules https://github.com/AliIbrahim996/stepgraph-study.git
cd stepgraph-study
npm install

cd vendor/stepgraph
emcmake cmake -S . -B build/wasm -DCMAKE_BUILD_TYPE=Release
cmake --build build/wasm
cd ../..

npm run build
npm test
```

`npm run sync` builds `www/` and copies it into both phone projects. Then open `android` in Android
Studio, or `ios/App/App.xcodeproj` in Xcode (Mac only). CI builds both on every pull request and
attaches the Android debug app.

`node tools/build.js --device` builds an app that starts by testing itself: it plays all lessons,
answers all quizzes and runs all algorithms in both languages, logs the result, and then opens as usual.

## Update Stepgraph

```
git -C vendor/stepgraph fetch
git -C vendor/stepgraph checkout <commit>
```

Rebuild the core and `www/`, run the tests, and commit `vendor/stepgraph`. The build stops if
Stepgraph's pages changed in a way the app does not expect.

## License

MIT
