"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const Story = () => {
    return (
        <section id="story" className="py-32 bg-theme-cream px-6 md:px-12">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">

                    {/* Image Side */}
                    <div className="w-full md:w-1/2 relative">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-20%" }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="relative aspect-[4/5] overflow-hidden bg-theme-beige"
                        >
                            <Image
                                src="/story.png"
                                alt="Coffee beans and plant roots"
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-[1.5s] ease-out"
                            />
                        </motion.div>
                        <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-theme-cream z-10 hidden md:block"></div>
                    </div>

                    {/* Text Side */}
                    <div className="w-full md:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <h2 className="font-serif text-4xl md:text-5xl text-theme-charcoal mb-8 tracking-tight">
                                Our Roots.
                            </h2>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="space-y-8"
                        >
                            <p className="text-theme-charcoal/80 text-lg leading-loose font-light">
                                We believe coffee is more than a drink—it’s a connection to the earth.
                                Sourced from sustainable micro-lots and roasted with reverence, every cup tells a story of soil, rain, and patience.
                            </p>

                            <p className="text-theme-charcoal/80 text-lg leading-loose font-light">
                                Our space is designed to be a pause button. A place where the noise fades,
                                and all that remains is the aroma of fresh brew and the comfort of stillness.
                            </p>

                            <div className="pt-4">
                                <span className="font-serif italic text-theme-coffee text-xl">Est. 2024</span>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Story;
