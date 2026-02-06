"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const MenuItem = ({ name, description }) => (
    <div className="py-6 border-b border-theme-charcoal/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-2 group cursor-default">
        <span className="font-serif text-2xl text-theme-charcoal group-hover:text-theme-coffee transition-colors duration-300">
            {name}
        </span>
        <span className="text-theme-charcoal/50 text-sm font-light tracking-wide uppercase">
            {description}
        </span>
    </div>
);

const MenuPreview = () => {
    return (
        <section id="menu" className="py-32 bg-theme-cream px-6 md:px-12">
            <div className="container mx-auto max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-serif text-4xl md:text-5xl text-theme-charcoal mb-4">Our Menu</h2>
                    <p className="text-theme-charcoal/60 font-light">Simple. Seasonal. Sincere.</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="bg-white/40 p-8 md:p-12 mb-12 shadow-sm"
                >
                    <MenuItem name="Forest Blend Drip" description="Notes of Pine & Dark Chocolate" />
                    <MenuItem name="Maple Oat Latte" description="Local Syrup • Creamy • Warm" />
                    <MenuItem name="Fig & Ricotta Toast" description="Sourdough • Honey • Thyme" />
                    <MenuItem name="Matcha & Moss" description="Ceremonial Grade • Earthy" />
                    <MenuItem name="Ancient Grain Porridge" description="Berries • Seeds • Coconut" />
                </motion.div>

                <div className="text-center">
                    <Link href="#menu" className="inline-flex items-center gap-2 text-theme-charcoal uppercase tracking-[0.2em] text-sm font-medium hover:gap-4 transition-all duration-300 group">
                        View Full Menu
                        <ArrowRight size={16} className="text-theme-coffee group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default MenuPreview;
