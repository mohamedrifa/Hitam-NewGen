import React from "react";
import { FaStar, FaGlobe, FaHandshake, FaTint } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const stats = [
  { icon: <FaStar className="text-white text-xl" />, value: "7", label: "Regional Centers" },
  { icon: <FaGlobe className="text-white text-xl" />, value: "3", label: "Exports Countries" },
  { icon: <FaHandshake className="text-white text-xl" />, value: "100+", label: "College MOUs signed" },
  { icon: <FaTint className="text-white text-xl" />, value: "65%", label: "Women-led roles" },
];

const deckContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const deckCard = {
  hidden: { opacity: 0, y: 80, rotate: -10, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 12 },
  },
};

const StatsWithMission = () => {
  return (
    <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-8"
      >
        <h2 className="text-3xl font-extrabold text-gray-900">Local Roots, Global Vision</h2>
        <p className="mt-2 text-sm text-gray-600">
          We scale not for profit, but for purpose — with 7 regional centers, exports to 3 countries, and<br />
          65% women-led roles.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={deckContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="border-t-4 border-green-600 rounded-xl bg-gradient-to-b from-lime-200 to-lime-100 p-6 max-w-6xl mx-auto mb-12 shadow"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={deckCard}
              className="bg-lime-100 rounded-xl p-6 flex flex-col items-center justify-center shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-center h-44"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-green-600 rounded-full mb-3 shadow-inner">
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-green-800">{stat.value}</div>
              <div className="text-sm text-gray-700 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto rounded-xl overflow-hidden shadow-lg min-h-[280px] md:h-[420px] flex items-center justify-center bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/CTA.png?updatedAt=1753096206325')",
        }}
      >
        <div className="absolute inset-0  bg-opacity-80 md:bg-opacity-60" />

        <div className="relative z-10 px-4 md:px-10 text-center md:text-left w-full max-w-md md:right-40">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Join Our Mission
          </h3>
          <p className="text-sm md:text-base text-gray-700 mb-4 leading-relaxed">
            At Hitam Newgen, we’re not just powering digital solutions — we’re igniting possibilities that drive social impact, tech innovation, and community transformation. Your next chapter of impact starts with Hitam.
          </p>
          <Link to="/contact-us" className="inline-block">
            <button
              type="button"
              className="border border-green-600 text-green-700 font-semibold px-6 py-2 rounded-lg text-sm shadow-md hover:bg-green-100 transition duration-300 ease-in-out"
            >
              Partner With Hitam
            </button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default StatsWithMission;
