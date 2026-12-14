// Neopaganism — Traditions section
(function (global) {
  const DATA = {
    lede: "Modern paths inspired by old religions",

    intro: [
      "Modern paganism, often called Neopaganism, is a range of new religious movements influenced by the indigenous beliefs of pre-modern peoples across Europe, North Africa, and the Near East. Its groups share no single set of beliefs, practices, or texts.",
      "The important word is “modern.” These are living religions built in the last two centuries, not unbroken survivals of ancient ones, even when they draw on ancient sources. Some are naturalistic, and some are atheopagan, with no belief in literal deities at all."
    ],

    related: [
      { href: "traditions/wicca.html", label: "Wicca", desc: "The best known modern pagan religion." },
      { href: "wheel.html", label: "Wheel of the Year", desc: "The calendar shared by Wicca and Druidry." },
      { href: "deities/greek-roman.html", label: "Greek and Roman", desc: "Pantheons that reconstructionists revive." },
      { href: "deities/norse.html", label: "Norse", desc: "Heathenry draws on these gods." },
      { href: "deities/celtic.html", label: "Celtic", desc: "A source for Druidry and Celtic paganism." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "15th c.", text: "In Rome, the academy of Julius Pomponius Laetus, a follower of Gemistos Plethon, is dissolved in 1468. The term “neo-pagan” itself is coined in the 19th century for Renaissance and Romanticist classical revivals." },
            { when: "18th–19th c.", text: "Romanticism and national movements drive interest in European folk customs, which were widely assumed to be pre-Christian survivals. The 19th century also sees a Viking revival and the Völkisch movement in Germany." },
            { when: "1920s–1950s", text: "Margaret Murray’s witch-cult theory, now rejected by historians, is promoted in the 1920s. Gerald Gardner claims a 1939 initiation, and Wicca develops from his British Traditional Wicca. Doreen Valiente’s “Charge of the Goddess” dates to the mid-1950s." },
            { when: "1960s", text: "Neo-Druidism revives, and the Order of Bards, Ovates and Druids is established in 1964. “Pagan” first appears as a self-designation in 1964–65, and Oberon Zell-Ravenheart popularizes “pagan” and “neo-pagan” from 1967." },
            { when: "1979–1983", text: "Margot Adler’s Drawing Down the Moon and Starhawk’s The Spiral Dance (both 1979) raise public awareness. Ár nDraíocht Féin (ADF) is founded in 1983." },
            { when: "1980s–1990s", text: "Large festivals in the 1980s and the growth of the internet in the 1990s spur further diversification. After the Soviet Union’s collapse in 1991, religious freedom expands across Russia and the newly independent states." }
          ]}
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "A spectrum of approaches", text: "At one end is reconstructionism, which seeks to revive historical religions, such as Romuva, Heathenry, Roman Traditionalism, and Hellenism. At the other is eclecticism, which blends traditions, such as Wicca, Thelema, Druidry, the Goddess Movement, and Discordianism. Scholars say the divide is “neither as absolute nor as straightforward as it might appear.”" },
          { type: "term", term: "Many gods, or none", text: "Polytheism is common, though some groups are monotheistic and some are naturalistic or atheopagan." },
          { type: "term", term: "Nature and the Earth", text: "Animism, pantheism, and panentheism are widespread, along with reverence for nature and the Earth." },
          { type: "term", term: "Ritual and the calendar", text: "Practices include ritual aimed at altered states, offerings, and domestic worship. Public rituals follow a calendar, and Wicca and Druidry use a Wheel of the Year with eight festivals. A significant number of pagans believe in magic." },
          { type: "term", term: "A caution about ancient claims", text: "Contemporary paganism has been prone to “fakelore.” Many “Grandmother Stories” of secret ancestral traditions were later admitted to be invented. Scholars also disagree about whether to treat all “pagan” religions worldwide as one category." },
          { type: "term", term: "Some groups have exclusionary or extremist elements", text: "Some groups restrict membership by ethnicity, and some Germanic groups have been infiltrated by white supremacist ideologies. Most modern pagans reject this." }
        ]
      }
    ],

    reading: [
      { label: "Modern Paganism (Wikipedia)", href: "https://en.wikipedia.org/wiki/Modern_Paganism" },
      { label: "Wicca (Wikipedia)", href: "https://en.wikipedia.org/wiki/Wicca" },
      { label: "Heathenry (Wikipedia)", href: "https://en.wikipedia.org/wiki/Heathenry_(new_religious_movement)" },
      { label: "Druidry (Wikipedia)", href: "https://en.wikipedia.org/wiki/Modern_Druidry" },
      { label: "Wicca", href: "traditions/wicca.html" },
      { label: "Wheel of the Year", href: "wheel.html" }
    ],

    books: [
      "Ronald Hutton, The Triumph of the Moon (1999)",
      "Margot Adler, Drawing Down the Moon (1979)",
      "Starhawk, The Spiral Dance (1979)"
    ],

    sourceNote: "History and core ideas drawn from Wikipedia’s article on Modern Paganism. The last point in Core ideas, that most modern pagans reject exclusionary groups, is from general knowledge."
  };

  global.NeopaganismData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
