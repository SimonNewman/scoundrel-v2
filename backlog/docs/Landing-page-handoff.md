---
id: doc-3
title: Landing page handoff
created_date: '2026-12-28T19:00:58Z'
updated_date: '2026-12-29T07:45:55Z'
labels:
  - design
  - website
---
# Scoundrel landing page handoff

**Next run — 05 · The arcane library.** Sections 01–03 are live on `main`. Section 04 is ready for review on `codex/landing-04-forge`. Start from that branch if the forge hasn't reached `main`. Handle requested revisions first.

**Start prompt**

> Read `backlog/docs/Landing-page-handoff.md` in `SimonNewman/scoundrel-v2`. Build only Section 05. Scroll from the Red Dragon into the arcane library, let visitors choose between Scoundrel, Wizard and Ranger and show how the purple Shrine works. Use the actual game art and current Adventure rules. Verify the CTA, responsive layout, keyboard and motion, update the Markdown handoff for Section 06 and link it with a preview. Stop before the crypt.

## How to work

Spend the run on one polished section, including its responsive layout, artwork, motion and checks. If the user asks for revisions, stay on that section. If work is incomplete, keep the same section next and record the precise remaining work. Do not publish to `main` without the user's go-ahead.

Start with this file, `AGENTS.md`, the current Git state and only the references needed for this section. Check the remote points to `SimonNewman/scoundrel-v2`. Use the [product proposal](Scoundrel-product-proposal-and-roadmap.md) for vision and the current game for claims about what is playable.

## 05 · The arcane library

**First step** — Start `npm run dev`, open `/#forge` on desktop and phone and inspect the final dragon pose. In `/play/`, follow Play Game → Adventure and compare the three playable heroes. Check `src/game/heroes.js`, `src/game/deck.js`, `src/dialogs/Adventure.js` and the product proposal. The shipped prototype determines the claims.

**Goal** — Show how the same danger feels different with each hero. Suggested heading — **How will you survive?** Keep the Adventure prototype label visible. Give each playable hero a distinct portrait, a short pitch and one concrete choice the player can make. Let visitors switch heroes by touch, mouse and keyboard with clear selected states. Keep their selection while scrolling.

- Scoundrel relies on the cards alone, with a 44-card deck and no Shrines. Wizard starts with one spell charge and can destroy a monster with Fireball. Ranger starts with a reusable backpack and can store a weapon or potion. Ranger starts with zero tactical charges. Leave Knight and planned content out.
- Show the purple **Shrine** for Wizard and Ranger. Each has two Shrines in a 46-card dungeon. Channel one for a spell or tactical charge. The real card uses `magic.png` tile 0. Ranger seed `901` was verified to deal Shrine, Goblin, Shrine and Mimic. Use it to capture a Shrine face from the game. Keep the visual distinction between character portraits and card faces.
- See `src/artwork.js` for the original hero crops in `icons.webp` tile 0 and `heroes.webp` tiles 0 and 1. Extend from those portraits where needed and keep the current costumes, faces and pixel scale. Export only what this section needs. Preserve the original game sheets.
- Carry the last sparks from the forge into cool motes against `room-3.webp` and `room-3-portrait.webp`. Use the game's library ambience at index 2. Leave the preceding four scroll distances intact. Keep the library readable with reduced motion, and finish with space for the next descent.
- Offer **Explore Adventure**. For a direct launch, open the existing Adventure chooser at the selected hero with a relative URL, preserve the confirmation step and verify Continue still works. Never auto-start or overwrite a save. If linking to the normal `./play/` menu, tell visitors how to reach Adventure there.
- Test switching and persistence, keyboard focus, touch, portrait and landscape, rotation, Back, reduced motion, reverse scrolling to the playable room, saved runs and the Pages prefix. Run `npm test`, `npm run build` and `CHROME=/usr/bin/chromium node tests/landing.js`. Review stills and a motion preview. Update this file and stop before Section 06.

## 04 · Forge handoff

**Completed** — `17fa1d4` on `codex/landing-04-forge`. Scroll or use the gold chevron in the temple to bring Red Dragon forward. Its frame breaks open around the eye and the full creature breathes fire into the forge. Fourteen of twenty hearts go dark. **Face the Dungeon** opens the normal `./play/` menu. This illustrates bare-handed damage independently of the player's demo result. Awaiting user review.

**Art** — `src/landing/red-dragon.webp` is the transparent 1402 × 1122 illustration extended from `bosses.webp` tile 12. The original card remains in `src/landing/cards/red-dragon.webp`. The game sheets are unchanged. The room uses `room-4.webp`, its portrait variant and the forge ambience at index 3. The full-resolution source is outside Git in `/workspace/generated_images/exec-33e799c4-2a56-4031-bdb7-41cd02a7f8e2.png`.

**Scroll boundary** — After the first 105, 125 and 100svh, the forge adds 135svh. At `#forge` (position 4), the dragon is at scale 1 on the right or below the copy in portrait. Six hearts remain lit. Only the forge CTA is active in motion mode. See `src/landing/forge.js`, `forge.css`, `entrance.js` and `.smithy` in `index.html`. When adding the library, extend the stage list and anchor geometry, switch the active canvas and release the forge controls as the library takes focus. Keep the card animation independent of the interactive room.

**Verified** — Production build, 39 tests and the landing browser checks passed under the Pages prefix. Checked all dragon states, touch, keyboard, reverse scroll, rotation, browser history, reduced motion, no-script layout and game links. Chromium emulation only. Safari and physical devices remain untested. Previews outside Git in `/workspace/scratch/forge/` include `Desktop.png`, `Phone.png`, `Phone-split.png` and `Scoundrel-Forge.mp4`.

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

**Gameplay continuity** — The verified Classic seed `ACES` deals Frostfang 9, Remedy 4, Elder Root 8 and Red Dragon 14. Equip Frostfang. Striking Elder Root costs 0 HP but limits that weapon to monsters of 8 or less. Striking the dragon first costs 5 HP and leaves Elder Root within reach. The seeded link is implemented. Add and test a Daily link before promising that launch.

**Product boundary** — Lead with free Classic. Adventure is a prototype. At planning, the Knight was unavailable and Endless, purchases and legendary encounters were roadmap items. Check `src/game/heroes.js` before promoting classes. Credit original designers Zach Gage and Kurt Bieg.

## Handoff required at the end of every run

Update this same file with `backlog doc edit ./Landing-page-handoff.md --content` using the complete revised body. Replace the active brief above with the next section's specific copy, art, CTA, scroll entrance and exit, checks and stopping point. Keep the page map. Compress finished work into a short record so the next run stays focused.

- **Completed** — Section, actual result, branch and commit or uncommitted state.
- **Reuse** — Important file paths, art sources, reusable styles and the exact visual state at the scroll boundary.
- **Verified** — Checks and results, preview paths, known issues and outstanding feedback.
- **Next** — One section only, its first concrete step and a copyable prompt for the user.

Link the updated Markdown in the reply. After section 09, hand off any outstanding review or release work instead of adding another section.
