---
id: doc-3
title: Landing page handoff
created_date: '2026-12-28T19:00:58Z'
updated_date: '2026-12-28T19:45:05Z'
labels:
  - design
  - website
---
# Scoundrel landing page handoff

**Next run — 03 · The first room.** Section 01 is live. Section 02 is ready for review on `codex/landing-02-deck`. Start from that branch if it has not reached `main`. Handle any requested revisions to the deal first.

**Start prompt**

> Read `backlog/docs/Landing-page-handoff.md` in `SimonNewman/scoundrel-v2`. Start from the completed castle hall. Build only Section 03, the interactive ACES room in the temple. Verify it, update this Markdown handoff, link the updated file and a preview, then stop. Leave later sections for separate runs.

## How to work

Spend the run on one polished section, including its responsive layout, artwork, motion and checks. If the user asks for revisions, stay on that section. If work is incomplete, keep the same section next and record the precise remaining work. Do not publish to `main` without the user's go-ahead.

Start with this file, `AGENTS.md`, the current Git state and only the references needed for this section. Check the remote points to `SimonNewman/scoundrel-v2`. Use the [product proposal](Scoundrel-product-proposal-and-roadmap.md) for vision and the current game for claims about what is playable.

## 03 · The first room

**First step** — Run `npm run dev` and follow **Discover the Dungeon** to `#deck`. Inspect where the three cards land on desktop and phone. In `src/game/rules.js`, verify `start('ACES')` and try both combat orders below before designing the interaction.

**Goal** — Let a visitor discover how the order of two fights changes the outcome. Lead with **Four cards. Three choices. One follows you.** Suggested prompt — “Equip Frostfang. Which monster will you fight first?”

- Continue from the completed deal. Carry the three familiar faces into the temple and reveal the fourth card, Red Dragon 14, in the actual Classic order. Use `src/assets/images/room-2.webp` and `room-2-portrait.webp` with the game's temple ambience. For the fourth face, extend `scripts/export-cards.js` with Red Dragon and use its existing card frame. Reserve the expanded dragon illustration and forge for Section 04.
- Give the visitor a small, replayable first room with 20 health. Use the pure rules functions for a local demo. Show equipped weapon, legal actions, damage and the remaining target limit in plain language. Resolve three choices and show which card follows the player. Allow a reset to try the other order. Keep the demo separate from real runs, saves, stats, audio and the Daily Dungeon.
- Equip Frostfang first. Fighting Elder Root with it leaves 20 health but prevents using it against the dragon. Fighting the dragon with it first leaves 15 health. The visitor can then defeat Elder Root for free and carry Remedy, or drink Remedy to reach 19 health and carry Elder Root. Both paths were checked with the current rules. Use the actual carried card when the rules refill the room.
- Point **Enter the Dungeon** at the interactive room when it exists. Offer **Try This Dungeon** at the end. To promise the same deal, implement and test a site-relative launch that prefills `ACES` in the existing game setup and respects Continue and replacement confirmation. Until then, use **Play for Free** and the existing `./play/` route.
- Preserve natural scroll in both directions. Scrolling should reveal the encounter without making gameplay choices. Keep decisions playable by touch, keyboard and mouse, provide reduced motion, and leave the temple ready for the forge. Stop before Section 04.
- Test both combat orders, potion healing, carry-over, reset, device rotation, browser back, existing saves and the Pages prefix. Run the rules and landing checks. Add focused demo tests. Review desktop and mobile stills and a motion preview, then update this file for Section 04.

## 02 · Castle hall handoff

**Completed** — `172e2ba` on `codex/landing-02-deck`. The deck rises from the carpet. Three cards turn over in sequence with a flash of light. Desktop shows a fan with captions below. Portrait alternates the faces and explanations down the screen. Reduced motion and the no-script version show a static deal. Await user feedback on this section.

**Reuse** — The two sections share `.journey` in `index.html`. `src/landing/entrance.js` drives the approach and calls `measureDeck` and `deal` in `src/landing/deck.js`. See `deck.css`, `card-back.svg` and the three full faces in `src/landing/cards/`. Regenerate after a build with `CHROME=/usr/bin/chromium node scripts/export-cards.js`. The script captures the real ACES cards. Keep the game artwork module out of the site bundle.

**Scroll boundary** — After 105svh of travel, the torchlit hall is centred at scale 1.075 and opacity 0.88. The deal runs for a further 125svh. The `#deck` anchor lands on the completed hand with **Enter the Dungeon** at the bottom, currently opening `./play/`. Keep both distances stable when adding the temple. Scope the sticky entrance and rotation handling to the first two scenes so later scrolling cannot drag the reader back into the hall.

**Verified** — Production build, 34 rules tests and `CHROME=/usr/bin/chromium node tests/landing.js` passed. Checked the Pages prefix, both Play links, Continue, keyboard, touch swipes, reverse scroll, rotation, reduced motion and no-script layout. No game, original card sheets or audio requests on the landing page. The standalone game stayed byte-identical. Tests used Chromium emulation. Safari and physical devices remain untested. Desktop, phone and video previews are outside Git in `/workspace/scratch/deck/` as `Desktop.png`, `Phone.png` and `Scoundrel-Deck.mp4`.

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

**Gameplay continuity** — The verified Classic seed `ACES` deals Frostfang 9, Remedy 4, Elder Root 8 and Red Dragon 14. Equip Frostfang. Striking Elder Root costs 0 HP but limits that weapon to monsters of 8 or less. Striking the dragon first costs 5 HP and leaves Elder Root within reach. Verify against the current rules before building the demo. Seed and Daily deep links are proposed features. Wire and test them before promising a specific launch.

**Product boundary** — Lead with free Classic. Adventure is a prototype. At planning, the Knight was unavailable and Endless, purchases and legendary encounters were roadmap items. Check `src/game/heroes.js` before promoting classes. Credit original designers Zach Gage and Kurt Bieg.

## Handoff required at the end of every run

Update this same file with `backlog doc edit ./Landing-page-handoff.md --content` using the complete revised body. Replace the active brief above with the next section's specific copy, art, CTA, scroll entrance and exit, checks and stopping point. Keep the page map. Compress finished work into a short record so the next run stays focused.

- **Completed** — Section, actual result, branch and commit or uncommitted state.
- **Reuse** — Important file paths, art sources, reusable styles and the exact visual state at the scroll boundary.
- **Verified** — Checks and results, preview paths, known issues and outstanding feedback.
- **Next** — One section only, its first concrete step and a copyable prompt for the user.

Link the updated Markdown in the reply. After section 09, hand off any outstanding review or release work instead of adding another section.
