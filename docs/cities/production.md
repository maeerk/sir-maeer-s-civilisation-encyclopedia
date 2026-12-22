# Cities: production, buying, trade and pollution

This article covers how a city turns its worked squares into shields, what it can build, how you buy and change production, how trade is split into tax, luxury and science, how corruption works, how caravans set up trade routes, and how cities pollute. Building costs and effects are in the [buildings article](/cities/buildings). Terrain yields are covered in the [terrain article](/world/terrain).

## On this page

- [Shields](#shields) &middot; [Building things](#building-things)
- **Extensions:** [Extension: Wealth and Research](#extension-wealth-and-research) &middot; [Extension: Production Overflow](#extension-production-overflow) &middot; [Extension: City Governor](#extension-city-governor)
- [Trade and its split](#trade-and-its-split) &middot; [Pollution](#pollution)

## Shields

Each turn a city's shield output is:

1. the shields from every square it works (the [terrain article](/world/terrain) gives the base figures), plus
2. the factory and power bonuses below, minus
3. the shields needed to support its military units (see below).

- **Factory** adds 50 per cent to the city's shield output.
- **Manufacturing Plant** adds 100 per cent. It replaces the Factory bonus rather than adding to it.
- **Power Plant** adds 50 per cent, but only in a city that has a Factory or Manufacturing Plant. A Factory with a Power Plant therefore gives 100 per cent. A Manufacturing Plant with a Power Plant gives 150 per cent.
- **Hoover Dam** gives every city of its owner in the same region the power bonus and halves the part of the pollution figure that comes from shields. The power bonus still needs a Factory or Manufacturing Plant in the city.
- **Some squares give no shields.** Certain grassland and river squares produce no shields, depending on their position on the map.
- **Disorder** removes all shield output for the turn (see the [growth article](/cities/growth)).

### Shield upkeep for units

- Each unit homed in the city costs one shield a turn, except Diplomats and Caravans, which cost nothing. Settlers count as well.
- Under **Anarchy** and **Despotism**, a city supports as many homed units as its size, free of charge, and only the extra units cost a shield each.
- Under **Monarchy** and later governments, every homed unit costs a shield, given the default game option. An original quirk lets up to two units held in the garrison of one of your cities be supported free, up to the city's size.
- If the city cannot pay, its furthest-away unit is disbanded and you are told the unit was not supported.

### Stock and completion

- Each turn the net shield output is added to the city's **shield stock**. An item is completed when the stock reaches its cost.
- Costs in this game are stored in tens of shields. Stored cost × 10 gives the shields needed. Every cost quoted in these articles is already multiplied out.
- Computer-controlled cities have their costs scaled by **16 − 2 × difficulty level**, divided by 10. At difficulty levels 0 to 4 this makes their costs 1.6, 1.4, 1.2, 1.0 or 0.8 times yours. From 1 AD, while you are ranked first at Prince or above, the figure drops by a further 2.

## What a city can build

### Units

A unit can be chosen if you know its technology and have not learned the technology that makes it obsolete. Ships can be built only in coastal cities. The full list, with costs, is on the [Units](/armies/units) page.

Nuclear units also need Nuclear Fission as well as Rocketry, and the Manhattan Project to have been completed by anyone in the world.

### Improvements and wonders

- Each building in the [buildings article](/cities/buildings) can be chosen if its technology is known and it is not already in the city. Some buildings have extra requirements, such as a Library before a University. These requirements are listed in the [buildings article](/cities/buildings).
- A **wonder** can be chosen once the owner knows its technology and nobody in the world has finished it yet. A wonder marked with an asterisk in the list is already obsolete, but you can still build it.
- **Spaceship parts** can be chosen only after the Apollo Program has been completed by anybody in the world.

## Changing production

- Pressing CHANGE lets you pick a new item. The shield stock is kept. There is no penalty for changing category, so a unit can become a building with all the stock intact.
- Pressing AUTO hands production to the game's own choice. The game then picks a new item whenever the stock is empty or the chosen building can no longer be built.

### What happens to surplus shields

- **Your cities.** When a unit or an improvement is completed, the stock is set to zero, so any surplus is lost. A city that has finished a building keeps it as its production and its shields pile up until you change production.
- **Computer-controlled cities.** They keep surplus stock after completing a unit or an ordinary building. They lose it after completing a wonder.
- A wonder is held by the city that completed it. Its effects belong to whoever owns that city, so they pass to a new owner if the city changes hands.

## Buying

### Your cities

| Item | Price |
|---|---|
| Improvement | 2 gold per missing shield |
| Wonder or spaceship part | 4 gold per missing shield |
| Unit | (missing shields squared ÷ 20) + 2 × missing shields, missing shields capped at 999 |

- If the stock is empty, the price is doubled.
- A purchase sets the stock to the full cost. You can buy only when your treasury covers the price.
- Units cannot be bought while the city is in disorder. The purchase screen says so. Buildings can be bought in disorder.

### Selling

- You can sell any building for gold equal to its shield cost.
- A city may sell only one building per turn.

### Extension: Wealth and Research

::: info Extension
A human city can choose **Wealth** (once Currency is known) or **Research** (once Writing is known) instead of building a unit or improvement.

- Net shield output (after Factory, Manufacturing Plant, Power Plant and Hoover Dam bonuses) is converted 1:1 into treasury gold (**Wealth**) or research (**Research**), bypassing trade corruption and tax/science/luxury multipliers.
- Stored shields already in the production box are preserved for the city's next build, and rush-buying or Caravan wonder help are disabled while a process is active.
- Civil disorder suppresses conversion, and Anarchy zeroes output while still forfeiting shield storage. The production menu shows `+0` for both while the city is in disorder or the nation is in Anarchy.
:::

### Extension: Production Overflow

::: info Extension
When a city completes a unit, building or wonder, any shields produced beyond its cost carry over into the city's next build instead of being lost. Buying an order that already holds more shields than it needs also keeps the surplus.
:::

### Extension: City Governor

::: info Extension
Press **Shift-A** in the city screen, or right-click **CHANGE** (which then reads **AUTO**), to let the governor choose production for a human city. Click it again to take over manually. The Info page of the city screen shows why the governor picked its current item.

Items are reviewed every turn after the city's trade, corruption, science and mood are worked out, using that city's own figures. An item already under way is replaced **only** by an emergency (defence or unrest); stored shields move to the new item. Priorities, in order:

1. **Emergency defence:** an undefended city, or one whose garrison strength (summed defence of defender-role land units, ×1.5 behind City Walls) is below the visible enemy attack strength within 4 squares, builds defenders (up to 6, scored by defence per shield; Catapults and Knights do not count as defenders) or City Walls. If a full garrison of 6 is still outmatched, it builds City Walls. Reasons show the numbers, such as `Phalanx: defence 0/4`.
2. **Order and unrest:** if the city is in disorder, or is growing and its next citizen would tip it into disorder, it builds a cure — up to 3 armed units for martial law under governments below Republic when no building can be added, or a happiness building (Temple, Colosseum, Cathedral or Marketplace).
3. **Wartime mobilisation:** when at war (in contact without peace), a city builds Barracks and keeps up to `1 + size ÷ 4` attackers (role-1 land units; never Militia or Phalanx; uncapped under the War policy), then moves on to growth and trade.
4. **Growth, engineers and economy:** Aqueduct from size 9 (one before the cap of 10), Settlers for a quiet city of size 3 or more with food surplus of at least 2, land work, and no Settlers of its own (adopted by the [City Engineer](/armies/units#extension-city-engineer) at the next turn start), and economy/industrial buildings (Marketplace, Library, Courthouse, Bank, University, Factory, Mfg. Plant, Hydro Plant) only when expected output exceeds upkeep.
5. **Fallback when nothing useful remains:** **Wealth** while the treasury is below `20 + 30 × cities` (configurable via `governor.treasury_base` and `governor.treasury_per_city`), or **Research** above it (whichever is unlocked). Both are reconsidered every turn even with shields stored. Before Wealth and Research are unlocked, idle cities build two defenders, a Temple, City Walls, upkeep-free defenders, the cheapest unclaimed Wonder that no other own city is building, and finally defenders up to 6.

The governor never plans ships, aircraft, Caravans, or Diplomats. Computer-controlled cities do not use this governor.
:::

### Computer-controlled cities

- Computer cities can buy shields from their treasury at 2 gold per shield, in amounts that depend on the situation: for example when the city is building a unit for a priority area, or when the civilisation is rich.

### Caravans and wonders

- A Caravan can be used to help build a wonder in one of your own cities. It adds 50 shields to the stock and the Caravan is used up.

## Trade and its split

### Where trade comes from

- Each worked square's trade, from the [terrain article](/world/terrain).
- A road on desert, plains or grassland adds one trade.
- **Colossus** adds one trade to each worked square in its city that already produces trade, while it is not obsolete.
- **Republic and Democracy** add one trade to each worked square that already produces trade. Monarchy and Communism get this bonus only in a celebrating city.
- Trade routes (see below) add to the total.
- Specialists add 2 each, as set out in the [growth article](/cities/growth).
- Anarchy and Despotism lose one point from any yield above 2 (except in celebrating cities). This includes trade.
- A polluted square's output is halved, rounding up.

### Corruption (waste by distance)

Corruption is taken off the gross trade before the split. The amount is:

**trade × distance × 3 ÷ (government number × 20 + 80)**

- **Distance** is the number of squares to your nearest Palace. In the Palace city the distance is zero. If you have no Palace, the distance is taken as 32. Under Communism every city's distance is taken as 10.
- **Courthouse** halves the corruption.
- **Democracy** removes corruption altogether.
- The divisors are 80 under Anarchy, 100 under Despotism, 120 under Monarchy, 140 under Communism, 160 under the Republic and 180 under Democracy (where the amount is zero anyway).
- Corruption is worked out on the gross trade that includes trade-route income.

### Splitting the rest

- Your tax rate and science rate are chosen by you, in tenths of the net trade. Luxury is whatever is left: ten tenths minus tax and science. A new game starts at 5 tenths tax and 5 tenths science, with no luxury.
- **Luxury** = net trade × luxury rate ÷ 10, rounded.
- **Tax** = net trade × tax rate ÷ 10, rounded, limited by what is left after luxury.
- **Science** = what is left after luxury, tax and corruption.
- Specialists add their 2 points afterwards (taxmen to tax, scientists to science, entertainers to luxury).

### Buildings that change the split

| Building | Effect |
|---|---|
| Marketplace | Adds 50 per cent to luxury and to tax in its city. |
| Bank | Adds a further 50 per cent to luxury and to tax, applied after the Marketplace. |
| Library | Adds 50 per cent of the base science. |
| University | Adds 50 per cent of the base science. |
| Isaac Newton's College | Each Library and University in the owner's cities adds a further third of the base science. |
| Copernicus' Observatory | Doubles the science of its own city. |
| SETI Program | Adds half of each city's final science to research, in every city of its owner. |

- Tax is collected into the treasury each turn from every city that is not in disorder and is not under Anarchy.
- Science and luxury are still counted in disorder.

### Trade routes

- A city can have up to three trade routes.
- A Caravan that enters a city can establish a route there. If that city is yours and is building a wonder, the Caravan can instead add 50 shields to it. A second Caravan to a partner the city already trades with still earns the one-time payment and is used up, but adds no new route. One of your own cities closer than ten tiles to the Caravan's home city may not be open to a route.
- **Revenue.** Establishing a route pays both gold and research equal to the amount:

  (distance + 10) × (trade of city one + trade of city two) ÷ 24

  - It is halved if the two cities are in the same region. (Because of a bug the game looks up the home city's region at the wrong place, so this can go wrong.)
  - It is halved again if the destination belongs to the same civilisation as the Caravan.
  - It is cut by a third if the destination's owner knows Railroad, and by another third if that owner knows Flight.
- **Ongoing trade.** Each turn a route adds to the home city's trade:
  - from a city of another civilisation: (partner's trade + the running trade total + 4) ÷ 8
  - from a city of the same civilisation: the same sum ÷ 16.
- Routes are cleared when either city is destroyed.

## Pollution

Pollution is generated in your cities only.

- **Pollution figure.** Each turn: shields ÷ divisor − 20, plus size × (number of smog advances known) ÷ 4.
  - The smog advances are Industrialization, Automobile, Mass Production and Plastics.
  - The population term is removed in a city that has Mass Transit.
- **Divisor.** It is 1 by default, 2 with a Hydro Plant or Nuclear Plant, and 2 in cities covered by Hoover Dam. A Recycling Center sets it to 3, and that takes precedence over the other values.
- **Chance.** The chance of a pollution event rises with the pollution figure. At Warlord and above it also rises, slightly, as you learn more technologies and as the difficulty level rises. When an event happens, one random square among the 20 around the city becomes polluted, unless it is ocean, holds a city or is already polluted.
- **Effect.** A polluted square produces half its output, rounded up.
- **Meltdown.** If a city with a Nuclear Plant is in disorder, the plant has a one-in-three chance each turn of melting down, unless you know Fusion Power. The plant is then destroyed, fallout is left, and the city and any other city next to it lose half their people. This applies only to your own cities.
