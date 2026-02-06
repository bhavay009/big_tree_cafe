"use client";
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

const Hero = () => {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 1000], [0, 200]); // Deeper parallax
    const scale = useTransform(scrollY, [0, 1000], [1, 1.1]); // Subtle scale zoom
    const opacity = useTransform(scrollY, [0, 500], [1, 0.5]); // Fade out content

    return (
        <section className="h-screen w-full relative overflow-hidden flex items-center">

            {/* Full Background Image Layer */}
            <motion.div
                style={{ y, scale }}
                className="absolute inset-0 z-0"
            >
                <Image
                    src="/hero-cafe.jpg"
                    alt="The Big Tree Café Ambience"
                    fill
                    className="object-cover"
                    priority
                    quality={100}
                />
                {/* Soft Warm Overlay - Refined for cinematic studio depth */}
                <div className="absolute inset-0 bg-theme-cream/10 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-black/30 opacity-40"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-theme-cream/95 via-theme-cream/60 to-transparent/10"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#E6E2DC] via-transparent to-transparent"></div> {/* Seamless transition to next section */}
            </motion.div>

            {/* Text Layer - Editorial Floating Style */}
            <div className="container mx-auto px-6 md:px-12 relative z-10 pt-20">
                <div className="max-w-2xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="text-xs font-bold tracking-[0.3em] uppercase text-theme-charcoal/60 mb-8 block ml-1">
                            Professional Partnership
                        </span>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: {
                                    staggerChildren: 0.2, // Slower stagger
                                    delayChildren: 0.3
                                }
                            }
                        }}
                    >
                        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-theme-charcoal leading-[1.05] mb-8 drop-shadow-sm tracking-tight">
                            <motion.span className="inline-block" variants={{ hidden: { y: 40, opacity: 0, filter: 'blur(20px)' }, visible: { y: 0, opacity: 1, filter: 'blur(0px)', transition: { duration: 1.8, ease: [0.16, 1, 0.3, 1] } } }}>Stillness,</motion.span> <br />
                            <motion.span className="inline-block" variants={{ hidden: { y: 40, opacity: 0, filter: 'blur(20px)' }, visible: { y: 0, opacity: 1, filter: 'blur(0px)', transition: { duration: 1.8, ease: [0.16, 1, 0.3, 1] } } }}>Crafted</motion.span> <motion.span className="inline-block" variants={{ hidden: { y: 40, opacity: 0, filter: 'blur(20px)' }, visible: { y: 0, opacity: 1, filter: 'blur(0px)', transition: { duration: 1.8, ease: [0.16, 1, 0.3, 1] } } }}>by</motion.span> <br />
                            <motion.span className="italic text-theme-coffee inline-block" variants={{ hidden: { y: 40, opacity: 0, filter: 'blur(20px)' }, visible: { y: 0, opacity: 1, filter: 'blur(0px)', transition: { duration: 1.8, ease: [0.16, 1, 0.3, 1] } } }}>Nature.</motion.span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <p className="text-theme-charcoal/90 text-lg md:text-xl leading-relaxed max-w-md mb-12 font-medium ml-2 backdrop-blur-[2px]">
                            An invitation to breathe, linger, and find comfort in the simple beauty of things.
                        </p>

                        <button className="text-sm font-bold tracking-[0.2em] uppercase text-theme-charcoal hover:text-theme-coffee transition-colors flex items-center gap-3 ml-2 group">
                            Explore Our Space
                            <span className="w-8 h-[1px] bg-theme-charcoal group-hover:bg-theme-coffee transition-colors group-hover:w-12 duration-300"></span>
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
