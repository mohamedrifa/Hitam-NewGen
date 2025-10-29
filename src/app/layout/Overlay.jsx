import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
   Scale, Laptop, Users, DollarSign, Star, Settings, Cloud, Globe, Flame,
  Briefcase, CheckCircle, Brain, ShoppingCart, ShoppingBag, Leaf, Wand2, Bot,
  Network, GraduationCap, Building2, Earth, Store, ScrollText, Coins, X,
  ArrowRight, ShieldCheck, MousePointerSquareDashed, ChevronDown, ChevronUp
} from 'lucide-react';


const servicesMap = {
  'hitam-vidhya': [
    'IT Skilling Programs',
    'Non-IT Vocational Training',
    'Digital Marketing Training',
    'College Partnership Programs',
    'Rural Youth Empowerment Courses',
    'Urban Skill Development Workshops',
  ],
  'hitam-edgelabs': [
    'SaaS-Based Software Solutions',
    'Customizable SaaS Models for Startups',
    'End-to-End Software Implementation',
    'Business Process Automation Tools',
    'Cloud-Based Enterprise Solutions',
    'Employee Onboarding Software',
  ],
  'hitam-digital': [
    'Website Development',
    'Mobile App Development',
    'Search Engine Optimization (SEO)',
    'Social Media Optimization (SMO)',
    'App Store Optimization (AEO)',
    'Pay-Per-Click Advertising (PPC)',
  ],
  'hitam-eco-bliss': [
    'Ayurvedic Product Manufacturing',
    'Organic Wellness Product Development',
    'Handmade Natural Products',
    'Herbal Soaps & Oils Production',
    'Domestic eCommerce Operations',
    'International eCommerce Distribution',
  ],
  'hitam-connects': [
    'Astrology Consultation',
    'Legal Advisory',
    'IT services',
    'Digital Marketing Strategy',
    'Taxation Services',
    'Project & HR Management',
  ],
  'hitam-fabulous': [
    'Sustainable Thread Production',
    'Biodegradable Fabric Manufacturing',
    'Banana Fiber Textile Development',
    'Coconut Husk-Based Material Production',
    'Eco-Friendly Fashion Product Design',
    'B2B Fashion Supply Services',
  ],
  'hitam-nidhisaar-ai': [
    'AI-Powered Invoice Scanning',
    'Compliance Automation Bots',
    'Financial Forecasting Tools',
    'Accounting Automation Solutions',
    'GST Invoice Processing',
    'Integration Tally & Zoho Books',
  ],
  'hitam-astropath': [
    'Personal Astrology Consultations',
    'Yantra Creation & Delivery',
    'Vedic Remedies & Rituals',
    'Ko Dhanam Service Packages',
    'Havan Pooja Kits',
    'Guided Spiritual Pilgrimages',
  ],
  'hitam-astropeeth': [
    'Degree Programs in Astrology & Vedic Studies',
    'Diploma Courses in Spiritual Sciences',
    'Certification Courses in Vedic Astrology',
    'Weekend Online Astrology Classes',
    'Practical Horoscopic Analysis Training',
    'Psychology Courses',
  ],
};

const formatTitle = (key) =>
  key.replace('hitam-', 'Hitam ').replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());

const getServiceIcon = (service) => {
  const s = service.toLowerCase();
  const iconWrapper = (IconComponent) => (
    <div className="w-14 h-14 flex items-center justify-center bg-green-500/50 rounded-full mb-4 shadow-md">
      <IconComponent size={28} className="text-yellow-200" />
    </div>
  );

  if (s.includes('personal astrology consultations')) return iconWrapper(Star);
  if (s.includes('yantra creation')) return iconWrapper(Wand2);
  if (s.includes('vedic remedies')) return iconWrapper(Flame);
  if (s.includes('ko dhanam')) return iconWrapper(Coins);
  if (s.includes('havan') || s.includes('pooja')) return iconWrapper(Flame);
  if (s.includes('guided spiritual pilgrimages')) return iconWrapper(Earth);

  if (s.includes('degree programs')) return iconWrapper(GraduationCap);
  if (s.includes('diploma courses') || s.includes('certification courses')) return iconWrapper(ScrollText);
  if (s.includes('weekend online astrology classes')) return iconWrapper(Laptop);
  if (s.includes('horoscopic analysis')) return iconWrapper(Star);
  if (s.includes('psychology')) return iconWrapper(Brain);

  if (s.includes('it skilling')) return iconWrapper(Laptop);
  if (s.includes('non-it vocational training')) return iconWrapper(Briefcase);
  if (s.includes('digital marketing')) return iconWrapper(MousePointerSquareDashed);
  if (s.includes('college partnership')) return iconWrapper(Building2);
  if (s.includes('rural youth') || s.includes('urban skill')) return iconWrapper(Users);

  if (s.includes('saas-based')) return iconWrapper(Cloud);
  if (s.includes('customizable saas')) return iconWrapper(Network);
  if (s.includes('end-to-end software')) return iconWrapper(Laptop);
  if (s.includes('business process automation')) return iconWrapper(Bot);
  if (s.includes('enterprise solutions')) return iconWrapper(Cloud);
  if (s.includes('employee onboarding')) return iconWrapper(Users);

  if (s.includes('website development') || s.includes('mobile app development')) return iconWrapper(Laptop);
  if (s.includes('seo') || s.includes('smo') || s.includes('aeo')) return iconWrapper(Globe);
  if (s.includes('ppc')) return iconWrapper(DollarSign);

  if (s.includes('ayurvedic') || s.includes('organic')) return iconWrapper(Leaf);
  if (s.includes('handmade natural products')) return iconWrapper(CheckCircle);
  if (s.includes('herbal soaps') || s.includes('oils production')) return iconWrapper(Flame);
  if (s.includes('domestic ecommerce')) return iconWrapper(ShoppingCart);
  if (s.includes('international ecommerce')) return iconWrapper(Store);

  if (s.includes('sustainable thread')) return iconWrapper(Star);
  if (s.includes('biodegradable fabric')) return iconWrapper(Globe);
  if (s.includes('banana fiber') || s.includes('coconut husk')) return iconWrapper(Leaf);
  if (s.includes('fashion product')) return iconWrapper(Star);
  if (s.includes('b2b fashion')) return iconWrapper(ShoppingBag);

  if (s.includes('astrology consultation')) return iconWrapper(Star);
  if (s.includes('legal advisory') || s.includes('taxation')) return iconWrapper(Scale);
  if (s.includes('website & app')) return iconWrapper(Laptop);
  if (s.includes('digital marketing strategy')) return iconWrapper(MousePointerSquareDashed);
  if (s.includes('project & hr')) return iconWrapper(Settings);

  if (s.includes('ai-powered invoice')) return iconWrapper(Bot);
  if (s.includes('compliance automation')) return iconWrapper(ShieldCheck);
  if (s.includes('financial forecasting') || s.includes('accounting automation') || s.includes('gst invoice')) return iconWrapper(DollarSign);
  if (s.includes('integration with tally')) return iconWrapper(Laptop);

  return iconWrapper(CheckCircle);
};

const BusinessOverlay = ({ onClose }) => {
  const [hovered, setHovered] = useState(null);
  const [expandedMobile, setExpandedMobile] = useState(null);

  return (
    <>
      {/* Desktop View */}
      <div className="hidden md:flex fixed top-20 left-0 w-full h-[90vh] bg-white/30 text-black z-40 backdrop-blur-lg border border-white/20 px-20 py-10 animate-slideDown rounded-b-3xl shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-8 text-black hover:text-green-400 transition">
          <X size={32} />
        </button>

        {/* Left Nav */}
        <div className="w-1/3 pr-10 border-r border-gray-300 overflow-y-auto max-h-full hide-scrollbar">
          <h2 className="text-3xl font-bold text-white mb-1">Our Ecosystem</h2>
          <p className="text-sm mb-6 border-b border-gray-300 pb-1 text-[#f7c500]">Explore our business verticals</p>
          <div className="space-y-3">
            {Object.keys(servicesMap).map((key) => (
              <Link
                key={key}
                to={`/verticals/${key}`}
                onMouseEnter={() => setHovered(key)}
                onClick={onClose}
                className="group flex justify-between items-center text-gray-800 px-4 py-2 bg-white/20 hover:bg-green-100 border border-gray-200 rounded-lg text-base font-semibold shadow-sm transition-all duration-300"
              >
                <span>{formatTitle(key)}</span>
                <ArrowRight className="opacity-0 group-hover:opacity-100 transition text-green-500" size={20} />
              </Link>
            ))}
          </div>
        </div>

        {/* Right Content */}
        <div className="w-2/3 pl-10 overflow-y-auto hide-scrollbar max-h-full">
          {!hovered ? (
            <div className="flex flex-col items-center justify-center h-full text-center animate-fadeIn">
              <img src="./robot-removebg-preview.png" alt="nav_image" className='size-48'/>
              <p className="text-gray-700 text-base">Please select a vertical to explore its services</p>
            </div>
          ) : (
            <div className="animate-fadeIn">
              <div className="mb-6 border-b pb-3">
                <h3 className="text-2xl font-bold text-green-800">{formatTitle(hovered).replace('Hitam ', '')}</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {servicesMap[hovered].slice(0, 6).map((service, i) => (
                  <div
                    key={i}
                    className="bg-white backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 text-center flex flex-col items-center"
                  >
                    {getServiceIcon(service)}
                    <h4 className="font-semibold text-lg text-gray-800 mb-2">
                      {service.split(' ').filter(word => word !== '&' && /^[a-zA-Z0-9\-]+$/.test(word)).slice(0, 2).join(' ')
}
                    </h4>
                    <p className="text-sm text-gray-600">{service}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link to={`/verticals/${hovered}`} onClick={onClose}>
                  <button className="text-yellow-500 text-lg font-bold hover:underline">
                    View More →
                  </button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile View */}
      <div className="md:hidden fixed top-16 left-0 w-full h-[90vh] overflow-y-auto bg-white z-50 px-4 py-6">
        <button onClick={onClose} className="absolute top-4 right-6 text-black hover:text-green-500 transition">
          <X size={28} />
        </button>
        <h2 className="text-2xl font-bold mb-4">Our Ecosystem</h2>
        <p className="text-sm text-[#018002] mb-4">Tap a vertical to view services or visit</p>

        {Object.keys(servicesMap).map((key) => (
          <div key={key} className="mb-4 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-center bg-gray-100 px-4 py-3">
              <Link
                to={`/verticals/${key}`}
                onClick={onClose}
                className="text-base font-semibold text-left w-full"
              >
                {formatTitle(key)}
              </Link>
              <button
                onClick={() => setExpandedMobile(expandedMobile === key ? null : key)}
                className="ml-2 text-gray-600"
              >
                {expandedMobile === key ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
            </div>

            {expandedMobile === key && (
              <div className="bg-white px-4 py-4 space-y-4">
                {servicesMap[key].slice(0, 6).map((service, i) => (
                  <div key={i} className="flex items-start gap-4">
                    {getServiceIcon(service)}
                    <div>
                      <h4 className="text-sm font-semibold">{service.split(' ').filter(word => word !== '&' && /^[a-zA-Z0-9\-]+$/.test(word)).slice(0, 2).join(' ')}</h4>
                      <p className="text-xs text-gray-600">{service}</p>
                    </div>
                  </div>
                ))}
                <div className="text-right mt-2">
                  <Link to={`/verticals/${key}`} onClick={onClose}>
                    <button className="text-yellow-500 text-sm font-bold hover:underline">
                      View More →
                    </button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Animations */}
      <style>{`
        @keyframes slideDown {
          0% { opacity: 0; transform: translateY(-20%); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-slideDown {
          animation: slideDown 0.4s ease-out forwards;
        }
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default BusinessOverlay;
