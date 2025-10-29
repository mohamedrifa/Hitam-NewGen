import React, { useState } from 'react'

import { motion } from 'framer-motion';
import { HiMinus, HiPlus } from 'react-icons/hi';


const faqData = [
  {
    question: 'What is Hitam Newgen Evolutions Pvt. Ltd.?',
    answer:
      'Hitam Newgen Evolutions Pvt. Ltd. is a women-led, visionary organization redefining how India builds, scales, and sustains multi-sector innovation. We empower entrepreneurs, communities, and enterprises by blending the wisdom of tradition with emerging technologies across nine business verticals.',
  },
  {
    question: 'Who can benefit from Hitam Newgen’s ecosystem?',
    answer: 'Entrepreneurs, business leaders, startups, communities, and enterprises seeking guidance, innovation, or sustainable growth can all gain value from the services and platforms provided by Hitam Newgen',
  },
  {
    question: 'Is Hitam Newgen suitable for both startups and established businesses?',
    answer: 'Yes. Hitam Newgen supports both early-stage startups looking to scale as well as established enterprises seeking transformation or expansion, by providing tailored solutions leveraging both traditional insights and modern technologies.',
  },
  {
    question: 'What industries does Hitam Newgen specialize in?',
    answer: 'Hitam Newgen operates across nine key verticals, including IT solutions, astrology, legal consulting, digital marketing, education, wellness, Vastu, artificial intelligence, and entrepreneurship support. This broad expertise enables us to deliver comprehensive and interconnected solutions for businesses and individuals.',
  },
  {
    question: 'How does Hitam Newgen support women entrepreneurs?',
    answer: 'As a women-led organization, Hitam Newgen actively champions female entrepreneurship through mentorship programs, networking events, specialized startup support services, and leadership training, ensuring women have the resources and community they need to succeed.',
  },
];



const FAQContainer = () => {
    const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };
  return (

    <div
            className="relative w-full mt-20 pb-20 bg-no-repeat bg-cover text-black flex flex-col items-center"
            style={{ backgroundImage: "url('/Frame/Frame-1.png')" }}
          >
          
            <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
          className="max-w-4xl w-full px-4 mt-20"
        >
          <h2 className="text-3xl font-bold text-center mb-2">FAQ</h2>
          <p className="text-center text-sm text-gray-600 mb-10">
            Frequently asked questions
          </p>

          {faqData.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: false, amount: 0.3 }}
                className={`rounded-xl border border-[#E5F4E5] px-4 py-4 my-3 transition-all shadow-sm ${isOpen ? 'shadow-md' : ''}`}
              >
                <button
                  className="flex justify-between items-center w-full text-left group"
                  onClick={() => toggleFAQ(idx)}
                >
                  <span
                    className={`text-base font-bold transition-colors ${isOpen ? 'text-[#018002]' : 'text-black'
                      } group-hover:text-green-700`}
                  >
                    {faq.question}
                  </span>

                  <span
                    className={`transition-transform duration-300 transform ${isOpen ? 'rotate-180 text-green-700' : 'text-gray-800'
                      } group-hover:scale-110`}
                  >
                    {isOpen ? (
                      <HiMinus className="w-5 h-5" />
                    ) : (
                      <HiPlus className="w-5 h-5" />
                    )}
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 mt-3 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-sm text-[#404040]">{faq.answer}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      
           
    
          
          </div>



      
  )
}

export default FAQContainer