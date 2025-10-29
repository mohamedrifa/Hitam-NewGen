import React from 'react'
import { motion } from 'framer-motion';

const Extra = () => {
  return (
     <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center text-black px-4 py-16"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-2">Still have a questions?</h3>
          <p className="text-sm text-gray-700 mb-10">
            If you cannot find answer to your question in our FAQ, you can always<br />
            <a href="#" className="text-gray-700 no-underline hover:underline">contact us</a>. We will answer to you shortly!
          </p>

          <div className="shadow-lg p-4 rounded-xl inline-block border border-transparent hover:border-[#404040]/50 transition">
            <img
              src="/icons/Icon_CS.png"
              alt="Email"
              className="border border-dashed p-2 mx-auto mb-2 h-10 w-10 object-contain"
            />
            <p className="font-bold">support@helpcenter.com</p>
            <p className="text-sm text-[#404040] mt-1">Alternate way to get an answer faster.</p>
          </div>
        </motion.div>
  )
}

export default Extra