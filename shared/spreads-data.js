// Tarot spreads. Card places are in drawing units: each card is 100 wide by 167 tall,
// x and y mark the card's centre, and the list order is the pull order.
const SpreadsData = (() => {
  const row = n => Array.from({ length: n }, (_, i) => ({ x: 50 + i * 114, y: 83.5 }));
  // Points of the Days of the Week star, clockwise from the top (Saturday = 0).
  const point = p => {
    const a = (-90 + p * 360 / 7) * Math.PI / 180;
    return { x: 290 + 240 * Math.cos(a), y: 324 + 240 * Math.sin(a) };
  };
  return {
    SPREADS: [
      {
        title: 'Single Card', note: 'Card of the day. A single card for reflection.',
        width: 100, height: 167, maxWidth: 140, cards: row(1), meanings: []
      },
      {
        title: 'Three Card Spread',
        note: 'There are many possibilities for the three card spread. The most common is 1. Past, 2. Present, 3. Future. But there are many more, as outlined below:',
        width: 328, height: 167, maxWidth: 360, cards: row(3), meanings: [],
        variations: [
          ['Past', 'Present', 'Future'],
          ['Option 1', 'Option 2', 'Option 3'],
          ['Internal', 'External', 'Find Balance'],
          ['Hiding From Self', 'Craving Acknowledgment', 'Truth'],
          ['Fear', 'Ego', 'Solution'],
          ['Current Focus', 'Avoiding', 'How to Let Go'],
          ['Where You Are Now', 'What\u2019s Holding You Back', 'Unrealized Potential'],
          ['Strength', 'Weakness', 'Advice'],
          ['Worked Well', 'Didn\u2019t Work', 'The Lesson'],
          ['Split', 'Pivot or Stay', 'The Result']
        ],
        credit: ['cocktail.collective', 'melanated.mixologist']
      },
      {
        title: 'Five Card Spread', note: 'Slightly more in depth than the three card spread.',
        width: 328, height: 529, maxWidth: 330,
        cards: [{ x: 50, y: 264.5 }, { x: 164, y: 264.5 }, { x: 278, y: 264.5 }, { x: 164, y: 445.5 }, { x: 164, y: 83.5 }],
        meanings: ['Past', 'Present', 'Future', 'Root', 'Crown']
      },
      {
        title: 'Celtic Cross', note: 'A common spread for analyzing a question or situation.',
        width: 526, height: 698, maxWidth: 420,
        cards: [
          { x: 198, y: 349 },
          { x: 198, y: 349, turned: true },
          { x: 198, y: 530 },
          { x: 50, y: 349 },
          { x: 198, y: 168 },
          { x: 346, y: 349 },
          { x: 476, y: 614.5 }, { x: 476, y: 437.5 }, { x: 476, y: 260.5 }, { x: 476, y: 83.5 }
        ],
        meanings: ['Present', 'Challenge', 'Foundation', 'Recent past', 'Goal or crown', 'Near future', 'Self', 'Surroundings', 'Hopes and fears', 'Outcome']
      },
      {
        title: 'Eight Card Check-In',
        note: 'A spread I developed to check in on multiple aspects of life.',
        width: 580, height: 624, maxWidth: 420,
        cards: [{ x: 290, y: 324 }, ...[0, 3, 6, 2, 5, 1, 4].map(point)],
        meanings: ['Influencer', 'Physical', 'Mental', 'Emotional', 'Financial/Career', 'Spiritual', 'Relationships/Sexual', 'Creative']
      }
    ]
  };
})();
