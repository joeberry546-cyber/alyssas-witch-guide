// Theosophy — Traditions section
(function (global) {
  const DATA = {
    lede: "Wisdom from East and West, gathered into one",

    intro: [
      "Theosophy is a spiritual movement that began with the Theosophical Society, founded in New York in 1875 by Helena Blavatsky, Henry Steel Olcott, and William Quan Judge. It draws on Neoplatonism, Hinduism, and Buddhism, and scholars classify it as both a new religious movement and a form of Western esotericism.",
      "Its importance here is reach. Theosophy introduced Asian religious ideas to a wide Western audience, and it fed directly into the New Age movement and into many 20th-century occult groups. Its claims, especially about hidden “Masters,” rest on Blavatsky’s own say-so."
    ],

    related: [
      { href: "traditions/neoplatonism.html", label: "Neoplatonism", desc: "A major source of Theosophy’s emanation cosmology." },
      { href: "traditions/golden-dawn.html", label: "Hermetic Order of the Golden Dawn", desc: "A contemporary, with overlapping members and ideas." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "1875", text: "The Theosophical Society is founded in New York City on 7 September by Helena Blavatsky, Henry Steel Olcott, and William Quan Judge." },
            { when: "1877 and 1888", text: "Blavatsky publishes Isis Unveiled (1877) and The Secret Doctrine (1888), which become central texts." },
            { when: "Early 1880s", text: "Blavatsky and Olcott establish the Society’s headquarters at Adyar, near Madras (now Chennai), India." },
            { when: "1891–1897", text: "After Blavatsky’s death in 1891, Judge leads the American section, which secedes in 1895. Katherine Tingley founds Lomaland at Point Loma, San Diego, in 1897." },
            { when: "1907 onward", text: "Annie Besant succeeds Olcott in 1907. Charles Leadbeater proclaims Jiddu Krishnamurti the World Teacher, which causes major disputes. Krishnamurti later repudiates the claim and leaves the Society, which loses a significant share of its membership." },
            { when: "1912–1913", text: "Rudolf Steiner founds the Anthroposophical Society in 1912 and is expelled from the Theosophical Society in 1913." },
            { when: "1928", text: "Membership peaks at about 45,000. Today the global Theosophical Society reports roughly 26,606 members in 70 countries." }
          ]},
          { type: "aside", text: "Blavatsky said her teachings came from secret adepts, or “Masters,” believed to be centered in Tibet and to guide the movement." }
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "One divine Absolute", text: "Monism: a single divine reality underlies everything, and the universe unfolds from it by emanation, much as in Neoplatonism." },
          { type: "term", term: "Maya", text: "The world as we see it is illusory, in the sense of the Indian concept of maya." },
          { type: "term", term: "Karma and reincarnation", text: "Souls are reborn, and actions shape what comes next." },
          { type: "term", term: "Spiritual evolution", text: "Souls evolve through many lives toward reunion with the divine." },
          { type: "term", term: "Universal brotherhood", text: "Universal brotherhood and social improvement are the movement’s guiding values." },
          { type: "term", term: "Influence", text: "Theosophy helped introduce Asian religious ideas to the West and influenced Indian cultural pride and the Buddhist revival. Gandhi’s interest in the Bhagavad Gita was partly sparked by Theosophists. Its ideas shaped abstract art (Kandinsky, Mondrian, Hilma af Klint), Irish literature (Yeats), and music (Scriabin). It also influenced the New Age movement, the I AM Activity, the Church Universal and Triumphant, and Alice Bailey’s Arcane School." }
        ]
      }
    ],

    reading: [
      { label: "Theosophy (Wikipedia)", href: "https://en.wikipedia.org/wiki/Theosophy" },
      { label: "Helena Blavatsky (Wikipedia)", href: "https://en.wikipedia.org/wiki/Helena_Blavatsky" },
      { label: "Theosophical Society (Wikipedia)", href: "https://en.wikipedia.org/wiki/Theosophical_Society" },
      { label: "Theosophical Society in America", href: "https://www.theosophical.org/" },
      { label: "Theosophical Society, Adyar (international headquarters)", href: "https://www.ts-adyar.org/" },
      { label: "Neoplatonism", href: "traditions/neoplatonism.html" }
    ],

    books: [
      "Helena Blavatsky, Isis Unveiled (1877)",
      "Helena Blavatsky, The Secret Doctrine (1888)",
      "Joscelyn Godwin, The Theosophical Enlightenment (1994)"
    ],

    sourceNote: "History and core ideas drawn from Wikipedia’s article on Theosophy. The publication years of Blavatsky’s two books are from general knowledge."
  };

  global.TheosophyData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
