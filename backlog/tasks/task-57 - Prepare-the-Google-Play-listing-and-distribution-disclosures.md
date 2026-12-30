---
id: TASK-57
title: Prepare the Google Play listing and distribution disclosures
status: To Do
assignee: []
created_date: '2026-12-30T13:31:21Z'
updated_date: '2026-12-30T16:55:44Z'
field_updated_at:
  content: '2026-12-30T16:55:44.317Z'
labels:
  - android
  - release
milestone: m-4
dependencies:
  - TASK-52
  - TASK-25
references:
  - README.md
  - src/assets
decisions:
  - decision-1
priority: medium
ordinal: 50000
workflow_history:
  - at: '2026-12-30T13:31:23Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Store details must describe the game that ships. Reuse the project rights and credits review in TASK-25 for the public name and assets.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Draft the listing with approved branding, icon, screenshots from the installed game, supported modes, offline behaviour and local save limitations.
- [ ] #2 Inventory bundled artwork, audio, fonts and required credits against TASK-25. Flag unresolved distribution questions before submission.
- [ ] #3 Check the current Play Console requirements against actual SDKs, permissions and data flows. Prepare the applicable privacy, data safety, audience and rating information for review.
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
The first release has Classic, Practice and the Daily Dungeon only. Leave Adventure, heroes and Shrines out of the listing text and screenshots (TASK-61).
<!-- SECTION:NOTES:END -->
