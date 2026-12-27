---
id: TASK-6
title: Award and display Classic achievements
status: Done
assignee:
  - '@claude'
created_date: '2026-12-27T15:02:43Z'
updated_date: '2026-12-27T16:14:06Z'
field_updated_at:
  status: '2026-12-27T16:14:06.754Z'
  assignee: '2026-12-27T16:07:24.153Z'
  content: '2026-12-27T16:14:06.754Z'
labels: []
milestone: m-0
dependencies: []
documentation:
  - doc-1
modified_files:
  - README.md
  - src/main.js
  - src/game/achievements.js
  - src/game/rules.js
  - src/game/controller.js
  - src/components/Home.js
  - src/components/Result.js
  - src/dialogs/Achievements.js
  - src/styles/achievements.css
  - src/styles/home.css
  - tests/rules.test.js
  - tests/browser.js
ordinal: 6000
workflow_history:
  - at: '2026-12-27T15:02:44Z'
    status: To Do
  - at: '2026-12-27T16:07:24Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T16:14:06Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Reward mastery while keeping runs comparable.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Classic achievements cover the applicable examples in section 9, including Perfect Score and True Scoundrel.
- [x] #2 Unlocks persist, are visible from Achievements and give no permanent stat boosts.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Count avoided rooms in the rules state.
2. Add src/game/achievements.js with the nine Classic achievements from section 9, saved in localStorage. Leave out Last Stand, Archmage and Into the Abyss, which need premium modes.
3. Check after each scored play or avoidance and announce new unlocks. Exclude Practice, where undo would make them trivial.
4. List locked and unlocked achievements in a dialog opened from the title screen.
5. Test every requirement in Node, and persistence, Practice exclusion and phone layout in the browser.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Nine Classic achievements, saved in localStorage under scoundrel.classic.achievements as soon as they are earned, so they survive an abandoned run. Practice is excluded. Last Stand, Archmage and Into the Abyss are left to TASK-23 and the premium modes. No gameplay effect. Existing statistics do not unlock achievements retroactively. Also fixed a timing race in tests/browser.js: a mouse parked over Avoid Room could replace a card hint. The old build behaves the same way.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added nine persistent Classic achievements, an Achievements list on the title screen and a link to new unlocks on the result screen. All 14 Node tests and the offline browser suite passed. Also checked a full winning run that earned four, blocked storage, and phone portrait and landscape layouts in Chromium. No physical phone was tested.
<!-- SECTION:FINAL_SUMMARY:END -->
