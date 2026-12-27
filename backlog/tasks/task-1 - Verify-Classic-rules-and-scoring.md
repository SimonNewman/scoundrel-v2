---
id: TASK-1
title: Verify Classic rules and scoring
status: Done
assignee:
  - '@codex'
created_date: '2026-12-27T15:02:35Z'
updated_date: '2026-12-27T15:16:53Z'
field_updated_at:
  status: '2026-12-27T15:16:53.638Z'
  assignee: '2026-12-27T15:15:29.478Z'
  content: '2026-12-27T15:16:53.638Z'
labels: []
milestone: m-0
dependencies: []
references:
  - https://stfj.net/art/2011/Scoundrel.pdf
documentation:
  - doc-1
modified_files:
  - tests/rules.test.js
ordinal: 1000
workflow_history:
  - at: '2026-12-27T15:02:37Z'
    status: To Do
  - at: '2026-12-27T15:15:29Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T15:16:53Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Classic is the free game and the baseline for every variant. Check the existing rules against the original before extending them.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Tests cover the 44-card deck, 20 HP, combat, weapon limits, potions, avoidance, room progression and final scoring.
- [x] #2 Record and resolve discrepancies while preserving existing seeded shuffles. Classic has no abilities, inventory or special encounters.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Compare the existing deck, rules and guide against the authors’ v1.0 rules.
2. Pin the seeded deal and cover gaps in combat, room progression and scoring with regression tests.
3. Record interpretations and verify the suite.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Compared deck.js, rules.js and How to Play with v1.0. The existing guide resolves conflicting weapon wording by allowing equal targets and uses 6 damage for 11 minus 5. Both final cards must be played. On defeat HP stops at zero and only unplayed monsters in the room and deck count. No change to the rules or shuffle was needed.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Verified Classic against the linked original. Extended coverage of the 44-card deck, 20 HP, combat limits, avoidance, room transitions and scoring. All 8 tests passed with npm test, including a complete TEST deal fixture. git diff --check passed.
<!-- SECTION:FINAL_SUMMARY:END -->
