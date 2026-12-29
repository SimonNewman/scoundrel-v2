---
id: doc-3
title: Landing page handoff
created_date: '2026-12-28T19:00:58Z'
updated_date: '2026-12-29T16:05:10Z'
labels:
  - design
  - website
---
# Scoundrel landing page handoff

**Next run — 09 · Stone footer.** Sections 01–08 are on `main`. Start from the latest `main`. Handle requested revisions first.

**Start prompt**

> Read `backlog/docs/Landing-page-handoff.md` in `SimonNewman/scoundrel-v2`. Build only Section 09, the stone footer below Sunrise. Credit Zach Gage and Kurt Bieg, add useful links, Play Game and Back to top. Check the journey in both directions, all game links and saves on desktop and mobile. Update the handoff with any outstanding review or release work, link it and include a preview. This is the last section.

## How to work

Spend the run on one polished section, including its responsive layout, artwork, motion and checks. If the user asks for revisions, stay on that section. If work is incomplete, keep the same section next and record the precise remaining work. Do not publish to `main` without the user's go-ahead.

Start with this file, `AGENTS.md`, the current Git state and only the references needed for this section. Check the remote points to `SimonNewman/scoundrel-v2`. Use the [product proposal](Scoundrel-product-proposal-and-roadmap.md) for vision and the current game for claims about what is playable.

## 09 · Stone footer

**First step** — Open `#sunrise` at desktop, phone portrait and short landscape sizes. Look at the foreground stone steps, the two chests and the space below the ruby button. Match the pixel scale, deep violet shadows and sunlit edges of the masonry.

**Goal** — Finish the page with a compact stone footer. Let the visitor keep scrolling naturally past the sunrise. Leave the entire landscape visible at its anchor. A semantic `<footer>` after `</main>` can sit in normal flow without another pinned scene. Keep credits and links as legible HTML with generous touch targets and visible focus.

- Credit the original game with “Scoundrel was designed by Zach Gage and Kurt Bieg.” Verify any other attribution or external destination before including it. Use a small set of useful links, such as the playable demo at `#first-room` and the Daily Dungeon at `#crypt`.
- Link **Play Game** to the relative `./play/` menu and **Back to top** to `#entrance`. Check Tab and Shift+Tab across the footer boundary and focus after returning to the hero. Preserve the selected hero, demo and vault treasure. The current hash history handler in `src/landing/entrance.js` listens on `.journey`. It reads the nearest section, so handle footer links separately if you extend it. Check Back and Forward from the footer with an earlier hash still in the URL.
- In `tests/landing.js`, End on a phone currently lands exactly on Sunrise. Update it to verify the footer and test Sunrise separately. Check rotation while reading the footer, reverse scroll, Home, touch, reduced motion and the no-script page. Keep the existing eight stops intact.
- Review the full page from the entrance through the footer. Run `npm test`, `npm run build` and `CHROME=/usr/bin/chromium node tests/landing.js` under the Pages prefix. Check the menu, seed, hero and Daily routes and existing saves. Review desktop and mobile previews, then update this file for final review or release only. Stop at 09.

## 08 · Sunrise handoff

**Completed** — `6d32497` on `codex/landing-08-sunrise` for `main`. Scroll past the selected treasure or use the vault chevron. The two painted door panels swing inward, revealing the victory valley. “Will you make it out alive?” appears above the skyline on desktop and below the adventurer on phones. **Play Scoundrel for Free** opens the standard `./play/` menu. Reverse scroll restores the chosen treasure. In-page links now record the visible room for Back, including when the URL still points to an earlier stop.

**Boundary** — `#sunrise` is position 8, after 105, 125, 100, 135, 115, 135, 125 and 140svh. See `.escape` in `index.html`, `src/landing/sunrise.js`, `sunrise.css`, `vault.css` and `entrance.js`. The game’s `victory.webp` and `victory-portrait.webp` use ambience 5 with a pixel glint on the sword. The last viewport ends on the stone steps. Reduced motion and no-script visitors get a still scene with the same game link.

**Verified** — Production build, 39 unit tests and Chromium checks under the Pages prefix. Checked six viewport sizes, keyboard, emulated touch, rotation, reverse scroll, Back, reduced motion, no script, menu access and save preservation. Physical devices and Safari remain untested. See `Desktop.png`, `Phone.png` and `Scoundrel-Sunrise.mp4` in `/workspace/scratch/sunrise/` outside Git.

## 07 · Treasure vault handoff

**Live** — `917dd6f` reached `main` with handoff `aac9ab4`. The crypt’s last heart becomes a winged medal. Five treasures cover Against All Odds, Practice, seeds, Statistics and Continue. **Start Your First Run** opens `./play/`. See `src/landing/vault.js`, `vault.css`, `vault.webp`, `vault-portrait.webp` and `treasures.webp`. The selection stays on the page and writes no progress.

## 06 · Crypt handoff

**Live** — `7653f1f` reached `main` and deployed. The crypt’s squares follow a Classic win on seed `EXAMPLE1098`. Room 15 costs 8 HP, leaving 1. See `src/landing/crypt.js` and `crypt.css`. The crypt uses `room-5.webp`, its portrait variant and ambience index 4. **Play Today’s Dungeon** opens `./play/?daily=1` without starting the attempt. Valid seed and hero parameters take priority.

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
