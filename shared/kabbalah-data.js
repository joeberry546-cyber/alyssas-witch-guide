// Kabbalah — Traditions section
(function (global) {
  const DATA = {
    lede: "The tree of ten emanations",

    intro: [
      "Kabbalah is the mystical tradition of Judaism. The word means “receiving” in Hebrew. It asks how an infinite, unknowable God can relate to a finite world, and answers with a picture of divine light flowing outward through ten stages, the sefirot, often drawn as the Tree of Life.",
      "Outside Judaism, Kabbalah was taken up by Christian scholars and Hermetic magicians from the Renaissance onward. That borrowed version is a different thing from the Jewish tradition, and it is the one that shaped tarot, the Golden Dawn, and most modern Western occultism."
    ],

    related: [
      { href: "traditions/neoplatonism.html", label: "Neoplatonism", desc: "Its emanation pattern echoes through Kabbalah." },
      { href: "traditions/pythagoreanism.html", label: "Pythagoreanism", desc: "Number mysticism, from the Tetractys to gematria." },
      { href: "traditions/golden-dawn.html", label: "Hermetic Order of the Golden Dawn", desc: "Where the Tree of Life became a magical map." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "c. 200–600 CE", text: "The Sefer Yetzirah (“Book of Formation”), a very short text, is written in this broad window. It is described as an antecedent of the later Kabbalistic works." },
            { when: "12th–13th c.", text: "Kabbalah emerges in Occitania, in what is now southern France, as shown by the Bahir." },
            { when: "Late 13th c.", text: "The Zohar, the foundational text of Kabbalah, appears. It was likely written by Moses de León." },
            { when: "16th c.", text: "In Safed, in Ottoman Palestine, Isaac Luria (the Arizal) develops Lurianic Kabbalah, reinterpreting the Zohar. He is considered the father of contemporary Kabbalah." },
            { when: "From the Renaissance", text: "Christian Hebraists and Hermetic occultists begin to study and translate Kabbalistic texts. Pico della Mirandola, in 1486, was among the first to blend Kabbalah with Hermeticism and Neoplatonism." },
            { when: "18th c. onward", text: "Hasidism popularizes Kabbalistic ideas among ordinary Jews." },
            { when: "20th c.", text: "Gershom Scholem leads the academic study of Kabbalah." }
          ]},
          { type: "aside", text: "The spelling often signals which tradition is meant. “Kabbalah” is the usual Jewish spelling, “Cabala” is used for Christian Kabbalah, and “Qabalah” for the Hermetic version." }
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "Ein Sof", text: "“The Infinite.” God in essence, transcendent and unknowable, beyond any description." },
          { type: "term", term: "The sefirot", text: "Ten emanations or attributes through which God sustains creation. They are usually drawn as the Tree of Life: three on each side, a central column, and the physical world at the bottom." },
          { type: "sefirot" },
          { type: "term", term: "Three pillars", text: "In the standard diagram the right-hand column holds expansion and mercy, the left holds structure and severity, and the middle column balances them." },
          { type: "term", term: "Tzimtzum, shevirah, tikkun", text: "Isaac Luria’s story of creation: God contracts to make room for the world (tzimtzum), the vessels holding the divine light shatter (shevirah), and the work of humanity is to repair the world (tikkun olam)." },
          { type: "term", term: "The 22 paths", text: "Hermetic Qabalah links the 22 Hebrew letters to the 22 paths connecting the sefirot. The Golden Dawn matched the 22 Major Arcana of the tarot to them. Tap a path on the diagram above to see its letter and card." },
          { type: "term", term: "A caution", text: "Christian Kabbalah and Hermetic Qabalah developed independently of Jewish Kabbalah, merging its concepts with other traditions. Many popular modern books belong to those traditions or to the New Age movement and don’t represent Jewish Kabbalah accurately. The Jewish tradition has also long limited who should study it, and practical Kabbalah was restricted to a small elite." }
        ]
      },
      {
        title: "My notes",
        blocks: [
          { type: "note", label: "The Tree of Life", paras: [
            "In the Kabbalah, there is a Tree of Life map. As follows:",
            "Keter (crown)",
            "Hokhmah (wisdom)",
            "Binah (intelligence)",
            "Hesed (mercy)",
            "Gevurah (judgement)",
            "Tiferet (beauty)",
            "Netsah (lasting endurance)",
            "Hod (majesty)",
            "Yesod (foundation of the world)",
            "Malkuth (kingdom)",
            "There’s a lot more here. I’ll get into it a bit deeper later on."
          ]}
        ]
      }
    ],

    reading: [
      { label: "Kabbalah (Wikipedia)", href: "https://en.wikipedia.org/wiki/Kabbalah" },
      { label: "Sefirot (Wikipedia)", href: "https://en.wikipedia.org/wiki/Sefirot" },
      { label: "Zohar (Wikipedia)", href: "https://en.wikipedia.org/wiki/Zohar" },
      { label: "Isaac Luria (Wikipedia)", href: "https://en.wikipedia.org/wiki/Isaac_Luria" },
      { label: "Hermetic Qabalah (Wikipedia)", href: "https://en.wikipedia.org/wiki/Hermetic_Qabalah" },
      { label: "Neoplatonism", href: "traditions/neoplatonism.html" },
      { label: "Hermetic Order of the Golden Dawn", href: "traditions/golden-dawn.html" }
    ],

    books: [
      "Gershom Scholem, Major Trends in Jewish Mysticism (1941)",
      "Gershom Scholem, Kabbalah (1974)"
    ],

    sourceNote: "History and core ideas drawn from Wikipedia’s article on Kabbalah. The Pico della Mirandola date and the 22 paths are from general knowledge of the tradition. The path diagram follows the Golden Dawn’s assignments of letters and tarot cards, and later writers and decks differ on a few of them."
  };

  global.KabbalahData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
