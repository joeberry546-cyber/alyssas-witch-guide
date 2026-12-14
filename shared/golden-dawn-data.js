// Hermetic Order of the Golden Dawn — Traditions section
(function (global) {
  const DATA = {
    lede: "The school that systematized Western magic",

    intro: [
      "The Hermetic Order of the Golden Dawn was a secret society founded in London in the late 1880s by three Freemasons: William Wynn Westcott, Samuel Liddell MacGregor Mathers, and William Robert Woodman. It lasted only about fifteen years as a unified order, yet it did more than any other group to shape modern Western occultism.",
      "It gathered Qabalah, tarot, astrology, alchemy, and ritual magic into one graded curriculum, with the Tree of Life as the map. Women were admitted on an equal footing with men. Much of what is now called “witchcraft” borrows from its ideas."
    ],

    related: [
      { href: "traditions/kabbalah.html", label: "Kabbalah", desc: "The Tree of Life as the order’s map." },
      { href: "traditions/rosicrucians.html", label: "Rosicrucians", desc: "The order’s hierarchy drew on a Rosicrucian society." },
      { href: "traditions/freemasonry.html", label: "Freemasonry", desc: "The founders were Masons." },
      { href: "tarot.html", label: "Tarot", desc: "The Golden Dawn’s tarot teachings shaped modern decks." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "1887", text: "Westcott decodes the Cipher Manuscripts, the documents on which the order was built. The hierarchy drew on the Societas Rosicruciana in Anglia." },
            { when: "1888", text: "The Isis-Urania Temple opens in London, alongside the Osiris Temple in Weston-super-Mare and the Horus Temple in Bradford. Later temples follow in Edinburgh (Amen-Ra, 1893) and Paris (Ahathoor, 1893)." },
            { when: "1890", text: "The claimed contact with Anna Sprengel, a German Rosicrucian said to have authorized the temple and given honorary grades, ends. This is Westcott’s account, not established fact." },
            { when: "c. 1896–1897", text: "Westcott leaves the order." },
            { when: "1900", text: "Mathers initiates Aleister Crowley in Paris over the objections of the London temple, and the London adepts move to remove Mathers." },
            { when: "1903", text: "The order splits. Isis-Urania and Stella Matutina go one way, and Mathers’s loyalists follow Alpha et Omega." },
            { when: "Late 1930s–1978", text: "Most temples close or go dormant by the late 1930s. The Bristol Hermes Temple lasts until 1970, and Whare Ra in New Zealand until 1978." },
            { when: "1977 onward", text: "Revivals follow, including the Hermetic Order of the Golden Dawn, Inc. (1977), the Thelemic Order of the Golden Dawn (1990), and the Open Source Order of the Golden Dawn (2002–2019)." }
          ]},
          { type: "aside", text: "Notable members included W. B. Yeats, Florence Farr, Maud Gonne, Arthur Machen, Algernon Blackwood, Aleister Crowley, Evelyn Underhill, Arthur Edward Waite, and Pamela Colman Smith." }
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "The three orders", text: "The First Order taught Qabalah, the elements, astrology, tarot, and geomancy. The Second Order (Ruby Rose and Golden Cross) taught practical magic, including scrying, astral travel, and alchemy. A Third Order of “Secret Chiefs” was believed to guide the other two." },
          { type: "term", term: "Grades on the Tree of Life", text: "Each grade of the order was mapped onto the Tree of Life, so that moving up through the degrees meant moving up the Tree." },
          { type: "term", term: "A synthesis", text: "The order combined streams that earlier pages in this section follow: Hermeticism, Kabbalah, alchemy, and the Rosicrucian and Masonic traditions of initiation." },
          { type: "term", term: "Legacy", text: "The order strongly influenced Wicca, Thelema, and 20th-century Western occultism. Waite co-created the Rider–Waite tarot deck, with art by Pamela Colman Smith." }
        ]
      }
    ],

    reading: [
      { label: "Hermetic Order of the Golden Dawn (Wikipedia)", href: "https://en.wikipedia.org/wiki/Hermetic_Order_of_the_Golden_Dawn" },
      { label: "William Wynn Westcott (Wikipedia)", href: "https://en.wikipedia.org/wiki/William_Wynn_Westcott" },
      { label: "S. L. MacGregor Mathers (Wikipedia)", href: "https://en.wikipedia.org/wiki/MacGregor_Mathers" },
      { label: "Kabbalah", href: "traditions/kabbalah.html" },
      { label: "Rosicrucians", href: "traditions/rosicrucians.html" },
      { label: "Tarot", href: "tarot.html" }
    ],

    books: [
      "Israel Regardie, The Golden Dawn (1937–1940)",
      "Ellic Howe, The Magicians of the Golden Dawn (1972)",
      "Mary K. Greer, Women of the Golden Dawn (1995)"
    ],

    sourceNote: "History and core ideas drawn from Wikipedia’s article on the Hermetic Order of the Golden Dawn. The article gives 1887 as the formation date and 1888 for the Isis-Urania Temple."
  };

  global.GoldenDawnData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
