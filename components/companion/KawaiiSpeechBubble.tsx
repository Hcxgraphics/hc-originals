import { AnimatePresence, motion } from "motion/react";

export default function KawaiiSpeechBubble({ text, side }: { text: string; side: "left" | "right" }) {
  return (
    <AnimatePresence>
      {text && (
        <motion.span key={text} role="status" className={`kc-bubble ${side}`}
          initial={{ opacity: 0, scale: 0.6, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
          transition={{ type: "spring", stiffness: 420, damping: 24 }}>
          {text}
        </motion.span>
      )}
    </AnimatePresence>
  );
}
