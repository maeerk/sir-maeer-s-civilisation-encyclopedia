# Winning, scoring and the end of the game

This article explains how a game ends, how the spaceship works, how the score is worked out, how civilizations are rated, and what the Hall of Fame and the Palace add.

## How a game ends

A game can end in six ways.

| Ending | What triggers it | What happens |
|---|---|---|
| Spaceship arrives | A launched spaceship reaches Alpha Centauri, in the year it was due. This can be yours or a computer civilization's. | The game ends. The arrival is announced and the Hall of Fame is shown. |
| End year | The year reaches the end year for your level (see the calendar below). | The game ends. The Hall of Fame is shown. A warning appears 20 years before. |
| Conquest | The last computer civilization is removed for good (see below). | The game ends with a conquest message and a bonus score. The Hall of Fame is shown. |
| Retire | You choose Retire from the menu and confirm. | The game ends at once, during your turn. The Hall of Fame and the closing screen are shown. |
| Quit | You choose Quit from the menu and confirm. | The game ends without a Hall of Fame entry. |
| Defeat | You have no cities and no Settlers left. | Your civilization is destroyed. There is no Hall of Fame entry. |

When the game ends by spaceship, end year or conquest, it shows an ending message and then the Hall of Fame. After a spaceship or end-year ending you are offered the choice to keep playing, without further scoring. Conquest and Retire always end the game. Retire skips the ending message.

### Computer civilizations

A computer civilization is destroyed when it has no cities and no Settlers. Losing its last city, by shrinking it to nothing or by capture, also destroys it.

A destroyed computer civilization is then replaced at a new site by the other nation of its colour pair, starting with one Settlers unit. Barbarian units near the new site are removed. Each colour can be replaced only once: if the replacement is destroyed too, that colour is gone for good. Replacement happens only until turn 350 minus 50 times the level (350 at level 0, 300 at level 1, 250 at level 2, 200 at level 3 and 150 at level 4). After that turn, a destroyed civilization is removed for good. It is also removed for good if the game cannot find a site for it.

When the last computer civilization is removed for good, and only you and the barbarians remain, you have conquered the planet.

## The calendar

The game starts in 4000 BC. The year moves forward each turn by a step that depends on the year:

| Years | Step per turn |
|---|---|
| Before 1000 AD | 20 years |
| 1000 AD to 1499 | 10 years |
| 1500 AD to 1749 | 5 years |
| 1750 AD to 1849 | 2 years while no spaceship has been launched; 1 year once one has been |
| 1850 AD onward | 1 year |

Year 0 does not exist: it is skipped, and the calendar moves on to 1 AD. A quirk in the game then forces the year 21 to become 20.

The end year is 2100 AD at level 0, and it falls 20 years earlier for each level: 2080 at level 1, 2060 at level 2, 2040 at level 3 and 2020 at level 4. The game-over check looks for that exact year, and a warning is given 20 years before it.

## The spaceship

### Parts

The spaceship is built from parts. Each part has a mass, and the mass counts towards the ship's flight.

| Part | Mass | Notes |
|---|---|---|
| Structure (three kinds) | 1 each | Structures can be placed freely. Every other part must touch a structure to count. |
| Propulsion | 4 | Needed for speed. |
| Fuel | 4 | Limits how much propulsion can be used. |
| Habitation | 16 | Carries the population. You need at least one to launch. |
| Life Support | 16 | Supports the habitation modules. |
| Solar Panel | 4 | Supplies energy to the ship. |

The layout lists 67 positions, but five central structure positions appear in it twice, so a complete ship has 62 parts. The five repeated structures count twice towards its mass. The list by type, counting the repeats, is:

| Position type | Positions |
|---|---|
| Structure | 39 |
| Propulsion | 8 |
| Fuel | 8 |
| Habitation | 4 |
| Life Support | 4 |
| Solar Panel | 4 |

A part counts only if it is placed in a position that touches a structure. Structures always count.

### Building the ship

Nobody can build a spaceship part until some civilisation has built the Apollo Program. The parts come from the Space Structural, Space Component and Space Module buildings:

| Building | Cost | Needs | Places |
|---|---|---|---|
| Space Structural | 8 | Space Flight | A structure |
| Space Component | 16 | Plastics | Propulsion or Fuel (you choose) |
| Space Module | 32 | Robotics | Habitation, Life Support or Solar Panel (you choose) |

A part is placed when its building is completed in one of your cities, while the ship has not yet launched. A structure goes into a free structure position, chosen by the game.

Once the ship launches, it can no longer be changed.

### Mass, flight time and chance of success

Let the number of habitation modules be H, life support L, solar panels S, propulsion P and fuel F. The ship's mass is the sum of each part's mass times the number of that part that counts.

- **Mass:** the sum of part mass times count. The display counts each unit of mass as 100 tons, so a mass of 247 is shown as 24,700 tons.
- **Flight time:** 50 times the mass, divided by (the smaller of 10 times P and 10 times F, plus one). The result is in tenths of a year. The arrival year is the launch year plus the flight time in whole years.
- **Support:** 100 times L divided by H, capped at 100 (H is at least 1). This part of the chance applies to your own ship, and to computer ships while the Enemy Moves option is on, as it is by default.
- **Energy:** 200 times S divided by (H plus L), capped at 100 (the total is at least 1).
- **Fuel:** 100 times F divided by P, shown on the ship screen (at least 1 for P). It does not change the chance.
- **Chance of success:** start at 100 percent. Multiply by the support percentage (your ship only), then by the energy percentage. If the flight time is over 15 years, take away one point for every full unit of flight time above 15 years (the flight time in tenths, minus 150, divided by 10). Keep the result between 0 and 100.

A full ship with every position filled has H 4, L 4, S 4, P 8 and F 8. Its mass is 247, its flight time is 152 tenths (15 years), and its chance of success is 100 percent.

### Launch and arrival

The launch needs at least one habitation module. You confirm the launch after being shown the chance of success. Launching fixes the arrival year.

The arrival year is checked once a turn. When a launched ship's arrival year equals the current year, that civilization wins. The chance of success is not rolled for the arrival. It affects only your score and the computer's decisions.

A spaceship is lost when its owner's capital is captured. A spaceship is also lost when its owner is destroyed.

The computer launches its ship as soon as it cannot fit the next part it builds, whatever the chance of success. It also launches once the chance is at least 40 percent, you know Space Flight, and one of several tests holds: its chance is above 75 percent, you rank above it, or your own spaceship puts it under pressure.

### Extension: Enemy Spaceships

::: info Extension
Reports and automatic pictures of the spaceships that other nations build and launch can be turned off via **Enemy Spaceships** in the **Game → Options** menu (enabled by default).

- Enemy ships are still built, launched, and can still win the game; only the unsolicited prompts and screens are hidden.
- You can inspect all spaceships at any time via **Spaceships** in the **World** menu.
:::

## The score

The score is worked out from the following terms. The total is never below zero.

| Term | Value | Notes |
|---|---|---|
| Citizens | Each city adds its size, plus its happy citizens, minus its unhappy citizens | Happiness is worked out for the score as if the luxury rate were 40 per cent, so your actual rates do not change this term. |
| Achievements | 20 points per wonder you own | There are 21 wonders (listed below). |
| Spaceship | Habitation modules times chance of success, divided by 2 | Only in the arrival year, and only for your own ship. Shown as "possible" before that. |
| Pollution | Minus 10 points per polluted tile on the whole map | The count is shared, not per civilization. |
| Peace | 3 points per peaceful turn, to a maximum of 100 | Only from 1 AD onward. See below. |
| Future Technology | 5 points per Future Technology you discover | Computer civilisations never discover it. See below. |

When the game ends by conquest, a bonus is also worked out:

- Bonus = (the number of computer civilizations in the game times 100) + ((550 minus the turn) times 2) + 400.
- The bonus replaces the score if it is larger.

The 21 wonders that give achievements are: Pyramids, Hanging Gardens, Colossus, Lighthouse, Great Library, Oracle, Great Wall, Magellan's Expedition, Michelangelo's Chapel, Copernicus' Observatory, Shakespeare's Theatre, Isaac Newton's College, J.S.Bach's Cathedral, Darwin's Voyage, Hoover Dam, Women's Suffrage, Manhattan Project, United Nations, Apollo Program, SETI Program and Cure for Cancer.

### Peace

The Peace term is the bonus that the score screen calls Peace. It gives 3 points for each turn since the last battle between two non-barbarian civilizations, up to 100 points. The count starts in 1 AD. Any battle between two civilizations that are not barbarians resets the count to zero, including battles between computer civilizations. The count does not grow in the years before 1 AD.

### Future Technology

The first Future Technology is found when a civilization has learned every advance that can be researched normally. The four placeholder advances numbered 67 to 70 cannot be researched, so the normal list stops at advance 66. Each Future Technology you discover, starting with the first, adds 5 points. Computer civilisations never discover Future Technology, so only your own discoveries count.

## Civilization ratings

The game uses three different ratings. They are easy to confuse.

### The historian's ranking

The first historian report comes between turn 80 and turn 129, and later ones every 20 to 59 turns. In each, a historian ranks all civilizations in one of five categories, chosen at random:

- Wealthiest (the treasury).
- Most powerful (the sum of attack and defence of all units, nuclear missiles excluded).
- Most advanced (the number of advances known).
- Happiest (each city's size, plus happy citizens, minus unhappy citizens, using each civilisation's actual luxury rate).
- Largest (the total of city sizes).

The first place is called Glorious, the second Great, then Fine, Mediocre, Puny, Pathetic and Hopeless for seventh. Each civilization gains history points: seven for first place, six for second, and so on down to one for seventh. These history points do not feed into the score.

### The nation rank

Every turn, each civilization gets a rating: its treasury divided by 32, plus eight times its citizens, plus its number of advances, plus the cost of each unit it has. The civilizations are then ranked. The top gets 7. Ranks run down across all seven colour slots, so with fewer civilisations in the game the weakest one still ranks above 1. The computer uses this rank to make decisions. It is not part of the score.

### The Hall of Fame title

Before the Hall of Fame, a separate screen compares you with twenty historical leaders, from Dan Quayle at the bottom to Solomon the Wise at the top. Take the score, multiply by the level plus one, and divide by 50. Find the largest number i from 1 to 20 for which i times i, divided by 3 (rounded down), is less than that value. Your place is i minus 1, but never above 19, counting from the bottom. If no number qualifies, the screen is skipped. If the score is zero, the place comes from the Palace stage instead.

## The Hall of Fame

The Hall of Fame keeps six places. It is shown at the end of every game except a defeat or a quit.

When a game ends with a score, the score is compared with each place from the top. A new entry takes a place when:

- (the stored level of that place plus 2) times the stored score of that place is less than (your level plus 2) times your new score.

The bottom place is always replaced if nothing above it qualifies. Each entry stores the civilization's name, the leader's name, the score, the level, the year, the achievements, the citizens and a figure based on city sizes.

## The Palace

### How the Palace grows

The Palace grows only when the **Palace** option is switched on in the Options menu. The option is on by default. When it is on, the Palace can gain one floor each time your score reaches the threshold for the next stage. You also need a capital.

Each stage lets you choose a section to improve and, for sections 1 to 7, an architectural style each time. Sections 1 to 7 can each take up to four floors, and sections A, B and C can each take up to three. These limits add up to 37 floors. A section at its maximum cannot be chosen. Sections 3, 4 and 5 and the lettered ones are open from the start. Sections 1, 2, 6 and 7 open once a neighbouring numbered section has at least one floor.

### Thresholds

The score needed for stage k is the level-dependent sum below. For level 0, the thresholds are: stage 1 at 4, stage 2 at 11, stage 3 at 22, stage 4 at 36, stage 5 at 53. For other levels, the multiplier is smaller: at level 4 the thresholds are 2, 5, 10 and so on.

Formula: threshold for stage k = (the multiplier times k times (k plus 1), divided by 4, rounded down) plus 1, where the multiplier is 7 minus the level.

## Notes on quirks

- Only your own Future Technology discoveries add to your score.
- The chance of success does not decide the win. A launched ship always arrives on its date.
- With the Enemy Moves option off, the Support term is left out for computer ships.
- The Palace stage also sets the Hall of Fame title when the score is zero.
