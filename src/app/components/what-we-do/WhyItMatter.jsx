import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';

const WhyItMatters = () => {
  const [typingDone, setTypingDone] = useState(false);

  return (
    <section className="relative hidden md:block bg-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Floating Decorative Circles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-10 h-10 bg-green-100 rounded-full blur-sm opacity-20"
            style={{
              left: `${i * 15 + 5}%`,
              bottom: `${20 + i * 10}%`,
            }}
            animate={{
              y: [0, -20, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 5 + i,
              ease: 'easeInOut',
              delay: i,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        {/* Label */}
        <p
          className="text-sm font-semibold text-gray-500 uppercase"
          
        >
          Why It Matters
        </p>

        {/* Main Heading */}
        <h1
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mt-2 min-h-[120px]"
         
        >
          <TypeAnimation
            sequence={[
              'At Hitam Newgen, each vertical exists to solve a real-world challenge.',
            ]}
            wrapper="span"
            speed={50}
            cursor={true}
            repeat={0}
            onFinishedTyping={() => setTypingDone(true)}
          />
        </h1>

        {/* Subheading */}
        {typingDone && (
          <p
            className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            From AI and astrology to finance, fashion, and wellness — Hitam Newgen unifies 9 verticals to shape a smarter, holistic future.
          </p>
        )}

        {/* Image Section */}
        <motion.div
          className="mt-10 relative rounded-2xl overflow-hidden"
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          {/* Desktop Image */}
          <div className="hidden md:block">
            <img
              src="./girlimage.png"
              alt="Smiling woman holding a laptop"
              className="w-full h-full object-cover rounded-2xl shadow-xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyItMatters;
