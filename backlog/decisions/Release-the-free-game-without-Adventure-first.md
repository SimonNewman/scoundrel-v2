---
id: decision-1
title: Release the free game without Adventure first
date: '2026-12-30T16:55:43Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Adventure may need payment. The first Google Play release is meant to be a free app, and Adventure is still a prototype.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
Release Classic, Practice and the Daily Dungeon for free. Hide Adventure from the game and the landing page until the app is published on Google Play and real players are using it. Keep the Adventure code and tests, controlled by ADVENTURE in src/game/features.js.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
The public website hides Adventure too. TASK-62 brings it back, after deciding whether it is paid. Existing Adventure saves are hidden, and a new run replaces them.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Deleting the code and reverting the commit later was rejected because later changes would make the revert conflict and the mode would go untested.
<!-- SECTION:ALTERNATIVES:END -->

