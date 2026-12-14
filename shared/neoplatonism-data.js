// Neoplatonism — Traditions section
(function (global) {
  const DATA = {
    lede: "The ladder back to the One",

    intro: [
      "Neoplatonism is the name modern scholars give to the form of Platonism that grew up in the Roman Empire from the 3rd century CE, beginning with Plotinus. Its followers simply thought of themselves as Platonists. It pictures all of reality as flowing outward from a single, utterly simple source called the One, and it treats the human task as a journey back.",
      "It is the great bridge of this section. Pythagorean number-lore flows into it, and from it come streams into Christian, Islamic, and Jewish thought, Kabbalah, and the Renaissance magic of Ficino and Pico."
    ],

    related: [
      { href: "traditions/pythagoreanism.html", label: "Pythagoreanism", desc: "One of the older streams Neoplatonism gathered up." },
      { href: "traditions/hermeticism.html", label: "Hermeticism", desc: "Revived alongside Neoplatonism in Renaissance Florence." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "c. 205–270 CE", text: "Plotinus, widely regarded as the founder of Neoplatonism, teaches that all things flow from the One. He studied under Ammonius Saccas, said to have seen Plato and Aristotle as being in harmony. His student Porphyry (c. 233–c. 309) edited his writings into the Enneads." },
            { when: "c. 245–c. 325", text: "Iamblichus reshapes the school, adding a hierarchy of divine beings and theurgy, ritual practice meant to help the embodied soul return to the divine." },
            { when: "c. 410–485", text: "A revived Academy is founded in Athens around 410. Its best-known head, Proclus (412–485), builds one of the most elaborate systems of the school." },
            { when: "529", text: "The emperor Justinian I closes the Athenian school, because of its professors’ active paganism." },
            { when: "4th–12th c.", text: "Neoplatonism lives on inside other traditions. Augustine was shaped by it, and the 6th-century writer known as Pseudo-Dionysius carried it deep into medieval Christian mysticism. Islamic thinkers such as al-Farabi and Avicenna, and Jewish thinkers such as Solomon ibn Gabirol, adapted it to monotheism." },
            { when: "1484–1492", text: "Marsilio Ficino translates Plotinus’s works into Latin. Giovanni Pico della Mirandola (1463–1494) blends Neoplatonism with Hermetic and Kabbalistic ideas, and the Renaissance revival of Neoplatonism and Hermeticism begins to shape Western esotericism." }
          ]},
          { type: "aside", text: "Neopythagoreanism, the revival of Pythagorean ideas from the 1st century BCE, merged into Neoplatonism in the 3rd century CE." }
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "The One", text: "The transcendent first principle, beyond being and non-being, and the source of everything. It is so simple that no description fits it." },
          { type: "term", term: "Nous (Intellect)", text: "The first emanation from the One. It holds the Platonic Forms, the eternal patterns that everything else copies." },
          { type: "term", term: "The World Soul", text: "Emanates from Nous and gives rise to the material, sensible world that we live in." },
          { type: "term", term: "Emanation", text: "Reality does not get made at one moment, as in a craftsman’s workshop. It flows out from the One in successive levels, each a little less unified than the one before." },
          { type: "term", term: "Return (henosis)", text: "The soul’s purpose is to turn back toward the One. The final goal is union with it, which Plotinus describes as a direct experience rather than a belief." },
          { type: "term", term: "Theurgy", text: "Iamblichus’s answer to how a soul that is stuck in a body can climb back: ritual acts that work with the divine order, not only philosophical contemplation." },
          { type: "term", term: "Why it matters here", text: "The same pattern, a source, a descent, and a return, shows up in Hermeticism and Kabbalah, which is part of why historians group these traditions together." }
        ]
      }
    ],

    reading: [
      { label: "Neoplatonism (Wikipedia)", href: "https://en.wikipedia.org/wiki/Neoplatonism" },
      { label: "Plotinus (Wikipedia)", href: "https://en.wikipedia.org/wiki/Plotinus" },
      { label: "Iamblichus (Wikipedia)", href: "https://en.wikipedia.org/wiki/Iamblichus" },
      { label: "Plotinus (Stanford Encyclopedia of Philosophy)", href: "https://plato.stanford.edu/entries/plotinus/" },
      { label: "Neo-Platonism (Internet Encyclopedia of Philosophy)", href: "https://iep.utm.edu/neoplato/" },
      { label: "Pythagoreanism", href: "traditions/pythagoreanism.html" },
      { label: "Hermeticism", href: "traditions/hermeticism.html" }
    ],

    books: [
      "Plotinus, The Enneads (edited by Porphyry)",
      "Gregory Shaw, Theurgy and the Soul: The Neoplatonism of Iamblichus (1995)"
    ],

    sourceNote: "History and core ideas drawn from Wikipedia’s article on Neoplatonism."
  };

  global.NeoplatonismData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
