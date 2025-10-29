import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import testimonialData from '../../utils/testimonialData.json';

const TestimonialBlock = () => {
    const location = useLocation();
    const [isMobile, setIsMobile] = useState(false);
    const [testimonial, setTestimonial] = useState(null);
    const [stats, setStats] = useState([]);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth <= 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        const path = location.pathname.replace(/^\/+/, ''); // remove leading slashes
        const matched = testimonialData.find(item => item.key === path);
        if (matched) {
            setTestimonial(matched.testimonial);
            setStats(matched.stats);
        } else {
            setTestimonial(null); // fallback
            setStats([]);
        }
    }, [location]);

    const MotionDiv = ({ children, className, transition, ...props }) => {
        const [isVisible, setIsVisible] = useState(false);
        const ref = React.useRef(null);

        useEffect(() => {
            const observer = new IntersectionObserver(
                ([entry]) => setIsVisible(entry.isIntersecting),
                { threshold: 0.1 }
            );
            if (ref.current) observer.observe(ref.current);
            return () => observer.disconnect();
        }, []);

        const animationStyle = {
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'scale(1)' : 'scale(1.1)',
            transition: `all ${transition?.duration || 0.6}s ease ${transition?.delay || 0}s`
        };

        return (
            <div ref={ref} className={className} style={animationStyle} {...props}>
                {children}
            </div>
        );
    };

    if (!testimonial) return null;

    return (
        <section
            className={`font-sans text-center relative overflow-hidden bg-no-repeat bg-right-top mt-28 ${
                isMobile ? 'py-12 px-4' : 'py-24 px-12 min-h-[1100px]'
            }`}
            style={{
                backgroundColor: '#f8f9fa',
                backgroundImage: `url('https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/bg.png?updatedAt=1752860630652')`,
                backgroundSize: 'contain',
            }}
        >
            <div className={`relative mx-auto ${isMobile ? 'flex flex-col gap-8 items-center' : 'max-w-6xl h-[650px] block'}`}>
                <MotionDiv
                    className={`${isMobile ? 'relative w-full' : 'absolute left-0 top-10 w-[850px]'}`}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <div
                        className={`rounded-xl overflow-hidden shadow-2xl ${isMobile ? 'w-full max-w-[380px] mx-auto' : 'max-w-[850px]'}`}
                        style={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)' }}
                    >
                        <div className={`relative bg-black flex items-center justify-center ${isMobile ? 'w-full h-[220px]' : 'w-[850px] h-[480px]'}`}>
                            <img
                                src={testimonial.image}
                                alt={`Testimonial by ${testimonial.author}`}
                                className="w-full h-full object-cover"
                            />
                            <div className={`absolute bottom-0 left-0 right-0 text-white ${isMobile ? 'p-4' : 'p-6'}`}>
                                <p className={`leading-relaxed mb-2 font-normal ${isMobile ? 'text-xs' : 'text-base'}`}>
                                    {testimonial.text}
                                </p>
                                <p className={`italic text-gray-300 font-medium text-right ${isMobile ? 'text-[10px]' : 'text-sm'}`}>
                                    {testimonial.author}
                                </p>
                            </div>
                        </div>
                    </div>
                </MotionDiv>

                <MotionDiv
                    className={`z-10 ${isMobile ? 'relative w-full' : 'absolute left-[770px] -top-16 w-[550px]'}`}
                    transition={{ duration: 0.8, delay: isMobile ? 0.5 : 0.6 }}
                >
                    <div
                        className={`rounded-2xl p-3 flex justify-center items-center ${isMobile ? 'w-full max-w-[380px] mx-auto' : 'w-[450px] h-[500px]'}`}
                        style={{ background: 'rgba(200, 230, 180, 0.3)', boxShadow: '0 0 0 2px rgba(0, 0, 0, 0.1)' }}
                    >
                        <div
                            className={`bg-green-600 text-white rounded-xl w-full box-border overflow-y-auto shadow-lg ${isMobile ? 'p-4 h-auto' : 'p-8 h-[90%]'}`}
                            style={{ boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)' }}
                        >
                            <h1 className='text-3xl font-bold mb-5'>Company HighLights</h1>
                            <ul className="space-y-4 pl-2">
                                {stats.map((stat, i) => (
                                    <li
                                        key={i}
                                        className={`${isMobile ? 'text-sm' : 'text-[16px]'} font-extrabold text-left`}
                                    >
                                        <span className="mr-3 mt-[2px]">○</span> {stat.trim()}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </MotionDiv>
            </div>
        </section>
    );
};

export default TestimonialBlock;
