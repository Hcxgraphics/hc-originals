import { AnimatePresence, motion } from "motion/react";

export const moods = ["happy", "angry", "confused", "crying", "excited", "surprised", "pouting", "sleepy", "love", "wink", "shy", "silly", "normal", "walking", "twirl"] as const;
export type Mood = (typeof moods)[number];

export default function KawaiiCharacter({ mood }: { mood: Mood }) {
  return (
    <span className="kc-body">
      <AnimatePresence initial={false}>
        <motion.img key={mood} src={`/companion/${mood}.webp`} alt="" draggable={false}
          initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} />
      </AnimatePresence>
    </span>
  );
}
