---
id: TASK-16
title: Simulate thousands of seeded runs using the game rules
status: To Do
assignee: []
created_date: '2026-12-27T15:03:18Z'
labels: []
milestone: m-1
dependencies: []
documentation:
  - doc-1
ordinal: 16000
workflow_history:
  - at: '2026-12-27T15:03:19Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Compare strategies reproducibly before tuning classes. The browser-independent rules provide a shared source of outcomes.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A separate simulator runs multiple strategies over thousands of seeded games using the application rules and reproduces results for fixed inputs.
- [ ] #2 Reports include win rate, average remaining HP, average room of death and a defined estimate of how often runs become effectively unwinnable.
<!-- AC:END -->
