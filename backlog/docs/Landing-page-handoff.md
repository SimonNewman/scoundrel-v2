---
id: doc-3
title: Landing page handoff
created_date: '2026-12-28T19:00:58Z'
updated_date: '2026-12-30T16:55:43Z'
labels:
  - design
  - website
---
# Scoundrel landing page handoff

**Adventure is hidden for the free first release (TASK-61).** Section 05, the Arcane library, is not built into the public page, so eight sections are visible and the forge leads directly to the crypt. Set `ADVENTURE` to `true` in `src/game/features.js` to restore it, following TASK-62. `ADVENTURE=on` builds a private preview. The notes below describe the full nine-section page.

**All nine sections are complete.** The [landing page](https://simonnewman.github.io/scoundrel-v2/) ends at the [stone footer](https://simonnewman.github.io/scoundrel-v2/#footer). The [game](https://simonnewman.github.io/scoundrel-v2/play/) remains a separate page. Start any follow-up from the latest `main`. Handle requested revisions first.

## Final review

**Start prompt**

> Read `backlog/docs/Landing-page-handoff.md` in `SimonNewman/scoundrel-v2`. Review the deployed landing page from the moonlit entrance to the stone footer. Check the visible scenes and the footer on mobile Safari and a physical phone if available. Verify scroll, rotation, Back, keyboard focus, reduced motion, menu links and existing saves. Record issues with reproduction steps and proposed fixes. Keep the nine-section scope, with section 05 hidden until TASK-62.

The remaining checks are device coverage and any user feedback. In particular, watch the address bar collapse and expand around Sunrise, rotate at the footer, then use **Back to top** and Tab to reach **Play for Free**. Try the shortcuts after scrolling away from the room named in the URL. Existing Classic and Daily progress must survive a visit to the menu.

For changes, check `AGENTS.md`, the current Git state and the remote for `SimonNewman/scoundrel-v2`. Run `npm test`, `npm run build` and `CHROME=/usr/bin/chromium node tests/landing.js` with the local Chromium path. Review the built page under the Pages prefix. Push to `main` only with user approval, then check the Pages workflow for the pushed commit. Use the [product proposal](Scoundrel-product-proposal-and-roadmap.md) for vision and the current game for playable features. The broader commercial rights and attribution review remains in TASK-25.

## 09 · Stone footer handoff

**Completed** — `2e4725a` on `codex/landing-09-footer` for `main`. The stone ledge below Sunrise carries the vault’s winged heart, four links and the original designers’ credit. **Play Game** opens `./play/`. **Try a Room** returns to the demo at `#first-room`, or becomes **Card Guide** at `#deck` without JavaScript. **Daily Dungeon** goes to the crypt’s example. **Back to top** goes to the start of the page.

**Continuity** — The footer follows `</main>` in normal flow. Its pixel masonry is in `src/landing/masonry.svg`, layout in `footer.css` and shared medal in `vault.css` and `treasures.webp`. Desktop and short landscape use one row, with two columns on narrow phones. `sunrise.js` and `sunrise.css` keep the question visible as the footer appears in landscape. The `#entrance` target is on the main element because the artwork sticks to the viewport. `entrance.js` tracks footer visibility on rotation and restores the footer on Back, including when the shortcut repeats a previous hash.

**Verified** — Production build, 39 unit tests and Chromium landing checks under the Pages prefix. Reviewed all nine sections on desktop and phone. Checked six viewport sizes, touch emulation, keyboard, rotation, Back and Forward, no script, reduced motion, game links, and existing run and Daily saves. Safari and physical devices remain untested. Workspace previews outside Git are in `/workspace/scratch/footer/` as `Desktop.png`, `Phone.png`, `Desktop-Journey.jpg`, `Phone-Journey.jpg` and `Scoundrel-Footer.mp4`.

## 08 · Sunrise handoff

**Live** — `6d32497` reached `main` with handoff `0c296e9`. Scroll through the vault doors into the victory valley. “Will you make it out alive?” and **Play Scoundrel for Free** lead to the regular menu. See `src/landing/sunrise.js`, `sunrise.css`, `victory.webp` and `victory-portrait.webp` with ambience index 5. `#sunrise` remains position 8, after 105, 125, 100, 135, 115, 135, 125 and 140svh.

## 07 · Treasure vault handoff

**Live** — `917dd6f` reached `main` with handoff `aac9ab4`. The crypt’s last heart becomes a winged medal. Five treasures cover Against All Odds, Practice, seeds, Statistics and Continue. **Start Your First Run** opens `./play/`. See `src/landing/vault.js`, `vault.css`, `vault.webp`, `vault-portrait.webp` and `treasures.webp`. The selection stays on the page and writes no progress.

## 06 · Crypt handoff

**Live** — `7653f1f` reached `main` and deployed. The crypt’s squares follow a Classic win on seed `EXAMPLE1098`. Room 15 costs 8 HP, leaving 1. See `src/landing/crypt.js` and `crypt.css`. The crypt uses `room-5.webp`, its portrait variant and ambience index 4. **Play Today’s Dungeon** opens `./play/?daily=1` without starting the attempt. Valid seed and hero parameters take priority.

## 05 · Arcane library handoff

**Hidden since TASK-61** — The markup sits in an `<!-- adventure -->` block in `index.html`. Without it, `crypt.js` takes its transition from the forge and `crypt.css` gives the forge the crypt’s 135svh walk in place of the library’s 115svh. `npm run test:adventure` checks the page with the library.

**Live** — Approved `0b172e8` reached `main`. At `#library`, Wizard, Scoundrel and Ranger demonstrate their abilities. **Explore Adventure** opens `./play/?hero=wizard` or the selected hero in the existing chooser. See `src/landing/library.js`, `library.css`, `adventurers.webp` and `sigil.svg`. The room uses `room-3.webp`, its portrait variant and ambience index 2. After `ADVENTURE=on npm run build`, `ADVENTURE=on CHROME=/usr/bin/chromium node scripts/export-cards.js` captures the three game portraits, the four ACES cards and the Shrine from Ranger seed `901`.

## 04 · Forge handoff

**Live** — Approved `89d20ed` was pushed to `main`. GitHub Pages deployed successfully. At `#forge`, the Red Dragon breaks its frame and breathes fire. Fourteen hearts go dark independently of the demo result. **Face the Dungeon** opens `./play/`. See `src/landing/forge.js`, `forge.css` and `red-dragon.webp`, extended from `bosses.webp` tile 12. The room uses `room-4.webp`, its portrait variant and ambience index 3.

## 03 · Temple handoff

**Live** — Approved `d63fd66` was pushed to `main`. GitHub Pages deployed successfully. In `#first-room`, the visitor equips Frostfang, chooses a fight, resolves a third card and sees which card follows. The demo runs locally with no saves, stats, Daily progress or audio. **Try This Dungeon** opens `./play/?seed=ACES` in setup. Selecting Classic starts the same deal and respects the existing replacement confirmation. See `src/landing/encounter.js`, `room.js` and `room.css`. Regenerate the four faces with the export command in section 05.

## 02 · Castle hall handoff

**Live** — Approved `ce1b9f6` was pushed to `main`. GitHub Pages deployed successfully. `#deck` lands on a fan of three Classic faces with captions, stacked vertically in portrait. See `src/landing/deck.js`, `deck.css` and `card-back.svg`. **Enter the Dungeon** now leads to `#first-room` with JavaScript.

## 01 · Entrance handoff

**Live** — Approved `codex/landing-01-entrance` at `f185eb8` was pushed to `main`. GitHub Pages deployment succeeded. `index.html` is the site, `play/index.html` is the game, and `dist/play/index.html` remains the shareable offline file. Preserve the relative `play/` URL under `/scoundrel-v2/`. The original hero uses the game logo, intro landscape and portrait art, pixel ambience and ruby button in `src/landing/entrance.css` and `play.svg`.

## Page order and continuity

Each row represents a completed section. Keep a Play action accessible throughout the journey.

| Run | Scene and message | Interaction or CTA |
| --- | --- | --- |
| 01 | Moonlit castle · One deck. One dungeon. One life. | Play for Free |
| 02 | Castle hall · 44 cards, 20 health. Deal a monster, weapon and potion from the deck. | Discover the card types, then Enter the Dungeon |
| 03 | Temple · Four cards. Three choices. One follows you. | Interactive `ACES` encounter, then Try This Dungeon |
| 04 | Forge · The Red Dragon breaks free of its card. Extend the actual art from `bosses.webp` into wings, claws, body and tail. | Scroll to reveal the dragon, then Face the Dungeon |
| 05 (hidden) | Arcane library · Scoundrel, Wizard and Ranger. Show the purple Shrine. | Select a hero and Explore Adventure |
| 06 | Crypt · Same daily deal for everyone, one scored attempt, shareable results. | Play Today's Dungeon |
| 07 | Treasure vault · Practice with undo, achievements, records, seeds and resume. | Start Your First Run |
| 08 | Sunrise · Reveal the victory landscape and ask “Will you make it out alive?” | Play Scoundrel for Free |
| 09 | Stone footer · Credits, useful links and final navigation checks. | Play Game and back to top |

**Gameplay continuity** — The verified Classic seed `ACES` deals Frostfang 9, Remedy 4, Elder Root 8 and Red Dragon 14. Equip Frostfang. Striking Elder Root costs 0 HP but limits that weapon to monsters of 8 or less. Striking the dragon first costs 5 HP and leaves Elder Root within reach. The seed, hero and Daily links are implemented and tested.

**Product boundary** — Lead with free Classic. Adventure is a prototype and is hidden until TASK-62. At planning, the Knight was unavailable and Endless, purchases and legendary encounters were roadmap items. Check `src/game/heroes.js` before promoting classes. Credit original designers Zach Gage and Kurt Bieg.

## Maintaining this handoff

Update this same file through `backlog doc edit ./Landing-page-handoff.md --content` with the complete revised body. Keep the page map, record any fixes and their verification, and link the updated handoff and preview in the reply. The next work is review or requested revisions only.
