---
id: TASK-34
title: Build a portrait game board for phones
status: Done
assignee:
  - '@codex'
created_date: '2026-12-27T15:24:42Z'
updated_date: '2026-12-27T15:38:59Z'
field_updated_at:
  status: '2026-12-27T15:38:59.316Z'
  assignee: '2026-12-27T15:31:29.285Z'
  content: '2026-12-27T15:38:59.316Z'
labels:
  - mobile
milestone: m-0
dependencies: []
documentation:
  - doc-1
modified_files:
  - src/styles/mobile.css
  - src/main.js
  - src/components/Card.js
  - src/styles/cards.css
  - tests/browser.js
priority: high
ordinal: 1100
workflow_history:
  - at: '2026-12-27T15:24:44Z'
    status: To Do
  - at: '2026-12-27T15:31:29Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T15:38:59Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2, 3]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Most players will play on phones. The four-card desktop layout shrinks card names to about 9 CSS pixels on a 390-pixel-wide screen.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 At 320 × 568 and 390 × 844 CSS pixels, all four cards, room progress, health, weapon limit and Avoid Room fit in portrait without scrolling or zooming.
- [x] #2 Card names and values remain legible without overlap or truncation, including the longest names and the discard-only label.
- [x] #3 The carried card stays identifiable between rooms, both final cards remain playable and the desktop layout still works at 1280 × 720.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Use a two-column portrait layout with a compact header and HUD. Preserve slot order, the existing card art and desktop dimensions. Test both phone sizes, carry-over, discard labels and the final room.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Checked portrait geometry at 320 × 568 and 390 × 844 and existing desktop interactions at 1280 × 720. A complete seeded touch run at 320 × 568 reached the two-card final room and won at 11 HP. Checked all card labels for overflow and inspected discard and held markers.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added a two-column portrait layout with health, weapon limit, room progress and Avoid Room on screen. Carried cards have a Held label. Offline Chromium checks passed.
<!-- SECTION:FINAL_SUMMARY:END -->
