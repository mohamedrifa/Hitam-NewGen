import React from "react";
import { motion } from "framer-motion";

const MediaSection = () => {
  return (
    <section className="w-full px-6 py-12 bg-white text-center">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium text-gray-500">Our Founder</p>
        <h2 className="text-3xl font-semibold text-gray-900 mt-1">
          Hitam In The Media
        </h2>
        <p className="text-gray-600 mt-4 max-w-4xl text-sm mb-4 mx-auto">
          If you cannot find answer to your question in our FAQ, you can always contact us. We will answer to you shortly!
        </p>

        <div className="mt-10 mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative rounded-xl overflow-hidden transform transition-transform duration-300 hover:scale-102"
          >
            <img
              src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Archive.png?updatedAt=1753966635248"
              alt="Founder Talk"
              className="w-full h-auto object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full pb-16 bg-gradient-to-t from-black/70 to-transparent text-white px-6 py-4">
              <p className="text-xs italic mb-1">
                "Building Bharat's Digital Future" – StartupTN Live (YouTube)
              </p>
              <h3 className="text-xl font-semibold">Founder Talk</h3>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative rounded-xl overflow-hidden transform transition-transform duration-300 hover:scale-102"
          >
            <img
              src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/Image%20(2).png?updatedAt=1753966635394"
              alt="Podcast"
              className="w-full h-auto object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full pb-16 bg-gradient-to-t from-black/70 to-transparent text-white px-6 py-4">
              <p className="text-xs italic">
                Rural Entrepreneurship with Hitam Connect – India Startup Stories
              </p>
              <h3 className="text-xl font-semibold">Podcast</h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MediaSection;
