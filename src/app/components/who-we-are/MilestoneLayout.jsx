import React, { useEffect, useState } from "react";

const MilestoneLayout = () => {
  const [time, setTime] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 100);
    return () => clearInterval(timer);
  }, []);

  const month = selectedDate.toLocaleString("default", { month: "long" }).toUpperCase();
  const year = selectedDate.getFullYear();
  const date = selectedDate.getDate();
  const day = selectedDate.toLocaleString("default", { weekday: "long" });
  const daysInMonth = new Date(year, selectedDate.getMonth() + 1, 0).getDate();

  const hours = time.getHours();
  const formattedHours = hours > 12 ? hours - 12 : hours || 12;
  const ampm = hours >= 12 ? "PM" : "AM";
  const minutes = String(time.getMinutes()).padStart(2, "0");
  const seconds = String(time.getSeconds()).padStart(2, "0");


  const milestones = [
    "2023: Idea",
    "2024: Company Launched",
    "2025: 6 Brands Live",
    "2026: 9 Brands Evolved",
  ];

  return (
    <div
      className="relative px-6 
        bg-green-50 md:bg-transparent 
        md:bg-fixed md:bg-cover md:bg-center md:bg-no-repeat "
      style={{
        backgroundImage:
          'url("https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Group%201321314374.png?updatedAt=1753446553397")',
      }}
    >
      <style>
        {`
          @keyframes fade-in-3d {
            0% {
              opacity: 0;
              transform: perspective(1000px) rotateX(-40deg) translateY(40px) scale(0.95);
            }
            100% {
              opacity: 1;
              transform: perspective(1000px) rotateX(0deg) translateY(0) scale(1);
            }
          }
          .animate-3d {
            animation: fade-in-3d 0.9s ease-out both;
          }
          .hover-flip {
            transition: transform 0.6s ease;
            transform-style: preserve-3d;
          }
          .hover-flip:hover {
            transform: rotateY(10deg) scale(1.03);
          }
        `}
      </style>

      <div className="relative z-10 max-w-screen-xl mx-auto py-10 " >
        {/* ✅ Desktop Heading */}
        <div className="hidden md:block text-center text-black mb-8 animate-3d">
          <h4 className="text-sm font-semibold text-[#f5c500] tracking-widest">STORY OF HITAM</h4>
          <h2 className="text-4xl font-bold mt-2">Milestones Timeline</h2>
        </div>

        {/* ✅ Desktop Layout */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-6 items-start mb-6">
          {/* Calendar + Clock */}
          <div className="col-span-2 flex flex-col gap-6">
            <div className="flex gap-6">
              {/* Date */}
              <div className="bg-white/50 backdrop-blur-md shadow-2xl border border-white/30 rounded-xl p-6 w-1/2 h-[300px] text-center text-green-700 animate-3d hover-flip">
                <div className="flex justify-between text-sm font-bold text-green-600">
                  <span>{month}</span>
                  <span>{year}</span>
                </div>
                <div className="text-7xl font-bold mt-2">{date}</div>
                <div className="text-xl font-bold text-green-600">{day.toUpperCase()}</div>
              </div>

              {/* Calendar */}
              <div className="bg-white/50 backdrop-blur-md shadow-2xl border border-white/30 rounded-xl p-6 w-1/2 h-[300px] text-center text-green-700 animate-3d hover-flip">
                <div className="grid grid-cols-7 text-green-600 font-bold text-xs mb-2">
                  {["SU", "MO", "TU", "W", "TH", "F", "SA"].map((d) => (
                    <div key={d}>{d}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-y-1 text-green-700 text-sm font-semibold">
                  {[...Array(daysInMonth)].map((_, i) => {
                    const currentDay = i + 1;
                    return (
                      <div
                        key={currentDay}
                        onClick={() =>
                          setSelectedDate(
                            new Date(selectedDate.getFullYear(), selectedDate.getMonth(), currentDay)
                          )
                        }
                        className={`w-6 h-6 flex items-center justify-center mx-auto rounded-full cursor-pointer transition duration-200 ${
                          currentDay === date
                            ? "bg-green-600 text-white"
                            : "hover:bg-green-100"
                        }`}
                      >
                        {currentDay}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Clock */}
            <div className="bg-white/50 backdrop-blur-md shadow-2xl border border-white/30 rounded-xl p-6 h-[250px] w-full py-11 mt-1 text-center text-green-700 animate-3d hover-flip">
              <div className="text-left text-green-600 font-semibold text-sm mb-2">
                Clock
              </div>
              <div className="flex justify-center items-baseline gap-4">
                <div className="text-7xl font-extrabold text-green-700">
                  {formattedHours}:{minutes}:{seconds}
                 
                </div>
                <div className="text-5xl font-bold text-green-600">{ampm}</div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white/50 backdrop-blur-md shadow-2xl border border-white/30 rounded-xl p-6 h-full text-green-700 animate-3d hover-flip">
            <h3 className="text-xl font-bold text-green-600 text-center mb-4">Timeline</h3>
            <div className="space-y-3">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="bg-white/30 backdrop-blur-sm py-6 text-green-700 font-medium rounded-lg shadow p-3 text-sm border border-white/20 hover:scale-[1.02] transition-all duration-300"
                >
                  {milestone}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ✅ Mobile Timeline Only */}
        <div className="md:hidden max-w-xl mx-auto pt-6">
          <div className="text-center text-green-700 mb-6 animate-3d">
            <h2 className="text-2xl font-bold">Timeline</h2>
          </div>
          <div className="flex flex-col gap-4">
            {milestones.map((milestone, index) => (
              <div
                key={`mobile-${index}`}
                className="bg-white text-green-700 font-semibold text-sm rounded-xl py-5 px-4 shadow-md text-center"
              >
                {milestone}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MilestoneLayout;
