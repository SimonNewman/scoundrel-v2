---
id: TASK-40
title: Evaluate installable offline play as a PWA
status: To Do
assignee: []
created_date: '2026-12-27T15:25:08Z'
labels:
  - mobile
milestone: m-0
dependencies: []
documentation:
  - doc-1
priority: medium
type: spike
ordinal: 9200
workflow_history:
  - at: '2026-12-27T15:25:10Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Players may want to launch the game from a phone home screen without a connection. The current build already provides a standalone offline HTML file.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Document an installation and offline relaunch check for iOS Safari and Android Chrome, including what was actually tested and any unverified behaviour.
- [ ] #2 Assess first download size, cached artwork and audio, updates, storage eviction and the effect on saved progress and the existing standalone file.
- [ ] #3 Record a recommendation, supporting evidence and trade-offs. Shipping or deploying a PWA remains a separate decision.
<!-- AC:END -->
