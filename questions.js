/*
  Quiz question bank.
  Each question has exactly 3 options (A/B/C).
  Each option contributes +1 to a personality type.
*/

export const PERSONALITY_TYPES = [
  "silent",
  "angry",
  "creative",
  "positive",
  "cool",
  "kind",
  "leader",
  "interesting",
  "loyal",
  "unpredictable",
];

export const TYPE_DESCRIPTIONS = {
  silent:
    "Calm and observant. You prefer listening first, then speaking with intention.",
  angry:
    "Direct and intense. You care deeply, and your energy pushes you to act fast.",
  creative:
    "Imaginative and original. You notice patterns and love turning ideas into something new.",
  positive:
    "Optimistic and uplifting. You focus on what’s possible and help others see the bright side.",
  cool:
    "Composed under pressure. You keep your balance and make decisions without drama.",
  kind:
    "Warm and considerate. You naturally support people and value empathy in daily life.",
  leader:
    "Confident and decisive. You step up, organize the moment, and guide others forward.",
  interesting:
    "Curious and expressive. You bring fresh perspectives and enjoy meaningful conversations.",
  loyal:
    "Steady and dependable. You value trust, commitment, and long-term connections.",
  unpredictable:
    "Spontaneous and surprising. You embrace change and keep life exciting and flexible.",
}
export const QUESTIONS = [
  {
    text: "When you enter a room full of people, you usually…",
    options: [
      { label: "Stay quiet and observe first", type: "silent" },
      { label: "Feel irritated if it’s too loud", type: "angry" },
      { label: "Look for something fun or new to try", type: "interesting" },
    ],
  },
  {
    text: "A friend cancels plans at the last minute. You…",
    options: [
      { label: "Stay calm and reschedule", type: "cool" },
      { label: "Get upset quickly", type: "angry" },
      { label: "Turn it into a solo adventure", type: "unpredictable" },
    ],
  },
  {
    text: "Your best strength at work is…",
    options: [
      { label: "Helping and supporting others", type: "kind" },
      { label: "Leading tasks and making decisions", type: "leader" },
      { label: "Thinking of new ideas", type: "creative" },
    ],
  },
  {
    text: "In group discussions you usually…",
    options: [
      { label: "Listen more than you speak", type: "silent" },
      { label: "Keep the mood light and hopeful", type: "positive" },
      { label: "Challenge ideas to improve them", type: "leader" },
    ],
  },
  {
    text: "When stressed, you tend to…",
    options: [
      { label: "Stay composed and handle it", type: "cool" },
      { label: "Get frustrated and snap", type: "angry" },
      { label: "Create something to express it", type: "creative" },
    ],
  },
  {
    text: "Your ideal weekend looks like…",
    options: [
      { label: "Quiet time with minimal noise", type: "silent" },
      { label: "Trying a random plan with no schedule", type: "unpredictable" },
      { label: "Hanging out and spreading good vibes", type: "positive" },
    ],
  },
  {
    text: "People often trust you because you are…",
    options: [
      { label: "Reliable and consistent", type: "loyal" },
      { label: "Honest and straightforward", type: "leader" },
      { label: "Caring and considerate", type: "kind" },
    ],
  },
  {
    text: "When learning something new, you prefer…",
    options: [
      { label: "Experimenting and exploring freely", type: "creative" },
      { label: "A structured plan and clear steps", type: "leader" },
      { label: "Watching quietly before trying", type: "silent" },
    ],
  },
  {
    text: "If someone is rude to you, you…",
    options: [
      { label: "Stay calm and don’t react much", type: "cool" },
      { label: "Feel angry and respond strongly", type: "angry" },
      { label: "Respond kindly to defuse it", type: "kind" },
    ],
  },
  {
    text: "Your friends would describe you as…",
    options: [
      { label: "Loyal and always there", type: "loyal" },
      { label: "Fun and unpredictable", type: "unpredictable" },
      { label: "Interesting and full of stories", type: "interesting" },
    ],
  },
  {
    text: "When facing a difficult problem, you…",
    options: [
      { label: "Stay positive and keep trying", type: "positive" },
      { label: "Look for a creative shortcut", type: "creative" },
      { label: "Take control and make a decision", type: "leader" },
    ],
  },
  {
    text: "At a party, you are most likely to…",
    options: [
      { label: "Talk to a few people deeply", type: "interesting" },
      { label: "Stay near the edge and observe", type: "silent" },
      { label: "Keep it cool and go with the flow", type: "cool" },
    ],
  },
  {
    text: "You feel happiest when you…",
    options: [
      { label: "Help someone feel better", type: "kind" },
      { label: "Create something you’re proud of", type: "creative" },
      { label: "See the good in a tough situation", type: "positive" },
    ],
  },
  {
    text: "Your decisions are usually based on…",
    options: [
      { label: "Logic and calm thinking", type: "cool" },
      { label: "Gut feeling in the moment", type: "unpredictable" },
      { label: "What’s best for the long run", type: "loyal" },
    ],
  },
  {
    text: "When someone shares a secret, you…",
    options: [
      { label: "Keep it safe and never share", type: "loyal" },
      { label: "Listen quietly without judging", type: "silent" },
      { label: "Encourage them with positivity", type: "positive" },
    ],
  },
  {
    text: "Your style in teamwork is…",
    options: [
      { label: "Lead and coordinate", type: "leader" },
      { label: "Support and help others succeed", type: "kind" },
      { label: "Bring new ideas and creativity", type: "creative" },
    ],
  },
  {
    text: "If plans suddenly change, you…",
    options: [
      { label: "Adapt quickly and enjoy it", type: "unpredictable" },
      { label: "Stay calm and adjust smoothly", type: "cool" },
      { label: "Try to keep everyone positive", type: "positive" },
    ],
  },
  {
    text: "When you’re quiet, it usually means…",
    options: [
      { label: "You’re thinking deeply", type: "silent" },
      { label: "You’re feeling annoyed", type: "angry" },
      { label: "You’re observing something interesting", type: "interesting" },
    ],
  },
  {
    text: "Your friends come to you for…",
    options: [
      { label: "Reliable support and loyalty", type: "loyal" },
      { label: "Leadership and advice", type: "leader" },
      { label: "Kindness and understanding", type: "kind" },
    ],
  },
  {
    text: "If you had a free day, you’d most likely…",
    options: [
      { label: "Explore a new place on impulse", type: "unpredictable" },
      { label: "Start a creative project", type: "creative" },
      { label: "Relax and stay cool", type: "cool" },
    ],
  },
];

