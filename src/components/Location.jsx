"use client";
import React from 'react';
import { motion } from 'framer-motion';

const Location = () => {
    return (
        <section id="visit" className="py-32 bg-theme-cream px-6 md:px-12">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">

                {/* Info Side */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="font-serif text-4xl text-theme-charcoal mb-8">Visit Us.</h2>

                    <div className="space-y-8 mb-12">
                        <div>
                            <h3 className="text-sm font-medium uppercase tracking-widest text-theme-charcoal/50 mb-2">Address</h3>
                            <p className="text-xl text-theme-charcoal font-light">
                                1284 Quiet Avenue, <br />
                                North District, Coffee Town
                            </p>
                        </div>

                        <div>
                            <h3 className="text-sm font-medium uppercase tracking-widest text-theme-charcoal/50 mb-2">Hours</h3>
                            <ul className="text-xl text-theme-charcoal font-light space-y-1">
                                <li className="flex justify-between max-w-xs"><span className="opacity-80">Mon — Fri</span> <span>7am — 4pm</span></li>
                                <li className="flex justify-between max-w-xs"><span className="opacity-80">Sat — Sun</span> <span>8am — 5pm</span></li>
                            </ul>
                        </div>
                    </div>

                    <button className="bg-theme-charcoal text-theme-cream px-8 py-3 uppercase tracking-widest text-xs hover:bg-theme-coffee transition-colors duration-300">
                        Get Directions
                    </button>
                </motion.div>

                {/* Map Side */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="w-full h-[400px] bg-theme-charcoal/5 relative overflow-hidden"
                >
                    {/* Simulated elegant map using grayscale filter if we had a real map, here using a placeholder abstract design or empty iframe for safety */}
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a23e28c1191%3A0x49f75d3281df052a!2s150%20Park%20Row%2C%20New%20York%2C%20NY%2010007!5e0!3m2!1sen!2sus!4v1644268074367!5m2!1sen!2sus"
                        width="100%"
                        height="100%"
                        style={{ border: 0, filter: 'grayscale(100%) invert(10%) contrast(80%) opacity(0.8)' }}
                        allowFullScreen=""
                        loading="lazy"
                        title="Map location"
                    ></iframe>
                    <div className="absolute inset-0 pointer-events-none border border-theme-charcoal/10 mix-blend-multiply"></div>
                </motion.div>

            </div>
        </section>
    );
};

export default Location;
