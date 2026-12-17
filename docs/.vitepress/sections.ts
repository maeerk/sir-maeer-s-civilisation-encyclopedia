// One list of every article. The sidebar, top bar and home page all read it,
// so adding an article here makes it show up in all three.
export const sections = [
  {
    text: 'The world',
    terrain: 'grass',
    items: [
      { text: 'Terrain', link: '/world/terrain', about: 'What each tile yields and how it slows armies' },
      { text: 'Resources', link: '/world/resources', about: 'Special tiles worth settling near' },
      { text: 'Exploration', link: '/world/exploration', about: 'The unknown map, huts and barbarians' }
    ]
  },
  {
    text: 'Cities',
    terrain: 'plains',
    items: [
      { text: 'Founding and growth', link: '/cities/growth', about: 'Food, citizens and city size' },
      { text: 'Production', link: '/cities/production', about: 'What a city can make, and how fast' },
      { text: 'Buildings and wonders', link: '/cities/buildings', about: 'What a city can raise' }
    ]
  },
  {
    text: 'Armies',
    terrain: 'mountain',
    items: [
      { text: 'Units', link: '/armies/units', about: 'Attack, defence and movement' },
      { text: 'Combat', link: '/armies/combat', about: 'How a battle is decided' }
    ]
  },
  {
    text: 'Civilisation',
    terrain: 'sea',
    items: [
      { text: 'Nations', link: '/civilisation/nations', about: 'Leaders, personalities and how a game begins' },
      { text: 'Technology', link: '/civilisation/technology', about: 'Research and what it unlocks' },
      { text: 'Governments', link: '/civilisation/governments', about: 'How you rule changes what you earn' },
      { text: 'Diplomacy', link: '/civilisation/diplomacy', about: 'Treaties, demands and war' },
      { text: 'Winning', link: '/civilisation/winning', about: 'The ways a game can end' }
    ]
  }
]
