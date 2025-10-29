import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const coreValuesData = [
  {
    icon: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/fluent-mdl2_commitments.png?updatedAt=1752323443448",
    title: "Purpose-Driven Innovation",
    description: "At Hitam Newgen, every solution starts with a purpose. We create technology with meaning—built to solve real-world problems and power transformative results for people, businesses, and communities."
  },
  {
    icon: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/streamline-sharp_user-head-focus.png?updatedAt=1752323277561",
    title: "Sustainable Impact",
    description: "We’re committed to eco-conscious operations, ethical partnerships, and empowering green startups. Our vision includes not just growth—but responsible growth that uplifts the planet and its people."
  },
  {
    icon: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/mdi_hand-palm-outline.png?updatedAt=1752323277470",
    title: "Empowering the Next Generation",
    description:"From digital upskilling to incubating youth-led ideas, we invest in nurturing tomorrow’s changemakers. Hitam Newgen stands for education, entrepreneurship, and equal opportunity for all.",
  },
];

const fadeInUpVariant = {
  hidden: { opacity: 0.5, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: "easeOut",
    },
  }),
};

const CoreValues = () => {
  const [currentMobileIndex, setCurrentMobileIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMobileIndex((prev) => (prev + 1) % coreValuesData.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="relative w-full h-[850px] overflow-hidden text-center pt-5 mt-0 md:mt-10">
        {/* Background */}
        <img
          src="/Frame/Bg.png"
          alt="Background"
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        />
        <img
          src="/Frame/Rectangle 23807.png"
          alt="cover"
          className="absolute top-0 left-0 w-full h-[700px] object-cover z-1"
        />

        {/* Content */}
        <div className="text-center text-gray-900 relative z-10 pt-10">
          <h2
            className="text-sm mb-4 font-medium text-gray-600"
          >
            Guiding Lights of Hitam Newgen
          </h2>
          <h1
            className="text-2xl md:text-3xl font-bold mb-2"
          >
            Driven by Purpose, Inspired by <br /> People, Powered by <br /> Possibility
          </h1>

          {/* Desktop View */}
          <div className="relative w-full h-[400px] mt-[240px] hidden lg:block">
            {coreValuesData.map((item, index) => (
              <motion.div
                custom={index}
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={fadeInUpVariant}
                whileHover={{ scale: 1.05 }}
                className={`absolute text-gray-800 w-1/4  text-justify transition duration-300 ${
                  index === 0
                    ? "left-[10%] -top-20"
                    : index === 1
                    ? "left-1/2 top-0 transform -translate-x-1/2"
                    : "right-[10%] -top-20"
                }`}
              >
                <div className="flex justify-center mb-4">
                  <img src={item.icon} alt={item.title} className="h-10 w-10" />
                </div>
                <h3 className="font-medium text-2xl mb-2 text-center">
                  {item.title}
                </h3>
                <p className="text-[15px] text-gray-700  mx-auto text-justify leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Mobile View */}
          <div className="lg:hidden mt-[120px] w-[300px]   mx-auto flex justify-center items-center h-xl px-auto">
              <div  
                className="text-gray-800 text-center"
              >
                <div className="flex justify-center mb-4">
                  <img
                    src={coreValuesData[currentMobileIndex].icon}
                    alt={coreValuesData[currentMobileIndex].title}
                    className="h-12 w-12 mx-auto"
                  />
                </div>
                <h3 className="font-medium text-2xl mb-2">
                  {coreValuesData[currentMobileIndex].title}
                </h3>
                <p className="text-[16px] text-gray-700 mx-auto text-justify w-64 leading-relaxed">
                  {coreValuesData[currentMobileIndex].description}
                </p>
              </div>
          </div>
        </div>
      </section>

      
    </>
  );
};

export default CoreValues;