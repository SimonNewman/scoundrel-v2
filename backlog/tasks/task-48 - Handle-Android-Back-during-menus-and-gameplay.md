---
id: TASK-48
title: Handle Android Back during menus and gameplay
status: In Progress
assignee:
  - '@codex'
created_date: '2026-12-30T13:30:16Z'
updated_date: '2026-12-30T14:04:14Z'
field_updated_at:
  status: '2026-12-30T14:03:26.348Z'
  assignee: '2026-12-30T14:03:26.348Z'
  content: '2026-12-30T14:04:14.835Z'
labels:
  - android
  - mobile
milestone: m-4
dependencies:
  - TASK-46
references:
  - src/game/controller.js
  - src/dialogs/Dialog.js
priority: high
ordinal: 41000
workflow_history:
  - at: '2026-12-30T13:30:17Z'
    status: To Do
  - at: '2026-12-30T14:03:26Z'
    from: To Do
    status: In Progress
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Android users expect system navigation to dismiss the current layer without unintentionally playing a card or losing a run.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Back closes the keyboard or topmost dismissible panel first and never confirms a pending play or destructive choice.
- [ ] #2 Back on the board opens the game menu without changing the run. At the title screen it follows normal Android exit behaviour.
- [ ] #3 Verify both gesture and button navigation through a combat choice, settings and the board. Browser keyboard behaviour still passes its tests.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Use the existing AndroidX Back dispatcher to pass completed Back actions to the game after the keyboard has had first refusal. Return unhandled Back to Android at the title screen.
2. Reuse closePanel and menu, cancel buffered input and keep browser Escape unchanged. Return from results to the title.
3. Cover cancellation and saved progress in the menu suite. Exercise the APK with edge swipes and three-button navigation on a disposable Pixel 9 emulator, then run web regressions.
<!-- SECTION:PLAN:END -->
