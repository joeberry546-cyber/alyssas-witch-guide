// Stoicism — Traditions section
(function (global) {
  const DATA = {
    lede: "Virtue, reason, and what is up to us",

    intro: [
      "Stoicism is a school of Greek and Roman philosophy founded in Athens around 300 BCE by Zeno of Citium, who taught at the Stoa Poikile, the “painted porch.” It grew out of the Cynic tradition and flourished until the 3rd century CE.",
      "Its central claim is that virtue is the only real good, and that it is enough for a good life. Alongside it goes a practical question that still travels well: what is up to you, and what isn’t? Stoicism is not part of the esoteric lineage, but its picture of a rational order running through the cosmos echoes ideas found throughout this section."
    ],

    related: [
      { href: "traditions/epicureanism.html", label: "Epicureanism", desc: "The great rival school, with a very different answer." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "c. 300 BCE", text: "Zeno of Citium founds the school in Athens. Its early heads, Cleanthes and then Chrysippus (c. 279–c. 206 BCE), shape Stoic logic and much of its system. No complete works survive from the Early or Middle Stoa." },
            { when: "2nd–1st c. BCE", text: "The Middle Stoa, with thinkers such as Panaetius and Posidonius, carries Stoicism into the Roman world." },
            { when: "1st–2nd c. CE", text: "The Late Stoa, the period of Musonius Rufus, Seneca, Epictetus, and the emperor Marcus Aurelius, gives us the Stoic writings we can still read today." },
            { when: "4th c. CE and after", text: "The school declines in late antiquity, especially after Christianity becomes the state religion." },
            { when: "Late 16th c.", text: "Justus Lipsius leads Renaissance Neostoicism, combining Stoicism with Christianity." },
            { when: "20th–21st c.", text: "Stoic ideas influence Albert Ellis’s rational emotive behavior therapy, a precursor to cognitive behavioral therapy. A. A. Long’s Problems in Stoicism (1971) helps launch a scholarly revival, and a popular modern Stoicism movement emerges in the early 21st century, including the annual Stoic Week." }
          ]}
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "Logos", text: "The universe is a rational, material whole, and humans share a portion of its divine reason. To live well is to live in agreement with that reason, or “according to nature.”" },
          { type: "term", term: "Virtue is the only good", text: "Virtue is the only good and is enough for eudaimonia, a well-lived life. Health, wealth, and pleasure are “indifferent,” neither good nor bad in themselves, but they are material for virtue to act upon." },
          { type: "term", term: "The dichotomy of control", text: "Your own thoughts, judgments, and actions are up to you. Other people and external events are not. Peace comes from putting your effort in the first and accepting the second." },
          { type: "term", term: "The passions", text: "Distress, fear, lust, and delight are treated as errors of judgment. The ideal sage reaches apatheia, freedom from them, but this is clear-headed calm and good feeling, not numbness." },
          { type: "term", term: "The three disciplines", text: "Logic, physics, and ethics. Ethics was the center of the system." },
          { type: "term", term: "The four cardinal virtues", text: "Wisdom or prudence: knowing what is good, bad, and indifferent. Justice: treating others fairly and with respect. Courage: acting virtuously even when it is difficult or scary. Temperance: controlling desires and appetites." },
          { type: "term", term: "Everyone shares in reason", text: "Because all people share in the logos, Stoics treated all as equals, slaves included." }
        ]
      },
      {
        title: "My notes",
        blocks: [
          { type: "note", label: "Practices I draw on", paras: [
            "Objective Description: Describe events factually, without emotional judgements, to prevent drama and find rational solutions.",
            "Amor Fati (Love of Fate): See obstacles as opportunities to practice virtue and become stronger, like a sparring partner life sends you.",
            "Memento Mori (Remember Death): Acknowledge your finite time to spur you to live well now.",
            "(More to come on what “virtue” means to the Romans.)"
          ]},
          { type: "note", label: "In my own words", paras: [
            "I appreciate the Stoic view on justice and treating others with respect. I think that’s a very important pillar for my own belief system.",
            "I also find Stoicism’s focus on what we can control versus what we can’t control to be central to a mindfulness practice, at least for me. I find it difficult to relinquish that mental illusion of control over my situation and just accept what is, but I find that very useful and compelling in my own life."
          ]}
        ]
      }
    ],

    reading: [
      { label: "Stoicism (Wikipedia)", href: "https://en.wikipedia.org/wiki/Stoicism" },
      { label: "Zeno of Citium (Wikipedia)", href: "https://en.wikipedia.org/wiki/Zeno_of_Citium" },
      { label: "Marcus Aurelius (Wikipedia)", href: "https://en.wikipedia.org/wiki/Marcus_Aurelius" },
      { label: "Epictetus (Wikipedia)", href: "https://en.wikipedia.org/wiki/Epictetus" },
      { label: "Stoicism (Stanford Encyclopedia of Philosophy)", href: "https://plato.stanford.edu/entries/stoicism/" },
      { label: "Modern Stoicism", href: "https://modernstoicism.com/" },
      { label: "Epicureanism", href: "traditions/epicureanism.html" }
    ],

    books: [
      "Marcus Aurelius, Meditations",
      "Epictetus, Enchiridion (The Handbook)",
      "Seneca, Letters to Lucilius"
    ],

    sourceNote: "History and core ideas drawn from Wikipedia’s article on Stoicism."
  };

  global.StoicismData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
