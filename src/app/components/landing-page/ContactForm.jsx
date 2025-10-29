import React, { useRef } from 'react';
import toast, { Toaster } from 'react-hot-toast';

const floatingLogos = [
  {
    src: 'https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/hspeeth.png?updatedAt=1752321983314',
    alt: 'Logo 1',
    position: 'top-[25%] left-[16%]',
    delay: 'delay-0',
  },
  {
    src: 'https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/hapath.png?updatedAt=1752321983271',
    alt: 'Logo 2',
    position: 'top-[47%] left-[21%]',
    delay: 'delay-[1500ms]',
  },
  {
    src: 'https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/hel.png?updatedAt=1752321983227',
    alt: 'Logo 3',
    position: 'bottom-[25%] left-[18%]',
    delay: 'delay-[3000ms]',
  },
  {
    src: 'https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/hdigital.png?updatedAt=1752321983159',
    alt: 'Logo 4',
    position: 'top-[25%] right-[18%]',
    delay: 'delay-[500ms]',
  },
  {
    src: 'https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/537786f874da2771f5b95def3e22718b8e6ce2d0.jpg?updatedAt=1752477679048',
    alt: 'Logo 5',
    position: 'top-[47%] right-[23%]',
    delay: 'delay-[2000ms]',
  },
  {
    src: 'https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Media%20(1)%202.png?updatedAt=1752477678490',
    alt: 'Logo 6',
    position: 'bottom-[25%] right-[20%]',
    delay: 'delay-[3500ms]',
  },
];

const ContactForm = () => {
  const formRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success('Form submit successfully!');
    formRef.current.reset();
  };

  return (
    <>
      <Toaster position="top-center" />
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-16px); }
          }
          .animate-float {
            animation: float 4s ease-in-out infinite;
          }
        `}
      </style>

      <section className="relative h-[750px] md:h-4/6 px-6 sm:px-10 md:px-16 text-center overflow-hidden mt-20">
        <img
          src="/Frame/Frame-con.jpg"
          alt="Background-Desktop"
          className="hidden xl:block absolute top-0 left-0 w-full object-cover z-0"
        />

        {floatingLogos.map((logo, index) => (
          <div
            key={index}
            className={`hidden xl:flex absolute ${logo.position} w-15 h-15 bg-white rounded-full shadow-md items-center justify-center animate-float ${logo.delay} z-10`}
          >
            <img src={logo.src} alt={logo.alt} className="w-10 h-10" />
          </div>
        ))}

        <div className="relative z-30 max-w-2xl mx-auto pt-16">
          <h2 className="text-2xl mb-2 md:text-2xl font-bold text-gray-700">
            Connect with <span className="text-green-600">Hitam Newgen</span>
          </h2>
          <p className="text-sm mb-2 font-medium text-gray-800">
            Fueling Possibilities Across 9 Vertical Solutions — From Tech to Spiritual Wellness. Discover how we empower lives through technology, finance, health, skill training, agrisolutions, spiritual growth, education, innovation, and business consulting.
          </p>

          <form ref={formRef} className="space-y-4 mt-4 text-left" onSubmit={handleSubmit}>
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                required
                className="w-full px-4 py-2 border border-gray-700 rounded-full focus:ring-2 focus:ring-green-500"
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                required
                className="w-full px-4 py-2 border border-gray-700 rounded-full focus:ring-2 focus:ring-green-500"
              />
            </div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className="w-full px-4 py-2 border border-gray-700 rounded-full focus:ring-2 focus:ring-green-500"
            />
            <textarea
              name="message"
              rows="4"
              placeholder="Message"
              required
              className="w-full px-4 py-2 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 resize-none"
            ></textarea>

            <div className="text-sm text-gray-700 space-y-3 mt-2">
              <label className="flex items-start space-x-2">
                <input type="checkbox" name="updates" className="mt-1" required />
                <span>I’d like to receive updates about services and insights from Hitam Newgen.</span>
              </label>
              <label className="flex items-start space-x-2">
                <input type="checkbox" name="policy" className="mt-1" required />
                <span>I agree to the privacy policy and consent to communication from Hitam.</span>
              </label>
            </div>

            <div className="pt-3">
              <button
                type="submit"
                className="bg-[#018002] text-white px-6 py-2 rounded-full hover:bg-green-700 transition"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
};

export default ContactForm;
