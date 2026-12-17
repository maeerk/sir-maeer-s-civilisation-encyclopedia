// The game's own art in docs/public/plates. The names are the ones the article
// tables use, so the galleries and the table thumbnails read from one list.
export const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const sets = {
  units: ['Settlers', 'Militia', 'Phalanx', 'Legion', 'Musketeers', 'Riflemen', 'Cavalry', 'Knights', 'Catapult',
    'Cannon', 'Chariot', 'Armor', 'Mech. Inf.', 'Artillery', 'Fighter', 'Bomber', 'Trireme', 'Sail',
    'Frigate', 'Ironclad', 'Cruiser', 'Battleship', 'Submarine', 'Carrier', 'Transport', 'Nuclear', 'Diplomat', 'Caravan'],
  cities: ['City, size 1', 'City, size 5', 'City, size 12', 'Walled city', 'Defended city', 'City in disorder', 'City view houses'],
  citizens: ['Happy', 'Content', 'Unhappy', 'Taxman', 'Scientist', 'Entertainer'],
  terrain: ['Desert', 'Plains', 'Grassland', 'Forest', 'Hills', 'Mountains', 'Tundra', 'Arctic', 'Swamp', 'Jungle', 'Ocean', 'River'],
  resources: ['Oasis', 'Horses', 'Game (Forest)', 'Coal', 'Gold', 'Game (Tundra)', 'Seals', 'Oil', 'Gems', 'Fish'],
  exploration: ['Hut', 'Barbarians'],
  buildings: ['Palace', 'Barracks', 'Granary', 'Temple', 'Marketplace', 'Library', 'Courthouse', 'City Walls', 'Aqueduct',
    'Bank', 'Cathedral', 'University', 'Mass Transit', 'Colosseum', 'Factory', 'Manufacturing Plant', 'SDI Defense', 'Recycling Center',
    'Power Plant', 'Hydro Plant', 'Nuclear Plant', 'SS Structural', 'SS Component', 'SS Module'],
  wonders: ['Pyramids', 'Hanging Gardens', 'Colossus', 'Lighthouse', 'Great Library', 'Oracle', 'Great Wall', 'Magellan\'s Expedition',
    'Michelangelo\'s Chapel', 'Copernicus\' Observatory', 'Shakespeare\'s Theatre', 'Isaac Newton\'s College', 'J.S. Bach\'s Cathedral',
    'Darwin\'s Voyage', 'Hoover Dam', 'Women\'s Suffrage', 'Manhattan Project', 'United Nations', 'Apollo Program', 'SETI Program',
    'Cure for Cancer']
}

export type SetName = keyof typeof sets
