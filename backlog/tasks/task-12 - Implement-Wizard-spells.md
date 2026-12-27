---
id: TASK-12
title: Implement Wizard spells
status: Done
assignee:
  - '@codex'
created_date: '2026-12-27T15:03:12Z'
updated_date: '2026-12-27T21:16:18Z'
field_updated_at:
  status: '2026-12-27T21:16:18.119Z'
  assignee: '2026-12-27T21:16:18.119Z'
  content: '2026-12-27T21:16:18.119Z'
labels: []
milestone: m-1
dependencies:
  - TASK-11
documentation:
  - doc-1
ordinal: 12000
workflow_history:
  - at: '2026-12-27T15:03:13Z'
    status: To Do
  - at: '2026-12-27T21:16:18Z'
    author: '@codex'
    from: To Do
    status: Done
    checked: {ac: [1, 2]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The Wizard offers an accessible way to recover from mistakes.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Start with 20 HP and one spell charge. Each spell consumes one charge.
- [x] #2 Fireball destroys a monster without damage, Restoration heals 10 HP and Enchantment resets the equipped weapon restriction.
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Verified the Wizard on the revised 46-card deck. Seed 901 exercises Joker rewards, Fireball and resume. Seed 47892 exercises the weapon limit, Enchantment and Restoration. Node checks cover invalid casts and capped healing.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Implemented in e2db245 and 0b6108b. The Wizard starts at 20 HP with one charge. All three spells and their artwork passed headless Chromium checks on the standalone build.
<!-- SECTION:FINAL_SUMMARY:END -->
