---
id: doc-3
title: Landing page handoff
created_date: '2026-12-28T19:00:58Z'
updated_date: '2026-12-28T19:18:37Z'
labels:
  - design
  - website
---
# Scoundrel landing page handoff

**Next run — 02 · The deck in the castle hall.** Section 01 is ready for review on `codex/landing-01-entrance`. Start from that work if it has not reached `main`. Handle any requested entrance revisions first.

**Start prompt**

> Read `backlog/docs/Landing-page-handoff.md` in `SimonNewman/scoundrel-v2`. Build only Section 02, the deck in the castle hall. Start from the completed entrance. Verify it, update this Markdown handoff, link the updated file and a preview, then stop. Leave later sections for separate runs.

## How to work

Spend the run on one polished section, including its responsive layout, artwork, motion and checks. If the user asks for revisions, stay on that section. If work is incomplete, keep the same section next and record the precise remaining work. Do not publish to `main` without the user's go-ahead.

Start with this file, `AGENTS.md`, the current Git state and only the references needed for this section. Baseline at planning was `main` at `4587c68`. Check the remote points to `SimonNewman/scoundrel-v2`. Use the [product proposal](Scoundrel-product-proposal-and-roadmap.md) for vision and the current game for claims about what is playable.

## 02 · The deck in the castle hall

**First step** — Run `npm run dev` and follow **Discover the Dungeon** from the entrance. Inspect the final frame on phone and desktop. Make this same hall the backdrop of the card deal. Keep the approach and the first screen intact.

**Goal** — Let someone who has never played Scoundrel understand the stakes and recognise the three card types in a few seconds.

- Lead with **44 cards. 20 health.** Suggested supporting line — “Survive the deck and escape the dungeon.” Show three actual Classic cards with their full frames, values, names and one short explanation each.
- Use the first three relevant faces from the verified `ACES` encounter. **Elder Root · 8** — “Monsters cost health. A weapon can soften the blow.” **Frostfang · 9** — “Block up to 9 damage. Each kill limits what you can fight next.” **Remedy · 4** — “Recover 4 health. Only one potion can heal you each room.” Check the wording against `src/game/rules.js`. Save the Red Dragon and combat decisions for later sections.
- Reuse the game's pixel art from `src/assets/images/`. Zero-based tiles are `bosses.webp` 0, `weapons.webp` 7 and `potions.webp` 2. See `tile()` in `src/artwork.js` for crop coordinates, including the uneven potion rows. Match `src/components/Card.js` and `src/styles/cards.css`. Import only the assets needed on this page. Importing the full artwork module starts the game’s media loading.
- Let the deck rise from the carpet and deal the three cards in sequence as the visitor scrolls. Keep names and explanations legible at rest. Give each card a clear focus or tap state if it reveals more. On phones, give each card enough space to be read at its natural size. Allow natural reverse scrolling. Show complete, static content for reduced motion.
- Point **Discover the Dungeon** to the real section, retiring the temporary return link when appropriate. Keep Play accessible. Finish with **Enter the Dungeon** linking to `./play/` until there is a playable encounter on the page. Leave room to transition to the temple. Stop before Section 03.
- Check keyboard, touch, reverse scroll, reduced motion, portrait, landscape, tablets and desktop. Verify that visiting the site still skips the game and audio, that the title screen and saved run open under the Pages subpath, and that the standalone game stays intact. Update the entrance test for the new scroll boundary. Provide desktop, phone and motion previews. Update this document for Section 03 and stop.

## 01 · Entrance handoff

**Completed** — Implementation `ae5e67f` on `codex/landing-01-entrance`. The home page uses the game logo, castle and portrait compositions, original animated bats, clouds and cloak, torch sparks, a suit divider and a ruby Play button. The landing page and standalone `play/index.html` build separately. `main` and the live site have not been changed by this section.

**Reuse** — See `index.html`, `src/landing/entrance.css`, `src/landing/entrance.js` and `src/landing/play.svg`. At `#threshold` the approach has covered 105svh. The valley and pitch have faded out. The torchlit `.hall` shows `room-1.webp` or `room-1-portrait.webp`, centred at scale 1.075 and opacity 0.88, with the camera looking down the carpet. Play sits around 80% of the viewport height with a temporary Back to the Entrance link below. Continue that frame without a cut. The existing script uses the height of `.entrance` minus `.scene` for its travel distance. Preserve that distance if extending the sticky scene. The still version currently skips the approach.

**Verified** — `npm run build`, 34 rules tests and `CHROME=/usr/bin/chromium node tests/landing.js` passed. Checked the Pages prefix, game menu, Continue, touch scrolling, keyboard, rotation, reverse, reduced motion and a no-script landing view in Chromium. Initial resources totalled about 0.92 MB on a phone and 1.32 MB on desktop with no game or audio. The standalone game matched the previous build byte for byte. Cloud Chromium blocked direct `file://` navigation. All five game suites passed using a Playwright response containing the same HTML. Physical devices and Safari remain untested.

**Review** — Workspace previews are in `/workspace/scratch/entrance/` as `Desktop.png`, `Phone.png` and `Scoundrel-Entrance.mp4`. They are outside the repository. Await user feedback before moving on.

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

**Gameplay continuity** — The verified Classic seed `ACES` deals Frostfang 9, Remedy 4, Elder Root 8 and Red Dragon 14. Equip Frostfang. Striking Elder Root costs 0 HP but limits that weapon to monsters of 8 or less. Striking the dragon first costs 5 HP and leaves Elder Root within reach. Verify against the current rules before building the demo. Seed and Daily deep links are proposed features. Wire and test them before promising a specific launch.

**Product boundary** — Lead with free Classic. Adventure is a prototype. At planning, the Knight was unavailable and Endless, purchases and legendary encounters were roadmap items. Check `src/game/heroes.js` before promoting classes. Credit original designers Zach Gage and Kurt Bieg.

## Handoff required at the end of every run

Update this same file with `backlog doc edit ./Landing-page-handoff.md --content` using the complete revised body. Replace the active brief above with the next section's specific copy, art, CTA, scroll entrance and exit, checks and stopping point. Keep the page map. Compress finished work into a short record so the next run stays focused.

- **Completed** — Section, actual result, branch and commit or uncommitted state.
- **Reuse** — Important file paths, art sources, reusable styles and the exact visual state at the scroll boundary.
- **Verified** — Checks and results, preview paths, known issues and outstanding feedback.
- **Next** — One section only, its first concrete step and a copyable prompt for the user.

Link the updated Markdown in the reply. After section 09, hand off any outstanding review or release work instead of adding another section.
