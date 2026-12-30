---
id: TASK-46
title: Build a Capacitor debug APK from the standalone game
status: Done
assignee:
  - '@codex'
created_date: '2026-12-30T13:30:10Z'
updated_date: '2026-12-30T13:37:42Z'
field_updated_at:
  status: '2026-12-30T13:37:42.650Z'
  assignee: '2026-12-30T13:32:27.173Z'
  content: '2026-12-30T13:37:42.650Z'
labels:
  - android
  - capacitor
milestone: m-4
dependencies: []
references:
  - vite.config.js
  - package.json
  - README.md
  - https://capacitorjs.com/docs/getting-started
modified_files:
  - README.md
  - package.json
  - package-lock.json
  - capacitor.config.json
  - android/.gitignore
  - android/app/.gitignore
  - android/app/build.gradle
  - android/app/capacitor.build.gradle
  - android/app/proguard-rules.pro
  - android/app/src/main/AndroidManifest.xml
  - android/app/src/main/java/io/github/simonnewman/scoundrel/MainActivity.java
  - android/app/src/main/res/drawable-land-hdpi/splash.png
  - android/app/src/main/res/drawable-land-mdpi/splash.png
  - android/app/src/main/res/drawable-land-xhdpi/splash.png
  - android/app/src/main/res/drawable-land-xxhdpi/splash.png
  - android/app/src/main/res/drawable-land-xxxhdpi/splash.png
  - android/app/src/main/res/drawable-port-hdpi/splash.png
  - android/app/src/main/res/drawable-port-mdpi/splash.png
  - android/app/src/main/res/drawable-port-xhdpi/splash.png
  - android/app/src/main/res/drawable-port-xxhdpi/splash.png
  - android/app/src/main/res/drawable-port-xxxhdpi/splash.png
  - android/app/src/main/res/drawable-v24/ic_launcher_foreground.xml
  - android/app/src/main/res/drawable/ic_launcher_background.xml
  - android/app/src/main/res/drawable/splash.png
  - android/app/src/main/res/layout/activity_main.xml
  - android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml
  - android/app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml
  - android/app/src/main/res/mipmap-hdpi/ic_launcher.png
  - android/app/src/main/res/mipmap-hdpi/ic_launcher_foreground.png
  - android/app/src/main/res/mipmap-hdpi/ic_launcher_round.png
  - android/app/src/main/res/mipmap-mdpi/ic_launcher.png
  - android/app/src/main/res/mipmap-mdpi/ic_launcher_foreground.png
  - android/app/src/main/res/mipmap-mdpi/ic_launcher_round.png
  - android/app/src/main/res/mipmap-xhdpi/ic_launcher.png
  - android/app/src/main/res/mipmap-xhdpi/ic_launcher_foreground.png
  - android/app/src/main/res/mipmap-xhdpi/ic_launcher_round.png
  - android/app/src/main/res/mipmap-xxhdpi/ic_launcher.png
  - android/app/src/main/res/mipmap-xxhdpi/ic_launcher_foreground.png
  - android/app/src/main/res/mipmap-xxhdpi/ic_launcher_round.png
  - android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png
  - android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_foreground.png
  - android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_round.png
  - android/app/src/main/res/values/ic_launcher_background.xml
  - android/app/src/main/res/values/strings.xml
  - android/app/src/main/res/values/styles.xml
  - android/app/src/main/res/xml/file_paths.xml
  - android/build.gradle
  - android/capacitor.settings.gradle
  - android/gradle.properties
  - android/gradle/wrapper/gradle-wrapper.jar
  - android/gradle/wrapper/gradle-wrapper.properties
  - android/gradlew
  - android/gradlew.bat
  - android/settings.gradle
  - android/variables.gradle
priority: high
ordinal: 39000
workflow_history:
  - at: '2026-12-30T13:30:11Z'
    status: To Do
  - at: '2026-12-30T13:32:27Z'
    from: To Do
    status: In Progress
  - at: '2026-12-30T13:36:59Z'
    checked: {ac: [1, 2]}
  - at: '2026-12-30T13:37:42Z'
    from: In Progress
    status: Done
    checked: {ac: [3]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Scoundrel already builds a self-contained game alongside a separate promotional page. Android should share the game code and open directly into play.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 A clean checkout with the documented Node, ffmpeg and Android prerequisites produces an installable debug APK using repeatable build and sync commands.
- [x] #2 The app packages the current dist/play build, launches the title screen on an emulator and picks up a subsequent game change after rebuilding.
- [x] #3 The website, standalone download, npm test and npm run test:e2e still work without an Android SDK.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Pin Capacitor 8 for the existing Node 22 toolchain, set webDir to dist/play and generate the Android project with a provisional development ID.
2. Add and document an Android-only build and sync command using the Gradle wrapper. Keep the web build independent.
3. Verify clean installation, browser tests, a debug APK and an emulator launch before and after a temporary content change.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Verified npm ci and npm run android:debug from a clean source copy with Node 22.14, ffmpeg, JDK 21 and Android SDK 36. The debug APK is about 35 MiB. apksigner verified the signature and cmp confirmed assets/public/index.html matches dist/play/index.html. On a read-only Pixel 9 API 36 emulator, a cold launch reached the Scoundrel menu. Changing Play Game to Test Rebuild only in the temporary copy, rebuilding and installing over the first APK showed the new label. The workspace APK retains Play Game. The README documents building, syncing, installation and a package comparison.

With ANDROID_HOME, ANDROID_SDK_ROOT and JAVA_HOME unset, all 39 Node tests and all six browser suites passed including the landing page and offline standalone game. git diff --check passed. npm audit reported existing issues in Vite 7.2.7 and Rollup 4.57.1, both unchanged.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added Capacitor 8.7.2, the Android project and npm scripts to package the standalone game directly. Verified a clean debug APK build, signature, embedded game, Pixel 9 emulator launch and an in-place update. Web tests passed. Physical phone offline checks remain in TASK-47 and release identity in TASK-56.
<!-- SECTION:FINAL_SUMMARY:END -->
