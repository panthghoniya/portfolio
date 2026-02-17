import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const messages = [
    "SYSTEM_OVERRIDE...",
    "BYPASSING_FIREWALL...",
    "INJECTING_LEGACY_CODE...",
    "WELCOME_USER"
];

const PortalLoader = ({ onComplete }) => {
    const [step, setStep] = useState(0);
    const canvasRef = useRef(null);

    // HYPERSPEED TUNNEL EFFECT
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let stars = [];
        const starCount = 1000;

        for (let i = 0; i < starCount; i++) {
            stars.push({
                x: Math.random() * canvas.width - canvas.width / 2,
                y: Math.random() * canvas.height - canvas.height / 2,
                z: Math.random() * canvas.width
            });
        }

        let animationFrameId;

        const render = () => {
            // Clear with trails
            ctx.fillStyle = 'rgba(5, 5, 5, 0.4)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#b0fb5d';
            const cx = canvas.width / 2;
            const cy = canvas.height / 2;

            stars.forEach(star => {
                // Move star closer
                star.z -= 15; // Speed

                if (star.z <= 0) {
                    // Reset
                    star.z = canvas.width;
                    star.x = Math.random() * canvas.width - canvas.width / 2;
                    star.y = Math.random() * canvas.height - canvas.height / 2;
                }

                // Projection
                const k = 128.0 / star.z;
                const px = star.x * k + cx;
                const py = star.y * k + cy;

                if (px >= 0 && px <= canvas.width && py >= 0 && py <= canvas.height) {
                    const size = (1 - star.z / canvas.width) * 3;

                    // Color shift based on speed/depth
                    ctx.fillStyle = star.z < canvas.width * 0.2 ? '#fff' : '#b0fb5d';

                    ctx.beginPath();
                    ctx.arc(px, py, size, 0, Math.PI * 2);
                    ctx.fill();
                }
            });

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    // FASTER SEQUENCE
    useEffect(() => {
        const stepDuration = 1200; // Much faster

        const interval = setInterval(() => {
            setStep(prev => {
                if (prev < messages.length - 1) return prev + 1;
                clearInterval(interval);
                return prev;
            });
        }, stepDuration);

        const totalTime = stepDuration * messages.length + 500;
        const timeout = setTimeout(onComplete, totalTime);

        return () => {
            clearInterval(interval);
            clearTimeout(timeout);
        };
    }, [onComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{
                opacity: 0,
                filter: "blur(20px)",
                scale: 1.1,
                transition: { duration: 0.8, ease: "easeInOut" }
            }}
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
        >
            <canvas ref={canvasRef} className="absolute inset-0 z-0" />

            {/* GLITCH OVERLAY */}
            <div className="absolute inset-0 z-10 opacity-10 pointer-events-none bg-[url('https://media.giphy.com/media/oEI9uBYSzLpBK/giphy.gif')] bg-cover mix-blend-overlay" />

            {/* CENTRAL HUD */}
            <div className="relative z-20 flex flex-col items-center">
                {/* Spinning Tech Ring */}
                <div className="relative w-64 h-64 flex items-center justify-center">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 border-t-4 border-neon-purple rounded-full"
                    />
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-4 border-b-4 border-electric-blue rounded-full"
                    />

                    {/* Countdown / Percentage */}
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-mono text-4xl font-bold text-white tracking-tighter"
                    >
                        {Math.min((step + 1) * 25, 100)}%
                    </motion.span>
                </div>

                {/* Message */}
                <motion.p
                    key={step}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="mt-8 font-mono text-neon-cyan tracking-widest text-lg bg-black/50 px-4 py-2 border border-neon-cyan/30"
                >
                    {messages[step]}
                </motion.p>
            </div>
        </motion.div>
    );
};

export default PortalLoader;
