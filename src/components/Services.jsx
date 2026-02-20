import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Activity, Sun } from 'lucide-react';

const services = [
    {
        title: "Acupuncture",
        description: "Fine needles stimulate energy flow to relieve pain and restore balance.",
        icon: <Sparkles className="w-8 h-8 text-gold" />,
    },
    {
        title: "Herbal Medicine",
        description: "Custom herbal formulas tailored to your body's specific constitution.",
        icon: <Sun className="w-8 h-8 text-gold" />,
    },
    {
        title: "Cupping Therapy",
        description: "Ancient technique to improve circulation and release deep muscle tension.",
        icon: <Activity className="w-8 h-8 text-gold" />,
    }
];

const Services = () => {
    return (
        <section className="py-24 bg-white relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif text-charcoal mb-4">Our Services</h2>
                    <div className="w-24 h-1 bg-gold mx-auto opacity-50"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-12">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="p-8 border border-gold/30 hover:border-gold transition-colors duration-300 bg-off-white group"
                        >
                            <div className="mb-6 bg-white p-4 inline-block rounded-full shadow-sm group-hover:shadow-md transition-shadow">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-serif text-charcoal mb-4">{service.title}</h3>
                            <p className="text-gray-600 font-light leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
