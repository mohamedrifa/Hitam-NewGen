import React from "react";
import { FaArrowRight, FaGraduationCap } from "react-icons/fa";
import { motion } from "framer-motion";

// Scroll and stagger animation
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 70 },
  },
};

const sectorItems = [
  {
    title: "Education & Skilling",
    desc: "We support hybrid learning initiatives for semi-urban and rural youth, blending technology with inclusive education models."
  },
  {
    title: "Spiritual Wellness & Psychology",
    desc: "Our work bridges ancient wisdom with modern mental health practices to promote holistic well-being."
  },
  {
    title: "Digital Services & Commerce",
    desc: "We help businesses grow online through tailored web solutions, digital strategies, and meaningful brand communication."
  },
  {
    title: "SaaS Tools",
    desc: "Empowering small enterprises with automation, digital adoption, and scalable service platforms."
  },
  {
    title: "Sustainable Fashion & Green Innovation",
    desc: "We collaborate with eco-conscious brands to craft fashion and products rooted in sustainability and ethical practices."
  },
  {
    title: "Ayurveda & Organic Products",
    desc: "From wellness to skincare, we assist in building natural product lines that honor tradition and meet modern demands."
  },
  {
    title: "AI & Intelligent Automation",
    desc: "We build AI-powered tools, chatbots, and predictive systems that streamline operations and drive smarter decisions."
  },
  {
    title: "Media & Creative Content",
    desc: "We produce brand films, ad campaigns, and content strategies that emotionally connect and convert audiences."
  },
  {
    title: "CSR & Rural Transformation",
    desc: "Through education, health, and sustainability projects, we create meaningful rural impact in underserved communities."
  }
];


const Sectors = () => {
  return (
    <section className="relative w-full py-20 px-4 text-center overflow-hidden mb-14">
      {/* Background Vector Image */}
      <img
        src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Vector.png?updatedAt=1752604288109"
        alt="Background"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />

      {/* Floating Bubbles */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-green-100 opacity-20 animate-float blur-sm"
            style={{
              left: `${10 + i * 8}%`,
              width: `${20 + Math.random() * 40}px`,
              height: `${20 + Math.random() * 40}px`,
              bottom: `-${50 + Math.random() * 150}px`,
              animationDelay: `${i * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <p className="text-sm text-gray-800 font-semibold">Our Sectors</p>
        <h2 className="text-3xl md:text-4xl font-bold text-black mb-10">
          Sectors We Work In
        </h2>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="w-full md:w-[1000px] h-[520px] overflow-y-scroll mx-auto scrollbar-custom"
        >
          <div className="pr-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {sectorItems.map((sector, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  scale: [1, 0.95, 1.05],
                  transition: {
                    times: [0, 0.3, 1],
                    duration: 0.6,
                    ease: "easeInOut",
                  },
                }}
                className="relative overflow-hidden bg-[#E4F9C6] border border-green-200 rounded-xl p-5 text-left shadow-sm hover:shadow-xl transition-all duration-300 min-h-[200px] flex flex-col justify-between cursor-pointer"
              >
                {/* Overlay */}
                <div className="absolute inset-0 bg-[#E4F9C6]/40 pointer-events-none z-0" />

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start gap-3 mb-3">
                    <motion.div
                      whileHover={{
                        rotate: 360,
                        transition: { duration: 0.6, ease: "easeInOut" },
                      }}
                      className="bg-[#C4F59E] p-3 rounded-md"
                    >
                      <FaGraduationCap className="text-green-700 text-2xl" />
                    </motion.div>
                    <h3 className="text-md font-semibold text-black leading-snug">
                      {sector.title.length > 30
                        ? sector.title.slice(0, 30) + "..."
                        : sector.title}
                    </h3>
                  </div>
                  <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                    {sector.desc}
                  </p>
                  <a
                    href="#"
                    className="text-green-600 text-sm font-semibold inline-flex items-center hover:underline"
                  >
                    Learn more <FaArrowRight className="ml-1 text-xs" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Sectors;
