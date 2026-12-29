---
id: doc-3
title: Landing page handoff
created_date: '2026-12-28T19:00:58Z'
updated_date: '2026-12-29T07:28:24Z'
labels:
  - design
  - website
---
# Scoundrel landing page handoff

**Next run — 04 · The forge.** Sections 01 and 02 are live on `main`. Section 03 is ready for review on `codex/landing-03-first-room`. Start from the review branch if the temple hasn't reached `main`. Handle requested revisions first.

**Start prompt**

> Read `backlog/docs/Landing-page-handoff.md` in `SimonNewman/scoundrel-v2`. Build only Section 04. Extend the actual Red Dragon card art into a full pixel-art dragon that breaks out into the forge on scroll. Preserve the playable room, test both directions on desktop and mobile, update the handoff for Section 05 and link the Markdown and motion preview. Stop before the library.

## How to work

Spend the run on one polished section, including its responsive layout, artwork, motion and checks. If the user asks for revisions, stay on that section. If work is incomplete, keep the same section next and record the precise remaining work. Do not publish to `main` without the user's go-ahead.

Start with this file, `AGENTS.md`, the current Git state and only the references needed for this section. Check the remote points to `SimonNewman/scoundrel-v2`. Use the [product proposal](Scoundrel-product-proposal-and-roadmap.md) for vision and the current game for claims about what is playable.

## 04 · The forge

**First step** — Run `npm run dev` and open `/#first-room` on desktop and phone. Look at the dragon before playing, after defeating it and after carrying it. Compare `src/landing/cards/red-dragon.webp` with tile 12 (bottom left of the four-by-four sheet) in `src/assets/images/bosses.webp` using the game's crop in `src/artwork.js`. Inspect both `room-4.webp` and `room-4-portrait.webp` in that images folder.

**Goal** — Make the scale of a single monster feel startling. Suggested headline — **One wrong move. Fourteen damage.** Supporting copy — “Face the Red Dragon bare-handed and it takes 14 of your 20 health.” Keep this a showcase of the real strength-14 Classic monster. Avoid promising a separate boss fight or a scripted next room.

- Start with the game's own artwork as the visual reference. Extend the existing snout, horns, eye, teeth, flame, scales and palette into a full silhouette with wings, claws and a curling tail. Keep the chunky card pixels and crisp warm highlights. Prepare transparent, optimised landing assets. Keep the game sheets unchanged. Check the head against the actual card at the transition size.
- Use scroll to bring the fourth card forward, let the frame separate and reveal the dragon against the forge. Make space for the face, wings, copy and CTA on wide screens. Compose a separate portrait view with the face and fire visible. Look at `drawRoom(ctx, 3, t)` in `src/effects/roomAmbience.js` for matching forge embers. Keep any extra motion restrained.
- Treat this as a visual transition that works at every encounter state. Leave the demo playable and preserve its outcome when scrolling back. Use a separate visual copy if needed. Once the forge is visible, keep covered controls out of keyboard focus. Extend the scroll and rotation calculations beyond position 3 without changing previous distances. Provide a composed still for reduced motion.
- Offer **Face the Dungeon** via `./play/`. Keep **Try This Dungeon** in the temple. End with the dragon framed against the forge and space for the next transition. Stop before Section 05.
- Check the untouched, partially played, dragon defeated and dragon carried states, reverse scroll, deep links, touch, keyboard, device rotation and reduced motion. Run `npm test`, `npm run build` and `CHROME=/usr/bin/chromium node tests/landing.js`. Review desktop and phone stills and a motion preview. Update this handoff.

## 03 · Temple handoff

**Completed** — `8638f47` on `codex/landing-03-first-room`. The three cards move into their actual Classic slots as Red Dragon turns over. Equip Frostfang, choose a fight and resolve one more card. The remaining card follows you. Health, damage, weapon limit, legal choices, carry-over and Reset all work locally. No demo saves, stats, Daily progress or audio. Await user review.

**Reuse** — `src/landing/encounter.js` uses the pure game rules. `src/landing/room.js` drives the controls and reversible card movement. See `room.css` and the last `.choices button .draw` in `index.html` for the dragon. All four faces in `src/landing/cards/` come from the shipped renderer. Regenerate after a build with `CHROME=/usr/bin/chromium node scripts/export-cards.js`. Keep game sheets out of the site bundle.

**Scroll boundary** — `src/landing/entrance.js` drives 105svh to the hall, 125svh for the deal and 100svh for the temple. The end of `#first-room` travel is position 3. The ruins are at scale 1 under a four-card row or portrait grid. Red Dragon sits on the right or bottom right and can be untouched, actionable, defeated or held. Scrolling never makes a move. Without JavaScript the hall links straight to the game.

**Launch** — **Try This Dungeon** opens `./play/?seed=ACES`. Setup accepts a seed up to 32 characters and still asks before replacing an active save with moves. Choose Classic to replay the same deal from the start. The hero still opens the normal game at `./play/`.

**Verified** — Production build, 39 tests, landing checks under the Pages prefix, both fight orders, healing, reset, keyboard, touch, reverse scroll, rotation, browser back, reduced motion, no-script fallback, seeded setup and Continue passed. Chromium blocked direct `file://` access. The game, menu, Daily, Adventure and motion suites passed with the built HTML served through an offline Playwright route. Safari and physical devices remain untested. Previews live outside Git in `/workspace/scratch/room/` as `Desktop.png`, `Phone-choice.png` and `Scoundrel-Room.mp4`. The preview scripts are in the same folder.

## 02 · Castle hall handoff

**Live** — Approved `ce1b9f6` was pushed to `main`. GitHub Pages deployed successfully. `#deck` lands on a fan of three Classic faces with captions, stacked vertically in portrait. See `src/landing/deck.js`, `deck.css` and `card-back.svg`. **Enter the Dungeon** now leads to `#first-room` with JavaScript.

## 01 · Entrance handoff

**Live** — Approved `codex/landing-01-entrance` at `f185eb8` was pushed to `main`. GitHub Pages deployment succeeded. `index.html` is the site, `play/index.html` is the game, and `dist/play/index.html` remains the shareable offline file. Preserve the relative `play/` URL under `/scoundrel-v2/`. The original hero uses the game logo, intro landscape and portrait art, pixel ambience and ruby button in `src/landing/entrance.css` and `play.svg`.

## Page order and continuity

Each numbered row is a separate run. Keep the primary Play action accessible as the visitor descends. Add navigation targets as their sections become available.

| Run | Scene and message | Interaction or CTA |
| --- | --- | --- |
| 01 | Moonlit castle · One deck. One dungeon. One life. | Play for Free |
| 02 | Castle hall · 44 cards, 20 health. Deal a monster, weapon and potion from the deck. | Discover the card types, then Enter the Dungeon |
| 03 | Temple · Four cards. Three choices. One follows you. | Interactive `ACES` encounter, then Try This Dungeon |
| 04 | Forge · The Red Dragon breaks free of its card. Extend the actual art from `bosses.webp` into wings, claws, body and tail. | Scroll to reveal the dragon, then Face the Dungeon |
| 05 | Arcane library · Scoundrel, Wizard and Ranger. Show the purple Shrine. | Select a hero and Explore Adventure |
| 06 | Crypt · Same daily deal for everyone, one scored attempt, shareable results. | Play Today's Dungeon |
| 07 | Treasure vault · Practice with undo, achievements, records, seeds and resume. | Start Your First Run |
| 08 | Sunrise · Reveal the victory landscape and ask “Will you make it out alive?” | Play Scoundrel for Free |
| 09 | Stone footer · Credits, useful links and final navigation checks. | Play Game and back to top |

**Gameplay continuity** — The verified Classic seed `ACES` deals Frostfang 9, Remedy 4, Elder Root 8 and Red Dragon 14. Equip Frostfang. Striking Elder Root costs 0 HP but limits that weapon to monsters of 8 or less. Striking the dragon first costs 5 HP and leaves Elder Root within reach. The seeded link is implemented. Add and test a Daily link before promising that launch.

**Product boundary** — Lead with free Classic. Adventure is a prototype. At planning, the Knight was unavailable and Endless, purchases and legendary encounters were roadmap items. Check `src/game/heroes.js` before promoting classes. Credit original designers Zach Gage and Kurt Bieg.

## Handoff required at the end of every run

Update this same file with `backlog doc edit ./Landing-page-handoff.md --content` using the complete revised body. Replace the active brief above with the next section's specific copy, art, CTA, scroll entrance and exit, checks and stopping point. Keep the page map. Compress finished work into a short record so the next run stays focused.

- **Completed** — Section, actual result, branch and commit or uncommitted state.
- **Reuse** — Important file paths, art sources, reusable styles and the exact visual state at the scroll boundary.
- **Verified** — Checks and results, preview paths, known issues and outstanding feedback.
- **Next** — One section only, its first concrete step and a copyable prompt for the user.

Link the updated Markdown in the reply. After section 09, hand off any outstanding review or release work instead of adding another section.
