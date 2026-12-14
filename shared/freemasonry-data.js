// Freemasonry — Traditions section
(function (global) {
  const DATA = {
    lede: "A system of morality, veiled in allegory",

    intro: [
      "Freemasonry is a fraternal organization that traces its roots to the guilds of medieval stonemasons. It describes itself as a system of morality, veiled in allegory and illustrated by symbols. Members meet in local lodges and move through degrees using ritual drama and the symbols of masons’ tools.",
      "It is not an esoteric order in the strict sense, but it is where much Western esotericism lived and traveled. Its symbolism and degrees took in Rosicrucian and Hermetic ideas, and the founders of the Golden Dawn were all Freemasons."
    ],

    related: [
      { href: "traditions/rosicrucians.html", label: "Rosicrucians", desc: "Rosicrucian-inspired rites entered Masonry." },
      { href: "traditions/golden-dawn.html", label: "Hermetic Order of the Golden Dawn", desc: "Founded by three Freemasons." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "14th c. onward", text: "Documents and traditions reach back to the medieval stonemason guilds. The “Old Charges” begin with the Regius Poem (c. 1425). Minutes from the Lodge of Edinburgh (Mary’s Chapel) show continuity from an operative lodge in 1598." },
            { when: "1717", text: "On 24 June, the Grand Lodge of London and Westminster, later the Premier Grand Lodge of England, is founded." },
            { when: "1725–1736", text: "Grand Lodges form in Ireland (1725) and Scotland (1736). Lodges appear in Pennsylvania between 1715 and 1731." },
            { when: "1751 and 1813", text: "A rival “Antient” Grand Lodge forms in England in 1751. The two English Grand Lodges merge in 1813 as the United Grand Lodge of England (UGLE)." },
            { when: "1775–1784", text: "Prince Hall and others are initiated into a military lodge in 1775 and receive a warrant for African Lodge No. 459 in 1784." },
            { when: "1875", text: "The Grand Orient de France drops the requirement of belief in God, and UGLE withdraws recognition in response." },
            { when: "1882–1999", text: "Maria Deraismes is initiated in 1882, and mixed lodges follow. In 1999, UGLE acknowledges two women’s grand lodges as regular “in all but the participants.”" }
          ]},
          { type: "aside", text: "In 1803, J. G. Buhle proposed that Freemasonry grew out of Rosicrucianism. Rosicrucian-inspired rites such as the Rectified Scottish Rite appeared in the late 18th century." }
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "The lodge and the degrees", text: "The lodge is the basic unit, and each Grand Lodge or Grand Orient is independent, with no worldwide governing body. The three Craft (Blue Lodge) degrees are Entered Apprentice, Fellow Craft, and Master Mason, modeled on the medieval guild grades." },
          { type: "term", term: "Symbols from the trade", text: "Symbols come mainly from stonemasons’ tools, above all the square and compasses. The degrees use them as lessons in conduct and character." },
          { type: "term", term: "The Temple and Hiram Abiff", text: "The degree ceremonies center on the Temple of Solomon and the legend of Hiram Abiff, acted out as a ritual drama." },
          { type: "term", term: "The Grand Architect", text: "A divine figure is referred to as the Grand Architect of the Universe. Anglo-American lodges require belief in a supreme being and a sacred law book on the altar." },
          { type: "term", term: "Charity and mutual support", text: "Charity is one of Freemasonry’s primary purposes, and members take oaths of mutual support. Political and religious discussion is kept out of lodge meetings in the Anglo-American tradition." },
          { type: "term", term: "Further degrees", text: "Concordant bodies offer more degrees: the Scottish Rite with 33 degrees, and the York Rite with Royal Arch, Cryptic Masonry, and Knights Templar." },
          { type: "term", term: "Different traditions", text: "Anglo-American Freemasonry is male-only and requires belief in a supreme being. Continental or “Liberal” Freemasonry has moved beyond those rules. Prince Hall Freemasonry grew up because early American lodges refused African Americans, and most U.S. Grand Lodges now recognize it." },
          { type: "term", term: "Is it a religion?", text: "It depends on the tradition. Anglo-American lodges require belief in a supreme being, while the Grand Orient de France has said it is not a religion. Secret handshakes and passwords are nominally secret but appear in public sources." }
        ]
      }
    ],

    reading: [
      { label: "Freemasonry (Wikipedia)", href: "https://en.wikipedia.org/wiki/Freemasonry" },
      { label: "Prince Hall Freemasonry (Wikipedia)", href: "https://en.wikipedia.org/wiki/Prince_Hall_Freemasonry" },
      { label: "United Grand Lodge of England", href: "https://www.ugle.org.uk/" },
      { label: "Rosicrucians", href: "traditions/rosicrucians.html" },
      { label: "Hermetic Order of the Golden Dawn", href: "traditions/golden-dawn.html" }
    ],

    sourceNote: "History and core ideas drawn from Wikipedia’s article on Freemasonry."
  };

  global.FreemasonryData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
