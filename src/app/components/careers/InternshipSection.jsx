import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router-dom";

const AnimatedCard = ({ icon, title, text }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full max-w-xs text-justify flex flex-col items-start px-4"
    >
      <div className="bg-green-100 p-3 rounded-xl shadow-md mb-2">
        <img src={icon} className="w-6 h-6" alt={title} />
      </div>
      <h4 className="font-semibold text-gray-900">{title}</h4>
      <p className="text-sm text-gray-500 leading-snug mt-1">{text}</p>
    </motion.div>
  );
};

const InternshipSection = () => {
  const cards = [
    {
      icon: "/icons/Workflow.png",
      title: "EdTech – Digital Learning & Content Strategy",
      text: "Shape the future of learning by developing transformative digital education solutions. Contribute to curriculum design, e-learning development, and knowledge delivery that scales impact across India.",
    },
    {
      icon: "/icons/Icon_Thumbs.png",
      title: " Corporate Sales & B2B Partnerships",
      text: "Fuel growth by connecting our solutions to enterprises and institutions. Drive brand positioning, manage key accounts, and craft outreach strategies that deliver measurable results.",
    },
    {
      icon: "/icons/Icon_Integrity.png",
      title: "Build Your Career at the Cutting Edge of Innovation",
      text: "Join a future-ready team that thrives on creativity, impact, and digital excellence. Explore dynamic opportunities across domains that shape industries and transform lives.",
    },
    {
      icon: "/icons/Icon_Multiple_shape.png",
      title: "Design – UI/UX & Brand Experience",
      text: "Elevate user journeys through intuitive product design. Collaborate on digital storytelling, interface design, and branded visual systems that define user experience across platforms.",
    },
  ];

  return (
    <div
      className="relative w-full px-4 sm:px-6 lg:px-8 pt-16 pb-32 bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: `url('/Frame/Frame-2-ca.png')` }}
    >
      {/* ========== DESKTOP VIEW ========== */}
      <div className="hidden lg:block">
        <div className="text-center">
          <p className="text-sm font-semibold text-neutral-800">Grow With Purpose. Work Where Innovation Meets Impact.</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 mt-2">
            Get real-world exposure and build your career with purpose.
          </h2>
          <p className="text-sm text-neutral-600 mt-2 max-w-2xl mx-auto">
            Step into a career that drives change. At HitamNewgen, we offer full-time roles across cutting-edge domains where your skills shape industries and inspire communities.
          </p>
        </div>

        <div className="flex justify-center mt-20 max-w-6xl mx-auto">
          <div className="w-1/2" />
          <div className="w-1/2 flex">
            <div className="flex flex-col gap-16 mr-12">
              {cards.slice(0, 2).map((item, i) => (
                <div key={i} className="w-[270px] text-left flex flex-col items-start">
                  <div className="bg-green-100 p-3 rounded-xl shadow-md mb-2">
                    <img src={item.icon} className="w-6 h-6" alt={item.title} />
                  </div>
                  <h4 className="font-semibold text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-500 text-justify leading-snug mt-1">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-16 mt-16">
              {cards.slice(2).map((item, i) => (
                <div key={i} className="w-[270px] text-justify flex flex-col items-start">
                  <div className="bg-green-100 p-3 rounded-xl shadow-md mb-2">
                    <img src={item.icon} className="w-6 h-6" alt={item.title} />
                  </div>
                  <h4 className="font-semibold text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-500 text-justify leading-snug mt-1">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certification Text */}
        <div className="absolute bottom-52 left-64 transform -translate-x-1/2 text-white text-center z-20">
          <h1 className="font-bold text-[40px] leading-tight">
            ✨Shape the Future, <br /> Start with Us
          </h1>
        </div>

        {/* CTA Buttons */}
        <div className="mt-10 ml-[600px] flex flex-col sm:flex-row justify-center items-center gap-6">
          <Link to="/contact-us">
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-green-700 transition duration-300">
              Apply as Intern →
            </button>
          </Link>
          <Link to="/contact-us">
            <button className="bg-white border border-green-500 text-green-700 px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-green-50 transition duration-300">
              Join Campus Partner Program →
            </button>
          </Link>
        </div>
      </div>

      {/* ========== MOBILE VIEW ========== */}
      <div className="lg:hidden mt-10">
        <div className="text-center">
          <p className="text-sm font-semibold text-neutral-800">Grow With Purpose. Work Where Innovation Meets Impact.</p>
          <h2 className="text-2xl font-extrabold text-neutral-900 mt-2">
            Get real-world exposure and build your career with purpose.
          </h2>
          <p className="text-sm text-neutral-600 mt-2 px-2">
            Step into a career that drives change. At HitamNewgen, we offer full-time roles across cutting-edge domains where your skills shape industries and inspire communities.
          </p>
        </div>

        <div className="flex flex-col items-center gap-10 mt-12">
          {cards.map((item, index) => (
            <AnimatedCard key={index} {...item} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col justify-center items-center gap-4 px-6"
        >
          <Link to="/contact-us" className="w-full">
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-green-700 transition duration-300 w-full">
              Apply as Intern →
            </button>
          </Link>
          <Link to="/contact-us" className="w-full">
            <button className="bg-white border border-green-500 text-green-700 px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-green-50 transition duration-300 w-full">
              Join Campus Partner Program →
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default InternshipSection;
