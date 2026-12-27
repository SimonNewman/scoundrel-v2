---
id: TASK-40
title: Evaluate installable offline play as a PWA
status: Done
assignee:
  - '@codex'
created_date: '2026-12-27T15:25:08Z'
updated_date: '2026-12-27T15:50:19Z'
field_updated_at:
  status: '2026-12-27T15:50:19.120Z'
  assignee: '2026-12-27T15:48:29.191Z'
  content: '2026-12-27T15:50:19.120Z'
labels:
  - mobile
milestone: m-0
dependencies: []
documentation:
  - doc-1
  - doc-2
modified_files:
  - backlog/docs/Evaluate-installable-offline-play.md
priority: medium
type: spike
ordinal: 9200
workflow_history:
  - at: '2026-12-27T15:25:10Z'
    status: To Do
  - at: '2026-12-27T15:48:29Z'
    from: To Do
    status: In Progress
  - at: '2026-12-27T15:50:19Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2, 3]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Players may want to launch the game from a phone home screen without a connection. The current build already provides a standalone offline HTML file.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Document an installation and offline relaunch check for iOS Safari and Android Chrome, including what was actually tested and any unverified behaviour.
- [x] #2 Assess first download size, cached artwork and audio, updates, storage eviction and the effect on saved progress and the existing standalone file.
- [x] #3 Record a recommendation, supporting evidence and trade-offs. Shipping or deploying a PWA remains a separate decision.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Measure the built HTML and embedded assets. Compare the current hosted format with a temporary local cache prototype in Chromium. Document the platform installation checks, update and storage risks, and recommendation without changing published files.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Compared local production HTML with a temporary worker at the project path in offline Chromium. Verified the BATTLE procedure against the rules. Device installation and storage eviction remain untested and are documented in doc-2.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
The local cache prototype reopened offline and staged a replacement while the first version stayed playable. The 27.4 MB gzip payload was requested twice with HTTP caching disabled. Keep the standalone file and defer an installable release until download reuse, run recovery and physical phone checks are addressed. No production changes.
<!-- SECTION:FINAL_SUMMARY:END -->
