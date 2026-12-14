// Rosicrucians — Traditions section
(function (global) {
  const DATA = {
    lede: "The brotherhood that may never have existed",

    intro: [
      "Rosicrucianism is a spiritual movement influenced by esoteric Christianity and Hermeticism, symbolized by the Rose Cross. It began in the early 17th century with a few anonymous pamphlets announcing a secret brotherhood of sages and a coming “reformation of the whole world.”",
      "Historians have found no proof that the brotherhood described in those pamphlets existed. What is certain is the effect: the manifestos set off a wave of excitement, and Rosicrucian ideas and symbols fed straight into Freemasonry and, later, the Golden Dawn."
    ],

    related: [
      { href: "traditions/freemasonry.html", label: "Freemasonry", desc: "Absorbed Rosicrucian degrees and symbols." },
      { href: "traditions/golden-dawn.html", label: "Hermetic Order of the Golden Dawn", desc: "Grew out of a Rosicrucian society." },
      { href: "alchemy.html", label: "Alchemy", desc: "Read symbolically in the manifestos." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "1378 (legend)", text: "The manifestos say that “Father Brother C.R.C.,” later named Christian Rosenkreuz, was born in this year and lived 106 years. He supposedly studied in the Middle East, and his order had no more than eight members, who vowed to heal the sick without payment." },
            { when: "c. 1610–1614", text: "The Fama Fraternitatis circulates in manuscript among German occultists, then is published at Cassel in 1614." },
            { when: "1615", text: "The Confessio Fraternitatis is published in Frankfurt, answering the confusion and criticism that followed the Fama." },
            { when: "1616", text: "The third manifesto, The Chymical Wedding of Christian Rosenkreutz, appears, also anonymous." },
            { when: "1622", text: "Mysterious posters in Paris stir a “Rosicrucian furore.”" },
            { when: "1710", text: "Samuel Richter founds the Golden and Rosy Cross, a hierarchical secret society. The first genuine Rosicrucian groups probably appear around 1763." },
            { when: "Late 18th c.", text: "Rosicrucian-inspired Masonic rites emerge, including the Rectified Scottish Rite and the 18th degree of the Ancient and Accepted Scottish Rite." },
            { when: "1860s–1915", text: "Modern groups form: the Societas Rosicruciana in Anglia (1860s), the Rosicrucian Fellowship (1909), and AMORC (incorporated in the U.S. in 1915). The Lectorium Rosicrucianum follows in 1924." }
          ]},
          { type: "aside", text: "Johann Valentin Andreae is considered a possible author of the Fama. He later called the Chymical Wedding a ludibrium, a parody. Many scholars see the manifestos as hoaxes or allegories, but the debate over whether they were a hoax or a disguised real movement continues." }
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "Universal reformation", text: "The manifestos promised a “universal reformation of mankind” through a science grounded in esoteric truth, to replace the quarrels of the age." },
          { type: "term", term: "A blend of streams", text: "Their content draws on Qabalah, Hermeticism, alchemy, and Christian mysticism." },
          { type: "term", term: "Alchemy as spiritual work", text: "Scholars generally read the alchemy in the texts as symbolic and spiritual, not literal." },
          { type: "term", term: "The Rose Cross", text: "The movement’s emblem, a rose at the center of a cross. It has been read in many ways, including as the soul unfolding within the body." },
          { type: "term", term: "Invisible college", text: "Figures such as Michael Maier, Robert Fludd, and Thomas Vaughan engaged with Rosicrucian ideas. The “Invisible College” of natural philosophers is often cited as a precursor of the Royal Society, founded in 1660." }
        ]
      }
    ],

    reading: [
      { label: "Rosicrucianism (Wikipedia)", href: "https://en.wikipedia.org/wiki/Rosicrucianism" },
      { label: "Fama Fraternitatis (Wikipedia)", href: "https://en.wikipedia.org/wiki/Fama_Fraternitatis" },
      { label: "Christian Rosenkreuz (Wikipedia)", href: "https://en.wikipedia.org/wiki/Christian_Rosenkreuz" },
      { label: "AMORC (rosicrucian.org)", href: "https://www.rosicrucian.org/" },
      { label: "Freemasonry", href: "traditions/freemasonry.html" },
      { label: "Hermetic Order of the Golden Dawn", href: "traditions/golden-dawn.html" }
    ],

    books: [
      "Frances Yates, The Rosicrucian Enlightenment (1972)"
    ],

    sourceNote: "History and core ideas drawn from Wikipedia’s article on Rosicrucianism. The reading of the Rose Cross as the soul in the body is a common interpretation and is not from the article."
  };

  global.RosicruciansData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
