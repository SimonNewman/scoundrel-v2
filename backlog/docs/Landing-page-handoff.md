---
id: doc-3
title: Landing page handoff
created_date: '2026-12-28T19:00:58Z'
updated_date: '2026-12-29T15:49:20Z'
labels:
  - design
  - website
---
# Scoundrel landing page handoff

**Next run — 08 · Sunrise.** Sections 01–07 are on `main`. Start from the latest `main`. Handle requested revisions first.

**Start prompt**

> Read `backlog/docs/Landing-page-handoff.md` in `SimonNewman/scoundrel-v2`. Build only Section 08. Take visitors through the vault doors into the game’s victory landscape, ask “Will you make it out alive?” and invite them to play for free. Verify the game link, responsive layout, motion, keyboard, touch and saves. Update this handoff for Section 09 and link it with a preview. Stop before the footer.

## How to work

Spend the run on one polished section, including its responsive layout, artwork, motion and checks. If the user asks for revisions, stay on that section. If work is incomplete, keep the same section next and record the precise remaining work. Do not publish to `main` without the user's go-ahead.

Start with this file, `AGENTS.md`, the current Git state and only the references needed for this section. Check the remote points to `SimonNewman/scoundrel-v2`. Use the [product proposal](Scoundrel-product-proposal-and-roadmap.md) for vision and the current game for claims about what is playable.

## 08 · Sunrise

**First step** — Inspect `/#vault` at desktop and phone sizes with each treasure selected. Compare the vault doorway with the two victory backgrounds in `src/assets/images/`. Check `src/artwork.js` and the victory routine in `src/effects/roomAmbience.js` for framing, sunbeams, vines and gem glints.

**Goal** — Close the journey with **Will you make it out alive?** and **Play Scoundrel for Free**. Let the scenery carry this moment. Keep the question open so the visitor gets to decide the outcome by playing.

- Scroll forward from the vault. Let the last treasure recede, draw the eye to the gold slit between the doors and widen it into morning light. A masked reveal can follow the stone arch. Keep the light gradual, with a clear still composition for reduced motion. Restore the chosen treasure on reverse scroll.
- Use the actual `victory.webp` and `victory-portrait.webp` with ambience index 5. The hallway torch coordinates in `entrance.js` are specific to the earlier rooms. Use the victory ambience on its own. Protect the view through the arch when placing type and the ruby CTA. Leave the lower stone edge available for the footer.
- Link **Play Scoundrel for Free** to the ordinary relative `./play/` menu. Keep Continue, all seed, hero and Daily links and the saved run intact. No automatic game start or progress changes.
- Extend the existing scroll distances, focus handoff, rotation and canvas management. Check Back, touch, keyboard, reverse scroll, reduced motion, portrait, short landscape and the GitHub Pages prefix. Update the phone End-key test for the new destination. Run `npm test`, `npm run build` and `CHROME=/usr/bin/chromium node tests/landing.js`. Review stills and a motion preview. Update this file and stop before Section 09.

## 07 · Treasure vault handoff

**Completed** — `917dd6f` on `main`. The heart from the crypt’s tally rises into a winged medal. Five selectable treasures explain Against All Odds, Practice with Undo, replaying the ACES seed, Statistics and Continue. Selection is local to the page. It never unlocks achievements or writes progress. **Start Your First Run** opens `./play/`.

**Scroll boundary** — After 105, 125, 100, 135, 115 and 135svh, the vault adds 125svh. At `#vault` (position 7), the selected treasure floats in front of the doorway, or to the left in short landscape. See `.treasury` in `index.html`, `src/landing/vault.js`, `vault.css` and `entrance.js`. Extend the sticky stage, pass control of the CTA and canvas to sunrise, and stop the vault’s resting animations when leaving.

**Art** — `vault.webp` and `vault-portrait.webp` are new paintings based on the game’s crypt. The door is centred horizontally in both. `treasures.webp` is a transparent sprite sheet with five CSS windows. `lightVault` follows the painted torch, candle and coin positions at 12 fps. Original PNGs are outside Git under `/workspace/generated_images/` with prefixes `exec-fe100`, `exec-a347` and `exec-3090`.

**Verified** — Build, 39 unit tests and Chromium checks under the Pages prefix. Checked the five choices, keyboard, touch, rotation, Back, reverse scroll, reduced motion, no-script layout, game menu and save preservation. Physical devices and Safari remain untested. Previews outside Git in `/workspace/scratch/vault/` include `Desktop.png`, `Phone.png` and `Scoundrel-Vault.mp4`.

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
