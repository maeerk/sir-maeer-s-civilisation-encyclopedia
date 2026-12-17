# Nations and starting a game

This article covers the fourteen nations a player can take, the personality traits of the computer leaders, the barbarian side, and everything that happens before the first turn of a new game: the difficulty level, the number of rivals, the world settings, what each civilisation starts with, and where it starts.

## The playable nations

Fourteen nations can be played. They form seven pairs, and the two nations of each pair share one colour. The colour belongs to a civilisation slot, so only one nation from each pair can be in play at a time. The other can appear later, if the first is destroyed or through a civil war.

| Nation | Adjective | Leader | Colour (EGA index) | Shares colour with |
|---|---|---|---|---|
| Romans | Roman | Caesar | White (15) | Russians |
| Russians | Russian | Stalin | White (15) | Romans |
| Babylonians | Babylonian | Hammurabi | Light green (10) | Zulus |
| Zulus | Zulu | Shaka | Light green (10) | Babylonians |
| Germans | German | Frederick | Light blue (9) | French |
| French | French | Napoleon | Light blue (9) | Germans |
| Egyptians | Egyptian | Ramesses | Yellow (14) | Aztecs |
| Aztecs | Aztec | Montezuma | Yellow (14) | Egyptians |
| Americans | American | Abe Lincoln | Light cyan (11) | Chinese |
| Chinese | Chinese | Mao Tse Tung | Light cyan (11) | Americans |
| Greeks | Greek | Alexander | Light magenta (13) | English |
| English | English | Elizabeth I | Light magenta (13) | Greeks |
| Indians | Indian | M. Gandhi | Light grey (7) | Mongols |
| Mongols | Mongol | Genghis Khan | Light grey (7) | Indians |

### Leader titles

The title in front of a leader's name depends on the government:

| Government | Title |
|---|---|
| Anarchy | Mr. |
| Despotism | Emperor |
| Monarchy | King |
| Communist | Comrade |
| Republic | President |
| Democracy | President |

The English are an exception. When an English leader is met in an audience, Despotism gives "Empress" and Monarchy gives "Queen". The normal titles return when the audience ends.

## Leader personalities

Each nation has three personality scales. A nation is either at one end of a scale or has no trait on it. The Intelligence Report on a rival lists its traits.

| Nation | Aggression | Expansion | Outlook |
|---|---|---|---|
| Romans | none | Expansionistic | Civilized |
| Russians | Aggressive | none | Militaristic |
| Babylonians | Friendly | Perfectionist | Civilized |
| Zulus | Aggressive | none | none |
| Germans | Aggressive | Perfectionist | Civilized |
| French | Aggressive | Expansionistic | Civilized |
| Egyptians | none | none | Civilized |
| Aztecs | none | Perfectionist | Civilized |
| Americans | Friendly | none | Civilized |
| Chinese | none | none | Civilized |
| Greeks | none | Expansionistic | Militaristic |
| English | none | Expansionistic | none |
| Indians | Friendly | Perfectionist | none |
| Mongols | Aggressive | Expansionistic | Militaristic |

### What each trait changes

**Aggressive and Friendly.** These affect audiences with computer leaders, where a leader may demand tribute or a technology.

- An Aggressive leader is less likely to turn a demand into a mere request.
- A Friendly leader is more likely to turn a demand into a request. When that happens, half the time any tribute attached to it is waived.
- Between computer civilisations, an Aggressive leader is more likely to declare war or break a peace, and a Friendly leader is more likely to make or keep peace.

**Expansionistic and Perfectionist.** These affect computer Settlers that are already heading somewhere. An Expansionistic leader is more willing to keep them travelling to new city sites, while a Perfectionist leader has them stop to improve the land nearby.

**Civilized and Militaristic.** These have the widest effect.

- A Civilized computer civilisation gets one more point of science base each turn than a neutral one, and a Militaristic one gets one less. Its starting tax and science follow the same pattern.
- In choosing improvements to build, a Civilized civilisation's ranking is multiplied by 3/4, a neutral one by 3/3, and a Militaristic one by 3/2. A lower ranking is preferred.
- When choosing Settlers, the ranking factor is 3 or 5 for a Civilized civilisation (depending on the building), 4 or 6 for a neutral one, and 5 or 7 for a Militaristic one.
- The value a civilisation places on each technology is a base figure plus its outlook multiplied by a per-technology figure. A Civilized outlook raises the value of technologies with a positive figure and lowers the value of those with a negative one. This value decides which technology a computer picks in research, which technology it asks you for in an audience (it asks for the most valued one you hold and it lacks), and which technologies it receives free at the start.

The traits start as shown in the table. Pressing Alt-R during a game shuffles all three traits for every leader.

## Barbarians

The barbarians are a non-playable side. They are not a civilisation you can choose, they have no start, and they found no cities of their own. Their name is "Barbarians", their adjective is "Barbarian", and their leader is "Attila". Their colour is light red (EGA 12). Their behaviour is covered elsewhere.

## Starting a game

### Main menu

The main menu offers Start a New Game, Load a Saved Game, EARTH, Customize World, and View Hall of Fame. Start a New Game uses the default world settings. EARTH uses a fixed map and fixed start sites. Customize World lets you choose the world settings. Choosing a new game, EARTH or a customised world then leads to the difficulty, rivals and nation choices below.

### Difficulty level

Five levels are offered, named Chieftain (easiest), Warlord, Prince, King, and Emperor (toughest). The level sets many numbers in the game. The table below shows the values for each level.

| Effect | Chieftain | Warlord | Prince | King | Emperor |
|---|---|---|---|---|---|
| Your treasury at the start | 50 | 0 | 0 | 0 | 0 |
| Your research step factor | 6 | 8 | 10 | 12 | 14 |
| Computer research step factor | 14 | 13 | 12 | 11 | 10 |
| Computer city shield and food cost factor (your cities use 10) | 16 | 14 | 12 | 10 | 8 |
| Tribute scale for computer demands (strength figure times (level + 1) / 32, limited to 20, then times 50 gold) | 1/32 | 2/32 | 3/32 | 4/32 | 5/32 |
| Strength of your attacks in combat | doubled | normal | normal | normal | normal |
| Strength of computer attacks on you (not barbarians) | halved | halved | normal | normal | normal |
| Strength of barbarian attacks on you (times) | 1/4 | 2/4 | 3/4 | 4/4 | 5/4 |
| Computer units treat your cities as targets, even unseen, from turn | never | after 200 | after 100 | after 66 | after 50 |
| Barbarian uprisings may begin from turn | 150 | 120 | 90 | 60 | 30 |
| Later arrivals (civilisations appearing after the start) are dropped after turn | 350 | 300 | 250 | 200 | 150 |
| Retirement notice year | 2080 | 2060 | 2040 | 2020 | 2000 |
| Game ends (dynasty ends) in year | 2100 | 2080 | 2060 | 2040 | 2020 |

Notes on the table:

- Your research step is compared against the number of advances you know, so higher levels make your advances cost more. A penalty of 0 to 6 is added after the year 0, and your step is never less than 11 minus your advance count.
- Your cities use the factor 10 whatever the level. For computer cities at Prince and above, a further 2 is taken off when the year is 0 or later and your nation holds the top rating band.
- The computer research factor is 14 minus the level, so computers are slowest at Chieftain and fastest at Emperor.

Other effects of the level:

- At Chieftain, the Instant Advice option is switched on at the start. Its science advice then appears at Chieftain only.
- At Chieftain, when a computer civilisation finishes a research step and the advance it would receive is one you do not know, half the time it receives nothing, and the progress is lost.
- At Chieftain, when another civilisation already knows an advance you are researching, your research progress is counted twice.
- At Chieftain your research choice menu offers every option. At Warlord and above, some options are left off it: those whose number, minus your advance count, is a multiple of three, once at least two options are listed.
- At Warlord and below, the advisors show the military unit counts of civilisations in the reports. At Prince and above they do not.
- At Chieftain the historians' ranking shows every civilisation. At other levels it leaves out any civilisation other than your own where you have no embassy.
- Barracks cost one extra money per turn from Prince and one more from Emperor. Knowing Gunpowder adds one more, and knowing Combustion adds one more. Only your own civilisation pays upkeep on buildings. Computer civilisations pay none.
- The unhappiness count in your cities depends on the level. In computer cities it starts at the city size minus three, before buildings and troops are counted.
- Your pollution chance rises with the level.
- Hall of Fame scores are scaled by the level.

### Number of rivals

The "Level of Competition" menu offers 7, 6, 5, 4 or 3 civilisations in total. The number includes you, so the number of computer rivals is 6, 5, 4, 3 or 2. Each civilisation takes one colour pair. With three civilisations, the nations available to you are Romans or Russians, Babylonians or Zulus, and Germans or French. With seven, all fourteen nations are available.

### Choosing your nation

You pick a nation from a menu. If you cancel the menu, the game picks one of the colour pairs in the game at random, excluding the last one, gives you the first nation listed for that colour and asks you to name your tribe. You then name your leader, and the default is the leader's name from the table.

Each computer civilisation takes the nation of its colour pair at random, with an equal chance for each of the two nations in the pair.

### World settings

Every map is 80 squares wide and 50 squares high.

Start a New Game uses the default settings: Normal land mass, Temperate temperature, Normal climate, and an age of 4 billion years.

Customize World offers four settings:

| Setting | Choices | Effect |
|---|---|---|
| Land mass | Small, Normal, Large | Land squares to be created: 640, 960 or 1,280 |
| Temperature | Cool, Temperate, Warm | Moves the latitude used for climate by +1, 0 or -1 |
| Climate | Arid, Normal, Wet | Changes the rainfall threshold |
| Age | 3, 4 or 5 billion years | Runs the terrain-shaping loop 800, 1,600 or 2,400 times |

The target number of rivers is set by land mass and climate together: (land mass value + climate value) x 2 + 6. That gives a target between 6 and 14 rivers.

EARTH uses a fixed map that is loaded from a file, so the four settings do not apply to it. Its start sites are fixed as described below.

The game rules are always set to the full set. There is no option to switch any rule off.

### What each civilisation starts with

Every civilisation starts with:

- **Units:** one Settlers. A civilisation whose start scores much lower than the best start (see below) gets a second Settlers as well.
- **Government:** Despotism.
- **Money:** 50 for you at Chieftain, and nothing otherwise. Computer civilisations start with nothing at any level.
- **Tax and science:** you start with 5 science and 5 tax. A computer civilisation starts with science equal to 3 plus its outlook value (4 if Civilized, 3 if neutral, 2 if Militaristic), and tax equal to 9 minus its science. From then on the game adjusts the computer rates every turn, and that adjustment does not depend on the level.
- **Year:** 4000 BC.
- **Technologies:** free advances, described in the next section.

Barbarian units within eight squares of a new start are removed.

### Start quality and free advances

Each civilisation's start is given points, and the points decide how many free advances it receives.

| Factor | Points |
|---|---|
| Nearest other civilisation on the same landmass: under 10 squares | 0 |
| Nearest other civilisation on the same landmass: 10 to 19 squares | 1 |
| Nearest other civilisation on the same landmass: 20 or more squares | 2 |
| No other civilisation on the same landmass | 4 |
| At least two river squares among the start square and its eight neighbours | 2 |
| Otherwise, at least three grassland squares among those nine | 1 |
| Small island | 0 |
| Large island | 0 |
| Small continent | 1 |
| Medium continent | 1 |
| Large continent | 2 |

The best start sets the top score. For every other civilisation, the shortfall from the top score is worked out:

- A shortfall of three or less gives that many free advances.
- A shortfall of more than three gives one extra Settlers and (shortfall minus three) free advances.

Free advances are chosen at random from the advances that the civilisation can research, and the choice is weighted by its personality traits. They are given without adding to the advance count, which starts at 1 for every civilisation. This means that free advances do not raise your research costs.

### Where each civilisation starts

In a normal game a site is picked at random on land. It must be at least about ten squares from any city and from earlier starting units, and it must pass a site-quality test. Both requirements relax as the search goes on. A computer civilisation whose site cannot be found after about 2,000 tries is dropped from the game. Your own search has no such limit.

In EARTH each nation starts on a fixed map square:

| Nation | Start (x, y) |
|---|---|
| Romans | 36, 19 |
| Babylonians | 45, 22 |
| Germans | 38, 15 |
| Egyptians | 41, 24 |
| Americans | 12, 18 |
| Greeks | 39, 18 |
| Indians | 57, 24 |
| Russians | 44, 12 |
| Zulus | 42, 42 |
| French | 33, 16 |
| Aztecs | 5, 23 |
| Chinese | 66, 19 |
| English | 31, 14 |
| Mongols | 49, 19 |

### How computer players differ

Apart from the level effects in the table above, a computer civilisation differs from you in these ways:

- Its personality traits (see above) change its audiences, its choice of advances and buildings, and its choice of Settlers.
- Its tribute demands scale with the level (see the table).
- Its research step and its shield and food costs use the computer factors in the table, not the factors your own cities use.
- It finishes research and loses advances at Chieftain under the rule described above.

## City names

Cities take names from a list for each nation. A city takes the first name on its nation's list that is not already in use. Hamburg and Salzburg are both on the German list and on a shared fallback list, so those names can turn up twice. The lists are:

| Nation | City names |
|---|---|
| Romans | Rome, Caesarea, Carthage, Nicopolis, Byzantium, Brundisium, Syracuse, Antioch, Palmyra, Cyrene, Gordion, Tyrus, Jerusalem, Seleucia, Ravenna, Artaxata |
| Babylonians | Babylon, Sumer, Uruk, Nineveh, Ashur, Ellipi, Akkad, Eridu, Kish, Nippur, Shuruppak, Zariqum, Izibia, Nimrud, Arbela, Zamua |
| Germans | Berlin, Leipzig, Hamburg, Bremen, Frankfurt, Bonn, Nuremberg, Cologne, Hannover, Munich, Stuttgart, Heidelburg, Salzburg, Konigsberg, Dortmund, Brandenburg |
| Egyptians | Thebes, Memphis, Oryx, Heliopolis, Gaza, Alexandria, Byblos, Cairo, Coptos, Edfu, Pithom, Busiris, Athribis, Mendes, Tanis, Abydos |
| Americans | Washington, New York, Boston, Philadelphia, Atlanta, Chicago, Buffalo, St.Louis, Detroit, New Orleans, Baltimore, Denver, Cincinnati, Dallas, Los Angeles, Las Vegas |
| Greeks | Athens, Sparta, Corinth, Delphi, Eretria, Pharsalos, Argos, Mycenae, Herakleia, Antioch, Ephesos, Rhodes, Knossos, Troy, Pergamon, Miletos |
| Indians | Delhi, Bombay, Madras, Bangalore, Calcutta, Lahore, Karachi, Kolhapur, Jaipur, Hyderabad, Bengal, Chittagong, Punjab, Dacca, Indus, Ganges |
| Russians | Moscow, Leningrad, Kiev, Minsk, Smolensk, Odessa, Sevastopol, Tblisi, Sverdlovsk, Yakutsk, Vladivostok, Novograd, Krasnoyarsk, Riga, Rostov, Astrakhan |
| Zulus | Zimbabwe, Ulundi, Bapedi, Hlobane, Isandhlwana, Intombe, Mpondo, Ngome, Swazi, Tugela, Umtata, Umfolozi, Ibabanago, Isipezi, Amatikulu, Zunguin |
| French | Paris, Orleans, Lyons, Tours, Chartres, Bordeaux, Rouen, Avignon, Marseilles, Grenoble, Dijon, Amiens, Cherbourg, Poitiers, Toulouse, Bayonne |
| Aztecs | Tenochtitlan, Chiauhtia, Chapultepec, Coatepec, Ayotzinco, Itzapalapa, Iztapam, Mitxcoac, Tacubaya, Tecamac, Tepezinco, Ticoman, Tlaxcala, Xaltocan, Xicalango, Zumpanco |
| Chinese | Peking, Shanghai, Canton, Nanking, Tsingtao, Hangchow, Tientsin, Tatung, Macao, Anyang, Shantung, Chinan, Kaifeng, Ningpo, Paoting, Yangchow |
| English | London, Coventry, Birmingham, Dover, Nottingham, York, Liverpool, Brighton, Oxford, Reading, Exeter, Cambridge, Hastings, Canterbury, Banbury, Newcastle |
| Mongols | Samarkand, Bokhara, Nishapur, Karakorum, Kashgar, Tabriz, Aleppo, Kabul, Ormuz, Basra, Khanbalyk, Khorasan, Shangtu, Kazan, Quinsay, Kerman |

When a nation's own sixteen names are all in use, the search moves on to a shared list of sixteen names: Mecca, Naples, Sidon, Tyre, Tarsus, Issus, Cunaxa, Cremona, Cannae, Capua, Turin, Genoa, Utica, Crete, Damascus, Verona. After that comes a second shared list: Salamis, Lisbon, Hamburg, Prague, Salzburg, Bergen, Venice, Milan, Ghent, Pisa, Cordoba, Seville, Dublin, Toronto, Melbourne, Sydney. If both are used up, the search wraps to the start of the whole list and takes any free name. No nation uses either shared list as its own.

You are asked to name each city you found. The default is the name the game has chosen for that city. A name you type replaces that entry for the rest of the game.

## Quirks

- Choosing a random nation never picks the last colour pair of the game, so that pair can be taken only by choosing it yourself.
- The "random" choice still asks you to name your tribe, and your leader keeps the leader name of the normal nation of that slot.
- The English title override in audiences is global, so while it is in effect it changes the titles shown for other leaders too.
- The rank titles Chief, Lord, Prince, King and Emperor (one for each level, from Chieftain to Emperor) are shown on the label of a saved game.
