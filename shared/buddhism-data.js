// Buddhism — Traditions section
(function (global) {
  const DATA = {
    lede: "The path out of suffering",

    intro: [
      "Buddhism is an Indian religion and philosophy based on the teachings of the Buddha, a wandering ascetic who lived in the 6th or 5th century BCE. The 5th century BCE is the best estimate, but exact dates are uncertain. It teaches that life includes suffering, that suffering has a cause, and that there is a practical path to its end.",
      "It is outside the Western esoteric lineage, like Taoism, Stoicism, and Epicureanism, but it has shaped the modern West deeply, including Theosophy and today’s mindfulness practice."
    ],

    related: [
      { href: "taoism.html", label: "Taoism", desc: "Another Eastern path." },
      { href: "stoicism.html", label: "Stoicism", desc: "Shares the focus on what is and isn’t in our control." },
      { href: "theosophy.html", label: "Theosophy", desc: "One of the first Western movements to draw on Buddhism." }
    ],

    sections: [
      {
        title: "Short history",
        blocks: [
          { type: "timeline", items: [
            { when: "5th c. BCE", text: "The Buddha is born in Lumbini (present-day Nepal) and grows up in Kapilavastu. After studying meditation under two teachers and practicing asceticism, he attains awakening under the Bodhi Tree at Bodh Gaya. He dies at about age 80 in Kushinagar." },
            { when: "5th c. BCE onward", text: "The movement begins in the eastern Gangetic plain and spreads across Asia, including along the Silk Road." },
            { when: "About 400 years after his death", text: "The first texts, which had been passed down orally, are likely written down in Sri Lanka. The Pāli Tipiṭaka is the only complete Indic-language canon that has survived." },
            { when: "c. 1st c. BCE–1st c. CE", text: "Mahāyāna sūtras begin to appear." },
            { when: "Early 2nd millennium CE", text: "Buddhism, widely practiced in the Indian subcontinent until then, declines there." },
            { when: "19th c.", text: "Buddhism reaches the West." }
          ]},
          { type: "aside", text: "Today it is the world’s fourth-largest religion, with an estimated 320 to 540 million followers. The three main branches are Theravāda (Myanmar, Thailand, Laos, Cambodia, Sri Lanka), Mahāyāna (China, Japan, Korea, Vietnam, Taiwan), and Vajrayāna, which includes Tibetan Buddhism." }
        ]
      },
      {
        title: "Core ideas",
        blocks: [
          { type: "term", term: "The Four Noble Truths", text: "The heart of the teaching: life includes suffering, suffering comes from craving and attachment, it can end, and there is a path that leads to its end. My notes below spell them out." },
          { type: "term", term: "The Noble Eightfold Path", text: "The practical path: right view, intention, speech, action, livelihood, effort, mindfulness, and concentration. The notes below list them." },
          { type: "term", term: "Three marks of existence", text: "Anicca (impermanence), dukkha (unsatisfactoriness), and anattā (non-self)." },
          { type: "term", term: "Karma and rebirth", text: "Intentional actions shape what comes next, across lifetimes, until the cycle ends." },
          { type: "term", term: "Nirvana", text: "The “blowing out” of craving and attachment, which is the goal of the path." },
          { type: "term", term: "Practice", text: "The Three Jewels (Buddha, Dharma, Sangha), the Five Precepts for laypeople, meditation (samatha and vipassanā), and the cultivation of perfections (pāramitā)." }
        ]
      },
      {
        title: "My notes",
        blocks: [
          { type: "note", label: "The Four Noble Truths", paras: [
            "Right View (or Understanding): comprehending the Four Noble Truths and the nature of reality.",
            "The Truth of Suffering: Life inherently includes suffering, dissatisfaction, and impermanence, even in moments of happiness.",
            "The Truth of the Cause of Suffering: This suffering arises from craving, attachment, and desire for things to be different or permanent.",
            "The Truth of the Cessation of Suffering: It is possible to end suffering by eliminating craving and attachment, leading to Nirvana.",
            "The Truth of the Path to the Cessation of Suffering: The way to achieve this is by following the Eightfold Path."
          ]},
          { type: "note", label: "The Eightfold Path", paras: [
            "Right View (or Understanding): comprehending the Four Noble Truths and the nature of reality.",
            "Right Intention (or Resolve): cultivating pure, unselfish intentions for renunciation, goodwill, and non-harming.",
            "Right Speech: Speaking truthfully, kindly, and helpfully, avoiding lies, harsh words, and gossip.",
            "Right Action: Acting ethically, adhering to the Five Precepts: refrain from killing and harming living beings; refrain from taking what is not given; refrain from sexual misconduct; refrain from lying and harmful speech; refrain from intoxicants.",
            "Right Livelihood: Earning a living in a way that doesn’t harm others.",
            "Right Effort: Striving to prevent unwholesome states from arising and to develop wholesome ones.",
            "Right Mindfulness: Developing clear awareness of the body, feelings, mind, and phenomena.",
            "Right Concentration: Focusing the mind through meditation to achieve deep states of absorption."
          ]},
          { type: "note", label: "How the path is grouped", paras: [
            "Wisdom: Right View, Right Intention.",
            "Ethical Conduct: Right Speech, Right Action, Right Livelihood.",
            "Mental Discipline: Right Effort, Right Mindfulness, Right Concentration."
          ]},
          { type: "note", label: "The marks of existence", paras: [
            "Buddhism also includes the 3 (or 4) marks of existence:",
            "Anicca: impermanence.",
            "Dukkha: unsatisfactoriness (suffering).",
            "Anatta: non-self; living things have no permanent soul or essence.",
            "Nirvana: peace."
          ]},
          { type: "note", label: "More to come", paras: [
            "There are many other aspects of Buddhism, including karma. I probably need to do a lot more reading and research to understand all of this and have a clear grasp of Buddhism.",
            "There are many things in Buddhism, as I understand it, that are very attractive. And there are some that are not."
          ]}
        ]
      }
    ],

    reading: [
      { label: "Buddhism (Wikipedia)", href: "https://en.wikipedia.org/wiki/Buddhism" },
      { label: "Four Noble Truths (Wikipedia)", href: "https://en.wikipedia.org/wiki/Four_Noble_Truths" },
      { label: "Noble Eightfold Path (Wikipedia)", href: "https://en.wikipedia.org/wiki/Noble_Eightfold_Path" },
      { label: "Access to Insight (Theravāda texts and translations)", href: "https://www.accesstoinsight.org/" },
      { label: "Taoism", href: "taoism.html" },
      { label: "Stoicism", href: "stoicism.html" }
    ],

    sourceNote: "History and core ideas drawn from Wikipedia’s article on Buddhism."
  };

  global.BuddhismData = DATA;
})(typeof window !== "undefined" ? window : globalThis);
