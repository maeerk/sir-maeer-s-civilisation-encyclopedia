# Governments

Every civilisation is run under one of six governments. The government decides how much your cities produce, how many of your people are content, what your units cost to keep, how much of your trade is lost to distance, and what your leader is called.

The six governments, in the order the game counts them, are Anarchy, Despotism, Monarchy, Communism, Republic and Democracy.

## Anarchy

Anarchy is the state a civilisation falls into after a revolution or after its democracy collapses. Nothing is produced for the treasury and nothing is learned.

- Tiles that would give more than two of any one output lose one point of it, unless the city is celebrating.
- Settlers eat one food each.
- Taxes are not paid into the treasury, and science is zero in every city.
- Buildings cost nothing to maintain while the civilisation is in Anarchy.
- Cities cannot celebrate.
- Units are supported as under Despotism: each city supports as many units as it has citizens for free, and any further units cost one shield each.
- Trade is lost to distance at the highest rate per square of any government (see the corruption section below).
- The leader is called "Mr."
- Martial law applies (see Despotism).

Anarchy lasts until the civilisation chooses a new government. See "Revolution and changes of government" below for how long this takes.

## Despotism

Despotism is the first government a civilisation chooses, and it needs no technology.

- Tiles that would give more than two of any one output lose one point of it, unless the city is celebrating.
- Settlers eat one food each.
- Each city supports as many units as it has citizens for free. Each unit beyond that costs one shield from the city's production. If the city cannot pay, the most distant home unit is disbanded. A human player is told which unit was lost.
- Up to three military units in a city keep citizens calm (martial law). A military unit is one with an attack strength above zero.
- Units abroad do not make citizens unhappy.
- Corruption is 3 parts in 100 for each square of distance from the nearest capital (see the corruption section).
- The leader is called "Emperor".

## Monarchy

Monarchy needs the Monarchy technology.

- Settlers eat two food each.
- Every unit except Diplomats and Caravans, including Settlers and Transports, costs one shield from its home city, whatever the size of the city.
- Martial law applies, as under Despotism.
- Units abroad do not make citizens unhappy.
- Corruption is 3 parts in 120 for each square of distance from the nearest capital.
- Tiles that already give trade gain one extra trade while the city is celebrating.
- The leader is called "King".

## Communism

Communism needs the Communism technology.

Communism is the same as Monarchy in most respects. It has these differences:

- Corruption ignores where the city is. Every city, including the capital itself, is treated as ten squares from its nearest capital, so the loss is 30 parts in 140 of trade, about 21 per cent, everywhere before a Courthouse halves it.
- A Communist capital therefore pays a corruption loss too, which a Monarchy capital does not.
- The government is named "Communist" and the leader is called "Comrade".

A computer civilisation chooses Communism only when it has more than ten cities (see "Computer players" below).

## Republic

The Republic needs The Republic technology.

- Settlers eat two food each.
- Every military unit and every set of settlers costs one shield from its home city, as under Monarchy.
- Tiles that already give trade gain one extra trade, whether or not the city is celebrating.
- Martial law does not apply. Instead, each unit with an attack strength above zero that is not standing on its home city's square, or is an air unit, makes one citizen unhappy. Women's Suffrage removes this penalty.
- Corruption is 3 parts in 160 for each square of distance from the nearest capital.
- A city that is celebrating and has food to spare grows by one citizen each turn. It stops growing at size ten unless it has an Aqueduct.
- The Senate restrains the civilisation's actions (see "Senate" below).
- The leader is called "President".

## Democracy

Democracy needs the Democracy technology.

Democracy has everything the Republic has, with these changes:

- There is no corruption at all. Trade reaches the treasury, the science and the luxury shares in full.
- Each unit not standing on its home city's square, or each air unit, makes two citizens unhappy. With Women's Suffrage it makes one.
- If a city stays in civil disorder for two turns in a row, the government collapses into Anarchy and every city in the civilisation is affected. The message says so, and a player's own collapse also delays the next government change (see "Revolution and changes of government").
- The leader is called "President".

Computer civilisations never choose Democracy (see "Computer players").

### Leader titles

The title is the one shown for the government in force. When you meet a computer-controlled English leader in an audience, "Emperor" and "King" are replaced by "Empress" and "Queen". If you play the English yourself, the titles are not changed.

## Shared rules that depend on government

### Happiness and civil disorder

- A city falls into civil disorder when it has more unhappy citizens than happy ones. In a city in disorder no taxes are collected, whatever the government.
- A city that has no unhappy citizens, has more than two citizens, has at least half of them happy and is not under Anarchy celebrates. A celebrating city gains the trade bonus described above, and under the Republic and Democracy a city with surplus food also grows.
- Martial law, which is the main government effect on happiness under the first four governments, is described under Despotism. Units abroad, which matter under the last two, are described under Republic and Democracy.

### Corruption

For each city, the waste of trade is worked out like this:

waste = trade × distance × 3 ÷ (20 × government number + 80), rounded down.

- The government number is 0 for Anarchy, 1 for Despotism, 2 for Monarchy, 3 for Communism, 4 for the Republic and 5 for Democracy. So the divisors are 80, 100, 120, 140, 160 and 180. Democracy then waives the waste altogether.
- The distance is the number of squares from the city to the nearest capital belonging to the same civilisation. A city that is itself the capital has distance 0. If no capital is within 32 squares, the distance is taken as 32.
- Communism sets the distance to 10 for every city, as described above.
- The waste is calculated after trade routes have added their trade to the city. A Courthouse halves the waste.
- The trade that is left is split between taxes, luxuries and science.

At distance 32 the waste alone is 96 parts in 100 under Despotism, 80 parts in 100 under Monarchy, 60 parts in 100 under the Republic and more than the whole of the trade under Anarchy. In those cases the city keeps almost nothing. The game does not stop the figure exceeding the trade, so the city's tax and science can fall to zero or below.

### Tax, luxury and science rates

- Rates are stored in tenths. The tax rate is set by the player, the luxury rate is what is left after tax and science, and science is the rest.
- A human player can set the tax to any value between zero and the total of tax and science that they already have. The luxury menu has a matching limit. The game does not apply a limit based on government to these menus.
- A computer civilisation's tax is reset when its government changes, to 40 per cent under Anarchy and Despotism, 30 per cent under Monarchy and Communism, and 20 per cent under the Republic and Democracy. Each turn after that the game recalculates the computer's rates, keeping its luxury rate between zero and 40 per cent. In practice the government ceiling for computer civilisations is therefore the 40 per cent luxury cap, and the tax figure set on a change is replaced at the next turn.

### Unit support

- Diplomats and Caravans are never counted against support.
- Under Anarchy and Despotism, the free support of each city equals its size. Military units and settlers beyond that cost one shield each.
- Under Monarchy and later, every unit except Diplomats and Caravans costs one shield, whatever the size of the city. An original quirk makes an exception for up to two units held in the city's garrison, which are supported free up to the city's size.
- Garrison units stationed in a city (up to two) count as its units for this purpose.
- When a city's shield production does not cover its support, the most distant home unit is disbanded. For the computer this is silent. For a human player the message says the city "can't support" the unit.

### Production and tile output

The government changes what a tile yields, and so what a city can produce:

- Anarchy and Despotism remove one point from any output above two on a tile, unless the city is celebrating. This affects food, shields and trade alike.
- The Republic and Democracy add one trade to any tile that already gives trade. Monarchy and Communism add that one trade only while the city is celebrating. Celebration does not add a second point under the Republic or Democracy.
- Settlers' food cost is one under Anarchy and Despotism and two under the others.

### Senate

Under the Republic and Democracy the Senate limits what the civilisation can do to a neighbour it has a treaty with.

- A Republic or Democracy cannot break a peace treaty by attacking. If the player tries to attack a civilisation at peace, a message says that the action has been overruled by the Senate and the attack is cancelled. A human attack by a military unit on a civilisation at peace is cancelled in the same way, and so is a Diplomat's attempt to steal a technology from a civilisation at peace. The Senate also stops you pillaging near a peaceful neighbour's city or moving a land unit onto that neighbour's improved land, and you cannot demand tribute in an audience at peace. Subverting a city at double the price keeps the peace. Sabotage and inciting a revolt are not checked by the Senate. Inciting a revolt in a city of a civilisation at peace breaks the peace.
- When a computer civilisation asks for peace, a Republic or Democracy is bound by the Senate's view. If the player refuses, the treaty is signed anyway.

### Martial law

Under Anarchy, Despotism, Monarchy and Communism, military units in a city keep citizens calm. Every military unit standing on the city square counts, and up to two garrison units count as well. Up to three units can calm citizens, and each one calms one unhappy citizen. The garrison units only count while there are unhappy citizens.

## Revolution and changes of government

### Revolution

A human player can start a revolution from the game menu, which offers "REVOLUTION!" after a confirmation. This puts the civilisation into Anarchy at once. It can be done under any government.

### Democracy collapse

In a city already in civil disorder for a second turn running, a Democracy collapses. The whole civilisation goes into Anarchy. For a human player the collapse makes the next change of government take one more four-turn cycle (see below).

### How long Anarchy lasts

Governments change on turns whose number is a multiple of four.

- A human player in Anarchy after a revolution is offered the choice of government on the first turn whose number is a multiple of four. That is between one and four turns after the revolution.
- After a Democracy collapse the game skips one such turn, so the player stays in Anarchy for four to seven turns, depending on the turn number when the collapse happens.
- A computer civilisation in Anarchy goes to Despotism on the next turn whose number is a multiple of four.
- The Pyramids change this (see "Wonders that change Anarchy" below).

### Technologies that unlock governments

- Despotism: no technology needed.
- Monarchy: Monarchy.
- Communism: Communism.
- The Republic: The Republic.
- Democracy: Democracy.

The choice of government is offered as a menu. A government is offered only if its technology is known. Anarchy is never offered.

### Wonders that change Anarchy

- The Pyramids remove the wait for their owner. While you own them and they are not obsolete, you choose a new government on the very next turn after a revolution. After a Democracy collapse you may be offered the choice on the same turn.
- While you own the active Pyramids the government menu also offers all five governments, whatever technology is known. No other wonder affects government changes.
- The Pyramids stop working as soon as any civilisation learns Communism (see the wonder table in the [diplomacy article](/civilisation/diplomacy)).

## Computer players

Each computer civilisation reviews its government every eight turns, staggered so that not every civilisation changes on the same turn.

1. If its cities are struggling to support their units, it goes to Despotism.
2. Otherwise, if it knows The Republic and its margin for democracy is not negative, it becomes a Republic.
3. Otherwise, if it knows Communism and has more than ten cities, it becomes Communist.
4. Otherwise, if it knows Monarchy, it becomes a Monarchy.
5. Otherwise it keeps its government.

The margin for democracy falls with each unit the civilisation keeps abroad (by 7 for each unit, or 5 in a city with a Marketplace, less a value that depends on the civilisation's tribe), and rises with worked tiles that give trade. In one special situation, when the human player is top-ranked late in the game and the computer has fewer technologies, the margin is cut to a large negative figure, which keeps the computer out of the Republic.

Computer civilisations never choose Democracy. They can, however, leave the Republic or Democracy for Monarchy when they want to make a demand that the other party might refuse (see the [diplomacy article](/civilisation/diplomacy)).

## Comparison table

| | Anarchy | Despotism | Monarchy | Communism | Republic | Democracy |
|---|---|---|---|---|---|---|
| Needs | Nothing (revolution or collapse) | Nothing | Monarchy | Communism | The Republic | Democracy |
| Leader's title | Mr. | Emperor | King | Comrade | President | President |
| Settlers' food | 1 | 1 | 2 | 2 | 2 | 2 |
| Tiles above 2 output (not celebrating) | minus 1 | minus 1 | no effect | no effect | no effect | no effect |
| Extra trade on trade tiles | none | none | celebrating only | celebrating only | always | always |
| Unit support | free up to city size, then 1 shield | free up to city size, then 1 shield | 1 shield each | 1 shield each | 1 shield each | 1 shield each |
| Martial law | yes | yes | yes | yes | no | no |
| Unhappiness from units abroad | none | none | none | none | 1 each (0 with Women's Suffrage) | 2 each (1 with Women's Suffrage) |
| Corruption divisor | 80 | 100 | 120 | 140 | 160 | 180 |
| Corruption distance | nearest capital, 32 if none | nearest capital, 32 if none | nearest capital, 32 if none | always 10 | nearest capital, 32 if none | none |
| Corruption at distance 10 | 37.5 per cent | 30 per cent | 25 per cent | 21.4 per cent | 18.75 per cent | none |
| Taxes into treasury | no | yes | yes | yes | yes | yes |
| Science | none | yes | yes | yes | yes | yes |
| Building upkeep | none | yes | yes | yes | yes | yes |
| Celebration | none | yes | yes | yes | yes, with growth | yes, with growth |
| Senate | no | no | no | no | yes | yes |
| Tax set on change (computer) | 40 per cent | 40 per cent | 30 per cent | 30 per cent | 20 per cent | 20 per cent |
| Chosen by computer | never | yes, when support is short | yes, fallback | yes, with more than 10 cities | yes | never |

Corruption at distance 10 is the trade lost to waste before a Courthouse halves it. The percentages are rounded to two places from the formula above.
