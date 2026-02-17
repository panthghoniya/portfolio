import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Digit = ({ value }) => (
    <div className="relative h-20 w-14 md:h-32 md:w-24 overflow-hidden bg-white/5 rounded-lg border border-white/10 backdrop-blur-md flex items-center justify-center">
        <AnimatePresence mode="popLayout">
            <motion.span
                key={value}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="absolute text-5xl md:text-8xl font-outfit font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50"
            >
                {value}
            </motion.span>
        </AnimatePresence>

        {/* Glow Reflection */}
        <div className="absolute inset-0 bg-gradient-to-t from-neon-purple/20 to-transparent opacity-50" />
    </div>
);

const PremiumCountdown = () => {
    const calculateTimeLeft = () => {
        const difference = +new Date("2026-03-01") - +new Date();
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearTimeout(timer);
    }, [timeLeft]);

    const format = (unit) => unit < 10 ? `0${unit}` : unit;

    return (
        <div className="flex flex-col items-center gap-8 z-10">
            <div className="flex gap-4 md:gap-8">
                <div className="flex flex-col items-center gap-2">
                    <div className="flex gap-1 md:gap-2">
                        <Digit value={Math.floor(format(timeLeft.days || 0) / 10)} />
                        <Digit value={format(timeLeft.days || 0) % 10} />
                    </div>
                    <span className="text-xs uppercase tracking-widest text-white/40">Days</span>
                </div>

                <span className="text-4xl md:text-7xl font-light text-white/20 mt-4 md:mt-8">:</span>

                <div className="flex flex-col items-center gap-2">
                    <div className="flex gap-1 md:gap-2">
                        <Digit value={Math.floor(format(timeLeft.hours || 0) / 10)} />
                        <Digit value={format(timeLeft.hours || 0) % 10} />
                    </div>
                    <span className="text-xs uppercase tracking-widest text-white/40">Hours</span>
                </div>

                <span className="text-4xl md:text-7xl font-light text-white/20 mt-4 md:mt-8">:</span>

                <div className="flex flex-col items-center gap-2">
                    <div className="flex gap-1 md:gap-2">
                        <Digit value={Math.floor(format(timeLeft.minutes || 0) / 10)} />
                        <Digit value={format(timeLeft.minutes || 0) % 10} />
                    </div>
                    <span className="text-xs uppercase tracking-widest text-white/40">Minutes</span>
                </div>

                <span className="text-4xl md:text-7xl font-light text-white/20 mt-4 md:mt-8">:</span>

                <div className="flex flex-col items-center gap-2">
                    <div className="flex gap-1 md:gap-2">
                        <Digit value={Math.floor(format(timeLeft.seconds || 0) / 10)} />
                        <Digit value={format(timeLeft.seconds || 0) % 10} />
                    </div>
                    <span className="text-xs uppercase tracking-widest text-white/40">Seconds</span>
                </div>
            </div>
        </div>
    );
};

export default PremiumCountdown;
