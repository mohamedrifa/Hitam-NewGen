import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import HeroData from "../../utils/Herodata.json";

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: {
      delay: i * 0.2,
      duration: 0.8,
      ease: "easeOut",
    },
  }),
};

const HeroSection = () => {
  const location = useLocation();
  const [heroContent, setHeroContent] = useState(null);

  useEffect(() => {
    const path = location.pathname.replace("/", "") || "homepage";
    const matched = HeroData.find((item) => item.page === path);
    setHeroContent(matched);
  }, [location]);

  if (!heroContent) return null;

  const { title, paragraph, buttonText, bgImage } = heroContent;

  return (
    <section className="relative w-full min-h-svh h-screen flex flex-col justify-center md:justify-end text-center text-white overflow-hidden px-4 pb-0 md:pb-24">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-black/50 sm:bg-black/40" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto mt-[25vh] flex flex-col items-center space-y-2 -mb-32 md:mb-0">
        <h1
          className="text-xl sm:text-4xl md:text-5xl font-semibold"
         
        >
          {title}
        </h1>

        <p
          className="text-[12px] sm:text-xs leading-relaxed text-white/90 text-justify sm:text-center max-w-4xl mx-auto"
         
        >
          {paragraph}
        </p>

        <button
          className="px-4 py-2 text-xs sm:text-sm text-white border border-white font-semibold shadow   transition duration-300 rounded-bl-2xl rounded-tr-2xl"
         
        >
          {buttonText}
        </button>
      </div>

      <div className="absolute -bottom-1 left-0 w-full overflow-hidden leading-none z-10">
        <img
          src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Wave.png?updatedAt=1752303769630"
          alt="Wave"
          className="w-full h-[70px] sm:h-[100px] object-bottom"
        />
      </div>
    </section>
  );
};

export default HeroSection;
