import React from 'react';
import { motion } from 'framer-motion';

// LEFT side animation (for image)
const fadeFromLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, ease: 'easeOut' },
  },
};

// RIGHT side animation (for text)
const fadeFromRight = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, ease: 'easeOut' },
  },
};

// Looping pulse for yellow circle
const circlePulse = {
  animate: {
    scale: [1, 1.05, 1],
    rotate: [0, 2, -2, 0],
    transition: {
      repeat: Infinity,
      duration: 6,
      ease: 'easeInOut',
    },
  },
};

const OurStory = () => {
  return (
    <div
      className="relative flex flex-col lg:flex-row items-center justify-between min-h-screen px-4 sm:px-6 lg:px-20 pt-6 pb-0 bg-white overflow-hidden  rounded-b-xl md:rounded-none"
      style={{
        backgroundImage:
          'url("https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/1Vector.png?updatedAt=1752485409093")',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
      }}
    >
      {/* Text Section (1st in mobile, 2nd in desktop) */}
      <motion.div
        className="order-1 lg:order-2 w-full lg:w-[50%]  z-10 text-left mt-12 sm:mt-24 px-2 sm:px-4 mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeFromRight}
      >
        <h2 className="text-4xl  lg:text-6xl font-semibold mb-4 lg:mb-6 mt-20 lg:mt-0 text-gray-900 text-center lg:text-left lg:ml-44">
          Our Team
        </h2>

        <h1 className=' font-bold text-lg'>Dr. V S Hari Hara Sudan</h1>
        <p>Founder & Director – Hitam Newgen Evolutions Pvt. Ltd.</p>


        <p className="text-sm  text-gray-600  text-justify leading-relaxed mb-1">
Dr. V S Hari Hara Sudan is a renowned fourth-generation astrologer and the visionary founder of Hitam Newgen Evolutions Pvt. Ltd. With a solid foundation 20 year’s experience in IT industry and over 25 years of experience in Vedic Astrology, he holds a Ph.D. in Astrology and is globally recognized for his profound expertise in Palmistry, Numerology, Gemology, and Nameology.
        </p>
        <p className="text-sm   text-gray-600 text-justify leading-relaxed ">
Driven by his passion for spiritual sciences, Dr. Sudan transitioned from a successful tech career to create a platform that blends traditional wisdom with modern innovation. Under his leadership, Hitam Newgen delivers impactful services in astrology consultations, herbal product development, and certification-based training programs, empowering clients across the globe. His unique approach and compassionate guidance have earned him a reputation as a trusted advisor for individuals seeking clarity, spiritual growth, and holistic well-being.
        </p>

      </motion.div>

      {/* Image Section (2nd in mobile, 1st in desktop) */}
      <motion.div
        className="order-2 lg:order-1 relative flex flex-col items-center justify-center w-full lg:w-1/2 mt-8 lg:mt-0"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeFromLeft}
      >
        {/* Animated Yellow Circle */}
        <img
          src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Ellipse%201351.png?updatedAt=1752485405939"
          alt="Yellow Circle"
className="absolute z-0 size-1/2 hidden md:block sm:w-72 sm:h-56 lg:w-[35rem] lg:h-[35rem] mt-8 lg:mt-10 lg:top-[-200px] lg:left-20 left-1/2 transform -translate-x-1/2"

          variants={circlePulse}
          animate="animate"
        />

        {/* Static Person Image */}
        <img
          src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/087f18e4b690b66d97ae99c771b45388569d34d4.png?updatedAt=1752485407246"
          alt="Dr. V.S. Hari Hara Sudan"
          className="w-full max-w-xs sm:max-w-md sm:mt-24 lg:w-[32rem] lg:mt-16 mx-auto z-10 relative lg:absolute lg:left-24 lg:bottom-[-400px] "
        />
      </motion.div>
    </div>
  );
};

export default OurStory;
