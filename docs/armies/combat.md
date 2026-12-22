# Combat and capture

This article explains how battles are decided, what veteran, fortified and sentried units do, how a stack behaves when it loses, the zone-of-control rule, attacks from the sea, air units, nuclear weapons and the SDI defence, and what happens when a city falls.

## How a battle is decided

A battle is a single contest. There are no hit points: a unit is either alive or destroyed. Each side has a strength figure, each side draws a random whole number from zero up to its strength minus one, and the attacker wins only if its number is higher. A tie goes to the defender.

Whoever loses the contest dies. The winner survives every battle, although its moves for the turn are reduced.

### Attacker's strength

Work through these steps in order. Each step rounds down.

1. Start with the attacker's attack value multiplied by 8.
2. If the attacker is a barbarian, apply the barbarian rules in the section on barbarians below.
3. If the attacker is a veteran, add half of the figure.
4. If the attacker has less than one full move left, multiply by the thirds of a move it has left and divide by three. A unit with one third of a move left attacks at one third of its strength; a unit with two thirds attacks at two thirds.
5. Apply the difficulty rules in the section on difficulty below.

A unit with an attack value of 0 never wins a battle, because its strength is zero and its draw can never be higher than the defender's.

### Defender's strength

Start with the terrain value multiplied by the defender's defence value and by 4. The terrain values are:

| Terrain | Defence value |
|---|---|
| Desert | 2 |
| Plains | 2 |
| Grassland | 2 |
| Forest | 3 |
| Hills | 4 |
| Mountains | 6 |
| Tundra | 2 |
| Arctic | 2 |
| Swamp | 3 |
| Jungle | 3 |
| Ocean | 2 |
| River | 3 |

A value of 2 is the flat baseline: on Plains, Grassland or Desert a defender gets no terrain benefit.

Then the following apply, in this order:

- A fortified land unit uses 6 in place of 4, so the figure is one and a half times the base.
- A unit on a tile with a fortress uses 8 in place of 4. A fortress takes priority over fortification: a fortified unit in a fortress does not get both bonuses.
- An air unit, or a sea unit, uses its defence value multiplied by 8 instead of the terrain calculation. This makes it flat: no terrain bonus, no fortification bonus and no fortress bonus.
- If the defender is in a city with City Walls, the figure becomes the terrain value multiplied by the defence value and by 12, which is three times the base. This replaces the fortress and fortified figures. Two cases are exempt: air units, and attackers whose attack value is 12 (in the unit list, Artillery and Bomber). For a sea unit defending in a walled city, the terrain value is the terrain under the city.
- If the defender is a veteran, add half of the figure last.

### Worked example 1: a Knights attack on a fortified Musketeers

Knights (attack 4) have a full two moves. Musketeers (defence 3) are fortified on Hills (terrain value 4), with no walls or fortress.

- Attack: 4 x 8 = 32.
- Defence: 4 x 3 x 6 = 72.
- The attacker draws from 0 to 31 and the defender from 0 to 71. The attacker wins when its draw is higher, which happens about 21.5 times in 100.

If the Knights win, the whole Musketeers stack dies if it stands in the open. If they lose, only the Knights die.

### Worked example 2: barbarian Legion against a walled city

A barbarian Legion (attack 3) attacks a city held by the human player at difficulty level 0. The city has City Walls and is defended by a fortified Phalanx (defence 2) on Grassland (terrain value 2).

- Attack: 3 x 8 = 24. The barbarian rule for a human-held target at level 0 is a quarter, so 24 x 1 / 4 = 6.
- Defence: the walls replace the fortified figure, so 2 x 2 x 12 = 48.
- First draw: the attacker draws 0 to 5 and the defender 0 to 47. The chance of a win is 15 / 288, or about 5.2 per cent.
- Barbarians attacking a city must also win a second draw. This time a tie goes to the barbarians, and they lose only if their draw is lower. The chance of passing this second draw is 21 / 288, or about 7.3 per cent.
- Combined, the Legion wins about 0.4 times in 100.

## Difficulty and barbarians

The difficulty level runs from 0 to 4. It changes attack strength only; the defence figures are the same at every level.

| Difficulty level | Barbarian attack on a human-held unit or city (multiplier) |
|---|---|
| 0 | 1 / 4 |
| 1 | 2 / 4 |
| 2 | 3 / 4 |
| 3 | 4 / 4 |
| 4 | 5 / 4 |

Other difficulty effects:

- A barbarian attack on a unit or city of any other civilisation is halved.
- A human attack at difficulty level 0 is doubled.
- A computer civilisation attacking a human-held unit at difficulty level 0 or 1 is halved.

Barbarians have further rules when they attack a city:

- If the city has a Palace, the barbarian attack is halved.
- If the defending civilisation has only one city, the barbarian attack is zero. So barbarians can never beat a defender in a last city, though they can still walk into one that is undefended.
- Barbarians must win a second draw after winning the first. Their second draw goes to the barbarians on a tie, so they lose only if it is strictly lower.

When a barbarian leader (who appears as a Diplomat) is the defending unit and is defeated, the attacker receives 100 gold. A leader destroyed along with a stack that another unit was defending pays nothing.

## Veterans, fortifying and sentry

**Veterans.** After a battle, the winner becomes a veteran with a one-in-two chance. A unit that is a veteran adds half to its attack or its defence in battle. Units built in a city with a Barracks start as veterans. Units taken out of a city's garrison keep their veteran status if it was stored with them.

**Fortifying.** Land units other than Settlers can be ordered to fortify. The unit cannot move that turn. It becomes fortified at the start of the next turn, when the unit is next processed. A fortified unit defends at one and a half times its base strength, and the game prefers a fortified unit when it chooses which unit in a stack defends.

When a computer-controlled unit moves, it loses its fortified status.

Up to two fortified units can be stored inside a human-held city, out of the way on the map, and are restored later as fortified units (and veterans if they were).

**Sentry.** A sentried unit is skipped during automatic processing and has no moves for the turn. It wakes when a foreign unit arrives on one of the eight tiles around it. A unit with extended sight on top of its stack also wakes when a foreign unit other than a Submarine enters the outer ring, two tiles away (for ships, only on ocean). A land unit aboard a ship at sea does not wake.

## Stacks

When a battle is fought against a stack, the defender is the unit in the stack with the highest score. Land units are scored by defence, terrain value and fortification (a fortified unit counts as three against two), with half added for veterans. Sea and air units are scored by defence, with half as much weight as a land unit on flat ground, and half added for veterans. Any unit other than a sea unit standing on an ocean tile is not a candidate.

What happens to the rest of the stack depends on where it stands.

- **In the open** (not in a city or fortress): if the defender loses, every unit in the stack is destroyed.
- **In a city or fortress**: only the defender is destroyed. The other units stay.
- **If the attacker loses**: only the attacking unit is destroyed. The rest of its stack stays where it was, except that a transport ship or Carrier lost while attacking from an ocean tile takes its passengers with it.

There is one side effect in cities. When the last unit in any city dies, all units other than the human player's on the nine tiles around it, including the city tile, lose their fortified and sentry status and their goto orders. Some also get their full moves back. They are not destroyed. If the city is yours, loaded computer transports at sea that are within three turns' movement also head for it, unless their owner is at peace with you.

## Zones of control

A land unit, including Settlers, cannot move from one tile to an empty tile when both tiles are next to a foreign unit. Tiles with a city do not count, so a unit leaving or entering a city is never restricted. The rule applies only to land units. The following are exempt: sea units, air units, Diplomats and Caravans, and units leaving a boat. Only the eight neighbouring tiles that are of the same type (land or ocean) as the tile in question are checked. Units of the same civilisation do not count; units of barbarians and other civilisations do.

The rule stops movement into an empty tile only. A unit can always attack a tile that holds an enemy, even if it is inside a zone of control.

Checking the rule for the human player also reveals the foreign units next to the tile.

**Borders under peace.** Moving a land unit other than a Diplomat or Caravan onto a tile owned by another civilisation, when that tile has a city, irrigation, a mine or a road, counts as entering foreign territory. If the civilisations are at peace, the human player is asked whether to break the treaty and can cancel. Under a Republic or Democracy the Senate blocks the break. A computer land unit at peace with the human stops before entering the human's territory.

## Pillaging by enemy civilisations

A land unit of a computer civilisation destroys the irrigation and mine on a tile when all of these are true:

- The unit moves one tile a turn: Settlers, Militia, Phalanx, Legion, Musketeers, Riflemen, Catapult or Cannon. Faster units never pillage.
- You are not at peace with its civilisation.
- The city nearest to the tile is yours, no more than three away. Distance here is the longer of the east–west and north–south gaps plus half the shorter one, rounded down.
- The tile is irrigated or mined, and has no city on it.
- The unit has movement left and nothing more urgent to do, such as attacking.

The irrigation and mine are destroyed together, and the unit's turn ends. Roads and railroads stay. Computer civilisations never pillage each other's land.

Stepping onto a tile usually uses up such a unit's move, so you have a turn to attack it. A unit that arrives along a road can have enough movement left to pillage at once.

Barbarians follow a different rule; see [How barbarians fight](/world/exploration#how-barbarians-fight).

## Attacks from the sea, and ships

- Land units cannot attack from a boat.
- Submarines can attack only sea targets, not units on land or in cities.
- A ship can attack a unit on land, or a city, with the same strength rules as any other attack. Nothing in the rules gives ships a bombardment bonus.
- A ship's attack from the sea does not reduce a city's population.
- Ships cannot move onto land except into a city, and they cannot take a city.

## Air units

- Air units ignore the zone-of-control rule.
- Air units defend with a flat strength: their defence value multiplied by 8. Terrain, fortification and walls do not change it.
- Outside a city, an air unit can be attacked only by a Fighter. Inside a city any unit may attack it.
- A Bomber ends its move after attacking.
- Air units cannot take cities. The only air unit that enters an enemy city is a nuclear unit, which detonates there.
- Computer units with attack value 0 do not attack at all, and a Diplomat cannot attack. Units with attack value 0 are Settlers, Transport, Diplomat and Caravan.

## Nuclear attacks and SDI

A nuclear unit (attack 99 in the table) does not depend on its battle roll. The roll is made but ignored. The blast then strikes the nine tiles around the target, including the attacker's own tile, which is adjacent to the target, so the nuclear unit is normally destroyed with its own stack. On each of those tiles:

- Every unit is destroyed, whoever owns it, unless the tile holds a city with SDI Defense. The SDI protects only the units on its own tile.
- If a city is on one of the nine tiles, it loses half of its population, rounding the loss down: a city of 5 becomes 3, a city of 4 becomes 2, and a city of 1 is unchanged. SDI does not prevent this.
- Each land tile without a city, and not ocean, gains pollution with a two-in-three chance.

A nuclear unit that moves into an enemy city with no defenders detonates there and is then removed.

## Capturing a city

Only land units can capture a city. A capture happens when a land unit other than a Diplomat or Caravan moves into an enemy city that has no defenders left.

Winning a battle against a city does not move the attacker in. It does reduce the city's population by one, unless the city has City Walls, the attacker came from the sea, or the human player is defending at difficulty level 0.

A forced capture:

- **Population** falls by one. A city whose population reaches zero is destroyed. An incited city (taken by a Diplomat) falls by one too, but a city of size one survives the incite.
- **Barbarians**: a barbarian unit with attack value 2 or less destroys the city instead of capturing it.
- **Plunder.** The capturing civilisation receives gold from the victim's treasury. The amount is roughly the victim's treasury times the city's population divided by the victim's citizens plus one, and it cannot exceed the treasury. Barbarians take the gold but nobody receives it.
- **Buildings.** The Palace, Temple, Courthouse and Cathedral are always lost. So is every building numbered 17 or higher in the [buildings list](/cities/buildings). Of the rest, a coin toss destroys either the odd-numbered or the even-numbered ones. A Diplomat incite loses only the four named buildings.
- **Units.** Units whose home is this city are disbanded unless they are standing in it and the city survives. The victim's units whose home is elsewhere are not affected.
- **Territory.** If the city survives, the twenty tiles nearest it change hands.
- **Production.** The city's partly built production stock is cleared.
- **Technology.** Unless the victim or the capturer is a barbarian, one advance is stolen. A computer capturer takes the advance it values most among those the victim knows and it does not. A human capturer chooses from a menu of the same kind. If the human is the victim, a message names the advance taken.
- **Palace.** If the captured city has the Palace, the victim's spaceship is lost.
- **Destroyed civilisations.** If the victim has no cities left, it is removed from the game, and its units are removed with it. The human player's civilisation is never removed this way.

### Extension: Raze City

::: info Extension
When your land forces conquer an enemy city by force and it survives the capture, you can choose either to **Occupy city** or to **Raze to the ground**.

- **Any surviving city** can be razed regardless of size, including capitals and cities holding Wonders of the World.
- Selecting **Raze to the ground** opens a confirmation prompt defaulting safely to **No, keep the city** and listing every Wonder in the city that will be permanently lost.
- Confirming destroys the city completely — buildings, trade routes, units homed to it, and any Wonders inside it are gone for good, leaving bare ground behind (and eliminating the rival civilisation if it was their last city).
- You still plunder gold from the victim's treasury and still choose an advance to steal, with no extra diplomatic penalty beyond normal war.
- Only human players can raze cities, and only on military conquest; Diplomat-incited revolts and computer captures always keep a surviving city.
:::

## Civil war

When the capital of a computer civilisation falls to a forced capture, a civil war may follow. All of these must hold:

- The capital had a Palace.
- The victim has more than four cities.
- The human player's ranking figure is lower than the victim's.
- A civilisation slot is free: one of civilisations 1 to 7 with no cities and no units.

The new civilisation receives half of the victim's treasury and a copy of its advances, tech count, government and research tally. The map is then split into regions. The capital's region stays with the victim. Other regions then go to the new civilisation in order for as long as its count of citizens has not yet passed the count staying behind. If that split does not meet the test, the cities farthest from the capital are transferred until the new civilisation's share of citizens reaches a fixed fraction.

Units follow their home city. Units in a city go with whoever owns it, and units in the open go with the owner of their home city.

Each civilisation then gets a Palace in its central city, the city with the smallest total distance to its other cities. After a civil war the captured city still passes to the attacker, as in any forced capture. If the civil war does not go ahead, the victim's central city is switched to building a Palace.

A civil war cannot happen when the human player's own capital falls.

## Quirks that affect combat

- **Attack 0 never wins.** Settlers, Transport, Diplomat and Caravan can never win a battle.
- **Barbarians need a second draw against a city.** The second draw goes to the barbarians on a tie, so the odds are lower than the first draw alone suggests.
- **Air defenders ignore walls and terrain.** The walls rule excludes air units, and their strength is always flat.
- **Sea defenders get the walls bonus.** A ship in a walled city uses the terrain under the city times 12.
- **Attack 12 bypasses walls.** Artillery and Bomber ignore City Walls.
- **Fortresses override fortification.** A fortified unit in a fortress does not get both bonuses.
- **Partial moves cut attack.** A unit with less than a full move left attacks at a fraction of its strength.
- **Computer attacks need two thirds of a move.** A computer unit with fewer than two thirds of a move left cannot attack. A human player with less than a full move left is asked whether to attack at reduced strength.
- **Nuclear rolls are ignored.** The nuclear attack always succeeds.
- **SDI does not protect population.**
- **Nuclear blasts kill everyone.** Friendly and enemy units alike are destroyed on the nine tiles.
- **Forced captures lose buildings 17 and above.** This follows from the way the game clears the buildings record.
- **Zone-of-control checks reveal units.** Checking the rule for the human player reveals foreign units next to the tile.
- **Civil war compares ratings with the human player.** The test uses the human player's rating, not the captor's.
- **Barbarian plunder disappears.** Barbarians take the gold from the victim, but nobody is given it.
- **Settlers and empty cities.** Nothing in the rules stops a land unit with attack value 0, such as Settlers, from moving into an empty enemy city and capturing it.
