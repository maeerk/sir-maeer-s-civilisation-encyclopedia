# Cities: founding, growth, food and happiness

This article covers how a city comes into being, how it feeds its citizens and grows, how the people in it behave, and how disorder and celebration arise. Shields, trade and buildings are covered in the companion articles on production and buildings.

<Plates set="cities" />

## On this page

- [Founding a city](#founding-a-city) &middot; [The squares a city works](#the-squares-a-city-works) ([Extension: City Borders](#extension-city-borders))
- [Food](#food) &middot; [Happiness](#happiness) ([Extension: Civil Disorder Doctor](#extension-civil-disorder-doctor)) &middot; [Celebration](#celebration) &middot; [Specialists](#specialists) &middot; [Size changes from Settlers](#size-changes-from-settlers) &middot; [Government effects on cities](#government-effects-on-cities)

## Founding a city

- **By Settlers.** Settlers can found a new city on a land square. They cannot found one on ocean, and they cannot found one in the top two or bottom two rows of the map. A new city starts at size 1.
- **By joining.** If Settlers standing in one of your cities are given the Build City order, they add one citizen to it and disappear, provided the city is smaller than size 10. A city of size 10 cannot take them.
- **By huts.** Some results of entering an advanced-tribe hut found a new city of size 1 on the spot.
- **First city.** The first city a civilisation founds receives a Palace automatically. Later Palaces must be built (see the [buildings article](/cities/buildings)).
- **Starting production.** A city you found is first set to build Militia. If the owner knows Gunpowder it begins with Musketeers instead, and if it knows Conscription it begins with Riflemen. You can change this at once. Computer cities choose their own project.
- **Coastal and river sites.** A city with ocean in one of its eight surrounding squares is marked as coastal and can build ships. A city with river or mountain squares next to it can later build a Hydro Plant. Computer cities must pass an extra test of the surrounding sea.
- **Land claimed.** A new city claims its 21-square core straight away. It also claims any squares in the wider 45-square area that nobody else owns.

## The squares a city works

- A city's core is 21 squares: its own centre plus 20 others, in a 5 by 5 block with the four corners left out.
- The centre square is always worked and is never taken from a citizen. It also acts as an extra free worker, so a city of size *n* has *n* + 1 workers in total, and each one works a square or becomes a specialist.
- A square cannot be worked if another civilisation's unit is standing on it, if it is hidden from you, or if a neighbouring city is already working it. Neighbouring city centres also block their squares.
- **Your own assignments** stay as you set them while they remain possible. Squares that can no longer be worked are cleared, and the game may reassign workers after the city loses population. Computer-controlled cities reconsider their assignments on a staggered four-turn cycle, unless they are in disorder or a human unit is near.
- **Automatic choices.** When the game chooses for you, it first takes the squares with the most food until the city's food meets its needs. Cities below size 3 always keep looking for food. After that it fills the remaining workers with the squares that give the best mix of food, shields and trade, scoring scarce resources more heavily.

## Food

- Each citizen eats **2 food** per turn.
- Each Settlers unit homed in the city eats **1 food** under Anarchy or Despotism, and **2 food** under any later government.
- Food produced minus food eaten is added to the city's **food box** each turn. The food box is also the store that feeds famine, growth and the granary.

### Growth

- For your own cities, a city grows by one when its food box reaches **10 × (size + 1)**. The food box grows a city at most once a turn, although a celebration can add a second citizen. A size 1 city needs 20 food, a size 2 city needs 30 food, and so on.
- Computer-controlled cities use the same rule with a multiplier of **16 − 2 × difficulty level** in place of 10. At difficulty levels 0 to 4 this gives 16, 14, 12, 10 or 8. A higher level therefore makes the computer's food boxes and production costs smaller. In addition, from calendar year 0 onwards the multiplier is reduced by a further 2 when the difficulty level is above 1 and your nation rating is at its top value of 7.
- After growth the food box is reset to zero, unless the city has a **Granary**. With a Granary, the box is set to **5 × (new size) + 5**.
- **Size cap.** Without an **Aqueduct**, a city cannot grow beyond size 10. The growth is refused and you are told that the city needs an Aqueduct. This cap applies while the game option that enables it is on, which is the default.

### Famine

- If the food box is negative when the turn begins, the city is short of food.
- If one of the city's Settlers is at home, that Settlers unit is lost. Otherwise the city loses one citizen. If that takes it to size 0, the city is destroyed.
- In either case the food box is reset to zero.

### Random disasters

After turn 50, the game makes random draws each turn. The number of draws varies. A draw can strike a city only if the city picked belongs to a civilisation with more than one city and the city is at least size 5. Once a city is picked, a roll of one of ten equally likely outcomes applies. The terrain tests look at the city centre and its eight surrounding squares.

| Roll | Condition | Effect |
|---|---|---|
| 0 | Hills nearby | A random building (never the Palace) is destroyed. |
| 1 | Owner does not know Medicine, city has no Aqueduct, owner knows Construction | The city loses a quarter of its citizens (rounded down). |
| 2 | River nearby, no City Walls, owner knows Masonry | The city loses a quarter of its citizens, if above size 1. |
| 3 | Mountains nearby, no Temple, owner knows Ceremonial Burial | The city loses a third of its citizens, if above size 1. |
| 4 | No Granary, owner knows Pottery | Food box set to zero and a third of the citizens lost. |
| 5 | No Aqueduct, owner knows Construction | A random building (never the Palace) is lost. |
| 6 | Ocean nearby, no Barracks | Food box and shield stock both set to zero. |
| 7, 8 or 9 | Always (30 per cent of draws) | Unrest. See below. |

- **Unrest.** The city's happiness is recalculated. If unhappy citizens outnumber happy ones, the food box and shield stock are reset and the city demands the first it lacks of a Temple, Courthouse, Marketplace or Cathedral (the last only once you know Religion), and otherwise lower taxes. If the city has no Palace, its owner has more than three cities, the game looks at other cities, rating each by its surplus of happy over unhappy citizens and by how close it is. If the best rated is high enough and belongs to another civilisation, the city changes hands. Only some of the other cities are considered.

## Happiness

<Plates set="citizens" />

Every citizen is one of four things: happy, content, unhappy or a specialist. Specialists are taken out of the happy and unhappy pool first. The remaining citizens are content.

### Base unhappiness

- **Your cities.** The base number of unhappy citizens equals the city's size, plus a steps term, plus the difficulty level, minus 6.
  - The steps term depends on how many cities you have compared with a limit. The limit is **(government number ÷ 2, rounded down, plus 2) × (7 − difficulty level)**. Which cities get each extra step depends on their place in the game's list of cities. A new city can take the place of a destroyed one, so this is not always the order of founding. This makes the empire-size penalty fall on some cities before others.
  - With few cities the steps term is zero.
- **Computer-controlled cities.** The base is the city's size minus 3.
- The number of unhappy citizens can never exceed the city's size. Any surplus is kept as an excess and returns to the pool when room is made.

### Luxury

- Every two units of luxury turn one content citizen into a happy one.

### Reducing unhappiness

| Source | Effect |
|---|---|
| Temple | Removes 2 unhappy citizens if the owner knows Mysticism, or 1 if the owner knows only Ceremonial Burial. |
| Oracle wonder (in a city with a Temple) | Removes a further 2 if the owner knows Mysticism, or a further 1 otherwise. |
| Colosseum | Removes 3 unhappy citizens. |
| Cathedral | Removes 4 unhappy citizens, or 6 if the owner holds Michelangelo's Chapel. Works only if the owner knows Religion. |
| Hanging Gardens (wonder) | Adds one happy citizen in every city of the owner. |
| Cure for Cancer (wonder) | Adds one happy citizen in every city of the owner. |
| Shakespeare's Theatre (wonder) | Leaves no unhappy citizens in its own city. |
| J.S. Bach's Cathedral (wonder) | Removes 2 unhappy citizens in every city of the owner in the same region. |
| Martial law | Under Anarchy, Despotism, Monarchy and Communism, each military unit in the city (up to three, counting units with an attack value) removes one unhappy citizen. Two garrison slots count as well when unhappiness is present. |

### Military units abroad

- Under the **Republic** and **Democracy**, each military unit with an attack value that is either outside its home city or is an aircraft adds one unhappy citizen to its home city.
- Women's Suffrage removes this penalty under the Republic. Under Democracy it halves the penalty to one per unit.
- Without Women's Suffrage, Democracy doubles the penalty to two per unit.

### Unrest and disorder

- A city is in **disorder** when its unhappy citizens outnumber its happy ones after all the adjustments above.
- In disorder a city produces no shields and pays no tax. Its trade still counts, so luxury and science still accrue. You are told when a human city falls into disorder, and a computer city changes what it is building.
- Disorder ends as soon as happy citizens are equal to or greater than unhappy ones.
- Under **Democracy**, a city that is still in disorder on the turn after it fell into disorder causes the government to collapse into Anarchy.
- The city's citizens are only counted as happy, content or unhappy when the game option that enables happiness is on, which is the default. If it is off, cities never enter disorder.

### Extension: Civil Disorder Doctor

::: info Extension
When a human city enters civil disorder, the alert replaces the generic riot notice with a breakdown of the cause (unhappy versus happy citizens, including units abroad under Republic and Democracy) and ranked cures: assigning an Entertainer (marked safe or with a starvation-risk warning), raising the luxury rate, building a happiness improvement, or garrisoning martial-law units where the government allows them.
:::

## Celebration

- A city celebrates when it has no unhappy citizens, is above size 2, has at least half of its citizens happy (rounded up), and is not under Anarchy.
- The first turn of a celebration is announced and marks the city as celebrating.
- A celebrating city under the **Republic** or **Democracy** grows by one citizen each turn while its food production exceeds its food needs, provided it is below size 10 or has an Aqueduct.
- Celebration also changes tile output: it removes the Despotism penalty described below and it lets the Monarchy and Communism get the trade bonus that otherwise applies only to the Republic and Democracy.
- The celebration ends when the conditions are no longer met. For your own cities the cancellation is reported to you.

## Specialists

- A city can show more than eight specialists, but only the first eight count. The rest add nothing and cannot be changed. Each of the eight is one of three kinds:
  - **Taxman.** Adds 2 to the city's tax.
  - **Scientist.** Adds 2 to the city's science.
  - **Entertainer.** Adds 2 to the city's luxury.
- The game assigns **entertainers** by default.
- You can change a specialist's kind only in a city of size 5 or above. In a smaller city the game warns you that a city needs five population units to support taxmen or scientists.
- Specialists add to the city's output before the building bonuses are applied, so Marketplace and Bank multiply them.

## Size changes from Settlers

- Completing a Settlers unit costs the city one citizen.
- A city of size 1 that is its owner's only city can build Settlers without shrinking. A size 1 city with other cities that builds Settlers is destroyed, because its last citizen is used up.
- At difficulty level 0, a size 1 city cannot complete Settlers at all.
- See the [production article](/cities/production) for the cost of Settlers.

## Government effects on cities

Government types are covered in another article. The effects below concern a city's own citizens:

- **Anarchy** pays no building upkeep and no tax.
- **Anarchy and Despotism** take one off any worked tile yield above 2 (food, shield or trade), unless the city is celebrating.
- **Republic and Democracy** give one extra trade on each worked tile that already produces trade. A celebrating city gets this bonus from Monarchy upwards.

### Extension: City Borders

::: info Extension
The 21-tile workable radius around each city is drawn on the main map in that civilisation's colour. When a Settlers unit is active, a dashed 21-tile preview shows the area a new city would claim at its current square.

- This display can be toggled on or off from **City Borders** in the **Game → Options** menu.
:::
