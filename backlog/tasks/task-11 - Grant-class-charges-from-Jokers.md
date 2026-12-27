---
id: TASK-11
title: Grant class charges from Jokers
status: In Progress
assignee:
  - '@codex'
created_date: '2026-12-27T15:03:10Z'
updated_date: '2026-12-27T17:42:37Z'
field_updated_at:
  status: '2026-12-27T17:42:37.822Z'
  assignee: '2026-12-27T17:42:37.822Z'
  content: '2026-12-27T17:42:37.822Z'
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
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Two Jokers let the same deck power three different playstyles.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Each Joker gives exactly one spell, tactical or shield charge for the active class. Charges are visible and cannot be overspent.
- [ ] #2 Neither Classic nor the Adventure Scoundrel receives Jokers.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Use class metadata for starting charges and Joker rewards. Add a guarded one-charge spend operation, show the balance and reward on the board and touch dialog, and verify the rules and offline UI. Keep the existing class unlocks for TASK-12 through TASK-14.
<!-- SECTION:PLAN:END -->
