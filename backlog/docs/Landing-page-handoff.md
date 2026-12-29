---
id: doc-3
title: Landing page handoff
created_date: '2026-12-28T19:00:58Z'
updated_date: '2026-12-29T08:17:14Z'
labels:
  - design
  - website
---
# Scoundrel landing page handoff

**Next run — 06 · The crypt.** Sections 01–04 are live on `main`. Section 05 is ready for review on `codex/landing-05-library`. Start from that branch if the library hasn't reached `main`. Handle requested revisions first.

**Start prompt**

> Read `backlog/docs/Landing-page-handoff.md` in `SimonNewman/scoundrel-v2`. Build only Section 06. Carry the library's purple sparks into the crypt and introduce the Daily Dungeon. Show how players can compare results without spoiling the deal. Make Play Today's Dungeon open the existing Daily dialog safely. Verify scrolling, mobile, keyboard, reduced motion and saved games. Update this Markdown handoff for Section 07 and link it with a preview. Stop before the vault.

## How to work

Spend the run on one polished section, including its responsive layout, artwork, motion and checks. If the user asks for revisions, stay on that section. If work is incomplete, keep the same section next and record the precise remaining work. Do not publish to `main` without the user's go-ahead.

Start with this file, `AGENTS.md`, the current Git state and only the references needed for this section. Check the remote points to `SimonNewman/scoundrel-v2`. Use the [product proposal](Scoundrel-product-proposal-and-roadmap.md) for vision and the current game for claims about what is playable.

## 06 · The crypt

**First step** — Run `npm run dev`. Inspect `/#library` at desktop and phone sizes with each hero selected. Open Daily Dungeon from `/play/` and compare fresh, unfinished and completed days. Check `src/game/daily.js`, `src/dialogs/Daily.js`, `tests/daily.js` and the product proposal.

**Goal** — Try **Same deck. One shot.** Everyone gets the same Classic deal for the same local calendar date. The first attempt scores and can be resumed. Invite visitors to compare their route with friends. Keep it clear that playing is free.

- Carry the library's light through the arch into `room-5.webp` and its portrait variant. Use the crypt ambience at index 4. Let each scroll step reveal an example result, one room at a time. Leave a lit passage for the vault. Preserve the existing distances and hero selection when scrolling back.
- Use a clearly labelled example of the game's shared squares. Green means no net health lost, orange means 1–7 lost and red means 8 or more. Explain it accessibly without relying on colour. Keep the deal secret. Avoid invented player counts, live scores or leaderboard claims.
- Make **Play Today's Dungeon** open the real Daily dialog via a new relative link such as `./play/?daily=1`. Use `showDaily(actions)` with today's local date. Only the player's explicit Play or Resume action should invoke `openDaily`, which can write `scoundrel.daily`. A finished day should offer Copy Result and Practice It. Preserve Continue, seed and hero links.
- Test fresh, resumed and finished days, local date changes, Back, keyboard, touch, rotation, small screens, landscape, reverse scrolling, reduced motion and the GitHub Pages prefix. Verify opening and dismissing the dialog leaves both save keys untouched. Run `npm test`, `npm run build`, `CHROME=/usr/bin/chromium node tests/landing.js` and the Daily browser checks. Review stills and a motion preview. Update this file and stop before Section 07.

## 05 · Arcane library handoff

**Completed** — `7969363` on `codex/landing-05-library`. From the forge, scroll or use the chevron to summon a hero. Wizard starts selected to show how Fireball handles the dragon. Choose Scoundrel for Frostfang or Ranger for the backpack. Wizard and Ranger show the actual purple Shrine. **Explore Adventure** opens `./play/?hero=wizard` or the chosen hero in the existing Adventure chooser. Starting and replacing a save still require player action. Awaiting review.

**Art** — `src/landing/adventurers.webp` contains three full-body extensions of the original portraits. The transparent source is outside Git at `/workspace/generated_images/exec-72cc9808-383d-4daa-8334-324b6e026f58.png`. The game art is unchanged. After building, `CHROME=/usr/bin/chromium node scripts/export-cards.js` captures the original portraits and card faces, including Shrine from Ranger seed `901`.

**Scroll boundary** — The library adds 115svh after 105, 125, 100 and 135svh. At `#library` (position 5), the hero stands on a luminous circle left of the choices or above them in portrait. The library uses `room-3.webp`, its portrait variant and ambience index 2. See `src/landing/library.js`, `library.css`, `entrance.js` and `.archives` in `index.html`. Extend the stage list and anchor geometry, hand off the active canvas and controls, and keep the primary action visible throughout.

**Verified** — Production build, 39 unit tests and Chromium landing checks under the Pages prefix. Tested hero switching, touch, keyboard, rotation, Back, reverse scroll, reduced motion, the no-script layout and save protection. Game browser suites passed with the built HTML fulfilled offline through Playwright because Cloud Chromium blocks direct file URLs. Physical phones and Safari remain untested. Previews outside Git in `/workspace/scratch/library/` include `Desktop.png`, `Phone-ranger.png` and `Scoundrel-Library.mp4`.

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

**Gameplay continuity** — The verified Classic seed `ACES` deals Frostfang 9, Remedy 4, Elder Root 8 and Red Dragon 14. Equip Frostfang. Striking Elder Root costs 0 HP but limits that weapon to monsters of 8 or less. Striking the dragon first costs 5 HP and leaves Elder Root within reach. The seed and hero links are implemented. Add and test the Daily link in Section 06.

**Product boundary** — Lead with free Classic. Adventure is a prototype. At planning, the Knight was unavailable and Endless, purchases and legendary encounters were roadmap items. Check `src/game/heroes.js` before promoting classes. Credit original designers Zach Gage and Kurt Bieg.

## Handoff required at the end of every run

Update this same file with `backlog doc edit ./Landing-page-handoff.md --content` using the complete revised body. Replace the active brief above with the next section's specific copy, art, CTA, scroll entrance and exit, checks and stopping point. Keep the page map. Compress finished work into a short record so the next run stays focused.

- **Completed** — Section, actual result, branch and commit or uncommitted state.
- **Reuse** — Important file paths, art sources, reusable styles and the exact visual state at the scroll boundary.
- **Verified** — Checks and results, preview paths, known issues and outstanding feedback.
- **Next** — One section only, its first concrete step and a copyable prompt for the user.

Link the updated Markdown in the reply. After section 09, hand off any outstanding review or release work instead of adding another section.
