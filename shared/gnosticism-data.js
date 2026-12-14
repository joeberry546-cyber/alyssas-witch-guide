// Gnosticism — Traditions section
(function (global) {
  const DATA = {
    lede: "The divine spark in a flawed world",

    intro: [
      "Gnosticism is the name given to a family of early Christian and related movements that taught salvation through gnosis, direct knowledge of one’s own divine origin. Many of them held that the material world was made by a flawed lesser being, not by the true, hidden God.",
      "Because most of its writings were destroyed by its opponents, our picture of it was thin until a hidden library of Gnostic texts was found in Egypt in 1945. Scholars now debate whether “Gnosticism” is even a single, coherent category."
    ],

    related: [
      { href: "traditions/neoplatonism.html", label: "Neoplatonism", desc: "Plotinus argued against Gnostic dualism." },
      { href: "traditions/hermeticism.html", label: "Hermeticism", desc: "Another gnosis-centered tradition from the same era." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "1st–2nd c. CE", text: "The origins are obscure and disputed. Gnostic ideas developed among early Christian and other groups, and the oldest text clearly known to be Gnostic, the Apocryphon of John, dates to the mid-2nd century. Scholars have proposed roots in Second Temple Judaism, Middle Platonism, Persian traditions, and early Pauline and Johannine thought." },
            { when: "c. 100–c. 180", text: "Valentinus, born in Alexandria, founds Valentinianism after being passed over for bishop of Rome." },
            { when: "2nd c.", text: "Basilides founds a school in Alexandria that survives in Egypt until the late 4th century. Marcion preaches in Rome around 150, teaching a radical split between the Old Testament creator and the higher God of Jesus. Some scholars do not consider him Gnostic." },
            { when: "c. 185", text: "Irenaeus of Lyons, a Christian heresiologist, denounces Gnostic ideas as heresy. Plotinus and later Neoplatonists also opposed Gnostic dualism and pessimism." },
            { when: "216–276", text: "Mani lives, and founds Manichaeism, a dualist religion linked to Gnostic traditions that rivaled Christianity in the third century." },
            { when: "1209–1229", text: "The Albigensian Crusade greatly reduces the Cathars, who were accused by their enemies of Gnostic traits, though they apparently did not emphasize gnosis." },
            { when: "1945", text: "A collection of early Christian and Gnostic texts is found at Nag Hammadi in Egypt, including the Gospel of Thomas and the Apocryphon of John. It renews scholarly interest." }
          ]},
          { type: "aside", text: "Mandaeism is the only surviving Gnostic religion from antiquity, with roughly 60,000 to 70,000 adherents, mainly in southern Iraq and Iran." }
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "A hidden God and a flawed maker", text: "A hidden, uncorrupted supreme being (the Monad) is set against a flawed demiurge who created the material world." },
          { type: "term", term: "The Pleroma and the aeons", text: "The pleroma is the region of light, populated by emanations called aeons." },
          { type: "term", term: "Sophia", text: "Sophia (“Wisdom”), whose unauthorized act led to the demiurge’s creation." },
          { type: "term", term: "Archons", text: "Subordinate powers that rule the material realm." },
          { type: "term", term: "Gnosis", text: "Salvation comes through gnosis, direct knowledge of one’s divine origin, which lets the divine spark return to the pleroma." },
          { type: "term", term: "The material world", text: "Material existence is treated as corrupt or bound up with ignorance. Many texts focus on enlightenment rather than sin." },
          { type: "term", term: "A caution", text: "Many scholars now question whether “Gnosticism” is a useful unified category. Debate since the 1990s has asked whether it is a form of early Christianity, an artificial label created by orthodox heresiologists, or a distinct religious tradition." }
        ]
      }
    ],

    reading: [
      { label: "Gnosticism (Wikipedia)", href: "https://en.wikipedia.org/wiki/Gnosticism" },
      { label: "Nag Hammadi library (Wikipedia)", href: "https://en.wikipedia.org/wiki/Nag_Hammadi_library" },
      { label: "Valentinus (Wikipedia)", href: "https://en.wikipedia.org/wiki/Valentinus_(Gnostic)" },
      { label: "Mandaeism (Wikipedia)", href: "https://en.wikipedia.org/wiki/Mandaeism" },
      { label: "Neoplatonism", href: "traditions/neoplatonism.html" },
      { label: "Hermeticism", href: "traditions/hermeticism.html" }
    ],

    books: [
      "Elaine Pagels, The Gnostic Gospels (1979)",
      "Karen L. King, What Is Gnosticism? (2003)"
    ],

    sourceNote: "History and core ideas drawn from Wikipedia’s article on Gnosticism. The article dates Irenaeus’s work to c. 185."
  };

  global.GnosticismData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
