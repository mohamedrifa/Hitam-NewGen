import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import ContactGrid from "./ContactGrid";
import WhiteGradientTail from "./WhiteGradientTail";

const Contactus = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiry: "General",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:2000/api";
      const { name, email, message } = formData;
      if (!name || !email || !message) {
        alert("Name, Email, and Message are required.");
        return;
      }

      const response = await axios.post(`${API_URL}/contact/submit`, {
        name,
        email,
        message,
      });

      if (response.data.success) {
        setSubmitted(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
    }
  };

  const floatingLabel =
    "absolute text-sm text-[#018002]  px-1 transition-all duration-200 left-3 peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-[#018002]";

  return (
    <div className="relative bg-[url('/Frame/Frame-1.png')] bg-no-repeat bg-cover bg-[center_top_40px] min-h-screen w-full text-center">
      {/* Header */}
      <div className="pt-24 px-3 max-w-7xl mx-auto z-30">
        <p className="text-sm text-gray-500">contact</p>
        <h1 className="text-4xl md:text-5xl font-bold text-black mt-2">Contact our team</h1>
        <p className="text-gray-600 mt-2">
          Fill out the form below — our team is here to help you with your queries, partnerships, or
          technical assistance. We’ll get back to you shortly!
        </p>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto px-4 mt-10 z-40">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full bg-gradient-to-br from-[#D2E4A1] to-[#CDDBA9]/50 rounded-xl p-6 md:p-8 shadow-md border border-lime-300 text-left"
        >
          {submitted ? (
            <div className="text-green-700 text-xl font-semibold text-center">
              ✅ Your message has been sent successfully!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {/* Name */}
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="peer w-full px-4 pt-6 pb-2 text-sm border border-gray-300 rounded-md bg-white shadow-sm placeholder-transparent"
                    placeholder="Your name"
                  />
                  <label className={floatingLabel}>Your name*</label>
                </div>

                {/* Email */}
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="peer w-full px-4 pt-6 pb-2 text-sm border border-gray-300 rounded-md bg-white shadow-sm placeholder-transparent"
                    placeholder="you@example.com"
                  />
                  <label className={floatingLabel}>Contact email*</label>
                </div>

                {/* Phone */}
                <div className="relative">
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="peer w-full px-4 pt-6 pb-2 text-sm border border-gray-300 rounded-md bg-white shadow-sm placeholder-transparent"
                    placeholder="Phone Number"
                  />
                  <label className={floatingLabel}>Phone Number</label>
                </div>

                {/* Inquiry Type */}
                <div className="relative">
                  <select
                    name="inquiry"
                    value={formData.inquiry}
                    onChange={handleChange}
                    className="peer w-full px-4 pt-6 pb-2 text-sm border border-gray-300 rounded-md bg-white shadow-sm"
                  >
                    <option value="General">General</option>
                    <option value="Support">Support</option>
                    <option value="Sales">Sales</option>
                  </select>
                  <label className={`${floatingLabel} top-0`}>Inquiry Type*</label>
                </div>
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="peer w-full px-4 pt-6 pb-2 text-sm border border-gray-300 rounded-md bg-white shadow-sm placeholder-transparent resize-none h-[200px]"
                  placeholder="Type your message..."
                />
                <label className={floatingLabel}>Your message*</label>
              </div>

              {/* Legal Text */}
              <p className="text-xs text-gray-600 leading-snug">
                By submitting this form you agree to our{" "}
                <span className="underline">terms and conditions</span> and our{" "}
                <span className="underline">privacy policy</span>.
              </p>

              {/* Submit */}
              <button
                type="submit"
                className="bg-green-700 text-white px-6 py-2 rounded-md hover:bg-green-800 transition w-full md:w-auto"
              >
                Submit
              </button>
            </form>
          )}
        </motion.div>
      </div>

      {/* Contact Grid + Gradient */}
      <div className="pt-12 pb-20 px-4 max-w-6xl mx-auto">
        <ContactGrid />
      </div>

      <WhiteGradientTail />
    </div>
  );
};

export default Contactus;
