// Hermeticism — Traditions section
(function (global) {
  const DATA = {
    lede: "The wisdom of Thrice-Great Hermes",

    intro: [
      "Hermeticism is a philosophical and spiritual tradition built around writings attributed to Hermes Trismegistus, “Thrice-Great Hermes,” a legendary figure who blends the Greek god Hermes with the Egyptian god Thoth. At its heart is the idea that human beings are divine in origin and can return to the divine through gnosis, a direct, experienced kind of knowledge rather than belief.",
      "It became one of the roots of Western esotericism, feeding into alchemy, astrology, Renaissance magic, and many of the movements that come later in this section. Its most famous phrase, “as above, so below,” comes from the Emerald Tablet."
    ],

    related: [
      { href: "traditions/emerald-tablet.html", label: "The Emerald Tablet", desc: "The short, cryptic text at the root of alchemy." },
      { href: "traditions/kybalion.html", label: "The Kybalion", desc: "The seven principles, and where they really come from." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "c. 100–300 CE", text: "The Greek Hermetic writings are composed in Egypt. The best known collection, the Corpus Hermeticum, is seventeen Greek treatises, mostly dialogues in which Hermes teaches a student. Some scholars date it a little earlier." },
            { when: "8th–9th c.", text: "The Emerald Tablet appears in Arabic sources. It reaches Europe in Latin translations in the 12th century." },
            { when: "1460s", text: "Marsilio Ficino translates the Corpus Hermeticum into Latin, setting off a Renaissance Hermetic revival." },
            { when: "1614", text: "Isaac Casaubon studies the Greek and concludes the texts are not the work of an ancient Egyptian priest but date to the second and third centuries CE. Until then, many had believed Hermes was an Egyptian sage who lived before Plato and even Moses." },
            { when: "1888–1908", text: "Hermetic ideas are taken up by modern movements, including the Hermetic Order of the Golden Dawn (1888), and are summarized in The Kybalion (1908)." }
          ]},
          { type: "aside", text: "From alchemy onward, Hermetic ideas run through the Rosicrucians, Freemasonry, and the Golden Dawn, which the later pages in this section follow." }
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "The One, or the All", text: "Ultimate reality goes by many names, including God, Mind (Nous), and the One. It is both beyond the world and present within it." },
          { type: "term", term: "Humanity is divine", text: "Human beings carry a divine spark. You are a small mirror of the whole universe, a microcosm." },
          { type: "term", term: "Gnosis", text: "The goal is direct, lived knowledge of the divine, and of your own divine nature." },
          { type: "term", term: "The soul’s journey", text: "The soul descends through the seven planetary spheres into a body and gathers layers of conditioning on the way. Purification lets it climb back up toward the One." },
          { type: "term", term: "Correspondence", text: "What is above is like what is below. Heavens, earth, and human being mirror each other, so understanding one level helps you understand the rest." },
          { type: "term", term: "The three parts of wisdom", text: "Traditionally alchemy, astrology, and theurgy (divine magic). The phrase comes from the closing lines of the Emerald Tablet." },
          { type: "term", term: "A caution about the Kybalion", text: "The seven principles of The Kybalion are often presented as the core of Hermeticism, but they are a 1908 summary, not ancient doctrine. The Kybalion page has the details." }
        ]
      },
      {
        title: "My notes",
        blocks: [
          { type: "note", paras: [
            "I started my dive with the Kybalion. I heard about it while reading another book on witchcraft and decided to take a look."
          ]},
          { type: "aside", text: "My longer notes are on the Emerald Tablet and Kybalion pages." }
        ]
      }
    ],

    reading: [
      { label: "Hermeticism (Wikipedia)", href: "https://en.wikipedia.org/wiki/Hermeticism" },
      { label: "Corpus Hermeticum (Wikipedia)", href: "https://en.wikipedia.org/wiki/Corpus_Hermeticum" },
      { label: "Hermes Trismegistus (Wikipedia)", href: "https://en.wikipedia.org/wiki/Hermes_Trismegistus" },
      { label: "The Emerald Tablet", href: "traditions/emerald-tablet.html" },
      { label: "The Kybalion", href: "traditions/kybalion.html" },
      { label: "Alchemy", href: "alchemy.html" }
    ],

    books: [
      "Frances Yates, Giordano Bruno and the Hermetic Tradition (1964)",
      "Wouter Hanegraaff, Esotericism and the Academy (2012)"
    ],

    sourceNote: "History drawn from Wikipedia’s articles on Hermeticism and the Emerald Tablet."
  };

  global.HermeticismData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
