import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
};

const WhyWorkWithUs = () => {
  return (
    <section
      className="relative w-full min-h-screen pb-20 bg-no-repeat bg-cover text-black flex flex-col items-center pt-36 overflow-hidden"
      style={{ backgroundImage: "url('/Frame/Frame-2.png')" }}
    >
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center px-4 sm:px-6">
        {/* LEFT CONTENT */}
        <motion.div
          className="z-10 text-center lg:text-left"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-2">
            Why Work With Us?
          </h2>
          <p className="text-sm font-semibold text-gray-800 mb-2">Ignite Purpose. Inspire Change. Grow with Us at Hitam Newgen</p>
          <p className="italic text-justify text-sm text-gray-600 mb-6">
            At Hitam Newgen, careers are not just jobs—they're missions. Join a future-forward team where innovation meets intention, and every project serves people, purpose, and progress.
          </p>

          <h3 className="text-2xl sm:text-3xl font-bold text-black mb-4">
            <span className="bg-gradient-to-br from-green-500 to-lime-600 bg-clip-text text-transparent drop-shadow-md">
              Come to join Us!
            </span>
          </h3>

          <p className="text-sm text-gray-700 mb-6 max-w-lg mx-auto lg:mx-0 text-center lg:text-justify">
            Join us in building impactful solutions across 9 verticals—from AI and fintech to astrology, education, and wellness.
          </p>

          <ul className="text-sm text-gray-800 space-y-3 mb-6 max-w-lg mx-auto lg:mx-0 text-justify">
            <li>
              <strong>Empower Through Innovation –</strong> Drive transformation across sectors—AI, fintech, edtech, wellness, and spiritual sciences—with real-world impact.
            </li>
            <li>
              <strong>Thrive in a Women-Led Vision –</strong> Be part of an inclusive culture led by women where collaboration, diversity, and leadership fuel every initiative.
            </li>
            <li>
              <strong>Build Your Career with Future-Ready Skills –</strong> Gain hands-on experience in high-growth fields like business consulting, digital operations, AI applications, and agile project roles—designed to make you industry-ready from day one.
            </li>
            <li>
              <strong>Balance Life & Work, Seamlessly –</strong> Enjoy remote-friendly, flexible roles that prioritize your productivity and well-being.
            </li>
            <li>
              <strong>Build a Better Tomorrow –</strong> From startups to social change-makers, contribute to initiatives that matter—locally and globally.
            </li>
          </ul>

          <div className="flex justify-center lg:justify-start">
            <Link to="/faq">
              <button className="bg-[#018002] text-white px-6 py-2 rounded-md text-sm font-semibold hover:bg-[#018002]/90 border border-[#018002] transition">
                Your journey begins here →
              </button>
            </Link>
          </div>
        </motion.div>

        {/* RIGHT IMAGES (Visible only on desktop) */}
        <motion.div
          className="relative hidden lg:flex items-end justify-center gap-6"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Left image slightly raised */}
          <img
            src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/career-man.jpg?updatedAt=1753174503279"
            alt="Team Collaboration"
            className="rounded-xl shadow-lg w-64 h-auto object-cover z-20 -translate-y-20"
          />

          {/* Right image slightly lowered */}
          <img
            src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/career-girl.jpg?updatedAt=1753174457740"
            alt="Happy Employee"
            className="rounded-xl shadow-xl w-64 h-auto object-cover z-10 translate-y-32  "
          />
        </motion.div>


      </div>
    </section>
  );
};

export default WhyWorkWithUs;
