import React, { useState, useEffect } from "react";

const VidyaData = ({ data }) => {
  const { title, description, leftContent, rightContent, bgImage, heroImage } = data;
  const [currentSection, setCurrentSection] = useState(0);
  const isMobile = typeof window !== 'undefined' ? window.innerWidth <= 768 : false;

  const formatPageNumber = (num) => num.toString().padStart(2, '0');
  const handleNext = () => setCurrentSection((prev) => (prev + 1) % leftContent.length);
  const handlePrevious = () => setCurrentSection((prev) => (prev === 0 ? leftContent.length - 1 : prev - 1));

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSection((prev) => (prev + 1) % leftContent.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="w-full min-h-screen text-white"
      style={{
        background: isMobile
          ? "#f0fdf4"
          : `url('${bgImage}') center/cover no-repeat`,
      }}
    >
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-slate-800 mb-4 text-center">{title}</h1>
        <p className="text-slate-600 text-sm text-center max-w-2xl mx-auto mb-10">{description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Content */}
          <div>
            <h2 className="text-2xl font-semibold text-green-800 mb-4">{leftContent[currentSection].title}</h2>
            <p className="text-sm text-gray-700">{leftContent[currentSection].text}</p>
            <div className="mt-6 flex items-center gap-4 text-green-900">
              <button onClick={handlePrevious} className="text-xl hover:text-lime-500">←</button>
              <span className="text-sm">
                <span className="font-bold">{formatPageNumber(currentSection + 1)}</span>
                /{formatPageNumber(leftContent.length)}
              </span>
              <button onClick={handleNext} className="text-xl hover:text-lime-500">→</button>
            </div>
          </div>

          {/* Right Content */}
          <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold mb-4 text-center">Welcome to {title}</h3>
            <div className="space-y-4 text-sm max-h-[350px] overflow-y-auto">
              {rightContent[currentSection].map((item, i) => (
                <div key={i} className="border-b border-white/30 pb-2">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-white/80 text-xs">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hero Image */}
        {!isMobile && heroImage && (
          <img
            src={heroImage}
            alt="Hero"
            className="w-[250px] absolute right-10 top-28 hidden md:block"
          />
        )}
      </div>
    </div>
  );
};

export default VidyaData;
