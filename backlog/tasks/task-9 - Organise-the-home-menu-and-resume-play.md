---
id: TASK-9
title: Organise the home menu and resume play
status: Done
assignee:
  - '@claude'
created_date: '2026-12-27T15:02:47Z'
updated_date: '2026-12-27T18:00:20Z'
field_updated_at:
  status: '2026-12-27T18:00:20.851Z'
  assignee: '2026-12-27T17:55:49.066Z'
  content: '2026-12-27T18:00:20.851Z'
labels: []
milestone: m-0
dependencies: []
documentation:
  - doc-1
modified_files:
  - README.md
  - package.json
  - src/components/Home.js
  - src/components/Navigation.js
  - src/dialogs/Guide.js
  - src/dialogs/Menu.js
  - src/effects/audio.js
  - src/game/controller.js
  - src/main.js
  - src/styles/home.css
  - src/styles/mobile.css
  - tests/adventure.js
  - tests/browser.js
  - tests/daily.js
  - tests/rules.test.js
  - src/dialogs/Play.js
  - src/dialogs/Settings.js
  - src/game/save.js
  - src/styles/play.css
  - tests/menu.js
ordinal: 9000
workflow_history:
  - at: '2026-12-27T15:02:49Z'
    status: To Do
  - at: '2026-12-27T17:55:49Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T18:00:20Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Keep returning to a game as simple as starting one. Section 10 sketches the menu.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Continue resumes a saved run when available. Play Game offers free Classic and a route to Practice.
- [x] #2 Daily Dungeon, Achievements, Statistics, How to Play and Settings are accessible from home.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Save the unfinished Classic, Practice or Adventure run as its seed and moves (src/game/save.js), after every move. Replay it to resume, and drop it if the rules no longer reproduce the same cards and health. Daily keeps its own save.
2. Keep one saved run. Confirm before a new run replaces one with moves, and send a tab that has fallen behind back to the title, as Daily does.
3. Rebuild home from section 10: Continue (only with a saved run), Play Game, Daily Dungeon, Achievements, Statistics, How to Play and Settings.
4. Play Game offers Classic, Practice and the Adventure prototype, and holds the seed entry.
5. Settings offers sound, remembered between visits, and full screen.
6. Cover saving in Node and the menu, resume, replacement and tab conflicts in Chromium. Check layouts on phone and desktop sizes.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
One unfinished Classic, Practice or Adventure run is saved as its seed and moves, with the cards and health it should produce. A rules or deck change that alters it (TASK-11 to TASK-15 will for Adventure) drops the save. Daily keeps its own save and resumes from its dialog. Replacing a run that has moves asks first. A tab that has fallen behind returns to the title. Seed entry moved from home into Play Game. Endless is left out of Play Game until TASK-27. Settings holds sound, now remembered between visits, and full screen. tests/daily.js already failed on main in Chromium 1243 because a reloaded background tab received no taps, so the test now brings it to the front.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Home now follows section 10: Continue, Play Game, Daily Dungeon, Achievements, Statistics, How to Play and Settings. Continue resumes the last unfinished run after quitting or reloading, including Practice undo history. Play Game offers Classic, Practice and the Adventure prototype. All 21 Node tests and four browser suites passed, including the new tests/menu.js, which checks the home layout at seven sizes. No physical phone was tested.
<!-- SECTION:FINAL_SUMMARY:END -->
