import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1600);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.7, 0, 0.2, 1] } }}
          className="fixed inset-0 z-[999999] flex items-center justify-center bg-gradient-brand"
        >
          <div className="flex flex-col items-center gap-6">
            <div className="preloader-spin" />
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
              className="font-display text-sm uppercase tracking-[0.4em] text-black/80"
            >
              thebuilddistrict
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}