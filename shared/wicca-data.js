// Wicca — Traditions section
(function (global) {
  const DATA = {
    lede: "A modern craft, and the wheel it turns",

    intro: [
      "Wicca is a modern religion of witchcraft that took shape in England in the middle of the 20th century. Scholars classify it as a new religious movement, a form of modern paganism, and a part of Western esotericism. It is centered on a Goddess and a God, on a ritual circle, and on a yearly cycle of seasonal festivals.",
      "It was built from the sources earlier in this section: ceremonial magic, Freemasonry, Thelema, Theosophy, and Spiritualism. It is not an unbroken survival of ancient witch-cults, a claim that has been disproven."
    ],

    related: [
      { href: "traditions/neopaganism.html", label: "Neopaganism", desc: "The wider family of modern pagan religions." },
      { href: "wheel.html", label: "Wheel of the Year", desc: "The eight sabbats Wiccans celebrate." },
      { href: "traditions/thelema.html", label: "Thelema", desc: "One of Wicca’s sources." },
      { href: "traditions/golden-dawn.html", label: "Hermetic Order of the Golden Dawn", desc: "Another source, through its ritual." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "1828 and 1921", text: "German professor Karl Ernest Jarcke first expresses the “witch-cult” theory in 1828. Egyptologist Margaret Murray promotes it in The Witch-Cult in Western Europe (1921). Most of her peers rejected the theory, and later research has disproven it." },
            { when: "1921–1950", text: "Wicca develops in England, drawing on ceremonial magic, Aleister Crowley’s Thelema, Freemasonry, Spiritualism, Theosophy, and other sources." },
            { when: "Late 1930s–1940s", text: "Gerald Gardner, a retired civil servant, claims to have been initiated into a coven in the New Forest. In the 1940s he founds the Bricket Wood coven with his wife Donna." },
            { when: "1951–1954", text: "The Witchcraft Act 1735 is repealed in 1951, allowing the religion to grow publicly. Gardner introduces Wicca to the public in 1954." },
            { when: "1950s", text: "Doreen Valiente joins Gardner and helps shape the liturgy, including the “Charge of the Goddess.” In 1958 the Bricket Wood coven adopts the four Lesser Sabbats (the solstices and equinoxes)." },
            { when: "1960s", text: "The name “Wicca” is first recorded in 1962, and becomes standard. Gardner dies in 1964, and Alex Sanders later founds Alexandrian Wicca. The religion spreads to the United States and Australia." },
            { when: "1970s onward", text: "New U.S. traditions emerge, including Feri, the 1734 Tradition, and Dianic Wicca. Self-initiation books spread in the 1980s and 1990s, and the film The Craft (1996) popularizes witchcraft among young people." }
          ]}
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "A Goddess and a God", text: "Most Wiccans venerate a Goddess (often the Triple Goddess) and a God (often the Horned God). Views range from literal deities to Jungian archetypes, and Wiccans may be theists, atheists, or agnostics." },
          { type: "term", term: "Esbats and sabbats", text: "Esbats are lunar rites, and sabbats are seasonal festivals. Most Wiccans observe eight sabbats, together called the Wheel of the Year." },
          { type: "term", term: "Ritual", text: "Practitioners typically cast a magic circle, invoke the elements (air, fire, water, earth, and spirit), and may perform spellwork. The pentacle is the most common symbol." },
          { type: "term", term: "Ethics", text: "Many Wiccans follow the Wiccan Rede, which includes the phrase “an it harm none, do what ye will.” The Threefold Law holds that actions return to the actor threefold. There is no single universal moral code." },
          { type: "term", term: "Magic", text: "Many Wiccans believe in magic, which they often see as a natural force rather than a supernatural one." },
          { type: "term", term: "Traditions", text: "British Traditional Wicca (Gardnerian, Alexandrian, and Algard) traces lineage to Gardner and uses a three-degree initiation system. Other lineaged traditions include Cochrane’s Craft, the 1734 Tradition, Feri, and Dianic Wicca. Eclectic and solitary Wiccans are now more numerous than lineaged ones, especially in the United States." },
          { type: "term", term: "Covens and authority", text: "Covens are typically led by a High Priest and High Priestess and usually have five to ten initiates. Wicca has no overarching organizational structure." }
        ]
      }
    ],

    reading: [
      { label: "Wicca (Wikipedia)", href: "https://en.wikipedia.org/wiki/Wicca" },
      { label: "Gerald Gardner (Wikipedia)", href: "https://en.wikipedia.org/wiki/Gerald_Gardner_(Wiccan)" },
      { label: "Doreen Valiente (Wikipedia)", href: "https://en.wikipedia.org/wiki/Doreen_Valiente" },
      { label: "Covenant of the Goddess", href: "https://www.cog.org/" },
      { label: "Neopaganism", href: "traditions/neopaganism.html" },
      { label: "Wheel of the Year", href: "wheel.html" }
    ],

    books: [
      "Ronald Hutton, The Triumph of the Moon (1999)",
      "Margot Adler, Drawing Down the Moon (1979)"
    ],

    sourceNote: "History and core ideas drawn from Wikipedia’s article on Wicca. The two books are from general knowledge."
  };

  global.WiccaData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
