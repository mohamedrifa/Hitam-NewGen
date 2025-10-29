import React from "react";
import { motion } from "framer-motion";

export default function WhatSection() {
  return (
    <div className="relative w-full min-h-screen overflow-hidden flex flex-col">
      {/* Background Image with Ken Burns Animation */}
      <motion.div
        initial={{ scale: 1.2, x: "-10%", y: "10%" }}
        animate={{ scale: 1, x: "0%", y: "0%" }}
        transition={{ duration: 5, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center filter brightness-75"
        style={{
          backgroundImage:
            "url('https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/5995d6e165ccb5d617af222e93462a6bc95fc47f.jpg?updatedAt=1752564318170')",
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

      {/* Main Content with Fade-In Animation */}
      <motion.main
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 flex flex-col items-center justify-center flex-grow px-4 text-center text-white py-12"
      >
        <p className="uppercase tracking-widest text-sm mb-4">
          Empowering Innovation Across Industries
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 max-w-4xl">
          From EdTech to Eco-Fashion, SaaS to Spirituality our work is deeply
          diverse, yet singular in purpose.
        </h1>

        <p className="max-w-2xl mb-8 text-sm md:text-base leading-relaxed">
          At Hitam Newgen, we don’t just operate across industries — we weave a
          unified mission through them. Whether it’s transforming classrooms in
          Tamil Nadu, automating GST filings for small businesses, or creating
          biodegradable fashion for global exports, our work serves one purpose:
          to uplift lives through innovation grounded in Indian values.
        </p>

        <button className="backdrop-blur-md bg-white/10 border border-white/30 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/20 transition">
          Explore Hitam
        </button>
      </motion.main>

      {/* Bottom White Wave */}
      <div className="absolute bottom-0 left-0 w-full h-[150px]">
        <img
          src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/whiteWave.svg?updatedAt=1752476465702"
          alt="Wave Curve"
          className="w-full"
        />
      </div>
    </div>
  );
}
