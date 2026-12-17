# Diplomacy

Civilisations deal with one another through contact, meetings with leaders, treaties, Diplomat units and, when things go badly, war. This article describes how each of these works in the game.

## Meeting other civilisations

Two civilisations first make contact when a land unit of one, standing on land, is next to a unit of the other that is also on a land square. The other unit may be a ship in port. Air units do not make contact. Until two civilisations have met, they are neither at peace nor at war.

When contact is made with the human player, the other leader holds an audience with the player at once. A later contact leads to a further audience if sixteen turns or more have passed since the last one. Signing peace adds a further sixteen turns to that wait. Two computer civilisations do not hold audiences with each other. Their relations are settled quietly (see "How computer leaders decide").

Contact is reviewed every sixteen turns, and lapses if the two have not met since the previous review. A peace treaty survives the lapse. Without one, a lapsed pair is neither at peace nor at war. When two computer civilisations at war lose contact in this way, the player is told that their war has ended, provided the player has an embassy with one of them.

## Audiences with a leader

An audience is a meeting with another civilisation's leader. It opens with a greeting in which the leader is named usually with the title that fits the other civilisation's government (see the [government article](/civilisation/governments)). If the other civilisation has nuclear weapons, the greeting says so. If that civilisation holds a grudge against the player, the greeting is an insult.

An audience can be requested by a Diplomat (see "Diplomat units"), or a leader may ask for one at contact. The player can accept or refuse a leader's request. A Diplomat's audience opens at once. Some outcomes are offered as choices; others are simply announced.

Possible outcomes include:

- **Peace.** The leader offers peace. If the player agrees, a peace treaty is signed. If the player refuses, the treaty is signed anyway when the player is a Republic or a Democracy, because the Senate overrules the refusal.
- **Tribute.** The leader demands a payment in multiples of 50 gold, up to 1000 gold, scaled by the difficulty level and doubled when the leader holds a grudge. The difficulty levels are Chieftain (easiest), Warlord, Prince, King and Emperor (toughest). If the player has more gold than the demand, the player may pay, and the demand is dropped.
- **A technology demand.** The leader asks for a technology the player knows and the leader lacks. The player may hand it over.
- **A technology exchange.** If the player has at least as many technologies as the leader and the leader has one the player lacks, the two may swap. The leader takes the technology it values most among those of the player's that it lacks, and the player then chooses any one of the leader's technologies that the player lacks, not necessarily the one the leader named. If the conditions still hold, another swap may be offered. This is offered only when the leader is not making a demand and the two have not fought recently, or when the leader knows six technologies or fewer.
- **A gift.** A leader who is not at peace with the player and has no grudge against them may offer a technology or a sum of gold.
- **Surrender.** A leader with only one city left, that is not at peace with the player and holds no grudge against them, may hand over its entire treasury and every technology the player lacks.
- **A request to end a peace.** The leader may ask the player to end a peace treaty with a civilisation the leader is at war with. If the player agrees, that civilisation gains a grudge against the player.
- **Mobilisation.** A leader not at peace with the player announces that its forces are mobilising. This has no other effect.
- **Threat options.** After an audience with a leader at peace with the player, the player is offered three choices:
  - Hire the leader to declare war on a civilisation the leader is at peace with. The fee is based on that civilisation's military and on the leader's gold, and the player pays it. The original game takes the money and announces the war, but does not actually change the relations between the two.
  - Ask the leader for a payment, sized by the leader's threat. If the leader has nothing to pay, a leader in a demanding mood ends the peace and any other leader dismisses the request. This choice is unavailable if the two met within the last sixteen turns, or if the player is a Republic or Democracy.
  - Do neither. Nothing further happens.
- **Ultimatums.** A demanding leader may end the peace at the end of an audience (see "Treaties and the state of relations").

## Treaties and the state of relations

Every pair of civilisations is in one of these states:

- **No contact.** Neither at peace nor at war.
- **War.** Contact has been made and there is no peace treaty.
- **Peace.** A treaty signed by both sides. Peace is set when a leader accepts a peace offer, when two computer civilisations settle their differences (see below), or when an audience ends with the computer making peace.

When a peace treaty is made, any unit of the other side standing within two squares of a city of the player is disbanded. This happens only at the easiest difficulty level, Chieftain.

There is no alliance treaty.

A peace treaty is broken in these ways:

- The player attacks a civilisation at peace. The player is first asked whether to cancel the action or break the treaty (see "War").
- A computer attacks a civilisation at peace. If the player is involved, the peace is announced as cancelled.
- A computer that wants war while it is weaker than the player, or that holds a grudge against the player, makes a note that it will break the peace. On each turn after that there is a one-in-three chance that the treaty ends and the civilisation is ready to launch a sneak attack.
- The player incites a revolt in a city of a civilisation at peace, using the plain incite option (not subversion).
- A nuclear attack on a defending unit, which cancels the peace like any other attack. Detonating on a city with no defenders does not touch the treaty.

Some outcomes end a peace whatever the player answers. When a demanding leader's demand is refused, the leader ends the peace, and the player cannot keep it by asking. A very small demand need not end it.

## Embassies

An embassy is established by a Diplomat (see below). It has these effects:

- An audience with that civilisation's leader then offers the chance to check its intelligence, which opens a report on the civilisation.
- Messages about that civilisation are reported to the player. These include captured or destroyed cities, cities that rebel to another civilisation, the signing of peace treaties and the start of wars between other civilisations, and the end of wars between two computer civilisations.

An embassy does not change relations or treaties.

## Diplomat units

A Diplomat costs 3 shields and needs Writing. It moves two squares and has no combat strength. It acts by entering a city of another civilisation. This opens a menu of six actions:

| Action | Effect | Cost | Notes |
|---|---|---|---|
| Establish an embassy | Gives the player an embassy with that civilisation, and a report on it. | Free | Greyed out if the embassy already exists or the city belongs to barbarians. The Diplomat is used up. |
| Investigate city | Shows the city's report to the player. | Free | The Diplomat is used up. |
| Steal technology | Gives the player one technology that the city's owner has and the player lacks, chosen at random. | Free | See the note on theft below. |
| Industrial sabotage | Destroys one building, or empties the city's shield stock. The production order itself is unchanged. | Free | See the note on sabotage below. The Diplomat is used up. |
| Incite a revolt | The city may join the player for a price. | See the formula below | Greyed out for a capital. Plain incitement breaks a peace the owner has with the player. |
| Meet with leader | Opens an audience with the city's owner. | Free | The Diplomat stays in the city, with no moves left. |

**Theft.** A human player cannot steal from a city that has already been robbed. If the player is at peace with the owner, the player must first break the treaty or cancel the action. The peace is broken before the game looks for something to steal: if the owner has no technology that the player lacks, a message says so and the Diplomat is not used up, but the treaty is already gone.

**Sabotage.** When the city has shield stock, half the time the game tries to destroy a building, chosen at random from those the city has, other than the Palace. Otherwise, or if no building is found, the city's shield stock is cleared and its current production is sabotaged. A city with no shield stock always has a building destroyed if one can be found.

**Incite a revolt.** The cost is worked out like this:

incite cost = ((owner's gold + 1000) ÷ (distance + 3), rounded down) × city size, then halved if the city is in civil disorder.

- The distance is from the city to its owner's capital (the Palace city), capped at 16.
- A capital cannot be incited.
- The player may pay the basic cost to incite, or twice that to subvert the city. Subversion is offered only when the player is at peace with the owner, and it does not break the peace. Plain incitement does.
- The city changes hands. Every unit of the old owner within one square of it, except units standing in another city, changes sides with it. The city is taken without any civil war.

**Bribing units.** A Diplomat that moves onto a tile outside a city where an enemy unit stands may bribe it. The cost is worked out like this:

bribe cost = ((owner's gold + 750) ÷ (distance + 2), rounded down) × the unit's build cost, then halved unless the unit is Settlers.

- The distance is from the unit to its owner's capital, capped at 16.
- A computer civilisation pays only if it has at least twice the cost in gold.
- A stack of two or more units cannot be bribed.
- The bribed unit joins the bribing civilisation, on its tile. The bribing side pays the cost.

Build costs are 4 shields for Settlers, 3 for a Diplomat and 16 for a Nuclear unit. See the [government article](/civilisation/governments) for how units are supported.

## Reputation

The game keeps no reputation score. A civilisation's record of wrongs is kept as a grudge that one civilisation holds against another. A grudge is created when:

- The player attacks a civilisation at peace.
- The player incites a revolt in a city of a civilisation at peace.
- A nuclear attack is made. The victim holds a grudge against the attacker.
- The player agrees, at a leader's request, to end a peace with a third civilisation or to help against it. That civilisation holds the grudge.

Grudges have these effects:

- A leader holding a grudge against the player greets the player with an insult.
- Tribute demands from that leader are doubled.
- In the leader's tests for making demands, the grudge counts against the player.
- Between two computer civilisations, a grudge in either direction stops their meeting from changing anything.

A civilisation that changes government clears the grudges it holds against others. It does not clear grudges that others hold against it.

Separately, the game ranks the civilisations from first to last, and the rank is used in some of the tests described below. The ranking is not a reputation: it does not record how a civilisation has behaved.

## War

A civilisation goes to war through an audience (where a leader's demand ends the peace) or through its own decisions (see "How computer leaders decide"). Once at war, the two sides may fight. Ordinary combat is not described here. The diplomatic consequences are these:

- A human attack on a civilisation at peace asks the player whether to cancel the action or to break the treaty. If the player breaks the treaty, the attacked civilisation gains a grudge against the player. Under the Republic or Democracy the Senate cancels the attack instead.
- A computer attack on a civilisation at peace breaks the peace. The attack is announced as a sneak attack when it is made against the player while at peace, or when the attacker had been preparing one.
- A battle marks both sides as having fought recently. While this mark is set, a leader offers no technology exchange unless it knows six technologies or fewer.

## How computer leaders decide

Each meeting with the player is decided by a sequence of tests. The main inputs are these.

**Military comparison.** Each civilisation has a military figure, and leaders compare them. A leader much weaker than the player is careful about demands. One that is weaker but at peace may make a note that it will break the peace later (see above).

**Shared landmasses.** The leader counts its cities and forces on each landmass it shares with the player, and compares their strength. Where the computer has a clear advantage on a shared landmass it may make demands. Where the player is stronger it does not.

**Nuclear weapons.** A civilisation with nuclear units is announced in the greeting. Between computer civilisations, one with fewer nuclear units than the other does not start a war on it. In an audience, a leader with no nuclear units makes no demand of a player who has some, and a leader with fewer than the player scales its demand down. A leader with nuclear units facing a player with none presses a demand, with a floor that works out at 150 gold on Chieftain and 750 on Emperor before the other adjustments.

**The top-ranked player.** Late in the game (after turn 200), when the player has more than four cities, is ranked first and has no nuclear weapons, a computer leader with more than one city presses a demand on the player, with a higher floor the higher that leader is ranked. The Great Wall or United Nations still stops it, and so does a military more than three times the leader's.

**Gold and technology.** The size of a tribute demand comes from the leader's reckoning of the balance of power and the difficulty level, adjusted to what the player holds. A gift of gold is limited by the leader's own treasury. Technology swaps and gifts are offered when the two sides have something the other lacks.

**Outcome.** The result is one of: peace offered; a demand (tribute, technology, gold, a request to end a peace with a third party); a provocation that ends the peace; a note that the peace will be broken later; a gift of technology or gold; surrender; an announcement of mobilisation; or no action.

**Republic and Democracy computers.** When a computer under the Republic or Democracy wants to make a demand, it first checks the balance of power, provided it holds no grudge against the player. If the player's military is more than two-thirds of its own, and the top-ranked-player case does not apply, it drops the demand. Otherwise it changes its government to Monarchy and makes the demand. If it does hold a grudge, neither step is taken.

**Computer civilisations with each other.** When two computer civilisations meet, the game decides between them alone. One may be strong enough to make war on the other, in which case they go to war. Otherwise they trade one technology each, if each has one the other lacks, and make peace if they are not at peace already. A civilisation holding the Great Wall cannot be attacked this way (see below). A computer under the Republic or Democracy does not start such a war.

## United Nations and Great Wall

Two wonders affect diplomacy directly.

- **United Nations.** While the player holds the United Nations, computer leaders make no tribute demands and do not declare war in an audience. They can still ask for an advance, or ask the player to end a peace with a third party, and refusing costs nothing. The United Nations never goes out of date in this game.
- **Great Wall.** While the player holds the Great Wall, computer leaders are restrained in the same way as with the United Nations. Between two computer civilisations, a civilisation holding the Great Wall cannot be made the victim of a war declared through their meeting. The Great Wall becomes out of date when any civilisation learns Gunpowder.

## Civil war

Two things can split a civilisation or take a city from it.

**Capital captured.** A civil war can split a computer civilisation when its capital is captured. A human civilisation's capital falling does not start one. The conditions are:

- The city captured is the capital.
- The owner of that capital has more than four cities.
- The player's rating is lower than the owner's rating.
- The capture is by force, not by incitement.
- There is a free civilisation slot: one with no units and no cities.

If these hold, a new civilisation appears with a leader and name taken from the same list as the others.

- It receives half the old civilisation's gold and half its military figure.
- It keeps the old civilisation's government and technologies.
- Cities are shared out by landmass. The capital's landmass stays with the old civilisation. Other landmasses are handed to the new civilisation in turn while the new civilisation's population stays at or below the old one's, and only if that share is more than half of what the old civilisation keeps. If the split by landmass is not suitable, the cities furthest from the capital are moved one at a time until a population target is met.
- Units follow the owner of their home city. Units in a city that changes hands are moved with it.
- The new civilisation starts at war with the old one, and holds a grudge against it.
- Each civilisation gets a new capital in the city most central to its cities.

If the conditions are not met, the city is simply taken by the captor.

**Unrest.** A city can also defect without any capture. In a city other than the capital, in a civilisation with more than three cities, a random unrest event after which the city has more unhappy than happy citizens can cause it to join the owner of a nearby city whose contentment is higher, provided that city's score is high enough. The city's food and shields are lost at the same time whether or not it defects.

## Nuclear weapons

A Nuclear unit needs Rocketry. It moves sixteen squares a turn and fights no battle. Attacking with one detonates it on the enemy unit's tile instead. The effects are these.

- The blast strikes the target tile and the eight tiles around it, nine tiles in all.
- Each unit on those tiles is destroyed. A unit on a city tile that has an SDI Defense building survives, but the city still suffers fallout.
- Each city in the blast loses half its citizens, rounded down.
- On each tile in the blast that is neither a city nor a sea tile, there is a two-in-three chance of pollution.
- The victim holds a grudge against the attacker, and the attacker is remembered as having used nuclear weapons. An animation plays, and an attack by another civilisation is announced as the use of nuclear weapons.

When a human player moves a Nuclear unit onto a city owned by someone else, it detonates there instead of entering the city. Other air units are stopped at the city's edge.

Nuclear weapons also cause meltdowns. In one of the player's cities in civil disorder that has a Nuclear Plant, and while the owner does not know Fusion Power, there is a one-in-three chance each turn of a meltdown. The meltdown causes the same population loss and fallout as a nuclear blast but destroys no units. The Nuclear Plant is lost, and a message reports contamination. Computer cities never melt down.

The computer uses Nuclear units through the same attack routine.

## Wonders referred to in this article

| Wonder | Becomes out of date when a civilisation learns | Effect in diplomacy |
|---|---|---|
| Great Wall | Gunpowder | Stops computer tribute demands and war declarations in audiences; protects its owner from wars declared through computer meetings |
| United Nations | never | Stops computer tribute demands and war declarations in audiences |
| Pyramids | Communism | Skips Anarchy (see the [government article](/civilisation/governments)) |
| Women's Suffrage | never | Reduces unhappiness from units abroad (see the [government article](/civilisation/governments)) |
