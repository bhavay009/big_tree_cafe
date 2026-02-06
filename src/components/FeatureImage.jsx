"use client";
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

const FeatureImage = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

    return (
        <section ref={containerRef} className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden">
            <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
                <Image
                    src="/feature.png"
                    alt="Barista pouring coffee in warm light"
                    fill
                    className="object-cover"
                />
            </motion.div>

            <div className="absolute inset-0 bg-black/20 z-10"></div>

            <div className="absolute inset-0 flex items-center justify-center z-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                >
                    <span className="font-serif italic text-3xl md:text-5xl text-theme-cream/90 tracking-wider">
                        Crafted with Patience.
                    </span>
                </motion.div>
            </div>
        </section>
    );
};

export default FeatureImage;
