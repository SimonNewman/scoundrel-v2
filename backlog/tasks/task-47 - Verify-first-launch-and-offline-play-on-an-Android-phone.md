---
id: TASK-47
title: Verify first launch and offline play on an Android phone
status: In Progress
assignee:
  - '@codex'
created_date: '2026-12-30T13:30:13Z'
updated_date: '2026-12-30T14:02:41Z'
field_updated_at:
  status: '2026-12-30T13:58:41.134Z'
  assignee: '2026-12-30T13:58:41.134Z'
  content: '2026-12-30T14:02:41.941Z'
labels:
  - android
  - testing
milestone: m-4
dependencies:
  - TASK-46
references:
  - tests/browser.js
  - src/main.js
priority: high
ordinal: 40000
workflow_history:
  - at: '2026-12-30T13:30:14Z'
    status: To Do
  - at: '2026-12-30T13:58:41Z'
    from: To Do
    status: In Progress
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The standalone HTML embeds the media. A physical device can reveal WebView loading or decoding failures that desktop Chromium misses.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Record the phone, Android and WebView versions, build identifier and install steps for a fresh APK install.
- [ ] #2 With networking disabled before first launch, reach the game menu and play BATTLE into room two with working art, font, card input and audio after interaction.
- [ ] #3 Force-stop and reopen offline successfully. Record any launch blockers and retest fixes on the phone.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Identify the fullscreen APK, confirm its bundled game and check for a physical test phone with ADB. Preserve any existing saves.
2. Verify a fresh install with networking off before launch. Check the menu, art, Jersey font, audio playback and Classic BATTLE through room two, then force-stop and relaunch offline.
3. Record device details, build, steps and results. Keep emulator evidence separate and leave physical checks open until verified on hardware.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-30 — Emulator verification passed. No physical Android device was connected and the owner confirmed none is currently available. Keep the phone criteria open.

Tested the fullscreen debug APK from TASK-46 with the subsequent immersive changes. Package io.github.simonnewman.scoundrel, version 1.0 (code 1), SHA-256 e099bdb8b9cf1aa6a6b161a83820ee5b9ab21e7fd2d834aae7f8a6e16893db26. The embedded game matched dist/play/index.html byte for byte.

Used a disposable Pixel 9 AVD, Android 16 API 36, WebView 133.0.6943.137. Confirmed no existing package. Enabled airplane mode and disabled Wi-Fi and mobile data before adb install android/app/build/outputs/apk/debug/app-debug.apk and the first launch. Android had no default network or IPv4/IPv6 route. WebView reported navigator.onLine as true, so use OS routing to verify offline status. No launch blockers.

The game menu, room art, card illustrations and Jersey font loaded. Used Android taps and the BATTLE seed in Classic. Equip Warhammer, fight Void Mage with it (16 HP), then drink Ambrosia. Room 2 had 20 HP, 41 cards left and Dire Wolf, Storm Axe, Cave Bat and Red Dragon. The unmuted music element advanced from 48.93 to 50.55 seconds at volume 0.35 with readyState 4. Emulator audio output was disabled, so speaker output is unverified.

Ran adb shell am force-stop io.github.simonnewman.scoundrel and reopened offline. A new process cold-started with Continue showing Classic · Room 2 · 20 HP. Tapping it restored the same four cards, Warhammer, HP and count. Screenshots in the local android/app/build/outputs directory include offline-room-two.png, offline-relaunch.png and offline-resumed.png.

Remaining phone check — use a fresh test device or profile to protect existing saves. Record model, Android version, WebView version and APK identifier. Repeat the offline install, BATTLE sequence and force-stop above, listen for music and effects after interaction, and record and retest any blockers.
<!-- SECTION:NOTES:END -->
