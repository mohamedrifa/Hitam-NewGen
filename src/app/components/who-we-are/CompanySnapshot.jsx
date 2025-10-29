import React from 'react';
import { motion } from 'framer-motion';

// Image list
const imageTiles = [
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Frame%202147224481.png?updatedAt=1752493150269",
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/image%2012.png?updatedAt=1752493150170",
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Frame%202147224458.png?updatedAt=1752493541085",
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/image%209.png?updatedAt=1752493149979",
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Frame%202147224456.png?updatedAt=1752493541539",
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/7c38e1f4dc198297ea9b8eb0af5b6f7db2ba3814.jpg?updatedAt=1752493541992",
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Frame%202147224483.png?updatedAt=1752493719825",
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Frame%202147224461.png?updatedAt=1752493717023",
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Frame%202147224484.png?updatedAt=1752493718612",
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Frame%202147224463.png?updatedAt=1752493775758",
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Frame%202147224485.png?updatedAt=1752493719579",
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Frame%202147224486.png?updatedAt=1752494004988",
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Frame%202147224467.png?updatedAt=1752494159346",
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Frame%202147224468.png?updatedAt=1752494158859",
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Frame%202147224469.png?updatedAt=1752494159580",
  "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Frame%202147224470.png?updatedAt=1752494159235"
];

// Animation for scrolling
const scrollVariants = (direction) => ({
  animate: {
    x: direction === 'left' ? ['0%', '-100%'] : ['-100%', '0%'],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: 'loop',
        duration: 20,
        ease: 'linear',
      },
    },
  },
});

const CompanySnapshot = () => {
  return (
    <section className="w-full px-4 py-12 bg-white mt-16">
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-sm sm:text-sm font-light text-gray-500">SnapShot</h2>
        <h1 className="text-2xl sm:text-4xl font-bold text-black">Company Snapshot</h1>
      </div>

      {/* ✅ Desktop View - Scrolling rows */}
      <div className="hidden md:flex flex-col gap-6 overflow-hidden">
        {[0, 1, 2].map((rowIndex) => {
          const direction = rowIndex % 2 === 0 ? 'left' : 'right';
          return (
            <div
              key={rowIndex}
              className="overflow-hidden whitespace-nowrap w-full"
            >
              <motion.div
                className="flex gap-4"
                variants={scrollVariants(direction)}
                animate="animate"
              >
                {[...imageTiles, ...imageTiles].map((url, idx) => (
                  <div
                    key={`${rowIndex}-${idx}`}
                    className="min-w-[200px] h-[200px] overflow-hidden shadow-sm bg-gray-100"
                  >
                    <img
                      src={url}
                      alt={`Tile ${idx}`}
                      className="w-full h-full object-cover "
                    />
                  </div>
                ))}
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* ✅ Mobile View - Responsive Grid */}
      <div className="md:hidden grid grid-cols-2 gap-3 mt-8">
        {imageTiles.slice(0, 6).map((url, idx) => (
          <div
            key={`mobile-${idx}`}
            className="w-full aspect-square overflow-hidden rounded-md bg-gray-100 shadow"
          >
            <img
              src={url}
              alt={`Mobile Tile ${idx}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default CompanySnapshot;
