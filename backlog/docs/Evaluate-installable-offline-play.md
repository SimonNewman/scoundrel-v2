---
id: doc-2
title: Evaluate installable offline play
created_date: '2026-12-27T15:50:03Z'
labels:
  - mobile
---
# Installable offline play

**Recommendation** — Keep the downloadable single HTML file. Prototype a separate installable web build once run recovery is available through TASK-9. Defer release until an offline cold start works on both phone platforms and a small code change no longer requires downloading all the media again. TASK-40 evaluates feasibility only.

## Cost and evidence

At commit 927b608 the local production build of dist/index.html measured 36,957,895 bytes, or 27,399,787 bytes with local gzip compression. Actual transfer size depends on server compression. Embedded base64 audio occupies 26.92 MB and WebP art 9.86 MB in the uncompressed HTML. The font, artwork and sounds travel with the page, so saving that response covers all of them. One small change invalidates the entire file.

I served the built HTML at /scoundrel-v2/ on a temporary loopback server in a clean Chromium context with 390 × 844 touch emulation. The server disabled HTTP caching to isolate offline storage. I closed the page and opened a fresh page in the same browser context with network access disabled.

| Check | Observed result |
| --- | --- |
| Existing build | No manifest or worker registration. Reopening offline failed with ERR_INTERNET_DISCONNECTED when the HTTP cache was unavailable. |
| Temporary worker caching the project root at install | The first load and cache population requested the full HTML twice. At the measured gzip size, two transfers would total about 54.8 MB. |
| Offline launch from the cached root | The worker returned version 1. A 1920-pixel room background loaded. Starting BATTLE and equipping the first weapon left 43 cards. |
| Update with a game open | After reconnecting, a second worker with a new version marker waited. Both caches existed and the game still had 43 cards. After closing the page, the next offline launch used version 2 and only its cache remained. |

The version markers distinguished identical game builds. This tested cache handover, not save migration. No worker was shipped. Browser restarts, installation, audible playback, real storage pressure and physical phone behaviour remain unverified.

## Proposed design if approved

- Preserve the existing file download and offline browser test. For the hosted build, use a small entry page and individually versioned media. Reuse unchanged responses when preparing offline play. Offer a download with a size estimate and show offline readiness only after all required files are available.
- Keep the worker, manifest start URL and scope within /scoundrel-v2/. Supply standalone display, a stable app identity and suitable 192 and 512 pixel icons. Check [Chrome installation criteria](https://web.dev/articles/install-criteria).
- Stage updates separately and retain the working version if any download fails. Allow a [waiting worker](https://web.dev/articles/service-worker-lifecycle) to activate when the old game closes. Budget for overlapping versions. Delete only obsolete game caches and preserve assets still in use. Other projects share the GitHub Pages origin.
- A cached game currently starts at the title screen. The run lives in memory. Keep future versioned saves separate from replaceable assets and test recovery across updates. Check whether a browser run transfers to the installed app on each platform before promising it.
- [WebKit storage policy](https://webkit.org/blog/14403/updates-to-storage-policy/) allows storage eviction under pressure. Handle failed writes, recheck availability on launch and offer repair online. Losing the whole origin can also remove local saves. A fully evicted app may need connectivity before it can display any recovery UI.

## Phone verification before release

Record device, OS, browser version, build, download bytes and outcome for each check. Use a disposable test origin and test saves for removal tests.

1. On [iPhone Safari](https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios), use Share, Add to Home Screen, enable Open as Web App, then Add. On [Android Chrome](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=en), open the menu and choose the installation option. Record if only a browser shortcut is offered.
2. Launch from the icon online, complete the offline download and close all windows. Disable Wi-Fi and cellular data. Launch again from the icon after terminating the app. Check standalone presentation and the correct game path.
3. Start BATTLE. Equip card 1, attack card 4 with the weapon and drink card 3. Expect room 2 at 20 HP. Check artwork, font, sound after interaction, rotation, backgrounding, restart and another offline cold launch. Once saves exist, verify the exact hand and health after relaunch.
4. Interrupt an update and confirm the previous version still opens offline. Complete an update during a run and verify it takes effect safely on relaunch. Check missing asset recovery and repeat after clearing disposable site data. Record any lost progress and the network required to recover.
