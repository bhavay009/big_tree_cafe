"use client";
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const MENU_ITEMS = [
    { name: "Truffle Mushroom Toast", price: "$14", category: "Brunch" },
    { name: "Saffron Rose Latte", price: "$7", category: "Signature" },
    { name: "Burrata & Fig Salad", price: "$18", category: "Greens" },
    { name: "Matcha Basque Cheesecake", price: "$9", category: "Pastry" },
    { name: "Avocado & Dukkah", price: "$12", category: "Brunch" },
    { name: "Ethiopian Yirgacheffe", price: "$6", category: "Pour Over" },
    { name: "Cardamom Bun", price: "$5", category: "Bakery" },
    { name: "Smoked Salmon Bagel", price: "$16", category: "Brunch" },
];

const FEATURE_IMAGES = [
    { src: "/ambience-tunnel.png", label: "Walk Through The Light" },
    { src: "/ambience-tree.png", label: "Dine Under The Stars" },
    { src: "/food-bao.png", label: "Exquisite Flavors" },
    { src: "/drink-cocktail.png", label: "Crafted Elixirs" },
];

const MenuMarquee = () => {
    const [currentImage, setCurrentImage] = React.useState(0);
    const containerRef = React.useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Parallax effect for the image column
    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

    React.useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % FEATURE_IMAGES.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section ref={containerRef} className="py-20 bg-[#E6E2DC] border-b border-theme-charcoal/5 overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">

                {/* Left Col: Menu Header & Marquee */}
                <div className="order-2 md:order-1 flex flex-col justify-center overflow-hidden h-[600px]">
                    <div className="mb-16 text-left">
                        <span className="text-xs font-bold tracking-[0.3em] uppercase text-theme-charcoal/40 mb-4 block">Discover</span>
                        <h2 className="font-serif text-5xl md:text-6xl text-theme-charcoal tracking-tight">Our Menu</h2>
                    </div>

                    <div className="w-full relative h-[450px] overflow-hidden mask-gradient-b">
                        <motion.div
                            className="flex flex-col gap-0"
                            animate={{ y: [0, -400] }}
                            transition={{
                                repeat: Infinity,
                                ease: "linear",
                                duration: 30, // Even slower for calmness
                            }}
                        >
                            {/* Tripled list for seamless loop */}
                            {[...MENU_ITEMS, ...MENU_ITEMS, ...MENU_ITEMS].map((item, index) => (
                                <div key={index} className="flex justify-between items-baseline border-b border-theme-charcoal/10 py-5 group hover:pl-4 transition-all duration-500 ease-out cursor-default">
                                    <div>
                                        <h3 className="font-serif text-2xl text-theme-charcoal group-hover:italic transition-all duration-300 group-hover:tracking-wide">{item.name}</h3>
                                        <span className="text-[10px] tracking-[0.25em] uppercase text-theme-charcoal/40 mt-2 block">{item.category}</span>
                                    </div>
                                    <span className="font-sans text-sm font-medium text-theme-coffee tracking-wider">{item.price}</span>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>

                {/* Right Col: Feature Card Slideshow */}
                <motion.div
                    style={{ y, scale }}
                    className="order-1 md:order-2 h-[700px] w-full relative rounded-t-[300px] overflow-hidden group bg-theme-charcoal/5 shadow-2xl shadow-theme-charcoal/5"
                >
                    <div className="absolute inset-0 bg-theme-charcoal/10 z-10 mix-blend-multiply"></div>

                    <div className="relative w-full h-full">
                        {FEATURE_IMAGES.map((img, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 1.15 }}
                                animate={{
                                    opacity: currentImage === index ? 1 : 0,
                                    scale: currentImage === index ? 1 : 1.15
                                }}
                                transition={{ duration: 1.8, ease: "easeInOut" }} // Slower crossfade
                                className="absolute inset-0"
                            >
                                <img
                                    src={img.src}
                                    alt={img.label}
                                    className="object-cover w-full h-full"
                                />
                            </motion.div>
                        ))}
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-20"></div>

                    <div className="absolute bottom-16 left-12 text-[#F3F0EB] z-30">
                        <span className="text-[10px] tracking-[0.3em] uppercase mb-4 block opacity-70">Experience</span>
                        <motion.div
                            key={currentImage}
                            initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <p className="font-serif text-4xl md:text-5xl leading-tight max-w-[90%] drop-shadow-lg">{FEATURE_IMAGES[currentImage].label}</p>
                        </motion.div>
                    </div>

                    {/* Progress Indicators */}
                    <div className="absolute bottom-16 right-12 flex space-x-3 z-30">
                        {FEATURE_IMAGES.map((_, idx) => (
                            <div
                                key={idx}
                                className={`h-[2px] rounded-full transition-all duration-700 ${currentImage === idx ? 'w-12 bg-[#F3F0EB]' : 'w-4 bg-[#F3F0EB]/30'}`}
                            />
                        ))}
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default MenuMarquee;
