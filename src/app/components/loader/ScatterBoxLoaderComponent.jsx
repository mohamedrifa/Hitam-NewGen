import { motion, AnimatePresence } from "framer-motion";
import React, { useEffect, useState } from "react";

const boxVariants = {
  hidden: (custom) => ({
    opacity: 0,
    scale: 0.3,
    rotateX: 60,
    rotateY: 60,
    x: custom.x,
    y: custom.y,
  }),
  visible: {
    opacity: 1,
    scale: 1,
    rotateX: 0,
    rotateY: 0,
    x: 0,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 12,
    },
  },
  exit: (custom) => ({
    opacity: 0,
    scale: 0.3,
    x: custom.x,
    y: custom.y,
    rotateX: -60,
    rotateY: -60,
    transition: {
      duration: 0.8,
      ease: "easeInOut",
    },
  }),
};

const positions = [
  { x: -150, y: -150 },
  { x: 0, y: -150 },
  { x: 150, y: -150 },
  { x: -150, y: 0 },
  { x: 0, y: 0 },
  { x: 150, y: 0 },
  { x: -150, y: 150 },
  { x: 0, y: 150 },
  { x: 150, y: 150 },
];

export const ScatterBoxFancy3DLoader = () => {
  const [loopKey, setLoopKey] = useState(0);

  // Loop the animation every 4s
  useEffect(() => {
    const interval = setInterval(() => {
      setLoopKey((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen w-full bg-gradient-to-br from-green-50 via-yellow-50 to-white flex items-center justify-center overflow-hidden">
      <div className="grid grid-cols-3 gap-6" style={{ perspective: "1000px" }}>
        <AnimatePresence>
          {positions.map((pos, index) => (
            <motion.div
              key={`${loopKey}-${index}`}
              custom={pos}
              variants={boxVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-500 rounded-lg shadow-xl"
              style={{
                transformStyle: "preserve-3d",
                boxShadow: "0 6px 12px rgba(0, 0, 0, 0.2)",
              }}
              transition={{ delay: index * 0.07 }}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
