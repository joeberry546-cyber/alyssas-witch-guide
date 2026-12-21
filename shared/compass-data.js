// The Witch's Compass: four roads, after Elwynn Green, Between the Horns (2026), pp. 53-60.
// Summaries are in Alyssa's guide's own words. The only direct quote is the opening line.
(function (global) {
  const QUOTE = {
    text: 'You cannot be a witch and be lost, for you were born to wander.',
    by: 'Elwynn Green, Between the Horns, p. 54'
  };

  const INTRO = [
    'In this system, a witch does not get lost: the four directions are roads, each with its own element, season, animal and tools. The correspondences here are Green\u2019s own. They differ from some other systems, where air is placed in the East.'
  ];

  const ROADS = [
    {
      id: 'east', name: 'The East Road', tag: 'Red spirits of fire',
      swatch: '#B5382E', colorName: 'Red', element: 'Fire', season: 'Spring',
      tools: 'Besom, knife, flame, cord',
      virtue: 'Action', animal: 'Serpent', realm: 'Celestial',
      summary: 'In Green\u2019s system, the East is the road of fire and spring, tied to action and new beginnings. It is the road of will: the witch draws on the serpent\u2019s energy for strength and fertility, and on the dawn\u2019s light for protection.'
    },
    {
      id: 'south', name: 'The South Road', tag: 'White spirits of earth',
      swatch: '#F7F3E6', colorName: 'White', element: 'Earth', season: 'Summer',
      tools: 'Stone blades and arrowheads, clay fetishes, iron tools',
      virtue: 'Matter', animal: 'Hare', realm: 'Terrestrial',
      summary: 'The South is the road of earth and summer, concerned with the physical world. Through it, the witch can reach earth spirits and learn the plants and creatures around them, which leads to healing knowledge, or wortcunning, along with prosperity and growth.'
    },
    {
      id: 'west', name: 'The West Road', tag: 'Gray spirits of water',
      swatch: '#8A8F8C', colorName: 'Gray', element: 'Water', season: 'Autumn',
      tools: 'Cauldron, cup',
      virtue: 'Effect', animal: 'Toad', realm: 'Terrestrial',
      summary: 'The West is the road of water and autumn, and of emotion. Green pairs its toad with both healing and death, a reminder that transformation often means shedding old layers of the self. He notes that the witch is drawn to this road even though others tend to avoid it.'
    },
    {
      id: 'north', name: 'The North Road', tag: 'Black spirits of air',
      swatch: '#2B2620', colorName: 'Black', element: 'Air', season: 'Winter',
      tools: 'Fumigation, skulls, bells and other sound-making tools, wands, staves, stangs',
      virtue: 'Thought', animal: 'Crow', realm: 'Celestial',
      summary: 'The North is the road of air and winter, tied to thought, memory, and communication. It is where ancestors and in-between spirits are said to dwell, and where omens and portents are read. Green also presents it as a counterpart to the East.'
    }
  ];

  const CITATION = 'Elwynn Green, Between the Horns: A Book of Liminal Witchcraft (Weiser Books, 2026), 53\u201360.';

  global.CompassData = { QUOTE, INTRO, ROADS, CITATION };
})(window);
