export const chatter = [
  "heyyy, how are you?", "meow :3", "i am sleepy...", "this is my personal space!", "psst... look over here",
  "you're still scrolling? hehe", "i live here now.", "don't mind me.", "that looks pretty cool!", "did you bring snacks?",
  "wait... there's more!", "i'm just supervising.", "you found me!", "take your time :3", "i need a tiny vacation.",
  "okay, this section is cute.", "we're doing great!", "can we get a little treat?", "i was definitely not napping.",
  "welcome to my corner of the internet.", "tap me, i'll show you around!", "pixel perfect? i checked.", "hydrate, okay?",
  "i made a wish on that gradient.", "ooh, shiny.", "five stars from me.",
];

/** Matched against the section id, first hit wins. */
export const contextual: [RegExp, string][] = [
  [/home|hero/, "sooo... this is where the adventure begins!"],
  [/project|selected|product|work/, "look what we've been building!"],
  [/experience/, "wow, we've been busy!"],
  [/achievement/, "not to brag, but... hehe"],
  [/publication/, "big brain activities."],
  [/certification/, "so many shiny papers!"],
  [/skill|toolkit/, "many talents, tiny me."],
  [/bonus/, "side quests! my favourite."],
  [/contact/, "don't leave without saying hi!"],
  [/end/, "that's all folks! meow <3"],
];
