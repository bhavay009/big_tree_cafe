"use client";
import React from 'react';
import { motion } from 'framer-motion';

const ExperienceItem = ({ title, description, delay }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.0, delay, ease: [0.16, 1, 0.3, 1] }}
            className="group relative py-16 cursor-default"
        >
            {/* Animated Top Border */}
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: delay + 0.2, ease: "easeInOut" }}
                className="absolute top-0 left-0 h-[1px] bg-theme-charcoal/20 group-hover:bg-theme-charcoal/40 transition-colors duration-500"
            />

            <div className="flex flex-col gap-4">
                <h3 className="font-serif text-4xl md:text-5xl text-theme-charcoal group-hover:text-theme-coffee transition-colors duration-500 tracking-tight">
                    {title}
                </h3>
                <p className="text-theme-charcoal/70 font-sans text-sm md:text-base font-light max-w-sm leading-relaxed group-hover:text-theme-charcoal/90 transition-colors duration-500">
                    {description}
                </p>

                {/* Subtle indicator */}
                <div className="w-0 overflow-hidden group-hover:w-full transition-all duration-700 ease-in-out">
                    <span className="text-[9px] tracking-[0.3em] uppercase text-theme-coffee block mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">Read More</span>
                </div>
            </div>
        </motion.div>
    );
};

const Experience = () => {
    const items = [
        {
            title: "Stillness",
            description: "A quiet rebellion against the rush. We offer a space to breathe, grounded by nature and silence.",
        },
        {
            title: "Nourishment",
            description: "Flavors closest to their source. Simple, honest ingredients prepared with intention and patience.",
        },
        {
            title: "Light",
            description: "Sun-drenched corners and dappled shade. An atmosphere crafted for clarity and slow conversations.",
        },
    ];

    return (
        <section id="experience" className="py-24 bg-theme-cream px-6 md:px-12">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20">
                    {items.map((item, index) => (
                        <ExperienceItem
                            key={index}
                            title={item.title}
                            description={item.description}
                            delay={index * 0.2}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
