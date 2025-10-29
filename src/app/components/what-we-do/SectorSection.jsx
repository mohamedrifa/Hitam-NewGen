import React from "react";

export default function SectorSection() {
  const sectors = [
    {
      title: "Education & Skilling",
      desc: "Hitam Vidhya is revolutionizing hybrid education for semi-urban and rural youth.",
      icon: "https://ik.imagekit.io/your_id/education-icon.png",
      bg: "https://ik.imagekit.io/your_id/bg1.png",
    },
    {
      title: "Spiritual Wellness & Astrology",
      desc: "Hitam Astro blends ancient Vedic wisdom with modern psychological practice.",
      icon: "https://ik.imagekit.io/your_id/spiritual-icon.png",
      bg: "https://ik.imagekit.io/your_id/bg2.png",
    },
    {
      title: "Digital Services & eCommerce",
      desc: "Hitam Digital empowers brands with websites, SEO, PPC, and mobile-first digital strategies.",
      icon: "https://ik.imagekit.io/your_id/digital-icon.png",
      bg: "https://ik.imagekit.io/your_id/bg3.png",
    },
    {
      title: "SaaS & MSME Automation",
      desc: "Hitam Vidhya is revolutionizing hybrid education for semi-urban and rural youth.",
      icon: "https://ik.imagekit.io/your_id/saas-icon.png",
      bg: "https://ik.imagekit.io/your_id/bg4.png",
    },
    {
      title: "Green Fashion & Sustainability",
      desc: "Hitam Fabulous crafts fashion from banana stems and coconut husks.",
      icon: "https://ik.imagekit.io/your_id/fashion-icon.png",
      bg: "https://ik.imagekit.io/your_id/bg5.png",
    },
    {
      title: "Ayurveda & Organic Wellness",
      desc: "Hitam Eco Bliss manufactures and markets village-made natural wellness products.",
      icon: "https://ik.imagekit.io/your_id/ayurveda-icon.png",
      bg: "https://ik.imagekit.io/your_id/bg6.png",
    },
  ];

  return (
    <div className="relative w-full min-h-screen overflow-hidden py-12 px-4 bg-white">
      {/* Background Image (yours) */}
      <div
        className="absolute inset-0 bg-no-repeat bg-cover bg-left-top z-0"
        style={{
          backgroundImage:
            "url('https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/1Vector.png?updatedAt=1752485409093')",
        }}
      />

      {/* White overlay with slight blur */}
      <div className="absolute inset-0 bg-white bg-opacity-30 backdrop-blur-sm z-0" />

      {/* Content on top of background */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-center text-xl md:text-2xl font-medium uppercase mb-2">
          Lorem Ipsum
        </h2>
        <h1 className="text-center text-3xl md:text-5xl font-bold mb-8">
          Sectors We Work In
        </h1>

        {/* Scrollable Grid */}
        <div className="relative max-h-[75vh] overflow-y-scroll pr-2 custom-scroll">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectors.map((sector, index) => (
              <div
                key={index}
                className="aspect-square relative rounded-xl border border-green-400 hover:shadow-xl transition overflow-hidden"
                style={{
                  backgroundImage: `url('${sector.bg}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-white/70 backdrop-blur-sm p-6 flex flex-col justify-between">
                  <div>
                    <img
                      src={sector.icon}
                      alt={sector.title}
                      className="h-10 w-10 mb-4"
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />
                    <h3 className="font-semibold text-lg mb-2">
                      {sector.title}
                    </h3>
                    <p className="text-sm text-gray-700">{sector.desc}</p>
                  </div>
                  <a
                    href="#"
                    className="text-green-700 font-semibold text-sm hover:underline mt-4 flex items-center gap-1"
                  >
                    Learn more →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scrollbar styles */}
      <style>{`
        .custom-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background-color: #065f46; /* Tailwind green-700 */
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}
