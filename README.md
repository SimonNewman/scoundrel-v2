# Scoundrel V2

[Visit the site](https://simonnewman.github.io/scoundrel-v2/) or [play directly](https://simonnewman.github.io/scoundrel-v2/play/). Pushes to `main` run the rules tests, build both pages and deploy `dist/` using [GitHub Actions](.github/workflows/pages.yml). Keep the Pages publishing source set to **GitHub Actions**.

Open **[dist/play/index.html](dist/play/index.html)** directly in a browser to play offline. You can share that single file. The original `Scoundrel v2.html` is a backup and is never read or overwritten by the build.

[Google Play listing assets and release notes](store/google-play/)

## Development

Use Node.js 22.12 or later in the Node 22 series and npm. From this folder, run `npm ci` to install the locked dependencies, then `npm run dev` and open the local URL Vite prints. Changes to the source reload in the browser.

| Command | Purpose |
| --- | --- |
| `npm run build` | Build the landing page, then the standalone game with all scripts, styles, artwork, font and font licence embedded |
| `npm test` | Run the rules tests with Node |
| `npm run test:e2e` | Check the landing page and Play route, then play through the offline file in headless Chromium, including the home menu, resuming a run, card motion and touch, and the Daily Dungeon. Then run `npm run test:adventure` |
| `npm run test:adventure` | Build the private Adventure preview and check the mode, menu and landing page with it |

Building needs `ffmpeg` on the PATH (`brew install ffmpeg`): the music in `src/assets/music/` is compressed to 64 kbps and cached in `node_modules/.cache/music/`, so only the first build is slow. Sound effects in `src/assets/sound/<event>/` are embedded as they are, and one file per folder is picked at random; the event-to-folder and screen-to-track mappings are at the top of `src/effects/audio.js`.

For browser tests, run `npx playwright-core install chromium` once or set `CHROME` to the path of an installed Chrome or Chromium executable.

The build embeds images and audio in small blocks after the loading screen. The first 90% of the progress bar tracks the share of encoded media received. The final 10% covers decoding artwork and preparing the intro. The development server loads assets directly, so its progress covers startup and decoding only.

## Android debug build

Only Android builds need JDK 21, Android SDK Platform 36, Build Tools 36.0.0 and Platform Tools. Install them through Android Studio and start an emulator in Device Manager. With the macOS defaults, run these commands from the repository root after `npm ci`:

```sh
export JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"
export ANDROID_HOME="$HOME/Library/Android/sdk"
npm run android:debug
apk=android/app/build/outputs/apk/debug/app-debug.apk
"$ANDROID_HOME/platform-tools/adb" install -r "$apk"
```

Open Scoundrel on the emulator. The game menu should appear directly in fullscreen. Android hides the system bars again when the app regains focus. The fullscreen button, setting and F shortcut are browser-only. The WebView uses the game's CSS safe areas so the background fills the space around camera cutouts.

Repeat the build and install after game changes. To check the packaged game matches the current standalone file, run `unzip -p "$apk" assets/public/index.html | cmp - dist/play/index.html` (silent on success).

`npm run android:debug` runs `npm run android:sync` and then builds the APK with the Gradle wrapper. For Android Studio, run just `npm run android:sync` before opening the `android/` project and after web changes. Capacitor copies only `dist/play/`. The development app ID is `io.github.simonnewman.scoundrel`.

## Hidden Adventure mode

Adventure is left out of the free first release and will return after the game is live on Google Play with real players. Its code, artwork and tests are all still here. TASK-62 is the checklist for bringing it back.

- **The switch** is `ADVENTURE` in `src/game/features.js`. Setting it to `true` restores the Play menu entry, hero links, saved Adventure runs, and the landing page's library section and links. There is no payment check, so this makes Adventure free to everyone.
- **To preview it privately**, run `ADVENTURE=on npm run build` and open `node_modules/.cache/adventure/play/index.html`, or run `ADVENTURE=on npm run dev`. Preview builds never write to `dist/`, so they are not deployed or packaged for Android.
- **In `index.html`**, blocks between `<!-- adventure -->` and `<!-- end -->` are built only with the mode on, and `<!-- no adventure -->` blocks only with it off.
- **Saved Adventure runs** do not appear on Continue while the mode is hidden. They stay stored until a new Classic or Practice run replaces them, which happens without a warning.

## Where to edit

- `index.html` and `src/landing/` contain the landing page. Keep its media separate from the game bundle.
- The WebP faces in `src/landing/cards/` come from Classic seed `ACES` and Ranger seed `901`. After changing the card frame, artwork or Adventure portraits, run `ADVENTURE=on npm run build` and `ADVENTURE=on node scripts/export-cards.js` with Chromium available, then review the new files and rebuild the site.
- The library appears only with Adventure on. It uses the original portraits and individual full-body illustrations in `src/landing/adventurers/`. Links such as `./play/?hero=wizard` open the Adventure chooser with that playable hero selected. Starting a game still requires the player's confirmation.
- The crypt's `./play/?daily=1` link opens the local Daily Dungeon dialog without starting an attempt. Valid seed and hero links take precedence. The sample squares on the site are independent of today's deal and player saves.
- The temple lets visitors try the first room locally. `./play/?seed=ACES` opens the regular setup with the seed filled in. Choose Classic to start from the same four cards. The demo never writes to a saved game.
- `play/index.html` contains the game shell. `src/main.js` loads styles and assets and starts the game.
- `src/game/deck.js` defines the cards and seeded shuffle, plus the extra Adventure cards. `src/game/heroes.js` describes the Adventure classes. Keep the card order and seed streams stable for existing replays.
- `src/game/rules.js` handles game state, combat, room progression and scoring. It runs without a browser.
- `src/game/save.js` keeps the one unfinished Classic, Practice or Adventure run for Continue. It stores the seed and moves and replays them, so a rules or deck change that alters a saved run drops it.
- `src/game/stats.js` saves Classic totals in the browser's local storage. `src/game/achievements.js` defines and saves Classic achievements. `src/game/daily.js` handles the Daily Dungeon. Keep its seed format and first day stable so everyone shares the same dungeon.
- `src/game/controller.js` coordinates input, screens and turn timing. Components receive state and action callbacks.
- `src/components/` contains the screens, board, individual cards, HUD, navigation, icons and seed controls. `src/dialogs/` contains Play Game, combat, guide, statistics, achievements, settings, Daily, Adventure and menu content plus the shared dialog.
- `src/styles/` groups CSS by component. The root font size scales with the viewport. At 1600 × 900, one rem equals one pixel.
- `src/effects/` contains the PixiJS scenery and lighting, canvas hit particles, motion helpers and synthesised sound effects. Cards, text and controls stay in HTML.

## Replacing artwork

Replace a background in `src/assets/images/` by keeping its filename and dimensions. Centre room entrances horizontally so they line up with the cards when the viewport crops the scene. The title screen uses a small crop in `src/styles/base.css` to centre its torches.

Each game illustration has its own lossless WebP under `src/assets/images/art/`. To change one card, replace its file, such as `potions/remedy.webp`, and rebuild. The loader includes every WebP one folder below `art/` in the offline game. Keep unused art in `src/assets/images/spare/`. Cards use the lowercase name with spaces replaced by hyphens. Keep the deck order unchanged to preserve seeds and saves. The game scales each illustration to a square, so new art can be square even when the original crop was rectangular.

Landing page treasures are separate files in `src/landing/treasures/`. For the rendered landing page cards and portraits, follow the export instructions above.

| Image | Size in pixels | Layout |
| --- | --- | --- |
| `intro.webp` | 1920 × 1080 | Title background |
| `logo.webp` | 2172 × 724 | Title logo |
| `room-1.webp` through `room-5.webp` | 1920 × 1080 each | Castle hall, overgrown temple, arcane library, forge and crypt |
| `room-1-portrait.webp` through `room-5-portrait.webp` | 627 × 1254 (1–2), 512 × 1024 (3–5) | Portrait compositions of the same five rooms |
| `victory.webp`, `defeat.webp` | 966 × 531 each | Result backgrounds |
| `intro-portrait.webp`, `victory-portrait.webp`, `defeat-portrait.webp` | 512 × 1024 each | Portrait title and result backgrounds |
| `art/minions/`, `art/bosses/` | 306 × 306 or 307 | 26 monster portraits |
| `art/weapons/` | 411 × 411 | 9 weapons |
| `art/potions/` | 411 × 382, 386 or 465 | 9 potions |
| `art/heroes/`, `art/icons/` | 620 × 620 | 4 heroes, bare hands and deck |
| `art/tactics/`, `art/magic/` | 620 × 620 | 4 tactics, Shrine and 3 spells |

To try the Ranger, build the Adventure preview, then choose Adventure with seed `901`. Channel both Shrines in the first room. Open Tactics (`T`) to Scout or use the backpack. Choose a weapon or potion to Carry it. Select a monster to Banish it or, before the first choice in a full room, Distract it and resolve two other cards. The pinned monster returns next room. Carry takes a room choice, and using a stored supply takes none. The one-potion limit still applies.

Use seeds `2`, `5`, `10`, `1` and `8` to preview backgrounds 1 through 5 respectively in the opening room. Rotate the device to check both compositions. The title, rooms and results use 1:2 artwork in portrait and the original wide artwork in landscape. Keep the image ratio in sync with the room dimensions in `src/styles/base.css`. Torch positions in `src/effects/atmosphere.js` are fractions of the selected artwork’s width and height.

Title, room and result effects in `src/effects/roomAmbience.js` use the full artwork as a pixel grid (480 × 270 landscape, 216 × 432 portrait). `src/effects/scenery.js` draws the room, these sprites, the lighting and the walk between rooms on one PixiJS canvas at up to 60 fps on 60 and 120 Hz screens. The landing page draws the same sprites with a 2D canvas. If WebGL is unavailable the game shows the still room picture instead. On touchscreens, ambient effects and card drift pause after one minute of inactivity and resume on a tap or keypress. Check both orientations when moving a feature such as a crystal, waterfall or candle.

<details>
<summary>AI upscale prompt for the intro and five rooms</summary>

Each original scene was supplied separately to the built-in ImageGen tool with the following prompt. The results were exported as 1920 × 1080 WebP files.

> Upscale the attached game background to 1920 x 1080, landscape 16:9. Faithful high-resolution restoration of this exact pixel art. Preserve original composition, framing, shapes, palette, brightness, contrast, and all object locations, especially both torch flames which must stay precisely aligned with animated game lighting. Refine existing tiny pixel details, keeping sharp square-edged pixel clusters and the same retro game art style. No new objects or characters. No text, UI, border, or watermark. Output just the full bleed background.

</details>

<details>
<summary>ImageGen prompts for centring rooms 1–4</summary>

The built-in ImageGen tool used the previous version of each room with this prompt. Substitute the corresponding room instruction below for the placeholder.

> Recompose this pixel art game background to fix its off-centre perspective. Create an EXACTLY symmetrical frontal one-point perspective, with the vanishing point precisely at the middle of the picture, x=50%. [Room instruction] Both foreground pillar torches must be equidistant from their respective outside edges, flames at x=9% and 91%, y=35%, equal margins on both sides. Keep the exact same pixel art style, colours, detail, scale, lighting and scenery. Crisp stepped pixel edges. Full bleed 16:9 landscape 1920x1080, no text, no interface, no guides, no watermark, no players.

1. This is a moonlit gothic hall. Align the upper window, crown, arch, far doorway, and red carpet all on the vertical centreline. Twin lions and red banners evenly spaced on both sides. The reference is incorrectly shifted right to x=55%, so move the architecture LEFT.
2. This is a jungle temple. Align the stone face, arch, steps, and far green light all on the vertical centreline. Keep lush vines, roots, and bioluminescent mushrooms. The reference is incorrectly shifted right to x=53%, so move the architecture LEFT.
3. This is a purple library. Align the celestial star, rune arch, spiral portal and floor magic circle all on the vertical centreline. Keep shelves and crystal clusters balanced on both sides. The reference is incorrectly shifted right to x=54%, so move the architecture LEFT.
4. This is a lava forge. Align the carved dwarf face, arch, molten metal stream, anvil and stone path all on the vertical centreline. Twin lava falls and hanging chains evenly spaced on both sides. The reference is incorrectly shifted right to x=53%, so move the architecture LEFT.

</details>

The Jersey 10 font and its SIL Open Font License are in `src/assets/fonts/`. The Vite configuration embeds the licence in the standalone HTML.
