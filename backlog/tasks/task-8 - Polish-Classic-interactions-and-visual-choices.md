---
id: TASK-8
title: Polish Classic interactions and visual choices
status: To Do
assignee: []
created_date: '2026-12-27T15:02:46Z'
updated_date: '2026-12-27T16:36:58Z'
field_updated_at:
  content: '2026-12-27T16:36:58.633Z'
labels: []
milestone: m-0
dependencies: []
documentation:
  - doc-1
ordinal: 8000
workflow_history:
  - at: '2026-12-27T15:02:47Z'
    status: To Do
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Classic should feel like a complete free game from the first deal to the next restart.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Card actions, health changes and room transitions give clear feedback and respect reduced motion.
- [ ] #2 Players can choose from free card backs and table designs and immediately restart without ads, energy or limits.
<!-- AC:END -->

## Questions & answers

<!-- SECTION:QUESTIONS:BEGIN -->
### Q1

Asked 2026-12-27T16:21:39Z

> Are card backs even displayed at any point?

Answered 2026-12-27T16:36:58Z by @claude

> Barely. The only card back is the purple and gold deck icon beside "Cards Left": 54 px wide on a 1600 x 900 screen and 37 px on a 390 px phone. It is one tile in icons.webp, drawn by src/components/Board.js.
>
> Cards never appear face down. When dealt they start almost edge-on (rotateY -85deg) and swing in already showing their faces. Avoided cards shrink into the deck face up. With reduced motion there is no turn at all.
>
> So choosing a back would currently change only that small icon. For AC 2 to be worthwhile, either deal cards face down and flip them, so the chosen back is seen every room, or drop card backs. Recommendation: add the flip. It also supports AC 1. Reduced motion would still show the back only on the deck icon.
>
> There is no table either. Cards sit over one of five room backgrounds picked by the seed, so "table designs" also needs defining.
<!-- SECTION:QUESTIONS:END -->
