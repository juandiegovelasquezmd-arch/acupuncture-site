import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section className="py-24 bg-off-white relative overflow-hidden">
            {/* Watermark Yin-Yang */}
            <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-96 h-96 opacity-5 pointer-events-none">
                <svg viewBox="0 0 200 200" className="w-full h-full animate-spin-slow">
                    <circle cx="100" cy="100" r="98" fill="none" stroke="#DCAE96" strokeWidth="2" />
                    <path d="M100,2 A98,98 0 0,1 100,198 A49,49 0 0,1 100,100 A49,49 0 0,0 100,2" fill="#DCAE96" />
                    <circle cx="100" cy="149" r="10" fill="#F9F9F7" />
                    <circle cx="100" cy="51" r="10" fill="#DCAE96" />
                </svg>
            </div>

            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <img
                        src="https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=2070&auto=format&fit=crop"
                        alt="Acupuncture needles in a peaceful setting"
                        className="rounded-t-full border-4 border-white shadow-xl w-full h-[500px] object-cover"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 className="text-4xl font-serif text-charcoal mb-6">Philosophy of Balance</h2>
                    <p className="text-gray-600 mb-6 leading-relaxed font-light">
                        Traditional Chinese Medicine views the body as a garden, not a machine. Health is the result of harmonious flow of Qi (energy) through the meridian channels.
                    </p>
                    <p className="text-gray-600 mb-8 leading-relaxed font-light">
                        Our approach blends ancient wisdom with modern understanding to treat not just the symptom, but the root cause of imbalance. Whether you seek pain relief, stress reduction, or hormonal balance, we guide you back to your natural state of health.
                    </p>

                    <ul className="space-y-4 font-serif text-charcoal">
                        <li className="flex items-center gap-3">
                            <span className="w-2 h-2 rounded-full bg-gold"></span>
                            Holistic Diagnosis
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="w-2 h-2 rounded-full bg-gold"></span>
                            Gentle Techniques
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="w-2 h-2 rounded-full bg-gold"></span>
                            Integrated Wellness
                        </li>
                    </ul>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
