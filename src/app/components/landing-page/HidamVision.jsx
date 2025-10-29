import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ICONS = [
  {
    url: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/HA.png?updatedAt=1753959530545",
    name: "Hitam Astro Path",
    desc: "Spiritual path guidance through Vedic astrology, sacred yantras, and remedies for inner harmony.",
  },
  {
    url: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/HA.png?updatedAt=1753959530545",
    name: "Hitam Astro Peeth",
    desc: "Certified astrology courses with expert-led workshops and digital learning tools.",
  },
  {
    url: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/HV.png?updatedAt=1753959530298",
    name: "Hitam Vidhya",
    desc: "Hitam Vidhya empowers youth with IT and non-IT skill training, partnering with colleges to deliver practical, career-ready programs across India.",
  },
  {
    url: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Vector.png?updatedAt=1753959732485",
    name: "Hitam EdgeLabs",
    desc: "Smart IT automation tools and tech support for scalable business growth.",
  },
  {
    url: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/HD.png?updatedAt=1753959530388",
    name: "Hitam Digitals",
    desc: "Google Ads, PPC, and social media marketing services to boost brand presence.",
  },
  {
    url: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/HE.png?updatedAt=1753959530398",
    name: "Hitam Eco Bliss",
    desc: "Eco-friendly wellness products marketed through digital ads for conscious living.",
  },
  {
    url: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/HF.png?updatedAt=1753959530118",
    name: "Hitam Fabulous",
    desc: "Fabulous offers eco-friendly fashion made from banana and coconut fibers, promoted via B2B, B2C, and global export channels.",
  },
  {
    url: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/HNidhi.png?updatedAt=1753959530203",
    name: "Hitam Nidhisaar.AI",
    desc: "Hitam Nidhisaar.AI automates finance with AI tools for GST invoice scanning, forecasting, and real-time compliance on platforms like Tally and Zoho Books.",
  },
  {
    url: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/HConnect.png?updatedAt=1754053589680",
    name: "Hitam Connects",
    desc: "Entrepreneur support with astrology, legal help, and digital marketing via Google Ads.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};


const HitamVision = () => {
  return (
    <div className="relative w-full h-auto pt-20 md:pt-0 md:h-[600px] overflow-hidden text-black mt-20">
      {/* Background Image */}
      <img
        src="/Frame/hitam-vision/map-bg.jpg"
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row h-full w-full max-w-[1300px] mx-auto gap-10">
        {/* LEFT SIDE */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }} // triggers once, when 30% is in view
          className="w-full md:w-1/2 flex flex-col justify-start px-3 sm:pt-20"
        >
          <p variants={itemVariants} className="text-xs font-semibold uppercase text-center sm:text-start">
            Vision of Hitam: Building Futures, Brand by Brand
          </p>

          <h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 text-center sm:text-start">
            Numbers Behind the Vision
          </h2>

          <p variants={itemVariants} className="text-sm italic text-gray-700 mt-1 hidden sm:block">
            2023: From idea to action — Hitam launched its first impactful ventures → 2024: 6 powerful brands went live, driving innovation and empowerment → 2025: 10 evolved brands making a global impact across education, digital, eco, and
astro sectors
          </p>

          <motion.div variants={itemVariants} className="mt-8 space-y-2 text-[16px] leading-relaxed font-medium">
            <h3 className="text-2xl font-semibold text-black">
              Made in India.<br />Made for the World.
            </h3>
            <p>
              ✓ Impacted 1000+ lives through skill development and empowerment <br />
              ✓ Supported 20+ MSMEs with strategic growth and digital tools <br />
              ✓ Built strong ties with 100+ educational institutions nationwide <br />
              ✓ Generated 100+ job opportunities across sectors <br />
              ✓ Introduced India’s first-ever Astro-Psychology initiative <br />
              ✓ Exported 9+ eco-friendly products to global markets
            </p>
          </motion.div>

           <Link to="/who-we-are">
            <button
              variants={itemVariants}
              className="mt-6 bg-[#018002] text-white text-xs px-5 py-2 rounded hover:bg-green-700 transition w-fit"
            >
              More about Hitam
            </button>
          </Link>
        </motion.div>


        {/* RIGHT SIDE */}
        <div className="w-full md:w-1/2 flex items-center justify-center relative">
          {/* Horizontal line for mobile */}
          <img
            src="/Frame/hitam-vision/horizontal-line.png"
            alt="Horizontal Line"
            className="absolute w-full top-6 h-7 left-0 right-0 mx-auto z-0 block md:hidden"
          />

          {/* Vertical line for desktop */}
          <img
            src="/Frame/hitam-vision/verticle-line.png"
            alt="Vertical Line"
            className="absolute left-11 w-9 top-0 h-full z-0 hidden md:block"
          />

          {/* Scroll Container */}
          <div className="relative h-full w-full overflow-hidden px-6">
            {/* Desktop Scroll */}
            <motion.div
              className="hidden md:flex flex-col gap-12 z-10"
              animate={{
                y: [0, -ICONS.length * 140],
                transition: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 25,
                  ease: "linear",
                },
              }}
            >
              {[...ICONS, ...ICONS].map((icon, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-20 h-20 flex-shrink-0 rounded-full shadow-lg bg-white/20 backdrop-blur-md flex items-center justify-center ring-1 ring-[#686868]/70 relative z-20 border border-white/20">
                    <img
                      src={icon.url}
                      alt={icon.name}
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <div className="ml-6 max-w-sm">
                    <h4 className="font-bold text-gray-900">{icon.name}</h4>
                    <p className="text-sm text-gray-700">{icon.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Mobile Scroll */}
            <motion.div
              className="flex md:hidden flex-row gap-20 z-10"
              animate={{
                x: [0, -1000],
                transition: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 25,
                  ease: "linear",
                },
              }}
            >
              {[...ICONS, ...ICONS].map((icon, index) => (
                <div key={index} className="flex flex-col items-center w-48 pb-12">
                  <div className="w-22 h-22 flex-shrink-0 rounded-full shadow-lg bg-white/20 backdrop-blur-md flex items-center justify-center ring-1 ring-[#686868]/70 relative z-20 border border-white/20">
                    <img
                      src={icon.url}
                      alt={icon.name}
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <div className="mt-2 text-center w-36">
                    <h4 className="font-bold text-gray-900 text-sm">{icon.name}</h4>
                    <p className="text-xs text-gray-700">{icon.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 z-[30] w-full h-full pointer-events-none">
        <img
          src="/Frame/hitam-vision/overlay.png"
          alt="Overlay"
          className="w-full h-full object-fill" 
        />
      </div>
    </div>
  );
};

export default HitamVision;
