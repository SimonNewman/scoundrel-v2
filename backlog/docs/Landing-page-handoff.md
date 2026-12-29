---
id: doc-3
title: Landing page handoff
created_date: '2026-12-28T19:00:58Z'
updated_date: '2026-12-29T15:02:03Z'
labels:
  - design
  - website
---
# Scoundrel landing page handoff

**Next run — 07 · The treasure vault.** Sections 01–06 are on `main`. Start from the latest `main`. Handle requested revisions first.

**Start prompt**

> Read `backlog/docs/Landing-page-handoff.md` in `SimonNewman/scoundrel-v2`. Build only Section 07. Carry the crypt's one-health victory into the treasure vault with the real Against All Odds achievement. Show visitors how to practise, replay a deal and pick up a saved run. Verify the game link, keyboard, touch, motion, responsive layout and saves. Update the handoff for Section 08 and link it with a preview. Stop before sunrise.

## How to work

Spend the run on one polished section, including its responsive layout, artwork, motion and checks. If the user asks for revisions, stay on that section. If work is incomplete, keep the same section next and record the precise remaining work. Do not publish to `main` without the user's go-ahead.

Start with this file, `AGENTS.md`, the current Git state and only the references needed for this section. Check the remote points to `SimonNewman/scoundrel-v2`. Use the [product proposal](Scoundrel-product-proposal-and-roadmap.md) for vision and the current game for claims about what is playable.

## 07 · The treasure vault

**First step** — Run `npm run dev` and inspect `/#crypt` at desktop and phone sizes. Select several squares, then return to the final room. In `/play/`, inspect Achievements, records, seed entry, Practice with Undo and Continue. Check `src/game/achievements.js`, `stats.js`, `save.js`, `rules.js`, `controller.js` and the product proposal against what ships.

**Goal** — Reward the example's narrow escape with **Against All Odds** (win with 1 health remaining). Suggested heading **What will you take home?** Give visitors a reason to return after a loss as well as a win.

- Let the gold edge of the crypt tablet catch the light. Bring the example’s last heart into a vault and reveal a trophy or medal as the centrepiece. Respect the visitor’s chosen square when scrolling back. Keep the award explicitly illustrative and never write a real unlock. Leave warm light behind the door for Section 08.
- There is no separate vault room in the game assets. Build on the existing arches, candles, pixel icons and gold trim. Use the art as reference if extending it, produce portrait and landscape compositions, and reserve the victory landscape for sunrise. Avoid implying loot, currencies or equipment that carry between runs.
- Keep the copy tight. Use interactive treasures to show unscored Practice with Undo, replaying a seed, personal Classic records and achievements, and Continue for a saved run in this browser. The Daily has its own save. Keep the marketing page independent of real progress. No fabricated personal stats or sync claims.
- **Start Your First Run** should open the regular site-relative `./play/` menu. Leave Continue available and preserve existing confirmation steps and all deep links.
- Preserve earlier scroll distances, keep one primary action reachable in motion mode, and check reverse scrolling, keyboard, touch, small landscape and portrait screens, rotation, Back, reduced motion and the Pages prefix. Run `npm test`, `npm run build` and `CHROME=/usr/bin/chromium node tests/landing.js`. Update the phone End-key test for the new last scene. Review stills and a motion preview. Update this handoff and stop before Section 08.

## 06 · Crypt handoff

**Completed** — `fb9263f` on `main`. The library chevron or scroll takes visitors through the arch to **Same deck. One shot.** The squares follow an actual Classic win on seed `EXAMPLE1098`. The move sequence is in `src/landing/crypt.js`. Room 15 costs 8 HP, leaving 1. The 15 radio buttons show each room's net change and remaining health. Colour, icon and text distinguish the three outcomes. **Play Today’s Dungeon** opens `./play/?daily=1` via the usual Daily dialog. It does not start a scored attempt. Valid seed and hero parameters take priority.

**Scroll boundary** — The crypt adds 135svh after 105, 125, 100, 135 and 115svh. At `#crypt` (position 6) the winged tablet floats between the statues, or on the right in short landscape. See `src/landing/crypt.js`, `crypt.css`, `wing.svg`, `entrance.js` and `.catacombs` in `index.html`. The crypt uses `room-5.webp`, its portrait version and ambience index 4. Extend the stage list and anchor geometry. Transfer the active canvas, focus and CTA, and keep the tablet usable on return.

**Verified** — Build, 39 unit tests and Chromium landing checks under the Pages prefix. Tested keyboard, touch, rotation, reduced motion, Back, reverse scroll, Classic save preservation, fresh and resumed Daily attempts, completed results and local date rollover. Daily gameplay checks passed with the built HTML served via an offline Playwright route because Cloud Chromium blocks direct file URLs. Physical phones and Safari remain untested. Stills and video outside Git in `/workspace/scratch/crypt/` include `Desktop.png`, `Phone.png` and `Scoundrel-Crypt.mp4`.

## 05 · Arcane library handoff

**Live** — Approved `0b172e8` reached `main`. At `#library`, Wizard, Scoundrel and Ranger demonstrate their abilities. **Explore Adventure** opens `./play/?hero=wizard` or the selected hero in the existing chooser. See `src/landing/library.js`, `library.css`, `adventurers.webp` and `sigil.svg`. The room uses `room-3.webp`, its portrait variant and ambience index 2. After building, `CHROME=/usr/bin/chromium node scripts/export-cards.js` captures the three game portraits, the four ACES cards and the Shrine from Ranger seed `901`.

## 04 · Forge handoff

**Live** — Approved `89d20ed` was pushed to `main`. GitHub Pages deployed successfully. At `#forge`, the Red Dragon breaks its frame and breathes fire. Fourteen hearts go dark independently of the demo result. **Face the Dungeon** opens `./play/`. See `src/landing/forge.js`, `forge.css` and `red-dragon.webp`, extended from `bosses.webp` tile 12. The room uses `room-4.webp`, its portrait variant and ambience index 3.

## 03 · Temple handoff

**Live** — Approved `d63fd66` was pushed to `main`. GitHub Pages deployed successfully. In `#first-room`, the visitor equips Frostfang, chooses a fight, resolves a third card and sees which card follows. The demo runs locally with no saves, stats, Daily progress or audio. **Try This Dungeon** opens `./play/?seed=ACES` in setup. Selecting Classic starts the same deal and respects the existing replacement confirmation. See `src/landing/encounter.js`, `room.js` and `room.css`. Regenerate the four faces after a build with `CHROME=/usr/bin/chromium node scripts/export-cards.js`.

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

**Gameplay continuity** — The verified Classic seed `ACES` deals Frostfang 9, Remedy 4, Elder Root 8 and Red Dragon 14. Equip Frostfang. Striking Elder Root costs 0 HP but limits that weapon to monsters of 8 or less. Striking the dragon first costs 5 HP and leaves Elder Root within reach. The seed, hero and Daily links are implemented and tested.

**Product boundary** — Lead with free Classic. Adventure is a prototype. At planning, the Knight was unavailable and Endless, purchases and legendary encounters were roadmap items. Check `src/game/heroes.js` before promoting classes. Credit original designers Zach Gage and Kurt Bieg.

## Handoff required at the end of every run

Update this same file with `backlog doc edit ./Landing-page-handoff.md --content` using the complete revised body. Replace the active brief above with the next section's specific copy, art, CTA, scroll entrance and exit, checks and stopping point. Keep the page map. Compress finished work into a short record so the next run stays focused.

- **Completed** — Section, actual result, branch and commit or uncommitted state.
- **Reuse** — Important file paths, art sources, reusable styles and the exact visual state at the scroll boundary.
- **Verified** — Checks and results, preview paths, known issues and outstanding feedback.
- **Next** — One section only, its first concrete step and a copyable prompt for the user.

Link the updated Markdown in the reply. After section 09, hand off any outstanding review or release work instead of adding another section.
