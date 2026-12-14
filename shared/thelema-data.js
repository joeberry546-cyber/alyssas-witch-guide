// Thelema — Traditions section
(function (global) {
  const DATA = {
    lede: "Do what thou wilt, and the search for True Will",

    intro: [
      "Thelema is a religious and magical philosophy founded in the early 1900s by Aleister Crowley (1875–1947), an English writer and ceremonial magician. The name comes from the Greek word for “will.” Its central text is The Book of the Law, which Crowley said was dictated to him in Cairo in 1904.",
      "It grew out of the Golden Dawn, which Crowley joined in 1899, and draws on Rosicrucian currents and Theosophy as well. Crowley remains a controversial figure, and the modern Thelemic orders disagree among themselves about his legacy."
    ],

    related: [
      { href: "traditions/golden-dawn.html", label: "Hermetic Order of the Golden Dawn", desc: "Where Crowley learned ceremonial magic." },
      { href: "traditions/wicca.html", label: "Wicca", desc: "Gardner borrowed from Crowley’s writings." },
      { href: "traditions/kabbalah.html", label: "Kabbalah", desc: "The Tree of Life runs through Crowley’s system." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "1875", text: "Aleister Crowley is born on October 12 in Leamington Spa, England." },
            { when: "1899", text: "He joins the Hermetic Order of the Golden Dawn." },
            { when: "1904", text: "In Cairo, during his honeymoon with Rose Kelly, Crowley writes The Book of the Law (Liber AL vel Legis), one chapter a day on April 8, 9, and 10. He said it was dictated by Aiwass, whom he later identified as his Holy Guardian Angel." },
            { when: "1906", text: "He co-founds the A∴A∴ with George Cecil Jones, to teach a graded system of attainment." },
            { when: "1911–1913", text: "He writes The Vision and the Voice (1911) and, in Moscow, the Gnostic Mass (1913)." },
            { when: "1919–1923", text: "The Equinox, his journal of magic, runs from 1919 to 1923." },
            { when: "1920s", text: "The Ordo Templi Orientis (O.T.O.) adopts The Book of the Law as its central scripture." },
            { when: "1946–1947", text: "Jack Parsons (1914–1952) conducts the Babalon Working in February and March 1946. Crowley dies in 1947, and Thelemites observe his death on December 1." },
            { when: "1950s onward", text: "Later developments include Kenneth Grant’s Typhonian Ordo Templi Orientis, James Lees’s English Qaballa (first reported in 1979), and Nema Andahadna’s Maat Magick (the Horus-Maat Lodge, 1979)." }
          ]},
          { type: "aside", text: "The word thelema appears often in the Septuagint and New Testament, usually for God’s will. François Rabelais used it in the 16th century for the Abbey of Thélème, whose rule was to do what one wills." }
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "The Law of Thelema", text: "“Do what thou wilt shall be the whole of the Law.” It is tied to finding one’s True Will, which Crowley distinguished from ordinary ego-driven desires. It is not a license to do whatever you like." },
          { type: "term", term: "Love under will", text: "“Love is the law, love under will” is the second principle. “Every man and every woman is a star” completes the trio." },
          { type: "term", term: "The Great Work", text: "The pursuit of one’s True Will. Crowley identified the True Will with the Holy Guardian Angel." },
          { type: "term", term: "The deities", text: "Nuit, the highest, Hadit, the point of manifestation, and Ra-Hoor-Khuit, a form of Horus associated with the Sun and active magick. The book’s “New Aeon” was inaugurated by Crowley’s Invocation of Horus in 1904." },
          { type: "term", term: "Magick", text: "Crowley spelled it with a “k” and defined it as causing change in accordance with Will." },
          { type: "term", term: "Practice", text: "Yoga, rituals such as the Lesser Ritual of the Pentagram, Liber Samekh, and Liber Resh, and the Gnostic Mass, the central rite of the O.T.O. and Ecclesia Gnostica Catholica." },
          { type: "term", term: "Holy days", text: "March 20 (Feast of the Supreme Ritual), April 8–10 (Feast of the Three Days), August 12 (Feast of the Prophet and His Bride), October 12 (Crowley’s birthday), and December 1 (his death)." }
        ]
      }
    ],

    reading: [
      { label: "Thelema (Wikipedia)", href: "https://en.wikipedia.org/wiki/Thelema" },
      { label: "Aleister Crowley (Wikipedia)", href: "https://en.wikipedia.org/wiki/Aleister_Crowley" },
      { label: "The Book of the Law (Wikipedia)", href: "https://en.wikipedia.org/wiki/The_Book_of_the_Law" },
      { label: "Ordo Templi Orientis (Wikipedia)", href: "https://en.wikipedia.org/wiki/Ordo_Templi_Orientis" },
      { label: "Hermetic Order of the Golden Dawn", href: "traditions/golden-dawn.html" },
      { label: "Wicca", href: "traditions/wicca.html" }
    ],

    books: [
      "Lawrence Sutin, Do What Thou Wilt: A Life of Aleister Crowley (2000)",
      "Richard Kaczynski, Perdurabo: The Life of Aleister Crowley"
    ],

    sourceNote: "History and core ideas drawn from Wikipedia’s article on Thelema. The remark that Crowley remains controversial is from general knowledge."
  };

  global.ThelemaData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
