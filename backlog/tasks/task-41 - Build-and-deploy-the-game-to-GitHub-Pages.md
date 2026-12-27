---
id: TASK-41
title: Build and deploy the game to GitHub Pages
status: Done
assignee:
  - '@codex'
created_date: '2026-12-27T15:27:15Z'
updated_date: '2026-12-27T15:30:50Z'
field_updated_at:
  status: '2026-12-27T15:30:50.605Z'
  content: '2026-12-27T15:30:50.605Z'
labels: []
milestone: m-0
dependencies: []
references:
  - https://simonnewman.github.io/scoundrel-v2/
  - https://github.com/SimonNewman/scoundrel-v2/actions/runs/52130201465
modified_files:
  - .github/workflows/pages.yml
  - README.md
priority: high
type: bug
ordinal: 34000
workflow_history:
  - at: '2026-12-27T15:27:17Z'
    status: In Progress
  - at: '2026-12-27T15:30:50Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The public site serves the development index from main. Its /src/main.js request returns 404 and players see a blank page.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Pushes to main build the Vite project with its required tools and publish only dist to GitHub Pages.
- [x] #2 The public project URL renders the title screen and starts a playable seeded run without script or asset errors.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Configure a GitHub Pages workflow, verify the standalone build, switch the publishing source to Actions and test the deployed URL in Chromium.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
The old Pages source published main at / and returned a 670-byte development shell. Its request for /src/main.js returned 404. Switched the Pages source to GitHub Actions. Commit a40bbc3 builds with Node 22 and FFmpeg, runs the rules tests and uploads only dist.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
GitHub run 52130201465 built and deployed successfully. The canonical URL returned HTTP 200. Chromium displayed the title, dealt the expected TEST hand, resolved touch combat at 390 × 844, scored defeat at -187 and replayed the deal without failed requests or script errors. All 9 local rules tests and the offline browser suite passed. The embedded media still makes the initial download about 27.5 MB.
<!-- SECTION:FINAL_SUMMARY:END -->
