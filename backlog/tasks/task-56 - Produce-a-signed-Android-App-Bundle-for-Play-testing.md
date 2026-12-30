---
id: TASK-56
title: Produce a signed Android App Bundle for Play testing
status: To Do
assignee: []
created_date: '2026-12-30T13:31:18Z'
labels:
  - android
  - release
milestone: m-4
dependencies:
  - TASK-47
  - TASK-52
references:
  - README.md
  - .gitignore
  - https://capacitorjs.com/docs/android/deploying-to-google-play
priority: medium
ordinal: 49000
workflow_history:
  - at: '2026-12-30T13:31:19Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Google Play testing needs a reproducible release build with a stable identity and update path. Debug installs should remain easy for local development.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Record the agreed application ID, version naming and version code increment process before the first Play upload.
- [ ] #2 Document and verify a signed release AAB build from a clean checkout. Signing keys and passwords stay out of source control and logs.
- [ ] #3 Verify the bundle identity, version and signature and confirm a release build launches the current game offline with debugging disabled.
<!-- AC:END -->
