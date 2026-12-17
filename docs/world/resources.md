# Special resources

A special resource is a bonus that sits on a square of a particular terrain. Each special replaces the square's normal output with its own. The special's terrain, movement cost and defence stay the same as the base terrain; only food, shields and trade change.

<Plates set="resources" />

## Special resources table

Each row gives the base terrain, the special's name, and the square's output with the special. The "Change" column shows the difference from the plain terrain.

| Base terrain | Special resource | Food | Shields | Trade | Change |
|---|---|---|---|---|---|
| Desert | Oasis | 3 | 1 | 0 | +3 food |
| Plains | Horses | 1 | 3 | 0 | +2 shields |
| Grassland | Grassland | 2 | 1 | 0 | none |
| Forest | Game | 3 | 2 | 0 | +2 food |
| Hills | Coal | 1 | 2 | 0 | +2 shields |
| Mountains | Gold | 0 | 1 | 6 | +6 trade |
| Tundra | Game | 3 | 0 | 0 | +2 food |
| Arctic | Seals | 2 | 0 | 0 | +2 food |
| Swamp | Oil | 1 | 4 | 0 | +4 shields |
| Jungle | Gems | 1 | 0 | 4 | +4 trade |
| Ocean | Fish | 3 | 0 | 2 | +2 food |
| River | River | 2 | 1 | 1 | none |

For comparison, the plain terrains produce these outputs (food, shields, trade):

- Desert 0, 1, 0; Plains 1, 1, 0; Grassland 2, 1, 0; Forest 1, 2, 0; Hills 1, 0, 0; Mountains 0, 1, 0; Tundra 1, 0, 0; Arctic 0, 0, 0; Swamp 1, 0, 0; Jungle 1, 0, 0; Ocean 1, 0, 2; River 2, 1, 1.

The Grassland and River specials add nothing, so they look no different from the plain terrain.

Movement cost and defence are the same on a special square as on its base terrain. See the [terrain article](/world/terrain) for those figures.

## Oasis

Oasis is the special resource of Desert. It gives Desert three food instead of none. Because the special output is a fixed replacement, irrigating an Oasis square adds the irrigation bonus on top of it, as it does for plain Desert.

## Where specials are placed

- Specials are not stored with the map. Whether a square has a special is worked out from its position each time it is needed, using a seed that is set from the clock at start-up and kept with the saved game.
- The map is divided into four-by-four blocks. Each block has exactly one candidate square, chosen by the seed, and that square has a special. The top and bottom two rows of the map never have one, so a block that falls partly in those rows may have none.
- A special can sit on any terrain, including Ocean. Which special it is depends on the square's terrain at that moment.

## Changing terrain changes the special

Because a special depends on the square's position and its current terrain, changing the terrain changes the special too. For example, a square that is a Forest with Game becomes a Plains with Horses if the Forest is cleared to Plains, provided that square is one of the special positions.
