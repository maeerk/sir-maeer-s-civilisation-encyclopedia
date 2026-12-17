# Terrain

This article covers the twelve basic terrain types: what each produces, how far a unit moves across it, how well a defender is protected on it, and what work can change it. Special resources, which sit on top of these terrains, are covered in the [resources article](/world/resources).

<Plates set="terrain" />

## Terrain types

Each square of the map has one terrain type. The table gives the base output of an unimproved square with no special resource and no government effect.

| Terrain | Movement cost (MP) | Defence bonus | Food | Shields | Trade |
|---|---|---|---|---|---|
| Desert | 1 | +0% | 0 | 1 | 0 |
| Plains | 1 | +0% | 1 | 1 | 0 |
| Grassland | 1 | +0% | 2 | 1 | 0 |
| Forest | 2 | +50% | 1 | 2 | 0 |
| Hills | 2 | +100% | 1 | 0 | 0 |
| Mountains | 3 | +200% | 0 | 1 | 0 |
| Tundra | 1 | +0% | 1 | 0 | 0 |
| Arctic | 2 | +0% | 0 | 0 | 0 |
| Swamp | 2 | +50% | 1 | 0 | 0 |
| Jungle | 2 | +50% | 1 | 0 | 0 |
| Ocean | 1 | +0% | 1 | 0 | 2 |
| River | 1 | +50% | 2 | 1 | 1 |

Notes:

- Grassland and River shields are not always produced. See "Grassland and river shields" below.

## Rivers

River is a terrain type in its own right, not a feature laid over another terrain. A River square has a movement cost of 1, a defence bonus of +50%, and produces two food, one shield and one trade. It cannot be mined and cannot be turned into another terrain. It can be irrigated for an extra food, like Desert, Plains, Grassland and Hills.

- A River square counts as water for irrigating the squares around it, so it is the easiest source of water.
- Roads and railroads on River squares need the Bridge Building tech. Railroads also need the RailRoad tech (see Roads and railroads).

## Movement

- For land units, a step where either the square being left or the square entered has no road costs the entered square's terrain movement cost in full movement points (MP). Sea and air units pay 1 MP a step. A unit with exactly one movement point left always makes the step. Otherwise a random roll decides: if the roll is larger than the moves left, the step fails and the unit's moves drop to zero.
- Moving from one road square onto another road square costs only a third of a movement point.
- If the square being left also has a railroad, and the unit is yours and has no goto order, the move costs nothing. Computer units never get this.

## Defence

The terrain bonus multiplies the defending unit's own defence strength. Three further factors apply on top of it:

- A fortified unit defends at 1.5 times the normal strength.
- A fortress square gives the defender twice the normal strength, whether or not the unit is fortified.
- A city with City Walls gives the defender three times the normal strength against most attackers.

Air units get no terrain bonus, and neither do sea units, except inside a city with City Walls.

## Output and how it is modified

A square's food, shields and trade are worked out in this order:

1. Start from the terrain's base output, or from the special resource's output if the square has one (see the [resources article](/world/resources)).
2. Add the bonus from an irrigation, mine or road built on the square. Ocean squares get none of these.
3. Grassland and River squares lose their shield on some squares (see below).
4. A city that holds the Colossus gets one extra trade on each of its squares that already produce trade, as long as no civilisation has learned Electricity.
5. A railroad adds half of the output, rounded down, to food, shields and trade alike.
6. Under Anarchy or Despotism, a square producing more than two of one output loses one of that output, unless the city is celebrating.
7. Under Republic or Democracy, a square that produces some trade gets one extra trade. A city that is celebrating also gets this under Monarchy or Communism.
8. A polluted square has each output halved, rounding up.

No output can fall below zero.

### Celebration

A city celebrates when no citizens are unhappy, it has more than two citizens, at least half of its citizens are happy, and the government is not Anarchy. A celebrating city ignores the Anarchy and Despotism penalty in step 6 and gets the Monarchy and Communism trade bonus in step 7.

### Grassland and river shields

A Grassland or River square produces its normal shield only on some squares of the map. Count the square's column and row numbers together and take the remainder after dividing by four. If the remainder is 0 or 3, the square keeps its shield. If it is 1 or 2, the shield is lost. Half of all Grassland and River squares lose the shield in this way. The pattern is fixed to map positions, so the same squares always lose it.

## Improving land

Settlers do all the land work. Other units cannot irrigate, mine, build roads or clear pollution. Each job is done square by square and takes a number of turns, one turn at a time.

### Irrigation and mining

Each terrain has its own result for each job.

| Terrain | Irrigation result | Irrigation turns | Mining result | Mining turns |
|---|---|---|---|---|
| Desert | +1 food | 5 | +1 shield | 5 |
| Plains | +1 food | 5 | Turns into Forest | 15 |
| Grassland | +1 food | 5 | Turns into Forest | 10 |
| Forest | Turns into Plains | 5 | None | None |
| Hills | +1 food | 10 | +3 shields | 10 |
| Mountains | None | None | +1 shield | 10 |
| Tundra | None | None | None | None |
| Arctic | None | None | None | None |
| Swamp | Turns into Grassland | 15 | Turns into Forest | 15 |
| Jungle | Turns into Grassland | 15 | Turns into Forest | 15 |
| Ocean | None | None | None | None |
| River | +1 food | 5 | None | None |

Notes:

- A square that is already irrigated cannot be irrigated again, and a square that is already mined cannot be mined again.
- Irrigation that gives a bonus (Desert, Plains, Grassland, Hills and River) needs water. A River square has water itself. Otherwise one of the squares directly north, south, east or west must be River, Ocean or already irrigated (squares with a city do not count). Irrigation that changes the terrain (Forest, Swamp and Jungle) needs no water.
- Mining that changes the terrain also takes at least five turns. Every listed value is already above five.
- Changing terrain by irrigation or mining removes any earlier irrigation or mine on the square.

### Roads and railroads

- A road is built on a square with no road, and takes twice the terrain's movement cost in turns. Desert, Plains, Grassland, Tundra and River take 2 turns; Forest, Hills, Arctic, Swamp and Jungle take 4; Mountains take 6.
- A railroad is built on a square that already has a road, and takes four times the movement cost in turns. Desert, Plains, Grassland, Tundra and River take 4 turns; Forest, Hills, Arctic, Swamp and Jungle take 8; Mountains take 12.
- Roads on River squares need the Bridge Building tech. Railroads on River squares need it too.
- Railroads need the RailRoad tech. They cannot be built on a square with a city, and a square that already has a railroad cannot be upgraded again.
- A road adds one trade on Desert, Plains and Grassland squares, whether or not the square already produces trade. This applies to the special-resource versions too.

### Fortresses

A fortress needs the Construction tech and a square with no city and no existing fortress. It is meant to take the terrain's movement cost plus four turns, but because of a bug the movement cost used may be that of another square the game looked at earlier. A fortress doubles the defence of a unit on it (see Defence).

### Clearing pollution

A square with pollution can be cleaned by Settlers in four turns.

### Changing terrain

Clearing a Forest with irrigation turns it into Plains. Swamps and Jungles can be drained into Grassland. Plains and Grassland can be turned into Forest by mining. The effects of these changes follow the new terrain's numbers from the table above.

## Pollution

A city can produce pollution on a square in its work area. Each pollution roll picks one outer square, skipping ocean squares, squares with a city, and squares that are already polluted. A polluted square has all three outputs halved, rounding up. Pollution also counts against the player's ratings and feeds into global warming (see Exploration).

## Government

Government changes what a square yields in two places (see steps 6 and 7 above).

- Anarchy and Despotism: any output above two on a square is reduced by one, unless the city is celebrating.
- Monarchy and Communism: no yield penalty, but a celebrating city gets one extra trade on squares that produce trade.
- Republic and Democracy: one extra trade on each square that produces trade.
