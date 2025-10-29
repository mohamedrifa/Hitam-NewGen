import React, { useState, useEffect } from "react";

export const defaultTeamMembers = [
  {
    name: "Dr. V S Hari Hara Sudan",
    position: "Founder & Director",
    image:
      "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/087f18e4b690b66d97ae99c771b45388569d34d4.png?updatedAt=1752485407246",
    bio: "Dr. V S Hari Hara Sudan, a fourth-generation astrologer with 25+ years of experience, is the founder of Hitam Newgen Evolutions Pvt. Ltd. Renowned globally for his expertise in Vedic sciences, he offers astrology services, herbal products, and professional training programs.",
  },
  {
    name: "Mr. Bibin Benjamin",
    position: "Executive Director & Co Founder of Hitam Digital",
    image:
      "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Frame%202147224499.png?updatedAt=1752500457125",
    bio: "A tech pioneer and skilled digital marketing strategist, Bibin leads Hitam’s  marketing initiatives to deliver future-ready, performance-driven solutions.",
  },
  {
    name: "Mrs. V. Lalitha",
    position: "Co Founder & Director",
    image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Nominee%20Director%20-%20Photo.jpg?updatedAt=1754056109755",
    bio: "Bringing governance expertise and strategic oversight, Lalitha ensures regulatory compliance and board-level accountability with precision."
  },
  {
    name: "Mrs. V S Auditya Laxmy",
    position: "COO – Americas Digital Transformation",
    image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/antha%20akka.jpg?updatedAt=1754056109125",
    bio: "V S Auditya Laxmy, a visionary, collaborative, results-driven, innovative, dynamic, strategic, influential, resourceful, and inspiring expert in HR and public relations, brings strong operational leadership to Hitam Newgen. As COO, she leads the company’s expansion across the American region with strategic insight and experience."
  },{
    name: "Mr. S Prasanna",
    position: "CO-founder of Hitam EdgeLabs",
    image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/prasanna.jpeg?updatedAt=1754829678527",
    bio: "The co-founder of Hitam Edge Labs drives cutting-edge product development and research. With an unwavering commitment to excellence and a deep understanding of emerging technologies, he shape the company’s future, drive exponential growth, and deliver solutions that redefine how businesses succeed in the digital era."
  },{
    name: "Ms. M Prathipa",
    position: "CO-founder of HitamAstropath & HitamAstrapeeth",
    image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Pradeepa.jpg?updatedAt=1754830386791",
    bio: "Co-founder of HitamAstropath and HitamAstrapeeth, this leader plays a key role in guiding both ventures towards growth and innovation. With a focus on delivering value and staying aligned with evolving market needs, they help build solutions that make a meaningful impact in the World of Astrology ."
  },{
    name: "Ms. M Sangeetha",
    position: "CO-founder of HitamEcobliss & HitamFabulous",
    image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/sangeetha.png?updatedAt=1754830415745",
    bio: "Co-founder of HitamEcobliss and HitamFabulous, this leader contributes to shaping both ventures with a focus on growth, creativity, and delivering impactful solutions. By combining strategic insight with a commitment to quality, they help drive initiatives that resonate with market needs and create lasting value."
  },
];

export default function LeaderTeam({
  teamMembers = defaultTeamMembers,
  heading = "",
  subheadingAccent = " Leadership that Inspires Purpose and Progress",
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const hasMembers = Array.isArray(teamMembers) && teamMembers.length > 0;
  const featured = hasMembers ? teamMembers[0] : null;
  const others = hasMembers ? teamMembers.slice(1) : [];

  return (
    <section className="py-20 px-4 relative text-justify bg-gradient-to-br from-yellow-50 via-white to-green-50">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">{heading}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-blue-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
            }`}
          >
            <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-300 rounded-full -translate-y-16 translate-x-16 opacity-20" />
              <div className="relative z-10">
                <h3 className="text-3xl font-bold text-gray-800 mb-6">
                  Empowering Innovation Across Diverse Sectors 
                  <span className="text-yellow-600 ml-2">{subheadingAccent}</span>
                </h3>
                <p className="text-gray-700 leading-relaxed mb-8">
                  At Hitam Newgen Evolutions Pvt. Ltd., our leadership is not just about business — it's about building impact-driven ecosystems. Our team brings cross-domain expertise in areas like Astrology Sciences, Legal Advisory, Financial Consulting, Training & Certifications, HR Strategy, and Integrated IT Services. Guided by visionaries with a deep understanding of both traditional wisdom and emerging technology, we drive transformation through ethical leadership, customer-first thinking, and a mission to empower communities. Whether it’s crafting strategic roadmaps or delivering global training programs, our leaders ensure every initiative aligns with excellence and long-term growth.
                </p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div
            className={`transform transition-all duration-1000 delay-500 ${
              isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
            }`}
          >
            {/* Mobile & Tablet View: All members stacked */}
            <div className="grid grid-cols-1 gap-4 lg:hidden">
  {teamMembers.map((member, index) => (
    <div
      key={member.name}
      className="relative group cursor-pointer"
      onMouseEnter={() => setActiveCard(index)}
      onMouseLeave={() => setActiveCard(null)}
    >
      <div className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-500 border border-yellow-200">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <img
              src={member.image}
              alt={member.name}
              loading="lazy"
              className="w-20 h-20 rounded-full object-cover object-top ring-4 ring-yellow-200 group-hover:ring-yellow-300 transition-all duration-300"
            />
            {/* If you want the green dot on the photo corner, keep it inside this relative div */}
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white" />
          </div>

          <div
            className="
              flex-1 text-left whitespace-normal break-words normal-case
              tracking-normal [letter-spacing:0] [word-spacing:0]
            "
            style={{ letterSpacing: 0, wordSpacing: 0 }}
          >
            <h4
              className="text-xl font-bold text-gray-800 leading-tight tracking-[0]"
              style={{ letterSpacing: 0, wordSpacing: 0 }}
            >
              {member.name}
            </h4>

            <p
              className="text-yellow-600 font-medium mt-2 tracking-[0]"
              style={{ letterSpacing: 0, wordSpacing: 0 }}
            >
              {member.position}
            </p>

            {member.bio && (
              <p
                className="text-sm text-gray-600 mt-2 tracking-[0]"
                style={{ letterSpacing: 0, wordSpacing: 0 }}
              >
                {member.bio}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  ))}
</div>


            {/* Desktop View: Featured + grid */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              {featured && (
                <div className="col-span-2 mb-4">
                  <div
                    className="relative group cursor-pointer"
                    onMouseEnter={() => setActiveCard(0)}
                    onMouseLeave={() => setActiveCard(null)}
                  >
                    <div className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-500 border border-yellow-200">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <img
                            src={featured.image}
                            alt={featured.name}
                            loading="lazy"
                            className="w-20 h-20 rounded-full object-cover object-top ring-4 ring-yellow-200 group-hover:ring-yellow-300 transition-all duration-300"
                          />
                          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-gray-800">
                            {featured.name}
                          </h4>
                          <p className="text-yellow-600 font-medium">
                            {featured.position}
                          </p>
                          {featured.bio && (
                            <p className="text-sm text-gray-600 mt-2">
                              {featured.bio}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {others.map((member, index) => (
                <div
                  key={member.name}
                  className="relative group cursor-pointer"
                  onMouseEnter={() => setActiveCard(index + 1)}
                  onMouseLeave={() => setActiveCard(null)}
                >
                  <div
                    className={`bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-500 border border-green-100 ${
                      activeCard === index + 1 ? "ring-2 ring-green-400" : ""
                    }`}
                  >
                    <div className="text-center">
                      <div className="relative mb-3 inline-block">
                        <img
                          src={member.image}
                          alt={member.name}
                          loading="lazy"
                          className="w-16 h-16 rounded-full object-cover object-top mx-auto ring-2 ring-green-200 group-hover:ring-green-300 transition-all duration-300"
                        />
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
                      </div>
                      <h4 className="text-sm font-bold text-gray-800 mb-1">
                        {member.name}
                      </h4>
                      <p className="text-xs text-green-600 font-medium mb-2">
                        {member.position}
                      </p>
                      {member.bio && (
                        <p className="text-xs text-gray-600 leading-relaxed">
                          {member.bio}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Bubbles */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-40 h-40 bg-yellow-200 rounded-full opacity-10 animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-32 h-32 bg-green-200 rounded-full opacity-10 " />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-blue-200 rounded-full opacity-10 animate-ping" />
      </div>
    </section>
  );
}
