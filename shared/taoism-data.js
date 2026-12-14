// Taoism — Traditions section
(function (global) {
  const DATA = {
    lede: "The way that cannot be named",

    intro: [
      "Taoism, also spelled Daoism, is a Chinese philosophy and religion centered on the Tao (Dao), the ultimate, indescribable source and process underlying reality. “Tao” is the older Wade–Giles spelling and “Dao” the Pinyin spelling that now dominates academic work. Both render the same Chinese character.",
      "Its central teaching is to live in harmony with the way things naturally unfold, acting without forcing. It is outside the Western esoteric lineage, but it has its own “internal alchemy,” a practice of transforming the body and spirit."
    ],

    related: [
      { href: "traditions/buddhism.html", label: "Buddhism", desc: "Another Eastern path, and Taoism’s long neighbor in China." },
      { href: "alchemy.html", label: "Alchemy", desc: "Taoism’s “internal alchemy” has a different aim." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "4th–6th c. BCE", text: "The Tao Te Ching is composed in this broad window. Tradition credits it to Laozi, but many scholars regard Laozi as a legendary figure rather than a verifiable historical one." },
            { when: "c. 450–300 BCE", text: "The Zhuangzi and the Tao Te Ching are largely compiled during the Warring States period." },
            { when: "Han dynasty (202 BCE–220 CE)", text: "The Huang–Lao movement is influential, and the earliest commentaries on the Tao Te Ching are written. The label daojia (“School of the Dao”) appears for philosophical Daoism." },
            { when: "142 CE", text: "Zhang Daoling reportedly has a vision of Laozi, which leads to the Way of the Celestial Masters, the first organized Daoist community. The warlord Cao Cao officially recognizes the school in 215." },
            { when: "4th–6th c. CE", text: "The Shangqing school emerges from revelations received between 364 and 370, and the Lingbao scriptures are compiled between 397 and 402. The first edition of the Daoist canon, the Daozang, begins to be compiled." },
            { when: "Tang dynasty (618–907)", text: "Daoism gains official status and is dominant for a time." },
            { when: "12th c.", text: "Wang Chongyang (1113–1170) founds the Quanzhen (Complete Perfection) school, which stresses inner alchemy and monasticism." },
            { when: "1966–1976", text: "During the Cultural Revolution many priests are laicized and many temples are destroyed. Reform and opening up from 1979 allow temples and texts to be restored." },
            { when: "Late 20th c.", text: "Daoism spreads to the West. Translations of the Tao Te Ching by figures such as James Legge and Alan Watts help make it popular in New Age and “popular Western Taoism” circles." }
          ]},
          { type: "aside", text: "Scholars distinguish daojia, philosophical Daoism, from daojiao, “Teachings of the Dao,” the organized religion with priests, temples, and ritual. The two are related but not identical." }
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "The Dao", text: "The ultimate, indescribable source and process underlying reality. The Tao Te Ching begins by saying that a Way that can be spoken is not the constant Way." },
          { type: "term", term: "De", text: "The active expression of the Dao in a person who cultivates it, often translated as virtue or power." },
          { type: "term", term: "Wu wei", text: "Effortless action, or acting without forcing. It is not doing nothing. It means acting in step with how things are." },
          { type: "term", term: "Ziran", text: "Naturalness, or spontaneity. It is often linked to the image of the “uncarved block” (pu), which is simple and unshaped." },
          { type: "term", term: "Qi, yin and yang, and the Five Phases", text: "The basic vocabulary of Chinese cosmology: breath or vital energy, complementary opposites, and five phases of change." },
          { type: "term", term: "Immortals and perfected persons", text: "The goal of self-cultivation in religious Daoism is to become an immortal (xian) or a perfected person (zhenren)." },
          { type: "term", term: "Internal alchemy (neidan)", text: "A practice of transforming the body and spirit through meditation and breath. It borrows alchemy’s vocabulary, but the laboratory is the practitioner." },
          { type: "term", term: "Wide influence", text: "Daoist thought shaped traditional Chinese medicine, qigong, feng shui, and astrology. The martial art tai chi also drew on Daoist ideas." }
        ]
      }
    ],

    reading: [
      { label: "Taoism (Wikipedia)", href: "https://en.wikipedia.org/wiki/Taoism" },
      { label: "Tao Te Ching (Wikipedia)", href: "https://en.wikipedia.org/wiki/Tao_Te_Ching" },
      { label: "Zhuangzi (Wikipedia)", href: "https://en.wikipedia.org/wiki/Zhuangzi_(book)" },
      { label: "Daoism (Stanford Encyclopedia of Philosophy)", href: "https://plato.stanford.edu/entries/daoism/" },
      { label: "Buddhism", href: "traditions/buddhism.html" },
      { label: "Alchemy", href: "alchemy.html" }
    ],

    books: [
      "Laozi, Tao Te Ching (many translations)",
      "Zhuangzi (many translations)"
    ],

    sourceNote: "History and core ideas drawn from Wikipedia’s article on Taoism. The opening of the Tao Te Ching is paraphrased from general knowledge."
  };

  global.TaoismData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
