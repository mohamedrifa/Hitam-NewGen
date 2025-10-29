import React from "react";

const VisionSection = () => {
  return (
    <section className="relative w-full bg-white overflow-hidden text-center">
      {/* Wave background */}
      <img
        src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/vision-wave.svg?updatedAt=1752314504820"
        alt="Wave Background"
        className="absolute top-0 left-0 w-full z-0 mt-32 size-[800px]"
      />

      {/* Content Wrapper */}
      <div className="relative z-10 pt-32 pb-10 px-4 sm:px-8 max-w-screen-xl mx-auto">
        {/* Small top text */}
        <p className="text-xs text-gray-600 mb-2 font-semibold uppercase tracking-wider">Lorem Ipsum</p>

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Rooted in Vision. <span className="text-black">Driven by Innovation</span>
        </h2>

        {/* Subheading */}
        <p className="text-gray-700 max-w-3xl mx-auto text-sm md:text-base">
          Founded by V. S. Hari Hara Sudan, Hitam Newgen is the visionary core of 10 diversified
          brands across e-learning, wellness, sustainability, and tech. Built to scale ideas into realities, Hitam
          leads with purpose and impact.
        </p>

        {/* Images */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8">
          {/* Left blurred */}
          <img
            src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/founder-photo.png?updatedAt=1752314504950"
            alt="Founder Side Left"
            className="w-40 md:w-48 opacity-60 blur-sm"
          />
          {/* Center sharp */}
          <img
            src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/founder-photo.png?updatedAt=1752314504950"
            alt="Founder Center"
            className="w-52 md:w-64 shadow-xl rounded-md"
          />
          {/* Right blurred */}
          <img
            src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/founder-photo.png?updatedAt=1752314504950"
            alt="Founder Side Right"
            className="w-40 md:w-48 opacity-60 blur-sm"
          />
        </div>

        {/* Name and Title */}
        <div className="mt-8">
          <h3 className="text-xl md:text-2xl font-bold">
            V. S. Hari Hara Sudan
          </h3>
          <p className="text-sm md:text-base font-semibold text-gray-800">Founder & MD</p>
          <p className="italic text-gray-600 mt-1 text-sm">
            A visionary leader shaping new-generation impact through integrated verticals.
          </p>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
