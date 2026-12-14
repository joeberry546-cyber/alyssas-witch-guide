// Metals — planetary, alloy, and modern metal correspondences.
// Structured so it can later feed the correspondence database:
// each entry has id, group, planet, day, element, keywords, history, working, links, sources.
(function (global) {
  const INTRO = "For most of history only seven metals were known, and each was matched to one of the seven classical planets. Alchemists arranged them as a ladder by planetary sphere, from heavy, dull lead (Saturn, the farthest) inward to silver (the Moon, the nearest), with untarnishing gold (the Sun) at the center. Follow the arrows to walk it. Alloys and newer metals came later, so their associations are more personal and vary from source to source.";

  const ORDER_NOTE = {
    title: "A note on the order",
    paragraphs: [
      "The tiles follow the order of the planetary spheres, from Saturn, the farthest, to the Moon, the nearest. This is the sequence most sources number, and it puts gold, the Sun's metal, at the center.",
      "You will also see \"lead to gold\" described as an ascent of purification, from the dullest metal to the most perfect. The sources I read don't agree on the steps in between, and one that describes the ladder this way still numbers it in sphere order, ending at silver. So I treat lead to gold as a story about the Great Work, not as a separate order for the tiles.",
      "Nick Kollerstrom ranks the metals by physical qualities such as luster, resonance, and conductivity, and gets the exact reverse: silver, mercury, copper, gold, iron, tin, lead. That also matches the planets' speeds across the sky, from the Moon to Saturn. Read it back to front and it is the same ladder the tiles show."
    ],
    sources: ["kollerstrom", "aurum"]
  };

  const SOURCES = {
    kollerstrom: { label: "Kollerstrom, The Sevenfold Pattern", href: "https://alchemywebsite.com/kollerstrom_sevenfold.html" },
    getty: { label: "Getty, Art of Alchemy symbols", href: "https://www.getty.edu/research/exhibitions_events/exhibitions/alchemy/AoA_symbols.pdf" },
    aurum: { label: "Aurum Cordis, The Seven Metals", href: "https://mbaldwinsmith.github.io/aurum-cordis/pages/seven-metals.html" },
    grimoire: { label: "Grimoire encyclopedia: Magical Metals", href: "https://grimoire-3sj.pages.dev/encyclopedia/magical-metals" },
    copper: { label: "Grimoire encyclopedia: Copper", href: "https://grimoire-3sj.pages.dev/encyclopedia/copper-metal" },
    chemeurope: { label: "Classical planets in Western alchemy", href: "https://www.chemeurope.com/en/encyclopedia/Classical_planets_in_Western_alchemy.html" },
    tenmetals: { label: "Ten Magickal Metals and Their Uses", href: "https://aulavirtual.cui.edu.ar/blog/pippin2luv/741563283641925632-ten-magickal-metals-and-their-uses-in-witchcraft" },
    basics: { label: "Magical Metals: The Basics", href: "https://siae2.carder.gov.co/blog/badkittos-spellandfolklore/651556979962249216-magical-metals-the-basics" },
    uyldert: { label: "Uyldert, Metal Magic (book)", href: null },
    cunningham: { label: "Cunningham, Encyclopedia of Crystal, Gem & Metal Magic (book)", href: null }
  };

  const L_DAYS = { label: "Days of the Week", href: "days.html" };
  const L_ASTRO = { label: "Astrology", href: "astrology.html" };
  const L_GREEK = { label: "Greek and Roman deities", href: "deities/greek-roman.html" };
  const L_NORSE = { label: "Norse deities", href: "deities/norse.html" };
  const L_ALCH = { label: "Alchemy", href: "alchemy.html" };

  const GROUPS = [
    { id: "seven", title: "The Seven", sub: "The classical planetary metals, in order of the spheres from Saturn to the Moon. Follow the arrows." },
    { id: "alloys", title: "Alloys", sub: "Blends of the seven. Folk practice tends to treat an alloy as carrying the nature of its parents." },
    { id: "modern", title: "Modern and non-traditional", sub: "Metals found or named after the old system was set. None of these has a classical ruler, so treat the associations as modern and personal." }
  ];

  const METALS = [
    // ---------- THE SEVEN ----------
    { id: "lead", group: "seven", name: "Lead", symbol: "Pb", planet: "Saturn", planetGlyph: "♄", day: "Saturday (Saturn's Day)", element: "Earth",
      keywords: ["Boundaries", "binding", "banishing", "endings", "discipline", "patience", "karmic work"],
      history: "Lead is the first and heaviest rung of the alchemists' ladder, tied to Saturn, the slowest-moving of the old planets. It stood for the prima materia, the dull raw starting point from which the Great Work begins. The Romans used it for pipes (the Latin plumbum gives us 'plumbing'), and lead poisoning is still called saturnism.",
      working: "Lead is for what needs to be held firm or brought to a close: a binding, a boundary, a banishing, or a hard lesson. Work with it by representation only, such as the glyph ♄ drawn on a gray stone or written on paper. Lead is toxic, so please don't handle the real metal in your practice.",
      links: [L_DAYS, L_ASTRO, L_ALCH], sources: ["aurum", "getty", "chemeurope", "grimoire"] },

    { id: "tin", group: "seven", name: "Tin", symbol: "Sn", planet: "Jupiter", planetGlyph: "♃", day: "Thursday (Thor's Day)", element: "Air",
      keywords: ["Expansion", "luck", "abundance", "generosity", "law and justice", "wisdom"],
      history: "Tin belongs to Jupiter, the largest planet and ruler of growth and good fortune. Smelted with copper it makes bronze, which gave tin great value in the ancient world. Britain was so rich in it that Greek and Roman writers called it the Tin Isles. Working tin is called whitesmithing, because it stays pale where iron blackens.",
      working: "Tin is a metal of widening things: opportunity, prosperity, fairness, and generosity. Use it when you want a situation to grow or a verdict to come out fair. Its link to bronze also makes it a good partner for any working about power gained through craft.",
      links: [L_DAYS, L_ASTRO, L_GREEK, L_NORSE], sources: ["tenmetals", "getty", "grimoire"] },

    { id: "iron", group: "seven", name: "Iron", symbol: "Fe", planet: "Mars", planetGlyph: "♂", day: "Tuesday (Tyr's Day)", element: "Fire",
      keywords: ["Protection", "courage", "strength", "boundaries", "cutting ties", "will"],
      history: "Iron belongs to Mars, the red planet of war, and its rusty color probably helped that pairing. It gave its name to an age, because iron tools and weapons reshaped the ancient world. Folklore across Europe holds that cold iron keeps away spirits and fae, which is why horseshoes hang over doors and nails go into thresholds.",
      working: "Iron is the metal of protection and resolve. Use it to guard a doorway, to steel your nerve, or to cut something loose. A nail, horseshoe, or key is an easy way to bring it into a working. Pair it with Tuesday for courage and decisive action.",
      links: [L_DAYS, L_ASTRO, L_GREEK, L_NORSE], sources: ["getty", "kollerstrom", "grimoire", "basics"] },

    { id: "gold", group: "seven", name: "Gold", symbol: "Au", planet: "Sun", planetGlyph: "☉", day: "Sunday (Sun's Day)", element: "Fire",
      keywords: ["Vitality", "success", "sovereignty", "illumination", "confidence", "divine favor"],
      history: "Gold has always been tied to the Sun, since it never tarnishes and glows the color of daylight. Alchemists placed it at the center of the ladder and made it the goal of the Great Work, the perfected form every other metal was thought to be reaching toward. The old texts treat the link between gold and the Sun as so fundamental that it defines both.",
      working: "Gold is for radiance and self-possession: stepping into your own authority, lighting up a goal, or calling in success and good health. A gold-colored candle, a gold coin, or a small gold piece serves well. Work with it on Sunday or in a solar hour.",
      links: [L_DAYS, L_ASTRO, L_ALCH], sources: ["kollerstrom", "aurum", "getty", "grimoire"] },

    { id: "copper", group: "seven", name: "Copper", symbol: "Cu", planet: "Venus", planetGlyph: "♀", day: "Friday (Freyja's Day)", element: "Water",
      keywords: ["Love", "beauty", "harmony", "healing", "energy flow", "connection"],
      history: "Copper is Venus's metal. Its Latin name, cuprum, comes from Cyprus, the island sacred to the goddess of love. Early mirrors were polished copper or bronze, which is why Venus's symbol is a hand mirror. In Egypt, copper and bronze were associated with Hathor, and her ritual rattle, the sistrum, was often made of them.",
      working: "Copper conducts, so it suits anything about moving energy between people or places: love, friendship, beauty, reconciliation, and gentle healing. Use copper wire, a coin, or a small bowl. Friday is its natural day, and it blends well with rose and green.",
      links: [L_DAYS, L_ASTRO, L_GREEK, L_NORSE], sources: ["copper", "getty", "grimoire"] },

    { id: "mercury", group: "seven", name: "Mercury (Quicksilver)", symbol: "Hg", planet: "Mercury", planetGlyph: "☿", day: "Wednesday (Odin's Day)", element: "Water or Air (sources differ)",
      keywords: ["Communication", "change", "travel", "wit", "adaptability", "messages"],
      history: "Quicksilver is the only metal that is liquid at ordinary temperatures, which suited it to the swift messenger planet. It is the one metal that kept its planetary name in modern chemistry. Alchemists treated it as a fundamental principle of all metals, and it was central to their idea that metals could change.",
      working: "Mercury is for words, movement, and quick thinking: writing, study, safe travel, negotiating, or shifting your perspective. Work with it by representation only, using a mirror, a glass bead, or the glyph ☿. The real metal is toxic, so please never handle it.",
      links: [L_DAYS, L_ASTRO, L_GREEK, L_NORSE, L_ALCH], sources: ["getty", "chemeurope", "grimoire"] },

    { id: "silver", group: "seven", name: "Silver", symbol: "Ag", planet: "Moon", planetGlyph: "☽", day: "Monday (Moon Day)", element: "Water",
      keywords: ["Intuition", "dreams", "scrying", "reflection", "emotional flow", "protection"],
      history: "Silver has been tied to the Moon for as long as the pairing has been recorded, and the old texts describe the link as one that defines both. Its cool white shine matches moonlight, and its tendency to tarnish and be polished bright again echoes the Moon's cycle. Refiners once separated silver from lead by heating it, a link between the two ends of the ladder.",
      working: "Silver is the metal of intuition and reflection. A silver bowl of water makes a classic scrying vessel, and silver rings or charms suit dreamwork, emotional healing, and quiet protection. It pairs well with Monday and the full moon.",
      links: [L_DAYS, L_ASTRO, L_ALCH], sources: ["kollerstrom", "getty", "otherworldly"] },

    // ---------- ALLOYS ----------
    { id: "brass", group: "alloys", name: "Brass", symbol: "Cu+Zn", planet: "Blend of copper (Venus) and zinc", planetGlyph: "♀", day: "Friday, or any day", element: "Blend",
      keywords: ["Communication", "sound", "opening doors", "resilience", "warmth"],
      history: "Brass is copper mixed with zinc. The more copper it has, the more golden it looks, and the more zinc, the more silvery and hard. Ancient smiths made it long before anyone isolated zinc itself. Its warm gold color made it a popular stand-in for gold in everyday objects.",
      working: "Folk practice links brass with sound and speech, as in bells, horns, and keys, so it suits workings for being heard and for opening doors. A brass bell is a good tool for marking the start or end of a ritual. Think of it as Venus's warmth sharpened by zinc's protective edge.",
      links: [L_DAYS, L_ASTRO], sources: ["tenmetals", "basics"] },

    { id: "bronze", group: "alloys", name: "Bronze", symbol: "Cu+Sn", planet: "Blend of copper (Venus) and tin (Jupiter)", planetGlyph: "♃", day: "Friday or Thursday", element: "Blend",
      keywords: ["Power with beauty", "craft", "status", "endurance", "ritual tools"],
      history: "Bronze is copper mixed with a smaller share of tin, roughly 85% to 15%. It gave its name to the Bronze Age and was the material of high-status objects, from swords to ritual vessels. Early mirrors and sacred rattles were often made of it.",
      working: "Bronze combines Venus and Jupiter, so it fits workings where charm and authority meet: leadership, negotiation, ceremony, and honoring your craft. Bells, bowls, and mirrors in bronze make fitting altar pieces.",
      links: [L_DAYS, L_ASTRO, L_GREEK], sources: ["tenmetals", "grimoire", "copper"] },

    { id: "steel", group: "alloys", name: "Steel", symbol: "Fe+C", planet: "Mars (iron, refined)", planetGlyph: "♂", day: "Tuesday (Tyr's Day)", element: "Fire",
      keywords: ["Cutting", "discipline", "directed will", "defense", "precision"],
      history: "Steel is iron with a little carbon added, which makes it harder and keener than iron alone. It is the metal of knives, swords, and needles. Stainless steel is a modern relative that resists rust, and modern lists often tie it to permanence.",
      working: "Where iron guards, steel cuts and directs. A steel knife is the classic tool for tracing a circle, cutting cords, or carving candles, and it carries Mars's focus without ceremony. Use it when you want clarity, precision, and the nerve to act on it.",
      links: [L_DAYS, L_ASTRO, L_GREEK, L_NORSE], sources: ["grimoire", "basics"] },

    // ---------- MODERN ----------
    { id: "zinc", group: "modern", name: "Zinc", symbol: "Zn", planet: "No classical ruler", planetGlyph: "", day: "Any", element: "Earth",
      keywords: ["Protection", "warding", "shielding", "preservation"],
      history: "Smiths used zinc for centuries inside brass without ever isolating it, and pure zinc was not clearly separated until the 1700s. That is why it is missing from the old list of seven. Today zinc coats iron to keep it from rusting.",
      working: "Zinc's modern magical reputation is protective: warding, shielding, and slipping under notice. The galvanizing image helps, a thin coat that protects what lies beneath. Use it when you want a quiet layer of defense.",
      links: [L_ASTRO], sources: ["basics", "tenmetals"] },

    { id: "nickel", group: "modern", name: "Nickel", symbol: "Ni", planet: "No classical ruler", planetGlyph: "", day: "Any", element: "Earth",
      keywords: ["Permanence", "glamour", "opening doors", "everyday luck"],
      history: "Miners in Germany once found a reddish ore that looked like copper but would not yield any, and blamed a mischievous spirit, calling it Kupfernickel, or 'Old Nick's copper.' Axel Cronstedt isolated the new metal in 1751. Today it is best known in coins and in chrome and stainless plating.",
      working: "Nickel appears in modern lists for a polished, durable surface: glamour, permanence, and smooth passage through doors. A coin in a pocket is an easy way to carry it. It is a good choice for workings about steady, ordinary luck.",
      links: [L_ASTRO], sources: ["basics"] },

    { id: "aluminum", group: "modern", name: "Aluminum", symbol: "Al", planet: "No classical ruler", planetGlyph: "", day: "Any", element: "Air",
      keywords: ["Innovation", "lightness", "reflection", "technology", "shielding"],
      history: "Aluminum was once rarer and more precious than gold, because it was so hard to extract. A new smelting method in the 1880s made it cheap, and it became the metal of aircraft and foil. Its glow and lightness make it feel like silver's modern cousin.",
      working: "Associations here are mostly modern and personal. Aluminum suits workings about the future, technology, reflecting something back, or lifting a heavy situation. Foil is a handy tool for wrapping, shielding, or reflecting.",
      links: [L_ASTRO], sources: [] },

    { id: "titanium", group: "modern", name: "Titanium", symbol: "Ti", planet: "No classical ruler", planetGlyph: "", day: "Any", element: "Earth",
      keywords: ["Endurance", "resilience", "strength without weight", "ancient power"],
      history: "Martin Klaproth named titanium in 1795 after the Titans of Greek myth, the older generation of gods. It is strong, light, and resists corrosion, which is why it shows up in aircraft and in medical implants.",
      working: "Titanium is a good symbol for resilience: strength that doesn't weigh you down. Call on it for workings about endurance, recovery, or drawing on very old strength. These associations are modern and open to your own choice.",
      links: [L_GREEK], sources: [] },

    { id: "platinum", group: "modern", name: "Platinum", symbol: "Pt", planet: "No classical ruler", planetGlyph: "", day: "Any", element: "Fire or Earth (modern, varies)",
      keywords: ["Rarity", "commitment", "refinement", "lasting value"],
      history: "Indigenous peoples of South America worked platinum long before Europeans noticed it. The Spanish called it platina, 'little silver,' and at first treated it as a nuisance in their silver mines. It is rare, dense, and does not tarnish, which has made it a symbol of enduring value.",
      working: "Platinum suits workings about lasting commitment, refinement, and things of rare worth. Some modern writers treat it as a higher octave of silver or gold. The pairing is a matter of taste, so use whichever association feels right to you.",
      links: [L_ASTRO], sources: [] },

    { id: "uranium", group: "modern", name: "Uranium", symbol: "U", planet: "Uranus (modern association)", planetGlyph: "♅", day: "Any", element: "Air",
      keywords: ["Sudden change", "awakening", "rebellion", "invention"],
      history: "Martin Klaproth named uranium after Uranus, the planet found only a few years earlier. The naming went from planet to metal, not the other way, so this pairing is modern and not traditional. Some modern alchemists carry it on to the other outer planets.",
      working: "Uranium is for jolts of awakening and breaking out of ruts. It is radioactive, so use it by symbol only, such as the glyph ♅. Please never source or handle the real material.",
      links: [L_ASTRO], sources: ["chemeurope", "getty"] },

    { id: "neptunium", group: "modern", name: "Neptunium", symbol: "Np", planet: "Neptune (modern association)", planetGlyph: "♆", day: "Any", element: "Water",
      keywords: ["Dreams", "dissolution", "mysticism", "illusion"],
      history: "Neptunium was the first element made beyond uranium, created in a laboratory in 1940, and it was named for Neptune, the next planet after Uranus. As with uranium, the name follows the planet. The pairing is modern.",
      working: "Neptunium is for dissolving boundaries: dreamwork, mystical states, and letting go of a rigid picture. It is radioactive and man-made, so keep it symbolic, using the glyph ♆ or deep blue-green water.",
      links: [L_ASTRO], sources: ["chemeurope", "getty"] },

    { id: "plutonium", group: "modern", name: "Plutonium", symbol: "Pu", planet: "Pluto (modern association)", planetGlyph: "♇", day: "Any", element: "Fire or Water (modern, varies)",
      keywords: ["Transformation", "death and rebirth", "power", "what lies beneath"],
      history: "Plutonium was made soon after neptunium, in 1940 and 1941, and named for Pluto, the next body out. Its history is bound up with the atomic age, so its associations lean toward immense power and irreversible change. The pairing is modern.",
      working: "Plutonium is for deep transformation and facing hidden power. It is among the most hazardous materials on earth, so work only with symbols, such as the glyph ♇ or a dark stone like obsidian. Treat it as a deeply serious correspondence.",
      links: [L_ASTRO], sources: ["chemeurope", "getty"] }
  ];

  // fix: add the one source referenced for silver
  SOURCES.otherworldly = { label: "Otherworldly Oracle: Magical Metals", href: "https://otherworldlyoracle.com/magical-metals" };

  global.MetalsData = { INTRO, ORDER_NOTE, SOURCES, GROUPS, METALS };
})(window);
