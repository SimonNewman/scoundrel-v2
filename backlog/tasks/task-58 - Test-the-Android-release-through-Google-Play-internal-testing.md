---
id: TASK-58
title: Test the Android release through Google Play internal testing
status: To Do
assignee: []
created_date: '2026-12-30T13:31:25Z'
labels:
  - android
  - release
  - testing
milestone: m-4
dependencies:
  - TASK-56
  - TASK-55
references:
  - https://capacitorjs.com/docs/android/deploying-to-google-play
priority: medium
ordinal: 51000
workflow_history:
  - at: '2026-12-30T13:31:26Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
A locally installed APK cannot verify the installation and upgrade experience players receive from Google Play.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Record the authorised internal test build and tester scope. Keep the build off production tracks.
- [ ] #2 Verify a clean Play install and an in-place update on a physical phone. Check offline relaunch, saved progress, audio, Back and a full game.
- [ ] #3 Record build numbers, test results and feedback. Retest release blockers and document any remaining issues.
<!-- AC:END -->
