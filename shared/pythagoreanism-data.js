// Pythagoreanism — Traditions section
(function (global) {
  const DATA = {
    lede: "Number, harmony, and the soul’s long journey",

    intro: [
      "Pythagoreanism is the philosophy and way of life associated with Pythagoras of Samos, born around 570 BCE. Pythagoras left no writings, and most of what survives about him comes from later authors who mixed fact and legend, so the man and the myths are hard to separate.",
      "What lasted is a set of ideas: that number explains the nature of reality, that the cosmos is ordered like music, and that the soul is immortal and moves from body to body. Those ideas flowed into Plato, then Neoplatonism, and from there into Kabbalah’s number mysticism and Renaissance magic."
    ],

    related: [
      { href: "traditions/neoplatonism.html", label: "Neoplatonism", desc: "Where Pythagorean ideas were carried forward." },
      { href: "traditions/emerald-tablet.html", label: "The Emerald Tablet", desc: "The four elements in the Tetractys." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "c. 570 BCE", text: "Pythagoras is born on Samos. He is said to have travelled in Egypt and Babylonia before leaving Samos around 530 BCE." },
            { when: "c. 530 BCE", text: "He founds a community at Croton in southern Italy. It is described as a secret society, and it gains political influence in the city." },
            { when: "c. 508 BCE", text: "Attacks on the Pythagoreans, led by Cylon of Croton, force Pythagoras to flee to Metapontium. He dies shortly afterward." },
            { when: "c. 450 BCE", text: "Further attacks on Pythagorean communities across southern Italy reportedly kill many members. By about 400 BCE most Pythagorean philosophers have left Italy." },
            { when: "4th c. BCE", text: "The schools die out. The mathematically minded Pythagoreans are absorbed into Plato’s Academy." },
            { when: "1st c. BCE–2nd c. CE", text: "Neopythagoreanism revives the tradition, with figures such as Nicomachus of Gerasa, Apollonius of Tyana, and Numenius of Apamea. Neopythagoreans often credited their own ideas to Pythagoras to gain authority." },
            { when: "3rd c. CE", text: "Neopythagoreanism merges into Neoplatonism. Its number lore travels on through Boethius and the medieval quadrivium, Kabbalah, and Kepler’s work on cosmic harmony." }
          ]},
          { type: "aside", text: "Ancient sources describe two groups. The akousmatikoi (“those who listen”) kept his sayings as doctrine and stressed silence and simple living. The mathēmatikoi (“those who learn”) pursued mathematics and science. Scholars debate how much that split existed in Pythagoras’s own lifetime." }
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "Number as the principle of reality", text: "Numbers were thought to explain the nature of things. Pythagoreans pictured them as arrangements of dots and gave them symbolic meanings, such as three standing for beginning, middle, and end." },
          { type: "term", term: "The Tetractys", text: "The sum 1 + 2 + 3 + 4 = 10 was considered perfect, and ten dots arranged in a triangle became the school’s sacred symbol." },
          { type: "tetractys" },
          { type: "term", term: "Harmony", text: "Musical intervals were tied to simple ratios: the octave is 2:1, the fifth 3:2, and the fourth 4:3. If music is number, the thinking went, then number must shape the universe too." },
          { type: "term", term: "Harmony of the spheres", text: "The orderly motion of the heavenly bodies was believed to make a harmonious sound, called musica universalis. Later astrologers, musicians, and astronomers kept the idea alive." },
          { type: "term", term: "Metempsychosis", text: "The soul is immortal and passes from body to body. Orphism held a similar belief, but differed on whether liberation from the cycle was possible." },
          { type: "term", term: "A way of life", text: "Followers kept strict daily rules, practiced purification, avoided meat and beans, and, in the stricter group, kept silence." },
          { type: "term", term: "A caution", text: "The Pythagorean theorem is credited to Pythagoras, but the attribution comes from later authors. Treat claims about him with the same care." }
        ]
      },
      {
        title: "My notes",
        blocks: [
          { type: "note", label: "The Tetractys", paras: [
            "There is much more to Pythagoreanism than I will touch on here at this point. But, I wanted to write down what I learned about the Tetractys, which is just 10 points arranged in a triangle. Think of the standard arrangement of ten bowling pins.",
            "Line 1 is unity: the source.",
            "Line 2 is duality, or polarity (male/female; yin/yang; etc.).",
            "Line 3 is harmony, the third thing that reconciles the duality.",
            "Line 4 is manifestation or material completeness (4 elements).",
            "Together they form the Decad, or the perfect whole.",
            "Also, line 1 is fire: the source, 2 is water, 3 is air, and 4 is earth, just like in the Emerald Tablet. Creation comes from the source through the duality of active and receptive energies, goes through the air and gains motion, life, etc. (breath of life), and finally is made manifest in earth in physical form.",
            "It is also the beginning of geometry. A point is 0 dimensions, 2 points define a line, 3 points define a plane and 4 points define a solid."
          ]},
          { type: "aside", text: "My thoughts on whether creation runs top down or bottom up are on the Emerald Tablet page." }
        ]
      }
    ],

    reading: [
      { label: "Pythagoreanism (Wikipedia)", href: "https://en.wikipedia.org/wiki/Pythagoreanism" },
      { label: "Pythagoras (Wikipedia)", href: "https://en.wikipedia.org/wiki/Pythagoras" },
      { label: "Tetractys (Wikipedia)", href: "https://en.wikipedia.org/wiki/Tetractys" },
      { label: "Pythagoras (Stanford Encyclopedia of Philosophy)", href: "https://plato.stanford.edu/entries/pythagoras/" },
      { label: "Neoplatonism", href: "traditions/neoplatonism.html" },
      { label: "The Emerald Tablet", href: "traditions/emerald-tablet.html" }
    ],

    books: [
      "Walter Burkert, Lore and Science in Ancient Pythagoreanism (1972)",
      "Charles H. Kahn, Pythagoras and the Pythagoreans: A Brief History (2001)"
    ],

    sourceNote: "History and core ideas drawn from Wikipedia’s article on Pythagoreanism."
  };

  global.PythagoreanismData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
