---
id: TASK-42
title: Float the cards and tilt them by touch
status: In Progress
assignee:
  - '@claude'
created_date: '2026-12-27T19:36:05Z'
updated_date: '2026-12-27T19:42:08Z'
field_updated_at:
  content: '2026-12-27T19:42:08.051Z'
labels: []
milestone: m-0
dependencies: []
references:
  - TASK-8
documentation:
  - doc-1
modified_files:
  - README.md
  - package.json
  - src/components/Card.js
  - src/styles/animations.css
  - src/styles/cards.css
  - src/styles/mobile.css
  - tests/browser.js
  - tests/motion.js
ordinal: 35000
workflow_history:
  - at: '2026-12-27T19:36:05Z'
    status: In Progress
  - at: '2026-12-27T19:42:08Z'
    checked: {ac: [1, 2, 3, 4]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Cards sit still between moves, so the board feels flat. On desktop a card also lifts and tilts towards the mouse, but phones and tablets get none of that because the effect is switched off for touch. Ambient motion must respect the battery work in TASK-38.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Cards drift gently and out of step while the player decides, and settle while hovered or held.
- [x] #2 Touching a card lifts and tilts it as the mouse does on desktop. The tilt follows the finger, passes to another card when the finger slides there, and springs back on release.
- [x] #3 A tap still opens the preview. A drag never opens one or plays a card, and does not scroll the page.
- [x] #4 Reduced motion removes the drift. On touch screens the drift stops within a minute if the game is left alone, without main thread work.
- [ ] #5 The float and touch tilt feel right on a physical iPhone and Android phone.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Drift with a CSS translate and rotate animation on .card, separate from the transform used by hover, deals and combat. Derive the phase from the clock so a held card does not jump when a room is dealt.
2. Limit the number of drift cycles on touch screens. Each new room starts them again.
3. Release the implicit touch capture in src/components/Card.js so touch pointers enter and leave cards as a mouse does, and share the tilt code.
4. Test drift, tilt, slide, drag and tap in Chromium with real touch events, and measure idle main thread time.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Drift is up to 5 units and under half a degree over six seconds, in the float keyframes in animations.css. Touch screens run nine cycles (54 seconds) per dealt room, then rest. In emulated Chromium at 390 x 844, five idle seconds cost 6.8 ms of main thread task time with drift and 2.1 ms without, with no layouts or style recalculations in either. That is one sample and excludes GPU use, so include drift in the phone measurements for TASK-38. Touch capture belongs to the element inside the card that was pressed, so it is released there. A press that moves more than 16 px is a drag and never plays a card. All 21 Node tests and five browser suites passed, including the new tests/motion.js with real touch events. AC 5 needs physical phones.
<!-- SECTION:NOTES:END -->
