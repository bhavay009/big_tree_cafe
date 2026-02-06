"use client";
import React from 'react';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-theme-charcoal pt-20 pb-12 px-6 md:px-12 text-theme-cream/80 border-t border-theme-cream/5 overflow-hidden">
            <div className="container mx-auto flex flex-col items-center text-center space-y-20">

                <div className="max-w-2xl mx-auto space-y-8">
                    <span className="text-xs font-bold tracking-[0.3em] uppercase text-theme-cream/40 block">Est. 2024</span>
                    <p className="font-serif text-3xl md:text-5xl italic leading-tight opacity-90">
                        "Grounded in nature,<br /> poured with soul."
                    </p>
                </div>

                {/* Large Editorial Watermark */}
                <div className="w-full py-12 border-t border-theme-cream/10 border-b">
                    <h1 className="font-serif text-[12vw] leading-none text-theme-cream/10 uppercase tracking-tighter whitespace-nowrap">
                        The Big Tree
                    </h1>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-4xl pt-8 gap-8">
                    <div className="text-[10px] tracking-widest opacity-40 uppercase">
                        © 2024 The Big Tree Café
                    </div>

                    <div className="flex space-x-12 text-xs tracking-[0.25em] uppercase font-bold">
                        <Link href="#" className="hover:text-theme-coffee transition-colors duration-300">Instagram</Link>
                        <Link href="#" className="hover:text-theme-coffee transition-colors duration-300">Twitter</Link>
                        <Link href="#" className="hover:text-theme-coffee transition-colors duration-300">Email</Link>
                    </div>

                    <div className="text-[10px] tracking-widest opacity-40 uppercase">
                        Designed with Intention
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
