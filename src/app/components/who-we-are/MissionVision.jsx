import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

// ✅ Card content
const cardData = [
  {
    title: "Mission",
    slides: [
      {
        image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Who%20we%20are.png?updatedAt=1752476189990",
        heading:" Strategic Business Empowerment",
        text: "To empower businesses by delivering strategic digital solutions that drive sustainable growth, brand visibility, and measurable impact."
      },
      {
        image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/mission%202.jpg?updatedAt=1753533047484",
        heading:"Innovation Through Creativity & Technology",
        text: "We combine creativity with cutting-edge technology to fuel innovation and long-term success."
      },
      {
        image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/mission3.jpg?updatedAt=1753533047197",
        heading:"Tailored Digital Strategies",
        text: "We create customized digital roadmaps aligned with each client’s goals, industry trends, and audience behaviour to ensure maximum relevance and performance"
      },
      {
        image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/girls.jpg?updatedAt=1752840496400",
        heading:"Tech-Driven Execution",
        text: "Leveraging the latest in AI, automation, and data analytics, we execute campaigns that are not only innovative but also scalable and ROI-focused."
      },
      {
        image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/mission%205.jpg?updatedAt=1753533044102",
        heading:"Continuous Optimization & Learning",
        text: "Our agile approach ensures we adapt quickly, refine strategies through performance insights, and stay ahead in the ever-evolving digital landscape."
      }
    ]
  },
  {
    title: "Vision",
    slides: [
      {
        image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Who%20we%20are%20(1).png?updatedAt=1752476189869",
        text: "To become India’s leading catalyst for digital transformation, known for nurturing growth, fostering inclusion, and creating smart solutions that empower communities and enterprises alike."
      },
      {
        image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/vission3.jpg?updatedAt=1753533043775",
        heading:"Democratizing Technology Access",
        text: "Making advanced technologies accessible to underserved communities and emerging entrepreneurs across India."
      },
      {
        image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/vission1.jpg?updatedAt=1753533043568",
        heading:"Building Inclusive Innovation Ecosystems",
        text: "Creating platforms that support women-led enterprises, rural startups, and marginalized groups in their digital journey."
      },
      {
        image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/vission4.jpg?updatedAt=1753533043532",
        heading:"Democratizing Technology Access",
        text: "Leveraging digital innovation to transform sectors such as education, agriculture, healthcare, and small businesses."
      },
      {
        image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/girls.jpg?updatedAt=1752840496400",
        heading:"Democratizing Technology Access",
        text: "Championing sustainable, socially-responsible digital solutions that balance growth with long-term societal benefit."
      }
    ]
  },
  {
    title: "Core Values",
    slides: [
      {
        image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Who%20we%20are%20(2).png?updatedAt=1752476190206",
        heading:"Integrity",
        text: "We believe in honest, data-driven communication, ensuring transparency in every client interaction, and strategy."
      },
      {
        image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/core1.jpg?updatedAt=1753533043760",
        heading:"Innovation",
        text: " We embrace technology to deliver forward-thinking results and future-ready solutions."
      },
      {
        image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/core3.jpg?updatedAt=1753533043224",
        heading:"Collaboration",
        text: "We grow with our clients — through trust, shared goals, and mutual success."
      },
      {
        image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/core4.jpg?updatedAt=1753533043138",
        heading:"Integrity",
        text: "Every project we deliver is designed to uplift brands and the people they serve"
      },
      {
        image: "https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/core1.jpg?updatedAt=1753533043760",
        heading:"Integrity",
        text: "We are committed to enabling individuals, teams, and communities with the tools, skills, and opportunities needed to thrive in the digital age."
      }
    ]
  }
];

const MissionVision = () => {
  const cardRefs = useRef([]);
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = parseInt(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting) {
            setVisibleCards((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.3 }
    );

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      cardRefs.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  return (
    <div className="pt-0">
      {/* Mission/Vision Section */}
      <div
        className="relative bg-cover bg-center overflow-hidden py-16 px-4 sm:px-8 lg:px-24"
        style={{
          backgroundImage:
            'url("https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/bg.png?updatedAt=1752860630652")',
          backgroundPosition: "center 80px",
        }}
      >
        <div className="relative z-10 text-center mb-12">
          <h4 className="text-sm font-medium text-gray-500">our vision</h4>
          <h2 className="text-3xl sm:text-4xl md:text-3xl font-extrabold text-gray-900">
            Mission, Vision &amp; Core Values
          </h2>
        </div>

        <div className="relative z-10 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center max-w-[1300px] mx-auto px-2 sm:px-4 py-2">
          {cardData.map((card, index) => (
            <div
              key={index}
              data-index={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className={`rounded-xl shadow-xl p-4 sm:p-6 flex flex-col items-center text-center transform transition-all duration-700 ease-out h-[500px] sm:h-[520px] w-full max-w-[360px] ${
                visibleCards.includes(index)
                  ? "translate-y-0 opacity-100 blur-0"
                  : "translate-y-10 opacity-0 blur-sm"
              }`}
              style={{
                background:
                  "linear-gradient(to bottom, rgba(144, 190, 24, 0.4), rgba(144, 190, 24, 0.1))",
              }}
            >
              <h3 className="text-lg sm:text-xl font-semibold mb-4">{card.title}</h3>
              <div className="flex-1 w-full flex flex-col justify-between">
                <Swiper
                  modules={[Pagination, Autoplay]}
                  pagination={{ clickable: true }}
                  autoplay={{ delay: 3000, disableOnInteraction: false }}
                  loop={true}
                  spaceBetween={20}
                  className="w-full h-full"
                >
                  {card.slides.map((slide, slideIndex) => (
                    <SwiperSlide key={slideIndex}>
                      <div className="flex flex-col items-center h-[330px] sm:h-[350px]">
                        <img
                          src={slide.image}
                          alt={`${card.title} Slide ${slideIndex + 1}`}
                          className="w-full h-[220px] sm:h-[250px] object-contain rounded-lg mb-3"
                        />
                        <h1 className="font-bold text-sm sm:text-sm  text-left">{slide?.heading}</h1>
                        <p className="text-gray-700 text-sm  sm:text-sm px-2 text-justify">
                          {slide.text}
                        </p>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MissionVision;
