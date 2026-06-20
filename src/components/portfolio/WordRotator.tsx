import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function WordRotator({ words, interval = 1900 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);
  const longest = words.reduce((a, b) => (a.length > b.length ? a : b));
  return (
    <span className="relative inline-block overflow-hidden align-baseline leading-[0.95]">
      <span className="invisible whitespace-nowrap" aria-hidden>
        {longest}
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-0 whitespace-nowrap"
          style={{ background: "var(--gradient-brand)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}