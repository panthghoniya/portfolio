import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { Lightbulb, Rocket, Zap } from 'lucide-react';

const Card = ({ title, desc, icon: Icon }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    };

    return (
        <div
            onMouseMove={handleMouseMove}
            className="group relative h-96 w-full max-w-sm rounded-3xl bg-white/5 border border-white/10 overflow-hidden"
        >
            {/* Shimmer Effect */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                            650px circle at ${mouseX}px ${mouseY}px,
                            rgba(176, 251, 93, 0.15),
                            transparent 80%
                        )
                    `
                }}
            />

            {/* Border Glow */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                            400px circle at ${mouseX}px ${mouseY}px,
                            rgba(176, 251, 93, 0.4),
                            transparent 40%
                        )
                    `
                }}
            />

            <div className="relative h-full flex flex-col justify-end p-8 z-10">
                <div className="absolute top-8 left-8 w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-neon-purple/50 transition-colors duration-500">
                    <Icon className="text-white/50 group-hover:text-neon-purple transition-colors duration-500" size={24} />
                </div>

                <h3 className="text-2xl font-outfit font-bold text-white mb-4 group-hover:text-neon-purple transition-colors duration-500">{title}</h3>
                <p className="text-white/40 leading-relaxed text-sm">{desc}</p>

                <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mt-8 group-hover:via-neon-purple/50 transition-colors duration-500" />
            </div>

            {/* Inner Noise */}
            <div className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    );
};

const HolographicCards = () => {
    const cards = [
        {
            title: "Visionary Logic",
            desc: "Algorithms that don't just solve problems, but anticipate them. We engineer systems with foresight.",
            icon: Lightbulb
        },
        {
            title: "Hyper-Performance",
            desc: "Speed isn't just a metric; it's a feeling. Optimized down to the millisecond for fluid experiences.",
            icon: Zap
        },
        {
            title: "Future-Ready",
            desc: "Building for the web of tomorrow, today. Scalable architectures that grow with your ambition.",
            icon: Rocket
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 w-full max-w-7xl mx-auto z-10">
            {cards.map((card, i) => (
                <Card key={i} {...card} />
            ))}
        </div>
    );
};

export default HolographicCards;
