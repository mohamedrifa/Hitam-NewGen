import React from "react";

const imageSlides = [
  {
    img:"/slide-bg/Vidhya.jpg",
    label: "Hitam Vidhya",
    key: "vidhya",
    content : "Runs career-driven training programs in tech and non-tech domains, designed in partnership with academic institutions. Focused on equipping youth with practical skills like digital marketing, boosting job readiness in urban and rural India."
  },
  {
    img: "/slide-bg/Edgelabs.png",
    label: "Hitam Edgelabs",
    key: "edgelabs",
    content: "Develops powerful, customizable SaaS tools and offers tailored software implementation for business efficiency. Enables startups and enterprises to streamline operations via digital automation and scalable tech solutions."
  },
  {
    img: "/slide-bg/Digital.jpg",
    label: "Hitam Digital",
    key: "digital",
    content: "A 360° digital marketing agency offering services in web/app development, SEO, PPC, AEO, branding, and SMO. The go-to growth partner for businesses aiming for online success, brand authority, and sales conversion."
  },
  {
    img: "/slide-bg/Ecobliss.jpg",
    label: "Hitam Eco Bliss",
    key: "eco-bliss",
    content: "Crafts and curates eco-friendly wellness products rooted in Ayurveda, including organic skincare, oils, and handmade goods. Serving mindful customers through ethical eCommerce with a focus on sustainability and holistic health."
  },
  {
    img: "/slide-bg/Connects.jpg",
    label: "Hitam Connects",
    key: "connects",
    content: "Offers integrated business incubation services, blending astrology-based strategy, legal setup, and digital tools. Designed to support founders through a full-stack entrepreneurship journey, from idea to launch."
  },
  {
    img: "/slide-bg/Nidhisaar.jpg",
    label: "Hitam Nidhisaar.Ai",
    key: "nidhisaar-ai",
    content:"Builds next-gen AI solutions for financial automation, including invoice reading, compliance bots, and smart dashboards. Empowers CFOs and businesses with tools that bring clarity, speed, and intelligence to finance workflows."
  },
  {
    img: "/slide-bg/Astropath.jpg",
    label: "Hitam Astropath",
    key: "astropath",
    content : "Delivers holistic spiritual solutions like personal astrology sessions, custom yantras, Ko Dhanam, and sacred ritual kits. Perfect for those seeking personalized Vedic remedies and deeply guided spiritual practices."
  },
  {
    img: "/slide-bg/Astropeeth.jpg",
    label: "Hitam Astropeeth",
    key: "astropeeth",
    content : "A premier destination for learning Vedic astrology, spiritual psychology, and Jyotisha Shastra through structured online programs. Ideal for seekers looking to build a certified career in astrology with authentic Indian knowledge systems."
  },
  {
    img: "/slide-bg/Fabulous.jpg",
    label: "Hitam Fabulous",
    key: "fabulous",
    content: "Pioneers in eco-textile innovation, creating biodegradable fashion using banana fibers and natural materials. Trusted by green brands for sustainable apparel, accessories, and global eco-conscious collaborations."
  },
  
];

const StoryOfHitam = () => {
  return (
    <section className="w-[90%] max-w-6xl mx-auto py-10 mt-0 md:mt-10">
      <div
        className="text-center mb-8 "
      >
        <p className="text-sm font-semibold text-gray-500">Story of Hitam</p>
        <h2 className="text-4xl font-semibold text-black">
          9 Industries 1 Vision Endless Evolution
        </h2>
      </div>

      <ul className="grid gap-64">
        {imageSlides.map((slide) => (
          <li
            key={slide.key}
            className="sticky top-32 rounded-2xl overflow-hidden border border-[#202330] shadow-md transition-transform duration-300 hover:shadow-xl hover:scale-[1.015] hover:shadow-[#018002]"
          >
            <div className="relative w-full min-h-[460px] md:min-h-[75vh] group">
              <img
                src={slide.img}
                alt={slide.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 z-0"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/50 to-transparent z-10" />

              <div className="absolute bottom-0 left-0 w-full p-6 z-20 text-white">
                <h2 className="text-2xl font-bold mb-2">{slide.label}</h2>
                <p className="text-sm md:text-base mb-4 text-justify">
                  {slide.content}
                </p>
                
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default StoryOfHitam;
