import React from 'react';
import { motion } from 'framer-motion';
import { Link } from "react-router-dom";

const ReadyToEquip = (props) => {


    const {data}=props
    const{team,link}=data
    const textVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                delay: 0.3,
                duration: 0.8,
                ease: 'easeOut',
            }
        },
    };

    return (
        <section
            className="w-full py-12 px-5 relative bg-white overflow-hidden"
            style={{ fontFamily: 'Poppins, sans-serif' }}
        >
            {/* Background */}
            <div
                className="absolute top-0 left-0 h-full w-full z-0 opacity-100 bg-cover bg-no-repeat bg-center"
                style={{
                    backgroundImage:
                        "url('https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/background.png?updatedAt=1752840888978')",
                }}
            ></div>

            {/* Unified Responsive Layout */}
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-center items-center gap-10 relative z-[2]">
                {/* Image Div (order first on mobile) */}
                <motion.div
                    initial={{ x: -100, scale: 0.9, opacity: 0 }}
                    whileInView={{ x: 0, scale: 1, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="w-full md:w-1/2 max-w-[500px] order-1 md:order-none"
                >
                    <img
                        src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/girls.jpg?updatedAt=1752840496400"
                        alt="Student"
                        className="w-full h-auto rounded-[20px] object-cover block"
                    />
                </motion.div>

                {/* Text + Button Div (order second on mobile) */}
                <motion.div
                    initial={{ x: 100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="w-full md:w-1/2 max-w-[500px] text-center md:text-left order-2 md:order-none"
                >
                    <h2
                        
                        className="text-2xl md:text-5xl font-bold leading-snug mb-6 text-gray-900"
                    >
                        {team}
                    </h2>

                    <a href={link} target='_blank'>
                    <button
                       
                        className="py-[14px] px-7 rounded-[10px] font-semibold text-sm bg-green-600 text-white hover:bg-green-700 transition-all duration-300"
                    >
                        Join our Team →
                    </button>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default ReadyToEquip;
