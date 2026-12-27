import type { Mood } from "./KawaiiCharacter";

export const chatter = ["meow :3", "psst... look over here", "take your time :3", "i'm just supervising.", "did you bring snacks?",
  "i live here now.", "you found me!", "i was definitely not napping.", "we're doing great!", "i need a tiny vacation.", "wait... there's more!"];

export const greeting: Record<string, string> = {
  profiles: "heyyy! who's exploring today? :3",
  developer: "dev mode on. tap me, let's explore!",
  designer: "ooh, the pretty side. tap me for the tour!",
  "product-manager": "product hat on! tap me, i have a roadmap.",
  about: "this one's personal. tap me when you're ready :3",
};

/** [section id pattern, expression, line], per page. First match wins. */
type Reaction = [RegExp, Mood, string];
const common: Reaction[] = [[/contact/, "love", "don't leave without saying hi!"], [/end/, "twirl", "that's all folks! meow <3"]];

export const reactions: Record<string, Reaction[]> = {
  developer: [[/project/, "excited", "five builds, zero sleep."], [/skill/, "wink", "yes, i speak python."], [/experience/, "happy", "IIT Delhi to IIIT Hyderabad. busy!"],
    [/achievement/, "shy", "stop, you'll make me blush."], [/publication/, "surprised", "a patent?! big brain."], [/certification/, "twirl", "pick a file, any file!"], ...common],
  designer: [[/selected/, "love", "my favourite screens live here."], [/experience/, "happy", "pixels with a paycheck."], [/bonus/, "silly", "side quests! don't judge."],
    [/skill/, "twirl", "round and round the tools go."], ...common],
  "product-manager": [[/product/, "excited", "from problem to shipped."], [/toolkit|skill/, "wink", "PRDs, roadmaps, snacks."], [/experience/, "normal", "stakeholders? handled."],
    [/achievement/, "happy", "KPI: smiles. status: green."], ...common],
  about: [[/work/, "excited", "put the headset on!"], ...common],
};
