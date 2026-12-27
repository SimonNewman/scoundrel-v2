---
id: TASK-11
title: Grant class charges from Jokers
status: Done
assignee:
  - '@codex'
created_date: '2026-12-27T15:03:10Z'
updated_date: '2026-12-27T21:16:17Z'
field_updated_at:
  status: '2026-12-27T21:16:17.688Z'
  assignee: '2026-12-27T17:42:37.822Z'
  content: '2026-12-27T21:16:17.688Z'
labels: []
milestone: m-1
dependencies:
  - TASK-10
documentation:
  - doc-1
ordinal: 11000
workflow_history:
  - at: '2026-12-27T15:03:12Z'
    status: To Do
  - at: '2026-12-27T17:42:37Z'
    author: '@codex'
    from: To Do
    status: In Progress
  - at: '2026-12-27T21:16:17Z'
    author: '@codex'
    from: In Progress
    status: Done
    checked: {ac: [1, 2]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Two Jokers let the same deck power three different playstyles.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Each Joker gives exactly one spell, tactical or shield charge for the active class. Charges are visible and cannot be overspent.
- [x] #2 Neither Classic nor the Adventure Scoundrel receives Jokers.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Use class metadata for starting charges and Joker rewards. Add a guarded one-charge spend operation, show the balance and reward on the board and touch dialog, and verify the rules and offline UI. Keep the existing class unlocks for TASK-12 through TASK-14.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Verified on the revised Adventure decks with Node and headless Chromium. Seed 901 grants two charges across two Jokers. Cancellation and repeated spending at zero do not grant or consume extra charges. Classic and Adventure Scoundrel have no Jokers.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Implemented in fcc2817. Both Jokers grant the correct visible resource for each ability class. The Ranger and Knight were enabled only inside the test page.
<!-- SECTION:FINAL_SUMMARY:END -->
