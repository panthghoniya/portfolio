import React from 'react';
import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';

const HeroV2 = () => {
    const title = "PANTH";

    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center z-10 pt-20">

            {/* MASSIVE TYPOGRAPHY */}
            <div className="relative cursor-default select-none">
                <h1 className="text-[15vw] leading-[0.8] font-outfit font-black text-transparent stroke-text opacity-20 hover:opacity-100 transition-opacity duration-700 ease-out"
                    style={{ WebkitTextStroke: '2px rgba(255,255,255,0.1)' }}>
                    {title}
                </h1>

                {/* Overlay Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="text-4xl md:text-7xl font-bold text-white mb-6 mix-blend-overlay"
                    >
                        Something <span className="text-neon-purple text-glow">Powerful</span> is Coming.
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.7 }}
                        transition={{ delay: 1.5, duration: 1 }}
                        className="text-white/50 max-w-lg mx-auto mb-12 text-sm md:text-lg tracking-wider font-light"
                    >
                        Redefining the digital frontier with legendary precision. <br />
                        Experience the shift.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.8, duration: 0.5 }}
                        className="flex gap-6"
                    >
                        <MagneticButton variant="primary">Notify Me</MagneticButton>
                        <MagneticButton variant="outline">View Teaser</MagneticButton>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Elements */}
            <motion.div
                animate={{ width: ["0%", "100%"], opacity: [0, 1, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-32 w-full h-px bg-gradient-to-r from-transparent via-neon-purple to-transparent opacity-20"
            />

        </section>
    );
};

export default HeroV2;
