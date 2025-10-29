import React, { useState } from 'react';
import { HiPlus, HiMinus } from 'react-icons/hi';
import WhiteGradientTail from '../contact/WhiteGradientTail';
import { motion } from 'framer-motion';
import FAQContainer from './FAQContainer';
import Extra from './Extra';

const icons = [
  { title: 'Hitam Vidhya', iconPath: '/icons/vidhya.png' },
  { title: 'Hitam Nidhisaar.AI', iconPath: '/icons/nidhisaar.png' },
  { title: 'Hitam Digital', iconPath: '/icons/digital.png' },
];

const FAQFrame = () => {
  

  return (
    <>
      {/* Category Boxes */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        viewport={{ once: false, amount: 0.3 }}
        className="relative mt-20 px-4 z-20 w-full max-w-6xl mx-auto"
        
      >
        <p className="text-center font-semibold text-lg mb-8">or choose a category to quickly find the help you need</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 justify-center items-center">
          {icons.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="rounded-xl bg-white shadow-[0_4px_20px_rgba(1,128,2,0.2)] px-6 py-6 text-center transition duration-300"
            >
              <img src={item.iconPath} alt={item.title} className="mx-auto mb-3 h-10 object-contain" />
              <h4 className="font-semibold text-lg">{item.title}</h4>
              <p className="text-xs text-gray-600 leading-snug">
                All you need from A to Z to getting started are available.
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Main FAQ Section */}
      <div
      
      >
      
        <FAQContainer />

        <WhiteGradientTail />
        <Extra/>
      </div>
    </>
  );
};

export default FAQFrame;
