// Epicureanism — Traditions section
(function (global) {
  const DATA = {
    lede: "The Garden, and the pleasure of a quiet mind",

    intro: [
      "Epicureanism is the philosophy of Epicurus, who taught in a garden in Athens and was above all a healer of anxiety. He held that the good life is a life of pleasure, but by pleasure he meant freedom from pain and mental disturbance, not feasting. The word “epicurean” today means almost the opposite of what he taught.",
      "It sits outside the esoteric lineage on purpose. Epicureanism is materialist: it has no transcendent realm, no immortal soul, and no gods who answer prayers. It is here because it shows what the ancient world looked like without those ideas."
    ],

    related: [
      { href: "traditions/stoicism.html", label: "Stoicism", desc: "The great rival school, with a very different answer." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "c. 341 BCE", text: "Epicurus is born on the island of Samos." },
            { when: "307 BCE", text: "He founds his school in Athens. It takes its nickname, “the Garden,” from the property he bought for it. The community was unusual for admitting women and slaves." },
            { when: "270 BCE", text: "Epicurus dies. His followers keep his writings, and his birthday is celebrated for generations." },
            { when: "1st c. BCE", text: "The Roman poet Lucretius (c. 91–51 BCE) sets Epicurean physics and ethics to verse in De Rerum Natura (On the Nature of Things). The philosopher Philodemus’s works survive in carbonized scrolls from the Villa of the Papyri at Herculaneum." },
            { when: "2nd c. CE", text: "Diogenes of Oenoanda has Epicurean teachings carved on a portico wall in Lycia, so that passersby could read them." },
            { when: "Late 3rd c. CE", text: "The school has all but died out. It had lost ground as Neoplatonism and later Christianity grew dominant, and the Church Fathers often used “Epicurean” as an insult." },
            { when: "1417", text: "Poggio Bracciolini rediscovers De Rerum Natura in a monastery in Germany, and the poem goes back into circulation." },
            { when: "17th c. and after", text: "Pierre Gassendi works to revive Epicureanism. Thomas Jefferson and Jeremy Bentham were later admirers." }
          ]}
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "Pleasure as the highest good", text: "Pleasure means aponia, the absence of bodily pain, and ataraxia, freedom from mental disturbance. The highest pleasure is the calm of not suffering, not the thrill of indulgence." },
          { type: "term", term: "Three kinds of desire", text: "Natural and necessary (food, shelter), natural but not necessary (luxuries), and unnatural and unnecessary (fame, power). Build life around the first, enjoy the second now and then, and let the third go." },
          { type: "term", term: "Atomism", text: "Reality is atoms and void. Atoms occasionally swerve, which allows collisions, the formation of the world, and room for free will. The soul is made of atoms too." },
          { type: "term", term: "The gods do not intervene", text: "The gods exist, but they are perfectly happy and take no interest in human affairs. There is nothing to fear from them, and nothing to bargain with." },
          { type: "term", term: "Death is nothing to us", text: "The soul dies with the body, so there is no afterlife to dread. While we exist, death is not here, and when death is here, we are not." },
          { type: "term", term: "Friendship", text: "Central to the good life and valued highly by Epicurus himself. The Garden was a community of friends living simply and talking philosophy." },
          { type: "term", term: "Live unnoticed", text: "The Epicurean motto lathe biosas. Avoid politics and public ambition, which feed anxiety, and keep a small circle of real friends. Justice, on this view, is a mutual agreement not to harm one another." },
          { type: "term", term: "The four-fold remedy", text: "Later followers summed up the practice in the Tetrapharmakos: do not fear the gods, do not worry about death, what is good is easy to get, and what is terrible is easy to endure." }
        ]
      },
      {
        title: "My notes",
        blocks: [
          { type: "note", paras: [
            "I particularly like the Epicurean emphasis on simple living and friendship as core tenets, as well as atomism, which, I think, fits nicely into my atheistic, materialist worldview.",
            "The Epicurean view is that the gods may exist, but they don’t interact with humanity or the world at all.",
            "I, personally, think the Epicurean view of staying out of political office and authority is better than pursuing it. But I don’t think that is necessarily the correct path for everyone. The public good and the state need moral, ethical people to participate at all levels."
          ]}
        ]
      }
    ],

    reading: [
      { label: "Epicureanism (Wikipedia)", href: "https://en.wikipedia.org/wiki/Epicureanism" },
      { label: "Epicurus (Wikipedia)", href: "https://en.wikipedia.org/wiki/Epicurus" },
      { label: "Lucretius (Wikipedia)", href: "https://en.wikipedia.org/wiki/Lucretius" },
      { label: "Epicurus (Stanford Encyclopedia of Philosophy)", href: "https://plato.stanford.edu/entries/epicurus/" },
      { label: "Stoicism", href: "traditions/stoicism.html" }
    ],

    books: [
      "Lucretius, On the Nature of Things (De Rerum Natura)",
      "Stephen Greenblatt, The Swerve: How the World Became Modern (2011)"
    ],

    sourceNote: "History and core ideas drawn from Wikipedia’s articles on Epicureanism and Lucretius. The Tetrapharmakos and the motto lathe biosas are from general knowledge of the tradition."
  };

  global.EpicureanismData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
