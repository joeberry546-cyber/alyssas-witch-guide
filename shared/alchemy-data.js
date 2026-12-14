// Alchemy — the four stages of the Great Work (magnum opus), plus page text
(function (global) {
  const INTRO = [
    "Alchemy is an old practice that combined early chemistry, metalworking, medicine, philosophy, and spiritual symbolism. Its roots lie in the Greek-speaking world of Hellenistic Egypt, where writers in Alexandria described transforming metals. It later flourished in the Islamic world, where scholars such as Jabir ibn Hayyan wrote about it, and returned to Europe through Latin translations in the twelfth century.",
    "Its goals included the Philosopher's Stone, said to turn base metals into gold, and the elixir of life. Nicolas Flamel, a Parisian scribe who died in 1418, became the most famous alchemist of legend. Later writers reported that his tomb was found empty when it was opened, and many took this as proof that he had achieved the Philosopher's Stone. The surviving records, however, show a modest scribe and no evidence that he practiced alchemy. Over time, the laboratory work and the spiritual work became intertwined, and many alchemists came to see the vessel as a mirror of the soul."
  ];

  const MATTER_AND_SOUL = [
    "At the heart of alchemy is the belief that matter and soul can both be refined, and that the two go hand in hand. Alchemists saw base metals as incomplete gold, still on their way to perfection, and believed the furnace could speed up that process.",
    "The guiding principle was correspondence: what happens in the vessel mirrors what happens in the cosmos and in the person. The Emerald Tablet's line \"that which is below is like that which is above\" is the classic statement of it. From there, the purification of the metal became a model for the purification of the soul. Dissolving, separating, and recombining the materials paralleled the work of letting go of old habits, facing what is hidden, and reintegrating the self.",
    "In the early modern period this spiritual reading grew stronger, and later Carl Jung drew on it heavily, treating alchemy as a language for the psyche. Many alchemists would probably have seen the laboratory and the inner work as one practice seen from two sides."
  ];

  const STAGES = [
    {
      id: "nigredo", numeral: "I", name: "Nigredo", tag: "The Blackening", tone: "black",
      vessel: "The materials are sealed and heated until they break down, decay, and turn black. This is the stage of dissolution, where the mixture is separated into what is useful and what must be cast off.",
      you: "This is the dark night. Old certainties break down, and you have to face what has been buried or avoided. It can feel like failure, but it is a necessary part of the work.",
      quote: null,
      tags: ["Black", "Saturn", "Lead", "Water"]
    },
    {
      id: "albedo", numeral: "II", name: "Albedo", tag: "The Whitening", tone: "white",
      vessel: "The blackened matter is washed and purified until it turns white. It's often called the lunar stage, the first clear light after the darkness.",
      you: "After the storm, things settle, and lights come out. This is the first illumination, and mustn't be confused for full enlightenment. This stage is about reflection, cleansing, and noticing what is actually left once the noise has passed. It asks for gentleness and rest.",
      quote: null,
      tags: ["White", "Silver", "Moon", "Water"]
    },
    {
      id: "citrinitas", numeral: "III", name: "Citrinitas", tag: "The Yellowing", tone: "yellow",
      vessel: "A golden tint appears, like the first light of dawn before the final work. The matter is no longer pale, but it is not yet finished.",
      you: "Insight returns. Intuition and understanding come back online, and the lessons from the dark stage start to make sense. It feels like the sun coming up.",
      quote: { text: "This is the long path of integrating knowledge into understanding.", by: "Twitchy Witch (@twitchy.witch), Instagram, July 12, 2026" },
      tags: ["Yellow", "Gold", "Rising Sun", "Air"]
    },
    {
      id: "rubedo", numeral: "IV", name: "Rubedo", tag: "The Reddening", tone: "red",
      vessel: "The final stage, where the matter turns deep red. In the classic texts this is when the Philosopher's Stone is completed.",
      you: "Integration. You take what you have learned and live it, so that the transformation shows up in how you act and what you make. The work is no longer just private; it reaches the world. Do not hoard the gold you have made. Share it with the world and prepare for the next blackening.",
      quote: null,
      tags: ["Red", "Sun", "Fire"]
    }
  ];

  const READING = [
    { label: "Alchemy (Wikipedia)", href: "https://en.wikipedia.org/wiki/Alchemy" },
    { label: "The Great Work (Wikipedia)", href: "https://en.wikipedia.org/wiki/Magnum_opus_(alchemy)" },
    { label: "Nicolas Flamel (Wikipedia)", href: "https://en.wikipedia.org/wiki/Nicolas_Flamel" },
    { label: "Hermeticism", href: "traditions/hermeticism.html" },
    { label: "The Emerald Tablet", href: "traditions/emerald-tablet.html" }
  ];

  global.AlchemyData = { INTRO, MATTER_AND_SOUL, STAGES, READING };
})(typeof window !== "undefined" ? window : globalThis);
