# Scoundrel · Google Play listing kit

English (United States) · Phone and tablet game · Google guidance checked 30 December 2026

Open **Preview.html** after extracting the ZIP. It displays the artwork, copy and recommended screenshot order. Keep the graphics folder next to it. Only the individual PNG files in **graphics** go in Play Console. The preview, captions, text files and ZIP are for preparation.

## Before using the artwork

The screenshots and video show the playable web build at [21e4c36](https://github.com/SimonNewman/scoundrel-v2/commit/21e4c36af06aa8dbd0d27d4d1bee68bbcbf38d25) in Chromium with emulated touch. They are real game screens without added captions or device frames. No signed Android build was available. Compare against your release candidate, including edge-to-edge layout, system bars, available modes, language and artwork. Recapture any view that differs. The first three phone shots tell a single story, so keep them together.

The listing assumes Classic, Practice, Daily Dungeon and the playable Adventure prototype ship together. For a Classic-only release, remove the Adventure paragraph, replace phone 04–05 and tablet 04–06, and cut the Wizard clip. Review every remaining feature against the release. Pricing is left open.

## 1 · Paste the English listing

Open **Grow users → Store presence → Main store listing**. The three text files contain only field values. Use the in-app locale if the release language changes.

| Field | File under en-US | Google limit |
| --- | --- | --- |
| App name | title.txt | 30 characters |
| Short description | short-description.txt | 80 characters |
| Full description | full-description.txt | 4,000 characters |
| Release notes | release-notes.txt | Up to 500 Unicode characters per language, in the release workflow |

Use **Game → Card**. Look for Solitaire, Single player, Strategy, Roguelike and Fantasy in Manage tags. Pick only the accurate tags offered by the Console, up to five. These are suggestions. The primary category matters more than filling the slots.

In **Store settings**, supply a monitored public support email. A support website and phone are optional. The [game site](https://simonnewman.github.io/scoundrel-v2/) is a reasonable product URL if you add contact details. Supply your verified developer identity and choose the distribution countries and price separately. Keep ranking, price claims, review quotes and install prompts out of the listing.

## 2 · Upload the graphics

Use the matching device slot. Numbered filenames give the suggested order. Use the descriptions in **en-US/image-alt-text.csv** in the available alt text fields. All are 140 characters or fewer.

| Slot | Google requirements and guidance | Supplied files |
| --- | --- | --- |
| Play icon | One 512 × 512 sRGB 32-bit PNG with alpha, maximum 1,024 KB. Full square. Google applies corners and shadow. | graphics/icon-512.png. The Android launcher needs a separate adaptive icon. |
| Feature graphic | One 1,024 × 500 JPEG or 24-bit PNG without alpha. Keep the subject near the centre and allow for a video overlay. | graphics/feature-1024x500.png. The actual logo, three card faces and dragon from the project. |
| Phone screenshots | 2–8. JPEG or 24-bit PNG without alpha, up to 8 MB each, sides 320–3,840 px. The long side can be at most 2.3 times the short side. | graphics/phone. Five 1,080 × 1,920 portraits and three 1,920 × 1,080 landscapes. |
| 7-inch tablet | Optional device set. Google recommends at least four large-screen captures, 16∶9 or 9∶16, sides 1,080–7,680 px. Leave off marketing overlays. | graphics/tablet-7. Six 2,880 × 1,620 landscapes. |
| 10-inch tablet | Same large-screen guidance. The general screenshot section also lists a 3,840 px maximum, so both tablet sets stay within that limit. | graphics/tablet-10. Six 3,840 × 2,160 landscapes. |

The minimum for a standard phone listing is four files including the icon and feature graphic. For certain recommendation formats, games need at least three real gameplay screenshots in one orientation at 1,080 × 1,920 portrait or 1,920 × 1,080 landscape or higher. The opening phone sequence and each tablet set meet that image guidance. Promotion is discretionary. Google may reorder screenshots for a viewer’s device.

Additional form factors have their own guidance. For a foldable showcase, capture 3–8 screens using the specified emulator profiles, including a square inner screen, a 4∶3 or 3∶4 inner screen and a 16∶10 or 10∶16 outer screen. Each side must be 960–3,840 px. No foldable, TV, Wear, automotive or XR support is assumed here.

## 3 · Optional preview video

The 21-second silent portrait MP4 shows live game actions with a brief title screen at the end. Use it only if the shipping game matches. Upload the video to a channel you control, set it public or unlisted, allow embedding and turn off monetization. It must have no ads or age restriction. Paste the single YouTube video URL without timecodes into Play Console. No video has been posted. The listing accepts one standard video URL. Google recommends showing play in the first 10 seconds and keeping at least 80% of the clip representative of the product.

The suggested video title and description are in en-US/video-description.txt. The optional English subtitle track describes the choices in the silent footage. Review YouTube’s caption position on a phone before publishing.

## 4 · Publication checks

- Register and verify the developer account. Google lists a one-time US$25 registration fee. Complete device verification if required. Personal accounts created after 13 November 2023 need a closed test with at least 12 testers continuously opted in for 14 days before applying for production access.
- Select the permanent package name carefully. Produce a signed Android App Bundle, configure Play App Signing and test on real devices. The web build alone cannot be uploaded as an AAB. Google’s rule effective 31 August 2026 specifies Android 16, API 36, or higher for new phone/tablet submissions. Recheck the current target at release.
- Provide a public privacy policy link in Play Console and inside the game. Use a globally accessible, non-editable HTTPS webpage without a login, geoblocking or a PDF download. The draft in this kit has open questions. Complete it against the final Android build before publishing.
- Complete App content, including Data safety even if no data leaves the device, ads, app access, target audience, the IARC content rating questionnaire and any applicable declarations. Describe the fantasy combat accurately. Google assigns ratings from your answers. Inspect every SDK, Android permission and remote request before declaring data collection. Supply reviewer access instructions if features are gated.
- Verify rights to the Scoundrel name, original game adaptation, rules text, promotional art, font, effects and music for Android distribution and marketing. The game credits Zach Gage and Kurt Bieg. Credit alone does not establish permission. The project tracks this review in TASK-25. The new icon was generated from the game’s red-hood portrait. The optional video has no audio track.
- Verify local saves through app restarts and upgrades, safe areas and rotation, Android Back, touch after combat, Daily date rollover, sharing and accessibility. Check the Console’s pre-launch report before rollout.

## Official sources

1. [Create and set up your app](https://support.google.com/googleplay/android-developer/answer/9859152?hl=en) covers fields, languages, contact information and package names.
2. [Add preview assets](https://support.google.com/googleplay/android-developer/answer/9866151?hl=en) distinguishes mandatory assets from promotional recommendations and covers device slots, alt text and YouTube.
3. [Google Play icon design specifications](https://developer.android.com/distribute/google-play/resources/icon-design-specifications) covers file format, edges and colour space.
4. [Metadata policy](https://support.google.com/googleplay/android-developer/answer/9898842?hl=en) and [categories and tags](https://support.google.com/googleplay/android-developer/answer/9859673?hl=en).
5. [Prepare for review](https://support.google.com/googleplay/android-developer/answer/9859455?hl=en), [Data safety](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en) and [User Data](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en).
6. [Account setup](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en) and [testing for new personal accounts](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en).
7. [Target API levels](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en) and [release workflow](https://support.google.com/googleplay/android-developer/answer/9859348?hl=en).
8. [Intellectual property policy](https://support.google.com/googleplay/android-developer/answer/9888072?hl=en).

## Capture reference for the Android build

Use a fresh test profile. The current captures use touch controls, the game’s reduced-motion setting and no browser chrome. The phone viewport was 360 × 640 or 640 × 360. Tablet viewports were 960 × 540 and 1,280 × 720. All were captured at 3× density. Reproduce the states on the matching Android devices or emulator profiles and use the actual Android interface if it differs.

| Phone | Tablet | Steps |
| --- | --- | --- |
| 01 | 01 | Start Classic with seed ACES. Let the four cards settle. |
| 02 | 02 | Equip Frostfang and tap the Red Dragon. Leave the choice open. |
| 03 | — | Fight with Frostfang and drink Remedy. Elder Root carries over to room two. |
| 04 | 04 | Start Adventure with Wizard and seed 598. |
| — | 05 | Equip Longsword and tap Hydra to show the Fireball option. |
| 05 | 06 | Start Adventure with Ranger and seed 556. Channel the Shrine. Open Tactics and choose Scout. |
| 06 | — | Start Classic with seed 2 in landscape. |
| — | 03 | In Classic seed 2, equip Dawnbreaker, defeat Doom Lord with the weapon, then use Ambrosia. |
| 07 | — | Start Classic with seed 87 in landscape. |
| 08 | — | Open the home menu in landscape on a fresh profile. |

The video shows the ACES sequence, then Wizard seed 598 attacking Hydra immediately with Fireball, then the home menu. Keep the original recording if the Android experience matches. Otherwise, use the sequence as a shot list.
