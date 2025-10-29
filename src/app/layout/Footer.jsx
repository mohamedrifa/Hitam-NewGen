import React from "react";
import {
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  const socialMedia = [
    {
      icon: <FaFacebookF size={18} />,
      label: "Facebook",
      username: "Hitam NewGen",
      link: "https://www.facebook.com/share/1Z1mJRHHc7/",
    },
    {
      icon: <FaLinkedinIn size={18} />,
      label: "Linkedin",
      username: "Hitam NewGen",
      link: "https://www.linkedin.com/company/hitam-newgen-evolutions-pvt-limited/",
    },
    {
      icon: <FaInstagram size={18} />,
      label: "Instagram",
      username: "Hitam Groups",
      link: "https://www.instagram.com/hitamgroups?igsh=MXBsNGN5Ymhlb2N5OA==",
    },
    {
      icon: <FaXTwitter size={18} />,
      label: "X",
      username: "Hitam NewGen",
      link: "https://x.com/HitamNewgen",
    },
  ];

  return (
    <footer className="w-full bg-[#018002] text-white">
      {/* Top CTA */}
      <div className="text-center py-12 px-4">
        <h2 className="text-2xl md:text-4xl font-bold mb-2">Join our team.</h2>
        <p className="text-sm text-white/90 mb-6">Realize your potential.</p>
        <button
          onClick={() => navigate("/careers")}
          className="px-5 py-2 border-2 border-white rounded-full text-xs font-medium hover:bg-white hover:text-green-600 transition-colors duration-300"
        >
          Explore Career
        </button>
      </div>

      {/* Divider */}
      <div className="px-4">
        <hr className="border-white/80 border-t-2 w-full max-w-[400px] md:max-w-[300px] lg:max-w-[1170px] mx-auto" />
      </div>

      <div className="py-12 px-4 grid md:grid-cols-2 gap-y-12 md:gap-y-0 md:gap-x-60 max-w-7xl mx-auto">
        {/* SOCIAL SECTION */}
        <div>
          <div className="text-center md:text-left mb-8 md:ml-10">
            <p className="text-sm uppercase text-white/80 tracking-wider font-semibold mb-2">
              SOCIAL
            </p>
            <h3 className="text-sm md:text-2xl font-bold">
              Follow us for the latest updates
            </h3>
          </div>

          {/* Social Icons */}
          <div className="max-w-4xl mx-auto">
            {/* Mobile Layout */}
            <div className="md:hidden">
              <div className="grid grid-cols-3 gap-0 mb-6">
                {socialMedia.slice(0, 3).map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center  "
                  >
                    <div className="text-white">{item.icon}</div>
                    <div className="text-left">
                      <p className="text-[9px] text-white/90">{item.label}</p>
                      <p className="text-[10px] font-semibold">{item.username}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="flex gap-8 justify-center">
                {socialMedia.slice(3).map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5"
                  >
                    <div className="text-white">{item.icon}</div>
                    <div className="text-left">
                      <p className="text-[9px] text-white/90">{item.label}</p>
                      <p className="text-[10px] font-semibold">{item.username}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Desktop Layout */}
            <div className="hidden md:flex justify-between w-2xl  ">
              {socialMedia.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 w-2xl"
                >
                  <div className="text-white">
                    {React.cloneElement(item.icon, { size: 24 })}
                  </div>
                  <div className="text-left   ">
                    <p className="text-sm font-semibold text-white/90">{item.label}</p>
                    <p className="text-base font-semibold">{item.username}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* CONTACT SECTION */}
        <div className="text-center md:text-left px-2">
          <p className="text-sm uppercase text-white/80 tracking-wider font-semibold mb-2">
            CONTACTS
          </p>
          <h3 className="text-sm md:text-2xl font-bold mb-4">
            Connect with us directly
          </h3>

          <div className="text-sm text-white grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {/* Address */}
            <div>
              <p className="font-bold mb-1">Address (India):</p>
              <p>
                5, Ragava Lakshmy Apartment, Bhavani Nagar, <br />
                MGR Main Road, Ayyapakkam, Chennai,<br />
                Tamil Nadu – 600077
              </p>
            </div>

            {/* Email + Phone */}
            <div>
              <p className="font-bold mb-1">Email:</p>
              <a
                href="mailto:info@hitamvidhya.com"
                className="font-medium text-white hover:text-white/90"
              >
                info@hitamgroups.com
              </a>

              <p className="font-bold mt-4 mb-1">Phone:</p>
              <a
                href="tel:+918925539937"
                className="font-medium text-white hover:text-white/90"
              >
                +91 89255 39937
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="relative">
        <div className="bg-white text-gray-800 px-6 py-3 md:py-4 rounded-t-[50px] w-full max-w-6xl mx-auto z-10 relative">
          <div className="w-full max-w-[1000px] mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-center w-full">
              {/* Left: Logo + © */}
              <div className="w-full md:w-1/3 flex justify-center md:justify-start items-center gap-2">
                <span className="text-sm md:text-base">©2025-2026</span>
                <img
                  src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Newgen%20Copy1%20(3).png?updatedAt=1753858388249"
                  alt="Hitam Logo"
                  className="w-[95px] h-6 object-contain md:w-[100px] md:h-8"
                />
              </div>

              {/* Center: Links */}
              <div className="md:w-1/2 flex justify-center gap-6 text-[10px] md:text-sm text-gray-600 md:-mr-10">
                <a href="/terms-of-use" className="hover:text-gray-800 transition-colors">
                  Term of Service
                </a>
                <a href="/privacy-policy" className="hover:text-gray-800 transition-colors">
                  Privacy Policy
                </a>
                <a href="/cookies-policy" className="hover:text-gray-800 transition-colors">
                  Cookies Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
