import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-off-white">
            {/* Background Decor Elements - Abstract Meridians */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M10,10 Q50,50 90,10" stroke="#DCAE96" strokeWidth="0.2" fill="none" />
                    <path d="M10,30 Q50,70 90,30" stroke="#DCAE96" strokeWidth="0.2" fill="none" />
                    <path d="M10,50 Q50,90 90,50" stroke="#DCAE96" strokeWidth="0.2" fill="none" />
                    <path d="M10,70 Q50,110 90,70" stroke="#DCAE96" strokeWidth="0.2" fill="none" />
                </svg>
            </div>

            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="text-center md:text-left"
                >
                    <h1 className="text-5xl md:text-7xl font-serif text-charcoal mb-6 leading-tight">
                        Restore <span className="text-dusty-rose italic">Balance</span> within.
                    </h1>
                    <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto md:mx-0 font-light">
                        Traditional Chinese Medicine theory combined with modern holistic care. Experience the healing flow of Qi.
                    </p>
                    <button className="px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-white transition-colors duration-300 font-serif tracking-widest uppercase text-sm">
                        Book a Session
                    </button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, delay: 0.3 }}
                    className="relative flex justify-center items-center"
                >
                    {/* Placeholder for Meridian Body - CSS Art approximation */}
                    <div className="w-64 h-96 border border-dusty-rose/30 rounded-full flex items-center justify-center relative">
                        <div className="absolute w-full h-full border border-gold/20 rounded-full animate-pulse"></div>
                        <span className="text-dusty-rose font-serif italic text-2xl opacity-50">Meridian Flow</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
