# Units

Civilization has 28 unit types. Each has a home domain (land, air or sea), an attack value, a defence value, a number of moves, a build cost, a technology needed to build it, and a technology that makes it obsolete. This article explains the table and the rules that apply to particular units. The battle odds are covered elsewhere.

<Plates set="units" />

## On this page

- [The unit table](#the-unit-table)
- [Building units](#building-units) &middot; [How units move and fight in general](#how-units-move-and-fight-in-general)
- **Units with special rules:**
  - [Settlers](#settlers) ([Extension: City Engineer](#extension-city-engineer))
  - [Diplomat](#diplomat) &middot; [Caravan](#caravan)
  - [Transports and the Carrier](#transports-and-the-carrier) &middot; [Submarine](#submarine) &middot; [Trireme](#trireme) &middot; [Warships and land](#warships-and-land)
  - [Air units: Fighter, Bomber and Nuclear](#air-units-fighter-bomber-and-nuclear) &middot; [Bomber](#bomber) &middot; [Nuclear](#nuclear)
- [Vision](#vision) &middot; [Obsolescence and disbanding](#obsolescence-and-disbanding) &middot; [Unit support](#unit-support) &middot; [Computer civilisations and the difficulty level](#computer-civilisations-and-the-difficulty-level)

## The unit table

Build cost is shown in shields for the human player. Movement is the number of whole moves a unit gets each turn. "Obsolete with" is the advance which stops a unit being built once you know it; see the section on obsolescence for what happens to units already in play.

| Unit | Domain | Attack | Defence | Movement | Build cost (shields) | Technology required | Obsolete with |
|---|---|---|---|---|---|---|---|
| [Settlers](#settlers) | Land | 0 | 1 | 1 | 40 | None | None |
| Militia | Land | 1 | 1 | 1 | 10 | None | Gunpowder |
| Phalanx | Land | 1 | 2 | 1 | 20 | Bronze Working | Gunpowder |
| Legion | Land | 3 | 1 | 1 | 20 | Iron Working | Conscription |
| Musketeers | Land | 2 | 3 | 1 | 30 | Gunpowder | Conscription |
| Riflemen | Land | 3 | 5 | 1 | 30 | Conscription | None |
| Cavalry | Land | 2 | 1 | 2 | 20 | Horseback Riding | Conscription |
| Knights | Land | 4 | 2 | 2 | 40 | Chivalry | Automobile |
| Catapult | Land | 6 | 1 | 1 | 40 | Mathematics | Metallurgy |
| Cannon | Land | 8 | 1 | 1 | 40 | Metallurgy | Robotics |
| Chariot | Land | 4 | 1 | 2 | 40 | The Wheel | Chivalry |
| Armor | Land | 10 | 5 | 3 | 80 | Automobile | None |
| Mech. Inf. | Land | 6 | 6 | 3 | 50 | Labor Union | None |
| Artillery | Land | 12 | 2 | 2 | 60 | Robotics | None |
| [Fighter](#air-units-fighter-bomber-and-nuclear) | Air | 4 | 2 | 10 | 60 | Flight | None |
| [Bomber](#bomber) | Air | 12 | 1 | 8 | 120 | Advanced Flight | None |
| [Trireme](#trireme) | Sea | 1 | 0 | 3 | 40 | Map Making | Navigation |
| [Sail](#transports-and-the-carrier) | Sea | 1 | 1 | 3 | 40 | Navigation | Magnetism |
| [Frigate](#transports-and-the-carrier) | Sea | 2 | 2 | 3 | 40 | Magnetism | Industrialization |
| Ironclad | Sea | 4 | 4 | 4 | 60 | Steam Engine | Combustion |
| Cruiser | Sea | 6 | 6 | 6 | 80 | Combustion | None |
| Battleship | Sea | 18 | 12 | 4 | 160 | Steel | None |
| [Submarine](#submarine) | Sea | 8 | 2 | 3 | 50 | Mass Production | None |
| [Carrier](#transports-and-the-carrier) | Sea | 1 | 12 | 5 | 160 | Advanced Flight | None |
| [Transport](#transports-and-the-carrier) | Sea | 0 | 3 | 4 | 50 | Industrialization | None |
| [Nuclear](#nuclear) | Air | 99 | 0 | 16 | 160 | Rocketry | None |
| [Diplomat](#diplomat) | Land | 0 | 0 | 2 | 30 | Writing | None |
| [Caravan](#caravan) | Land | 0 | 1 | 1 | 50 | Trade | None |

## Building units

- Sea units (Trireme, Sail, Frigate, Ironclad, Cruiser, Battleship, Submarine, Carrier, Transport) can only be built in a coastal city. For the human player's cities, a city is coastal when an ocean tile lies next to it at the time it is founded. Computer cities must pass an extra test.
- Land and air units can be built in any city, as long as the technology is known and the unit has not been made obsolete.
- The Nuclear unit can only be built once you know both Rocketry and Nuclear Fission and the Manhattan Project has been built by somebody. The Manhattan Project does not need to belong to you.
- A city completes a unit only when its shield stock reaches the full build cost. Each turn the city's shield surplus, after unit support has been paid (see Unit support), goes into that stock.

## How units move and fight in general

- Each unit has a number of moves per turn. A move can be spent in thirds, so a unit can end a move with part of it left over.
- Land units can move onto land tiles and into cities. They cannot move onto ocean tiles unless they are boarding a friendly ship on that tile.
- Sea units can move onto ocean tiles and into their own cities. They cannot move onto any other land tile.
- Air units fly over any tile. They cannot enter a city that belongs to another civilisation.
- Only land units can take a city. Air and sea units cannot occupy one. The Nuclear unit is the exception, because it is destroyed when it enters a foreign city and causes a blast there (see Nuclear).
- An attack uses one full move. If a unit has less than a full move left, the human player is asked whether to attack at reduced strength, and is told how many thirds of a move are left. A computer-controlled unit needs at least two thirds of a move to attack.
- When a computer player controls a unit with an attack value of zero, that unit cannot attack. The Diplomat can never attack.

## Settlers

- Settlers cost 40 shields and have no technology requirement. They have an attack of 0 and a defence of 1.
- When a Settlers is completed, the city that built it loses one citizen. At Chieftain, a city of size 1 cannot complete a Settlers and waits until it has grown. At other levels the following applies. If that city has only one citizen and its owner has other cities, the city disappears and the Settlers appears on its tile. If the owner has no other city, the city keeps its one citizen and the Settlers still appears.
- Settlers eat food from their home city: one food a turn under Anarchy and Despotism, and two food a turn under any other government.
- Settlers can found a city on any land tile that is not in the first two or last two rows of the map. They cannot found a city on ocean.
- Settlers standing on a city tile with fewer than ten citizens can add one citizen to that city. The Settlers is used up.
- Settlers can irrigate, mine, build roads, build fortresses and clean up pollution. Each task takes a number of turns, counted up in a stored number which resets when the task finishes.
  - Irrigation takes the number of turns given for the terrain.
  - Mining takes the number of turns given for the terrain. No extra turns are needed when mining changes the terrain type.
  - A road takes twice the terrain's movement cost. Upgrading an existing road to a railroad takes four times the terrain's movement cost.
  - A railroad needs the Railroad advance.
  - A road on a River tile needs Bridge Building.
  - A fortress needs Construction, and cannot be built on a city tile or on a tile that already has one.
  - Cleaning up pollution takes four turns.
- Settlers count as a unit for unit support, so they cost shields as well as food (see Unit support).

### Extension: City Engineer

::: info Extension
A human player can delegate a Settlers unit to its home city by selecting **City Engineer** (or **Cancel Engineer**) in the **Orders** menu or by pressing `e`.

- **Growth-focused jobs:** an assigned engineer scores legal, safe jobs within its home city's 21-tile workable radius — cleaning pollution, irrigating, mining, and building roads or railroads — weighted by the city's food state (growth-capped at size 10 without an Aqueduct, normal, food-limited, or starving). Filler roads on unused tiles that add no yield are not built, and engineers avoid tiles already claimed by another City Engineer.
- **Terrain conversion:** when a city is food-limited and below its size cap, engineers convert terrain automatically (for example Forest to Plains, then irrigate) when the food gained outweighs the shields lost.
- **Canals:** if a food-limited city has no irrigable tile beside water, the engineer searches for the nearest sea, river, or already-irrigated tile within 10 squares and digs a chain of irrigated squares (at most 8 long) toward the city's farmland, one square at a time. Each finished square makes its neighbours legal for irrigation. Chains never cross foreign land, Forest, Swamp, Jungle, or squares in reach of an enemy, and are dug only when the food payoff justifies the work.
- **City links:** engineers connect nearby friendly cities up to 8 squares apart with roads over explored safe land, upgrading links to railroads once Railroad is discovered.
- **Safety and wartime evasion:** during wartime (or against Barbarians), if a visible enemy capable of attacking land can strike a tile this turn (accounting for movement allowance, roads, coastal warships, and aircraft, while ignoring peaceful civilisations, Submarines, and unarmed units), the engineer cancels active field work and either hides in the nearest reachable friendly city (sprinting along connected roads or railroads when possible) or retreats away from the attacker onto safer ground. A strong defender-role unit on the same tile lets the engineer keep working against weaker attackers. An enemy that has not moved for 3 turns (camping), or belongs to a nation you have never met (never Barbarians), blocks only its own tile and the 8 adjacent tiles; camping records are not saved across reloads.
- **Helper cities and reserve:** when no worthwhile safe work remains at home, the engineer temporarily helps the nearest own city within 8 squares that has work, returning home when its own city has work again. If no city has work (or work is blocked), it shelters in its home city (or another friendly city if the way home is blocked) and waits in sentry reserve — remaining automated even if nearby enemies wake its sentry status. The Info page of the city screen shows why an engineer stands idle (`threat-blocked`, `no water reachable`, `low value`, or `all work done`).
- Giving any manual order or activating the unit directly on the map or in the City Screen immediately cancels City Engineer automation and returns control to the player.
:::

## Diplomat

- The Diplomat costs 30 shields and needs Writing. It has no attack and cannot attack.
- When a Diplomat enters a city belonging to another civilisation, a menu of six actions opens: establish an embassy, look at the city, steal a technology, carry out industrial sabotage, incite a revolt, and meet the ruler. Only your own Diplomats get this menu; a computer Diplomat tries to steal a technology, and sabotages if it cannot. Some of these actions use up the Diplomat.
- A Diplomat can incite a city to revolt for a price. See [Diplomacy](/civilisation/diplomacy) for the formula.
- A Diplomat that moves onto a lone unit outside a city can bribe it. The price is the unit owner's treasury, plus 750, divided by the distance from the unit to the owner's capital (the city with the Palace, counting at most 16), plus two, and then multiplied by the unit's stored build cost (the table figure, not the shield figure). Units other than Settlers have the price halved. If the bribing civilisation is the human player, the player is offered the price and may pay it. A computer bribing civilisation can only buy the unit if it has at least twice the price in its treasury. A unit that is bought changes sides.
- A Diplomat does not count toward unit support.

## Caravan

- The Caravan costs 50 shields and needs Trade. It has no attack.
- A Caravan that enters a city belonging to another civilisation sets up a trade route automatically. There is no choice. The Caravan is used up and its owner receives the route revenue as both gold and research. A Caravan cannot go ashore into a foreign city straight from a ship at sea.
- A Caravan that enters one of its owner's cities may be offered a choice of Keep moving, Establish trade route, or Help build wonder. The last option only appears when the city is building a wonder, and if that city is less than ten tiles from the Caravan's home city, establishing a trade route is then unavailable. The choice is skipped when the city is the owner's own, is not building a wonder, is less than ten tiles from the Caravan's home city, and is on the same landmass as the home city.
- Help build wonder adds the Caravan's full build cost in shields to the city's stock, and the Caravan is used up.
- Trade route revenue is the distance between the destination city and the Caravan's home city, plus ten, times the two cities' combined trade, divided by 24. Then:
  - it is halved if the destination is on the same landmass as the home city. because of a bug the game looks up the home city's landmass at the wrong place, so this can go wrong;
  - it is halved again if the destination belongs to the Caravan's owner;
  - it is reduced by one third if the destination's owner knows Railroad;
  - it is reduced by a further third if the destination's owner knows Flight.
- A trade route is recorded in one of the home city's three trade slots. A free slot counts as the weakest. A route to a city already on the list is not added again, but its revenue is still paid.
- A computer-controlled Caravan is sent at once to the city with the highest trade value that belongs to neither that computer civilisation nor the human player. The route is settled as soon as the Caravan is built.
- A Caravan does not count toward unit support.

## Transports and the Carrier

- Some ships carry land units. The number each can carry is: Trireme 2, Sail 3, Frigate 4, Transport 8.
- A land unit boards a friendly ship on an ocean tile when there is room. A boarded unit is set to sentry.
- When a ship moves, its land passengers move with it. Passengers come along if they are sentried, or if the ship leaves from an ocean tile. The number carried is limited by the ship's capacity.
- A ship that is sunk on an ocean tile takes its land passengers down with it.
- The Carrier carries air units instead of land units, up to twenty of them. Air units on its tile refuel (see Air units). A sunk Carrier takes its air units down with it.
- Units aboard a ship can be unloaded with the unload command.

## Air units: Fighter, Bomber and Nuclear

- Air units have fuel. The Fighter has fuel 1, the Bomber fuel 2 and the Nuclear unit fuel 1. The fuel figure counts the turn in progress: a new air unit has one less than its figure in reserve.
- When an air unit finishes a turn with all its moves used, it refuels to full if it is in a city or on a tile with a Carrier. Otherwise its fuel drops by one. If fuel goes below zero, the unit is lost. The turn's fuel is deducted even after refuelling, so a Fighter must end every turn in a city or on a Carrier, or it is lost at once.
- An air unit that moves into a city stops there and refuels. An air unit that moves onto a tile holding a Carrier stops there and refuels.
- An air unit given the return-to-base order flies to the nearest city or Carrier. It keeps flying there on each turn until it arrives. If no base can be found, the computer's air unit is destroyed, while the human player's simply stops.
- Only a Fighter can attack an air unit outside a city. Other units can attack an air unit only when it is sitting in a city. The test uses the top unit of the target stack.
- A Bomber cannot act again after it attacks in a turn; its moves are set to zero.

## Submarine

- The Submarine cannot attack a land tile. It can attack ships and tiles at sea.
- Like every sea unit, it cannot move onto a land tile other than a city.
- Its sight value is 3 (see Vision). It spots enemy ships two tiles away as other units do, but they do not detect it at that range.

## Trireme

- A Trireme that finishes a turn with all its moves used, and that has no land tile next to it, has about a one-in-two chance of being lost.
- This loss only applies to the human player's Triremes. The computer's Triremes are not lost in this way.

## Bomber

- The Bomber has attack 12, the same as the Artillery. City Walls do not improve the defence against an attacker with attack 12.
- It has fuel 2, so it can end one turn out of reach of a city or Carrier, and must be back by the end of the next.
- After it attacks, it cannot move again that turn.

## Nuclear

- The Nuclear unit has attack 99, moves 16 and fuel 1.
- When a Nuclear unit moves into a city that belongs to another civilisation, the unit is used up and a blast happens on that city's tile.
- A Nuclear unit is destroyed in its own blast. The exception is one that attacks a defended tile from a city with SDI Defense, which protects it.
- A blast destroys the units on the centre tile and the eight tiles around it. Units on a city tile are protected if that city has SDI Defense.
- After a blast, each city on the nine tiles loses half its population, rounded down, including a city with SDI Defense. Each tile in the blast area that is neither ocean nor a city has a two-in-three chance of gaining pollution.

## Warships and land

- Sea units can attack an adjacent land tile, including a city. Submarines are the exception: they cannot attack land tiles.
- An attacking unit that survives the battle reduces the defending city's population by one, unless the city has City Walls. This does not happen when the attacker started from an ocean tile. At the easiest difficulty level, it also does not happen to a city belonging to the human player.
- A sea or air unit cannot occupy a city. A land unit can.
- Land units cannot attack a ship at sea. They can only board one of their own.

## Vision

- Every unit reveals the tile it is on and the eight tiles around it.
- Units with a sight value of 2 or 3 also reveal the sixteen tiles of the outer ring of the five-by-five square around them. This applies to the human player's map. Fighters and Bombers have sight 2. Cruisers, Battleships, Submarines and Carriers have sight 3.
- A sea unit with this extended sight only reveals the ocean tiles in that outer ring.
- Extended sight also makes contact with enemy units in the outer ring. Submarines can spot other ships this way but cannot be spotted by it.

## Obsolescence and disbanding

- Once you know the advance that makes a unit obsolete, you cannot build that unit. Units you already have are not removed.
- Computer-controlled civilisations disband their obsolete units from time to time. They do not disband a unit that is the only one in its city, that is at sea, that is blocked, or that is on a landmass the computer is defending. The computer also disbands Militia once it has a Monarchy or better government, or when it is planning transport from that landmass.

## Unit support

### Which city pays

Most units have a home city. A unit's home is set when it is built: it is the city nearest to where it appears. A unit that appears where the nearest city is not its owner's, such as a starting Settlers, has no home city and costs no support. A unit's home changes when you give it the Home command while it stands in a city. A computer-controlled unit that fortifies inside a city takes that city as its home.

The home city pays for the unit. Units cost no gold upkeep: gold is spent only on buildings, purchases and bribes. Support is paid in shields and, for Settlers, in food.

### What it costs under each government

Governments are numbered Anarchy (0), Despotism (1), Monarchy (2), Communist (3), Republic (4) and Democratic (5). The support rules apply to every unit except Diplomats and Caravans.

| Government | Units homed in a city | Settlers | Units abroad (unhappiness) |
|---|---|---|---|
| Anarchy or Despotism | Only units beyond the city's population cost one shield each. The city's two garrison slots count first. | One food, and a shield only if beyond the population | No effect |
| Monarchy or Communist | Every homed unit costs one shield (see the note below) | Two food and one shield | No effect |
| Republic | Every homed unit costs one shield | Two food and one shield | Each unit abroad with an attack adds one unhappy citizen, unless you own Women's Suffrage, when it adds none |
| Democratic | Every homed unit costs one shield | Two food and one shield | Each unit abroad with an attack adds two unhappy citizens, unless you own Women's Suffrage, when it adds one |

- A unit is "abroad" if it is not standing on its home city's tile, or if it is an air unit. Only units with an attack value above zero cause unhappiness abroad. That means Settlers and Transports do not.
- Note: an original quirk lets up to two units held in the city's garrison be supported free, up to the city's size, under every government.
- The shield cost is taken from the city's shield output before the rest goes into production.
- The rule that every unit costs under the later governments applies in the game as shipped.

### When support is short

If a city's shield output is smaller than its support, the farthest home unit is disbanded and the count is taken again. The human player is told when this happens. Under Republic or Democratic government, the computer also disbands distant land units, other than Settlers, from cities in disorder from time to time.

### Police and unrest

- Under Anarchy, Despotism, Monarchy and Communist, each military unit with an attack value above zero in a city cancels one unhappy citizen, up to three. The city's garrison slots count the same way.
- Under Republic and Democratic, units in the city do not police it.

## Computer civilisations and the difficulty level

The difficulty level chosen at the start sets how much more or less the computer pays for what it builds. It also changes the food that computer cities need to grow.

- The levels, from easiest to hardest, are Chieftain, Warlord, Prince, King and Emperor.
- The human player pays the stated costs.
- A computer city's cost factor is 16 minus twice the level number, in tenths of the stated cost. That gives 16 at Chieftain, 14 at Warlord, 12 at Prince, 10 at King and 8 at Emperor. So at Chieftain a computer pays 1.6 times the stated cost, and at Emperor it pays 0.8 times.
- If the human player ranks first on the game's rating table, the level is Prince or higher, and the year is zero or later, the computer's factor is reduced by two more tenths. That makes Prince 10, King 8 and Emperor 6.
