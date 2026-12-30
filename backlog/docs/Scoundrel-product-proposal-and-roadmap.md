---
id: doc-1
title: Scoundrel product proposal and roadmap
created_date: '2026-12-27T15:01:57Z'
updated_date: '2026-12-30T16:55:43Z'
labels:
  - product
  - design
---
# A solitaire roguelike in a single deck

**Product proposal** — Give players a complete, free Classic game. Offer Adventure and Endless together as a permanent expansion. The selling point is an entire fantasy roguelike in one familiar deck of playing cards. Every new mechanic should earn its place in the deck.

**Release order** — The first Google Play release contains the free modes only: Classic, Practice and the Daily Dungeon. Adventure is hidden (TASK-61) and returns after the app is published and real players are using it (TASK-62). This proposal still describes the full product.

## 1. The overall product

| Feature | Classic | Adventure | Endless |
|---|---|---|---|
| Access | Free | Premium | Premium |
| Deck size | 44 | 52 by default | 52 before carry-over |
| Playable classes | Scoundrel | Multiple | Multiple |
| Special encounters | — | Yes | Yes |
| Class abilities | — | Yes | Yes |
| Character upgrades | — | Within a run | Within a run |
| Legendary relics | — | Yes | Yes |
| Dungeon floors | 1 | 1 | Unlimited |
| Difficulty | Original | Class-dependent | Increasing |
| Personal statistics | Yes | Yes | Yes |
| Achievements | Yes | Yes | Yes |

The planned Adventure deck has 50 cards for the Scoundrel, who receives no Shrines. The free Daily Challenge uses Classic rules.

## 2. Monetisation

### Free Classic Edition

- Unlimited Classic games with the full original rules, instant restarts and no ads or energy limits.
- Interactive tutorial, Practice with undo and a daily Classic challenge.
- Personal statistics, Classic achievements and a selection of card backs and table designs.

### Premium Adventure Expansion

- One purchase permanently unlocks Adventure and Endless, the additional classes and abilities, all special encounters, more achievements and themes, Adventure statistics and records.
- Test **US$3.99** within a suggested launch range of **US$2.99–$4.99**. This is a positioning hypothesis. Demand has yet to be tested.
- Include future expansion features if development plans allow. Keep that commitment open.
- No subscription, individual class sales, extra lives, paid consumable abilities or better cards for sale. Support purchase restoration.

Classic is difficult. Players may see easier classes as paying to win. Make learning free through a helpful tutorial and unscored Practice with undo. Offer an introductory Adventure trial run, and let everyone browse the premium classes and abilities. Players should buy the expansion for depth, variety and replayability.

## 3. Classic Mode — free

### The Scoundrel

*“Armed with nothing but your wits, venture into the darkness.”*

Start at 20 HP. Use 44 cards, original combat and original scoring. No special abilities, inventory or extra encounters.

Make the free game feel complete. Give card interactions satisfying feedback, preview damage, show weapon restrictions and explain unavailable actions. Make healing and damage easy to read. Keep room transitions smooth, restarts instant and end-of-run score breakdowns clear.

## 4. Adventure Mode — premium

The prototype uses the 44 Classic cards for the Scoundrel and adds two purple Shrines for the other classes. Each Shrine represents a Joker in the physical deck. The full expansion adds six red encounters (Jacks, Queens and Aces). The two red Kings are deferred with [TASK-15](../archive/tasks/task-15%20-%20Trade-discarded-supplies-with-both-Kings.md). Resolve encounters within the same four-card rooms and keep the underlying combat rules consistent across modes.

| Card | Name | Function |
|---|---|---|
| ♠ 2–A | Monsters | Original monster combat |
| ♣ 2–A | Monsters | Original monster combat |
| ♥ 2–10 | Potions | Original healing |
| ♦ 2–10 | Weapons | Original equipment |
| J♥ | Necromancer | Risk health for a discarded reward |
| J♦ | Necromancer | Risk health for a discarded reward |
| Q♥ | Queen of Life | Choose a defensive blessing |
| Q♦ | Queen of Steel | Choose an offensive blessing |
| A♥ | Phoenix Heart | Single-use resurrection |
| A♦ | Legendary Blade | Strength 14 weapon |
| Joker × 2 | Shrine | Channel power to gain one class charge |

**52 cards** in total, including 26 monsters, nine potions, nine weapons, six special red cards and two Shrines.

## 5. Playable classes

Give each class a distinct style of play. Difficulty ratings are provisional until playtesting.

| Class | Difficulty | Starting HP | Playstyle | Starting resources | Each Shrine |
|---|---|---:|---|---|---|
| Wizard | Easy | 20 | Magic and survival | 1 spell charge | +1 spell charge |
| Ranger | Normal | 20 | Preparation and resource management | 1 reusable backpack | +1 tactical charge |
| Knight | Normal | 25 | Defensive combat | 1 shield charge | +1 shield charge |
| Scoundrel | Hard | 20 | Pure strategy | None | No Shrines |

### 🧙 The Wizard

*“Bend the dungeon to your will through ancient and forbidden magic.”*

Magic helps players recover from a mistake or a bad room. Each spell costs one charge.

| Spell | Effect |
|---|---|
| 🔥 Fireball | Instantly destroy a monster without taking damage |
| 💚 Restoration | Restore 10 HP |
| ⚡ Enchantment | Reset the equipped weapon’s attack restriction |

### 🏹 The Ranger

*“A seasoned explorer who survives through preparation and cunning.”*

Keep the backpack to one reusable slot. Three slots would weaken the decisions about which supplies to save.

| Ability | Cost | Effect |
|---|---|---|
| 🎒 Carry | Reusable | Store one weapon or potion |
| 🪤 Distract | 1 charge | Pin a monster and resolve two other room cards |
| 🌀 Banish | 1 charge | Send a monster to the bottom of the dungeon |
| 👁️ Scout | 1 charge | Reveal and rearrange the next three dungeon cards |

### 🛡️ The Knight

*“Clad in steel and sworn to stand against the darkness.”*

Start at the maximum of 25 HP. Offer straightforward defensive choices for players who enjoy combat.

| Ability | Cost | Effect |
|---|---|---|
| Shield Block | 1 charge | Negate damage from one monster and discard it |
| Shield Bash | 1 charge | Defeat a monster valued 7 or lower and restore 3 HP |
| Fortify | 1 charge | Prevent the next 8 points of accumulated combat damage |

### 🗡️ The Scoundrel

*“No magic. No armour. No second chances.”*

Playable in Classic and Adventure. Start with no equipment, abilities or Shrines. The planned expansion adds six red encounters to the original 44 cards for a 50-card dungeon.

## 6. Special encounters

### 💀 J♥ and J♦ — The Necromancer

Reveal one random discarded monster and one random discarded weapon or potion before the decision. Players can decline or fight and claim the reward if they survive. The whole encounter takes one room selection. Allow a safe exit if either kind of discard is missing.

### ✨ Queens — The Enchantress

Randomly offer two distinct blessings from the Queen’s three options. Choose one for the rest of the run. Endless blessings expire between floors.

| Queen | Blessing | Effect |
|---|---|---|
| Q♥ Queen of Life | Vitality | Increase maximum and current HP by 4 |
| Q♥ Queen of Life | Regeneration | Restore 1 HP every three completed rooms |
| Q♥ Queen of Life | Alchemy | Potions heal an additional 2 HP |
| Q♦ Queen of Steel | Sharpen | Weapons prevent 1 additional damage |
| Q♦ Queen of Steel | Armour | Reduce barehanded damage by 1 |
| Q♦ Queen of Steel | Reforge | Gain two single-use weapon restriction resets |

### ❤️ A♥ — Phoenix Heart

Keep the relic until lethal damage automatically consumes it and returns the player to 5 HP.

### 💎 A♦ — Legendary Blade

Equip a strength 14 weapon. Apply normal attack restrictions and replace it when another weapon is selected. Combat order still matters.

Test both Aces with class abilities. Their combined effects may make Adventure too forgiving.

## 7. Endless Mode — premium

At the end of each dungeon, choose to escape and bank the full accumulated score or descend for a higher score multiplier. Death preserves the deepest-floor record and forfeits unbanked points.

### Between floors

Carry current health, the equipped weapon and its restriction, stored items, unused relics and unused class charges up to a cap. Set the cap during balancing. Blessings expire to prevent stacking. Keep equipped and stored cards out of the next shuffle so items cannot duplicate.

| Floor | Location | New challenge |
|---|---|---|
| 1 | The Catacombs | Standard Adventure rules |
| 2 | The Forgotten Halls | No new modifier planned yet |
| 3 | The Crypt | Potions heal 1 less HP |
| 4 | The Abyss | Face-card monsters deal 1 additional damage |
| 5 | The Underworld | First dungeon curse |
| 6 | The Hollow | No new modifier planned yet |
| 7 | The Inferno | Second dungeon curse |
| 8+ | The Void | Increasing challenge modifiers |

### Dungeon curses

Limit active curses to two initially. Avoid excessively punishing combinations when drawing random modifiers.

| Curse | Effect |
|---|---|
| Darkness | Conceal one card until the first room selection |
| Rust | Reduce weapon effectiveness by 1 |
| Frailty | Reduce maximum health by 3 |
| Bloodlust | Monsters valued 10 or higher deal 1 additional damage |
| Sealed Doors | Cannot avoid rooms |
| Poison | Reduce potion effectiveness by 2 |

## 8. Daily Challenge — free

Give everyone the same deterministic, date-based Classic shuffle. Allow one scored attempt each day, then unlimited unranked practice attempts. Keep a personal streak, calendar of previous results and shareable summary. Local storage is sufficient for launch. No account or online leaderboard is required.

### Example share

```text
SCOUNDREL
Daily Dungeon #128

Dungeon cleared
Health remaining: 7
Rooms avoided: 3
Monsters defeated: 26

Score: 7
Win streak: 4

🟩🟩🟧🟩🟥🟩🟩
🟧🟩🟩🟩🟧🟩🟩
```

## 9. Progression and achievements

Reward play with cosmetics, achievements and new challenges. Keep permanent stat upgrades out of the game to preserve the strategic challenge and comparable scores.

### Example achievements

| Achievement | Requirement |
|---|---|
| First Blood | Defeat your first monster |
| Dungeon Delver | Complete your first dungeon |
| Against All Odds | Win with 1 HP remaining |
| Unscathed | Complete a dungeon with full health |
| Perfect Score | Achieve 30 points in Classic Mode |
| David and Goliath | Defeat an Ace barehanded and survive |
| Master Swordsman | Defeat six monsters with one weapon |
| Pacifist’s Luck | Avoid five rooms in one run |
| Last Stand | Survive through the Phoenix Heart |
| Archmage | Complete ten Wizard runs |
| Into the Abyss | Reach floor five in Endless Mode |
| True Scoundrel | Complete Classic Mode without avoiding a room |

### Unlockable cosmetics

Card backs, card face designs, dungeon backgrounds, table materials, character portraits, health bar designs and victory and defeat illustrations give players long-term goals without affecting difficulty.

## 10. Main menu structure

```text
              SCOUNDREL

             [ Continue ]
             [ Play Game ]
             [ Daily Dungeon ]
             [ Achievements ]
             [ Statistics ]
             [ How to Play ]
             [ Settings ]
```

### Play Game

```text
          CHOOSE YOUR ADVENTURE

 ┌──────────────────────────────────┐
 │           CLASSIC                │
 │    The original experience.      │
 │    44 cards. One dungeon.        │
 │              FREE                │
 └──────────────────────────────────┘

 ┌──────────────────────────────────┐
 │          ADVENTURE               │
 │    Choose your hero. Discover    │
 │    blessings, relics and magic.  │
 │            PREMIUM               │
 └──────────────────────────────────┘

 ┌──────────────────────────────────┐
 │            ENDLESS               │
 │    Descend deeper into an        │
 │    ever-changing dungeon.        │
 │            PREMIUM               │
 └──────────────────────────────────┘

       Unlock Adventure & Endless
                $3.99
```

Allow browsing of class selection and ability descriptions before purchase. The price is illustrative. The menu shows the intended full offering.

## 11. Delivery phases

| Phase | Focus | Scope |
|---|---|---|
| 1 | Perfect the free game | Verify original rules, improve onboarding, preview damage, add Practice, personal statistics, achievements and Daily Challenges, and polish visuals |
| 2 | Build the Adventure prototype | Class selection, Wizard, Ranger, Knight, Shrine charges and difficulty playtests |
| 3 | Complete the expansion | Necromancers, Queen blessings, legendary Aces, full-deck balance, Adventure achievements, premium unlock and purchase restoration |
| 4 | Long-term features | Endless Mode, dungeon curses, additional classes, cosmetic unlocks and optional leaderboards |

Keep the phases separate. Before offering the unlock, align the purchase copy with the features actually available. The proposed bundle includes Endless, which is scheduled for phase 4.

Each task links to its acceptance criteria.

### Phase 1 — Perfect the free game

Most players will use a phone. Prioritise the portrait board and touch controls before building the tutorial. Each new UI task should include an acceptance criterion covering readable layouts and touch operation on phones, alongside desktop mouse and keyboard support.

- [TASK-1 · Verify Classic rules and scoring](../tasks/task-1%20-%20Verify-Classic-rules-and-scoring.md)
- [TASK-34 · Build a portrait game board for phones](../tasks/task-34%20-%20Build-a-portrait-game-board-for-phones.md)
- [TASK-35 · Make card previews and actions work by touch](../tasks/task-35%20-%20Make-card-previews-and-actions-work-by-touch.md)
- [TASK-36 · Adapt menus, dialogs and the HUD for phones](../tasks/task-36%20-%20Adapt-menus-dialogs-and-the-HUD-for-phones.md)
- [TASK-37 · Support rotation, tablets and mobile safe areas](../tasks/task-37%20-%20Support-rotation-tablets-and-mobile-safe-areas.md)
- [TASK-39 · Verify Classic on iOS Safari and Android Chrome](../tasks/task-39%20-%20Verify-Classic-on-iOS-Safari-and-Android-Chrome.md)
- [TASK-2 · Teach Classic with an interactive tutorial](../tasks/task-2%20-%20Teach-Classic-with-an-interactive-tutorial.md)
- [TASK-3 · Preview combat damage and explain unavailable actions](../tasks/task-3%20-%20Preview-combat-damage-and-explain-unavailable-actions.md)
- [TASK-4 · Offer free Practice with undo](../tasks/task-4%20-%20Offer-free-Practice-with-undo.md)
- [TASK-5 · Track personal Classic statistics and explain scores](../tasks/task-5%20-%20Track-personal-Classic-statistics-and-explain-scores.md)
- [TASK-6 · Award and display Classic achievements](../tasks/task-6%20-%20Award-and-display-Classic-achievements.md)
- [TASK-7 · Add a free Daily Dungeon](../tasks/task-7%20-%20Add-a-free-Daily-Dungeon.md)
- [TASK-8 · Polish Classic interactions and visual choices](../tasks/task-8%20-%20Polish-Classic-interactions-and-visual-choices.md)
- [TASK-9 · Organise the home menu and resume play](../tasks/task-9%20-%20Organise-the-home-menu-and-resume-play.md)
- [TASK-38 · Reduce mobile rendering and battery use](../tasks/task-38%20-%20Reduce-mobile-rendering-and-battery-use.md)
- [TASK-40 · Evaluate installable offline play as a PWA](../tasks/task-40%20-%20Evaluate-installable-offline-play-as-a-PWA.md)

### Phase 2 — Build the Adventure prototype

- [TASK-10 · Introduce Adventure class selection and variable decks](../tasks/task-10%20-%20Introduce-Adventure-class-selection-and-variable-decks.md)
- [TASK-11 · Grant class charges from Jokers](../tasks/task-11%20-%20Grant-class-charges-from-Jokers.md)
- [TASK-12 · Implement Wizard spells](../tasks/task-12%20-%20Implement-Wizard-spells.md)
- [TASK-13 · Implement Ranger tactics and backpack](../tasks/task-13%20-%20Implement-Ranger-tactics-and-backpack.md)
- [TASK-14 · Implement Knight shield abilities](../tasks/task-14%20-%20Implement-Knight-shield-abilities.md)
- [TASK-43 · Remove Merchant placeholders from Adventure](../tasks/task-43%20-%20Remove-Merchant-placeholders-from-Adventure.md)
- [TASK-16 · Simulate thousands of seeded runs using the game rules](../tasks/task-16%20-%20Simulate-thousands-of-seeded-runs-using-the-game-rules.md)
- [TASK-17 · Playtest class difficulty in the Adventure prototype](../tasks/task-17%20-%20Playtest-class-difficulty-in-the-Adventure-prototype.md)

### Phase 3 — Complete the expansion

- [TASK-18 · Offer Necromancer encounters on red Jacks](../tasks/task-18%20-%20Offer-Necromancer-encounters-on-red-Jacks.md)
- [TASK-19 · Offer blessings from the Queens of Life and Steel](../tasks/task-19%20-%20Offer-blessings-from-the-Queens-of-Life-and-Steel.md)
- [TASK-20 · Add Phoenix Heart and Legendary Blade](../tasks/task-20%20-%20Add-Phoenix-Heart-and-Legendary-Blade.md)
- [TASK-21 · Measure class abilities and special cards in simulations](../tasks/task-21%20-%20Measure-class-abilities-and-special-cards-in-simulations.md)
- [TASK-22 · Balance the full Adventure deck with players](../tasks/task-22%20-%20Balance-the-full-Adventure-deck-with-players.md)
- [TASK-23 · Track Adventure records and achievements](../tasks/task-23%20-%20Track-Adventure-records-and-achievements.md)
- [TASK-24 · Offer an introductory Adventure trial](../tasks/task-24%20-%20Offer-an-introductory-Adventure-trial.md)
- [TASK-25 · Review commercial rights, identity and credits](../tasks/task-25%20-%20Review-commercial-rights-identity-and-credits.md)
- [TASK-26 · Provide one permanent expansion purchase and restore it](../tasks/task-26%20-%20Provide-one-permanent-expansion-purchase-and-restore-it.md)

### Phase 4 — Long-term features

- [TASK-27 · Carry an Endless run between dungeons](../tasks/task-27%20-%20Carry-an-Endless-run-between-dungeons.md)
- [TASK-28 · Bank Endless scores and track depth](../tasks/task-28%20-%20Bank-Endless-scores-and-track-depth.md)
- [TASK-29 · Increase difficulty across named Endless floors](../tasks/task-29%20-%20Increase-difficulty-across-named-Endless-floors.md)
- [TASK-30 · Introduce random dungeon curses](../tasks/task-30%20-%20Introduce-random-dungeon-curses.md)
- [TASK-31 · Explore additional playable classes](../tasks/task-31%20-%20Explore-additional-playable-classes.md)
- [TASK-32 · Unlock cosmetic rewards and additional themes](../tasks/task-32%20-%20Unlock-cosmetic-rewards-and-additional-themes.md)
- [TASK-33 · Evaluate optional leaderboards](../tasks/task-33%20-%20Evaluate-optional-leaderboards.md)

## 12. Balance testing

Build a separate automated gameplay simulator using the application’s own rules. Compare different player strategies over thousands of seeded dungeons. Report win percentage, average remaining health, average room of death, most valuable abilities, most frequently selected blessings, average damage prevented by class, impact of individual special cards and frequency of effectively unwinnable runs.

| Mode | Proposed win rate for familiar players |
|---|---:|
| Adventure — Wizard | 65–75% |
| Adventure — Knight | 50–65% |
| Adventure — Ranger | 45–60% |
| Adventure — Scoundrel | 30–45% |
| Classic | Preserve the original difficulty |

These targets are hypotheses. Follow simulations with human playtesting. Compare against Classic carefully because the full deck grows from 44 to 50 or 52 cards while retaining just 26 monsters. Pay special attention to the Aces combined with class powers.

## 13. Before commercial release

Contact the original designers, **Zach Gage and Kurt Bieg**, before committing to commercial branding and distribution. Review rights for mechanics, artwork, written rules, branding and other creative expression separately. Do not assume a free Classic mode resolves commercial rights questions. Acknowledge the community contributors whose variants influenced the design.

Consider an original name, setting, artwork and identity built around the expanded roguelike. Check availability before choosing a title.

- The Last Suit
- Dungeon Solitaire
- The Hollow Deck
- **Fifty-Four Fates** — preferred working title because every card has a purpose
- Aces & Ashes
- Suit of Shadows
- The Cursed Deck
- Below the Deck
- The Dungeon Hand

## Recommendation

Keep Classic, Practice and Daily free. A single permanent purchase should unlock Adventure and Endless. Launch with the Scoundrel, Wizard, Ranger and Knight. Let the cards carry the rules. Shrines power abilities, Jacks offer risks, Queens grant blessings and Aces bring legendary equipment and resurrection. Achievements, cosmetics, daily challenges, deeper floors and curses give players reasons to return while keeping the core game simple.
