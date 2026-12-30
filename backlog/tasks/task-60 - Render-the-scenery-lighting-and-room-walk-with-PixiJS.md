---
id: TASK-60
title: Render the scenery, lighting and room walk with PixiJS
status: In Progress
assignee:
  - '@claude'
created_date: '2026-12-30T15:13:50Z'
updated_date: '2026-12-30T16:40:25Z'
field_updated_at:
  content: '2026-12-30T16:40:25.336Z'
labels:
  - mobile
  - android
milestone: m-4
dependencies: []
modified_files:
  - package.json
  - package-lock.json
  - README.md
  - play/index.html
  - src/artwork.js
  - src/main.js
  - src/components/Board.js
  - src/effects/atmosphere.js
  - src/effects/parallax.js
  - src/effects/scenery.js
  - src/styles/base.css
  - tests/browser.js
  - tests/motion.js
  - tests/parallax.test.js
  - tests/scene.js
ordinal: 53000
workflow_history:
  - at: '2026-12-30T15:13:51Z'
    status: In Progress
  - at: '2026-12-30T15:38:58Z'
    checked: {ac: [1, 3]}
  - at: '2026-12-30T16:40:25Z'
    checked: {ac: [4]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Animation is still choppy on a physical Pixel after TASK-38 removed the card shadow filters. The scene stacks several full-screen canvases and pictures, one with a blend mode, caps effects at 12 to 30 fps and animates clip paths and masks between rooms.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 One opaque Pixi canvas draws the room, its sprites, torchlight and the room walk, updating at up to 60 fps
- [ ] #2 Hit flashes, deals and particles run without full-screen repaints or repeated sprite sheet decoding
- [x] #3 The game stays playable with a still backdrop when WebGL is unavailable, and reduced motion, idle pause and hidden pages still stop the animation
- [x] #4 Frame rate is confirmed as smooth on the physical Pixel
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
src/effects/scenery.js draws the room, sprites, lighting and room walk on one opaque PixiJS 8.24.0 canvas (WebGL, at most 2x resolution). roomAmbience.js is unchanged and shared with the landing page: scenery.js gives it a canvas-like brush backed by Pixi particles. The camera path is pure maths in parallax.js with unit tests. Cards, text and controls stay in HTML. Hit particles stay on a small 2D canvas that is hidden when empty. The hit flash fades a finished shadow, and sprite sheets are kept as bitmaps (decode saving not traced separately, so AC 2 is open). Effects now draw at up to 60 fps, previously about 30 for lighting and particles and 12 for room sprites.

Pixel 9 emulator, Android WebView 133, three interleaved runs per build: first room walk 20-38 fps originally, 25-38 with the TASK-38 shadow fix, 49-56 with Pixi. Idle was about the same in all three. Card plays were too noisy to compare. The APK recovered from a forced WebGL context loss. All 42 unit tests and six browser suites passed. AC 4 needs the physical Pixel.

Simon confirmed the Pixi APK is smooth on the physical Pixel (2026-12-30). By feel, no frame rate recorded.
<!-- SECTION:NOTES:END -->
