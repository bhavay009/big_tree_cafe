"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Menu, X, Search, ShoppingBag } from 'lucide-react';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const leftNav = [
        { name: 'Home', href: '/' },
        { name: 'Menu', href: '#menu' },
        { name: 'Rating', href: '#rating' },
    ];

    const rightNav = [
        { name: 'Locations', href: '#visit' },
        { name: 'Account', href: '#' },
    ];

    return (
        <>
            <motion.header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                    ? 'py-4 bg-[#F3F0EB]/95 backdrop-blur-md border-b border-theme-charcoal/5 shadow-sm'
                    : 'py-8 bg-gradient-to-b from-[#F3F0EB]/90 to-transparent'
                    }`}
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className="container mx-auto px-6 md:px-12 grid grid-cols-3 items-center">

                    {/* Left Nav */}
                    <nav className="hidden md:flex items-center space-x-12 justify-start">
                        {leftNav.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-theme-charcoal hover:text-theme-coffee transition-colors duration-300 text-xs tracking-[0.2em] uppercase font-bold"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Center Logo */}
                    <div className="flex justify-center">
                        <Link href="/" className="flex flex-col items-center group">
                            <span className="font-serif text-4xl tracking-[0.05em] text-theme-charcoal uppercase font-bold">The Big Tree</span>
                            <span className="font-sans text-[10px] tracking-[0.3em] text-theme-charcoal/80 uppercase mt-2 group-hover:tracking-[0.4em] transition-all duration-500 font-semibold"> Café </span>
                        </Link>
                    </div>

                    {/* Right Nav */}
                    <nav className="hidden md:flex items-center space-x-12 justify-end">
                        {rightNav.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-theme-charcoal hover:text-theme-coffee transition-colors duration-300 text-xs tracking-[0.15em] uppercase font-bold"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pl-4 border-l border-theme-charcoal/20">
                            <button className="bg-theme-charcoal text-[#F3F0EB] hover:bg-theme-coffee transition-colors duration-300 px-5 py-2 text-[10px] tracking-[0.2em] uppercase font-bold">
                                Book A Reservation
                            </button>
                        </div>
                    </nav>

                    {/* Mobile Menu Button - Absolute Right on Mobile */}
                    <div className="md:hidden col-span-2 flex justify-end">
                        <button
                            className="text-theme-charcoal hover:text-theme-coffee transition-colors"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 bg-[#F3F0EB] flex items-center justify-center md:hidden"
                    >
                        <nav className="flex flex-col items-center space-y-8">
                            {[...leftNav, ...rightNav].map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="font-serif text-3xl text-theme-charcoal hover:text-theme-coffee transition-all duration-300"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Header;
