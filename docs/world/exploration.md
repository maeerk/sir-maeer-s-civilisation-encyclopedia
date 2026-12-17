# Exploration, huts and barbarians

This article covers how the map is hidden and revealed, the huts scattered over the land, the barbarians who appear on land and sea, and how global warming and pollution change the map.

<Plates set="exploration" />

## The hidden map

The world is 80 tiles wide and 50 tall. East and west wrap around, so the far edge of the map connects to the near edge. Rows 0 and 49 are at the top and bottom edges.

Each civilization keeps its own record of which tiles it has explored. A tile that has never been explored is drawn as solid black. Once explored, a tile keeps its terrain on your map for the rest of the game, even when no unit is near it. Explored tiles are marked along any edge that touches an unexplored tile, so the border of your known world is easy to see. A civilization's explored record is wiped only when that civilization is destroyed.

### Vision ranges

Every unit reveals the eight tiles that surround it. This is the basic vision range.

Some units have a longer range. A unit with the long-sight ability reveals the sixteen tiles on the outer ring of a five-by-five square centred on it. Units with that ability are:

| Unit | Long sight |
|---|---|
| Fighter | Yes |
| Bomber | Yes |
| Cruiser | Yes |
| Battleship | Yes |
| Submarine | Yes |
| Carrier | Yes |

All other units have only the basic range. Nuclear has no long sight.

For ships, the outer ring only reveals sea tiles. A ship with long sight therefore sees the open ocean two steps away but not the land beyond the coast. Air units have no such limit and reveal the whole outer ring, land and sea.

Units that are next to a foreign unit also learn that the unit is there. Some of these sightings start diplomatic events, such as a first contact between two civilizations.

### Cities and other reveals

Some events reveal tiles without a unit being there:

- When a city changes hands through a diplomat's action, its tile and the tiles of its surrounding work area become known to the new owner.
- When the human completes the Apollo Program, the location and size of every other civilization's city are revealed. While the human still owns that wonder, cities founded by other civilizations are also revealed when they appear.
- When pollution appears near a human city, the polluted tile is revealed to the human. A tile changed by global warming is redrawn for the human if it was already explored.

## Huts

Huts are small villages scattered across the land. Entering one gives a reward, and every hut can be used only once.

### Where huts appear

Huts are placed by a fixed pattern that depends on the random seed set at the start of each game. The map is divided into blocks of four by four tiles. Each block has at most one hut, at one fixed position inside the block. About half of all blocks have a hut at all.

A tile can hold a hut only if all of these are true:

- It is not ocean.
- It is not in the top or bottom two rows of the map (rows 0, 1, 48 and 49 are excluded).
- It is not a city tile.
- It has not already been used, and has not been changed by global warming.

Huts are shown on the map with a village marker. Starting positions for new civilizations avoid tiles with huts.

### When a hut is entered

A hut is triggered when a unit moves onto its tile. Huts never appear on ocean, so ships do not reach them. Air units and barbarians get no reward, but moving one onto a hut still uses it up. Once used, the hut is gone for every civilization. The entering unit is not harmed.

### What the hut gives

The reward is chosen by rolling one of four equal outcomes, then checking the conditions in that outcome. Some outcomes fall back to another when a condition fails.

Two things decide the branch taken:

- **Distance to the nearest city.** Distance is measured in the game's own way: the larger of the two offsets plus half of the smaller, with east-west wrap-around. A hut with a nearest city less than four away counts as "close".
- **Site value.** Each hut square has a fixed value from 0 to 7, the same one the computer uses to rate city sites. Values of 5, 6 or 7 are "good"; 0 to 4 are "poor".

The four outcomes, with their conditions:

| Roll | Base chance | Result when the hut is not close to a city | Result when the hut is close to a city (under 4) |
|---|---|---|---|
| A | 25% | If the site value is 5 to 7: an **advanced tribe**, which founds a new size-1 city on the hut tile for the finder. If the site value is 0 to 4: **50 gold**. | **Mercenaries** (see below). |
| B | 25% | If it is turn 0 or the year is after 1000: **50 gold**. Otherwise a **scroll of ancient wisdom**: one technology the finder lacks, whose two prerequisites are both known. | Same as the not-close column. |
| C | 25% | **50 gold**. | **50 gold**. |
| D | 25% | A **barbarian horde** is released (see below). If the owner has no cities at all, the result is mercenaries. | **Mercenaries**. |

Notes on each outcome:

- **Advanced tribe.** The new city is size 1 and belongs to the finder. It appears only when the hut is not close to a city and the site is good.
- **Scroll of ancient wisdom.** The game starts at a random technology in the list of 72 and moves forward, wrapping around, until it finds one the finder can take. The first available technology after a random starting point is more likely than any other, so the choice is not uniform. A technology is eligible only if the finder lacks it and both of its prerequisites are known. The unresearchable entries (the four placeholder advances numbered 67 to 70, and Future Technology) are never granted this way. If no technology is eligible, nothing is given.
- **Barbarian horde.** The game looks at the eight tiles around the hut, in a fixed order. How many it tries depends on how many cities the finder has: with one city it tries every third tile (three tiles), with two cities every second tile (four tiles), and with three or more cities all eight. Each tile that has no unit on it, is not a city and is not ocean receives one barbarian unit. The unit is a Legion if the tile's movement cost is above two (mountains and gold on mountains), otherwise a Cavalry. The finder can see the new barbarians.
- **Mercenaries.** This outcome is never rolled directly. It is reached only as a fallback from the advanced-tribe or barbarian-horde outcomes when the hut is close to a city, or from the barbarian horde when you have no cities at all. The mercenary unit is a Legion or a Cavalry with equal chance, placed on the hut tile.

Summary of odds for a hut with a good site, a city at least four away and the owner holding cities:

- Advanced tribe: 25%.
- Scroll: 25% (in the period after turn 0 and up to year 1000; otherwise 50 gold).
- Gold 50: 25%.
- Barbarian horde: 25%.

For a hut close to a city (under four tiles), mercenaries replace the advanced tribe and the horde, so about half of such huts give mercenaries, a quarter give a scroll (or gold), and a quarter give gold.

## Barbarians

Barbarians are a non-player side. They know no technologies, cannot use diplomacy, get nothing from huts and do not count in any score. They found no cities of their own, but they can capture yours.

### When barbarians start

Barbarian events do not start at once. The game turn at which they can begin depends on the difficulty level (0 to 4):

| Difficulty level | First turn with barbarian events |
|---|---|
| 0 | 150 |
| 1 | 120 |
| 2 | 90 |
| 3 | 60 |
| 4 | 30 |

Before the start turn, no uprising or sea landing occurs. Huts can still release barbarian hordes at any time.

### Where barbarians appear

There are four ways barbarians arrive.

**1. Sea landing (every eighth turn).** On every eighth turn, once the start turn has passed and until any civilisation learns Automobile, a sea landing is attempted. It needs a random ocean tile that is free of units and lies in a sea area of at least 16 tiles. The tile can be anywhere on the map, not only near the human player. The landing consists of one ship, then soldiers, then a leader:

| Turn | Ship | Soldiers | Leader |
|---|---|---|---|
| Turn 0 to 149 | Sail | 1 soldier | 1 leader |
| Turn 150 to 299 | Sail | 2 soldiers | 1 leader |
| Turn 300 and later | Frigate | 3 soldiers | 1 leader |

The ship carries the soldiers and the leader ashore onto the same tile.

The soldiers are Legions until any civilisation learns Explosives, and Knights after that.

**2. Land uprising near human cities.** Each turn, the game picks one of its 128 city places at random. If it holds one of the human player's cities, an uprising roll is made. The chance is a value that depends on your treasury, your number of citizens and the city itself. If the roll succeeds, barbarians appear on a free land tile:

- Up to six tiles east or west and six north or south of the chosen city.
- At least six away from the nearest city.
- On the same landmass as that city.
- Not ocean and not already occupied.

The uprising has two or more soldiers, plus a leader. The number of soldiers is a random number up to half the city's size, with a minimum of two. The soldiers are Cavalry and Chariots, changing every four units. Once any civilisation knows Industrialization they are Musketeers and Cannons instead. The leader comes last. The game shows a message if the tile is visible to the human.

**3. Raiding parties from the sea.** Barbarian ships that carry soldiers look for a landing near a city. A ship with a landing spot within eight of a city lands its soldiers there and uses up its move. A barbarian ship with nothing aboard goes away. A ship with cargo heads for the city that offers the best return (an uprising chance divided by distance). When the landing is on a tile the human can see and the nearest city belongs to the human, the human is told that a raiding party has landed.

**4. Huts.** A barbarian horde from a hut appears as described above.

### How barbarians strengthen

Barbarians gain strength in four ways:

- **Growing forces.** Sea landings grow with time: one soldier at first, then two, then three with a Frigate. Uprisings grow with the size of the city they attack.
- **Veteran status.** After a battle, the surviving unit has a one-in-two chance of becoming a veteran. A veteran fights with half as much again strength.
- **Difficulty scaling.** When barbarians attack the human, their strength is multiplied by the difficulty level plus one, then divided by four. At level 0 the barbarians are weaker than their base strength; at level 4 they are stronger. When barbarians attack an AI civilization, their strength is halved.
- **Better units.** Sea landings use Knights once anyone knows Explosives. Uprisings use Musketeers and Cannons once anyone knows Industrialization.

### How barbarians fight

- Barbarians attacking a city must win a second roll after the first. A barbarian attack on a city cannot succeed at all if it is the owner's only city.
- A barbarian attack on a city with a palace is halved.
- A barbarian unit other than a Diplomat, Legion or Knights that sets out from an irrigated or mined tile whose nearest city is yours destroys the irrigation and mine instead of moving, and ends its move.

### Barbarian leaders and ransom

The barbarian leader is the Diplomat-type unit. It moves on its own, choosing each step by a scoring rule. On land, when a barbarian unit that is not a leader is within three tiles, it moves toward that unit. When it is far from every city, it can disband. A leader still aboard a ship leaves the game if it is within two tiles of a city.

If a human unit defeats a barbarian leader in battle, the human treasury gains 100 gold and a message says so. The leader must be the defender, and the attacker must win.

Barbarian units in the open can also be bribed; see [Diplomacy](/civilisation/diplomacy).

## Global warming and pollution

### Pollution

Pollution is produced by the human's cities only. Each turn, each human city has a chance to pollute one of its outer tiles. The chance rises with the city's shield output and its size, and with some advances. A polluted tile is marked, and its yield is reduced: the tile produces half of its normal output, rounded up.

A nuclear attack also adds pollution to some tiles near the target.

Pollution is cleared by Settlers. A Settlers unit spends four turns on the tile to clean it, then the tile is clean again.

Every polluted tile on the map reduces the score by 10 points for the human.

### Global warming

Each turn, a global warming meter moves by one step:

- It rises by one if twice the number of polluted tiles, minus four times the number of past warming events, minus the meter's current value, is above zero.
- It falls by one if that value is below zero.
- It stays put if the value is exactly zero.

The meter stays between 0 and 99. When it reaches 12 with more than six polluted tiles, the human is warned that global warming is feared. When it passes 16, a global warming event happens and the meter resets to zero.

A global warming event changes the land as follows:

- A land tile that is Desert, Plains, Grassland or Forest, with at least seven minus the number of past events ocean neighbours among its eight neighbours, becomes Swamp. A Forest tile becomes Jungle instead. The coast tiles are never turned into ocean.
- A land tile that matches a pattern (about one tile in eight, and a different one for each event) changes. A Desert or Plains tile becomes Desert. A Grassland or Forest tile becomes Plains.
- A tile that becomes Swamp or Jungle loses its irrigation and mine. A tile changed to Desert or Plains keeps them.
- A changed tile is marked so that no hut can be placed there.

Each of the first seven events therefore floods more of the coast and dries a different eighth of the remaining land of these four types. From the eighth event on, the neighbour requirement reaches zero, and every remaining Desert, Plains, Grassland and Forest tile becomes Swamp or Jungle.
