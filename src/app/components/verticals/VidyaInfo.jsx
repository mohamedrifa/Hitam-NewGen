import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";


const VidyaInfo = ({ data }) => {
  const {
    title,
    description,
    leftContent,
    rightContent,
    link
  } = data;

  const [currentSection, setCurrentSection] = useState(0);
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  useEffect(() => {
    if (inView) {
      controls.start({
        y: 0,
        opacity: 1,
        transition: { duration: 1.1, ease: "easeOut" },
      });
    }
  }, [controls, inView]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSection((prev) =>
        prev === chunkedContent.length - 1 ? 0 : prev + 1
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handlePrevious = () =>
    setCurrentSection((prev) =>
      prev === 0 ? chunkedContent.length - 1 : prev - 1
    );
  const handleNext = () =>
    setCurrentSection((prev) =>
      prev === chunkedContent.length - 1 ? 0 : prev + 1
    );

  const formatPageNumber = (num) => num.toString().padStart(2, "0");

  const isMobile = typeof window !== "undefined" ? window.innerWidth <= 768 : false;
  const chunkedContent = [];
  for (let i = 0; i < leftContent.length; i += 3) {
    chunkedContent.push(leftContent.slice(i, i + 3));
  }

  const renderMobileView = () => (
    <div className="flex flex-col px-6 py-12 gap-8 mt-9">
      <h2 className="text-center text-2xl font-bold text-slate-700">{title}</h2>
      <p className="text-sm text-center text-gray-600 leading-relaxed">{description}</p>

      <div className="text-center mt-6">
        <h3 className="text-lg font-semibold text-gray-800">{leftContent[currentSection].title}</h3>
        <p className="text-sm text-gray-600 px-2">{leftContent[currentSection].text}</p>
      </div>

      <div className="bg-green-700 text-white rounded-3xl px-6 py-6">
        <h4 className="text-center font-bold text-lg mb-6">Welcome to {title}</h4>
        <div className="flex flex-col gap-4 text-sm">
          {rightContent[currentSection].map((item, index) => (
            <div key={index} className="border-b border-dashed border-white/40 pb-3">
              <div className="flex items-start gap-3 mb-1">
                <div className="w-2 h-2 rounded-full border border-white mt-1" />
                <span className="font-semibold">{item.title}</span>
              </div>
              <p className="ml-5 text-white/80 text-xs leading-snug">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-6 gap-6 items-center text-white/80 font-semibold">
          <span onClick={handlePrevious} className="rotate-180 cursor-pointer">→</span>
          <span>
            <span className="text-yellow-300">{formatPageNumber(currentSection + 1)}</span>
            <span> / {formatPageNumber(chunkedContent.length)}</span>
          </span>
          <span onClick={handleNext} className="cursor-pointer">→</span>
        </div>
      </div>

      <div className="text-center mt-6">
        <button className="bg-lime-400/10 text-green-800 py-3 px-6 rounded-xl border-2 border-lime-400 font-bold text-sm">
          Explore {title}
        </button>
      </div>
    </div>
  );

  const renderDesktopView = () => (
    <div className="w-full max-w-[1400px] mx-auto px-4 min-h-[calc(100vh-80px)] flex flex-col justify-center mt-48">
      <div className="text-center px-0 py-8 max-w-[900px] mx-auto">
        <div className="font-bold text-4xl text-slate-700 mb-4 tracking-tight">{title}</div>
        <div className="font-normal text-sm max-w-[700px] mx-auto text-slate-600 leading-relaxed">{description}</div>
      </div>

      <motion.div
        ref={ref}
        initial={{ y: 100, opacity: 0 }}
        animate={controls}
        className="relative z-10 flex justify-between items-start gap-[60px] w-full"
      >
        {/* Left Side */}
        <div className="flex-[0_0_45%] max-w-[500px] mt-[70px]">
          <div className="flex flex-col justify-start h-full">
            <div className="relative py-9 px-8 h-[450px]">
              <div className="relative z-20 overflow-hidden h-[420px] pl-6">
                <motion.div
                  key={currentSection}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  {chunkedContent[currentSection]?.map((item, i) => (
                    <div key={i} className="py-4 mb-2">
                      <h2 className="font-bold text-2xl text-slate-700 mb-2">{item.title}</h2>
                      <p className="text-sm text-slate-600 pr-2">{item.text}</p>
                    </div>
                  ))}

                

                  {currentSection === chunkedContent.length - 1 && chunkedContent[0]?.map((item, i) => (
                    <div key={`repeat-${i}`} className="py-4 mb-2 opacity-50">
                      <h2 className="font-bold text-2xl text-slate-700 mb-2">{item.title}</h2>
                      <p className="text-sm text-slate-600 pr-2">{item.text}</p>
                    </div>
                  ))}
                </motion.div>
              </div>
              <a href={link} target="_blank" rel="noopener noreferrer">

                 <button className="bg-lime-400/10 text-green-800 py-4 px-10 mt-6 ml-6 rounded-[15px] border-2 border-t-lime-400 border-r-green-800 border-b-green-800 border-l-lime-400 font-bold text-base transition duration-500 hover:bg-lime-400/60 hover:border-lime-300 hover:-translate-y-1">
                Explore {title}
              </button>
              
              
              
              </a>
             
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="relative flex-shrink-0 mt-[50px] right-20" style={{ width: "450px" }}>
          <img
            src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Girl.png?updatedAt=1752836970976"
            alt="Hero"
            className="absolute -top-[200px] right-0 w-[350px] h-auto z-[50]"
          />
          <div className="relative h-[570px] pt-10">
            <div className="bg-lime-400/15 rounded-3xl p-5 h-full relative z-10 flex flex-col justify-center">
              <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-[20px] text-white py-6 px-6 shadow-lg relative z-20 h-full overflow-hidden flex flex-col">
                <div className="font-bold text-lg mb-6 text-white text-center">Welcome to {title}</div>
                <motion.div
                  key={currentSection}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="flex-1 mb-8 pr-2"
                >
                  {rightContent[currentSection].map((item, i) => (
                    <div key={i} className="mb-4 pb-2 border-b border-dashed border-white/30">
                      <div className="font-semibold text-sm mb-1 text-white flex items-center">
                        <div className="w-2 h-2 rounded-full border border-gray-300 mr-3 bg-transparent" />
                        {item.title}
                      </div>
                      <div className="text-[12px] text-green-100/90 ml-5 leading-snug">{item.text}</div>
                    </div>
                  ))}
                </motion.div>
                <div className="flex justify-center items-center gap-4 text-green-100/90 font-semibold text-base absolute bottom-4 left-0 right-0">
                  <div onClick={handlePrevious} className="cursor-pointer rotate-180 text-xl hover:text-lime-300 transition">→</div>
                  <span>
                    <span className="text-yellow-300">{formatPageNumber(currentSection + 1)}</span>
                    <span className="text-green-200"> / {formatPageNumber(chunkedContent.length)}</span>
                  </span>
                  <div onClick={handleNext} className="cursor-pointer text-xl hover:text-lime-300 transition">→</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );

  return (
    <div
      className="relative overflow-hidden w-full"
      style={{
        minHeight: isMobile ? "100vh" : "70vh",
        background: isMobile
          ? "linear-gradient(180deg, #f8f9fa 0%, #e8f5e8 100%)"
          : `url(https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/VidyaInfo.png?updatedAt=1752838175030) center/cover no-repeat`,
      }}
    >
      {isMobile ? renderMobileView() : renderDesktopView()}
    </div>
  );
};

export default VidyaInfo;