import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

const CyberCursor = () => {
    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    // Smooth physics for the outer ring (The "Lag")
    const ringSpringConfig = { damping: 30, stiffness: 200, mass: 1 };
    const ringX = useSpring(mouseX, ringSpringConfig);
    const ringY = useSpring(mouseY, ringSpringConfig);

    // Instant physics for the core dot (Precision)
    const dotSpringConfig = { damping: 20, stiffness: 1000 };
    const dotX = useSpring(mouseX, dotSpringConfig);
    const dotY = useSpring(mouseY, dotSpringConfig);

    const [hoverState, setHoverState] = useState('default'); // default, pointer, text
    const [isClicking, setIsClicking] = useState(false);

    useEffect(() => {
        const moveCursor = (e) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        const handleMouseDown = () => setIsClicking(true);
        const handleMouseUp = () => setIsClicking(false);

        // Hover detection logic
        const handleMouseOver = (e) => {
            const target = e.target;

            if (target.tagName.toLowerCase() === 'button' || target.closest('button') || target.closest('.glass-card')) {
                setHoverState('pointer');
            } else if (target.tagName.toLowerCase() === 'p' || target.tagName.toLowerCase() === 'h1' || target.tagName.toLowerCase() === 'span') {
                setHoverState('text');
            } else {
                setHoverState('default');
            }
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    return (
        <div className="pointer-events-none fixed inset-0 z-[9999] overflow-visible">
            {/* Outer Ring - LAGGY & ROTATING */}
            <motion.div
                style={{ x: ringX, y: ringY }}
                className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2"
            >
                <motion.div
                    animate={{
                        scale: isClicking ? 0.8 : hoverState === 'pointer' ? 1.5 : 1,
                        rotate: hoverState === 'pointer' ? 90 : 0,
                        opacity: hoverState === 'text' ? 0.5 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="w-12 h-12 border border-neon-purple/50 rounded-full flex items-center justify-center relative"
                >
                    {/* Dashed Spinners */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-[-4px] border-t-2 border-r-2 border-transparent border-t-neon-cyan/50 rounded-full"
                    />
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-[2px] border-b-2 border-l-2 border-transparent border-b-electric-blue/50 rounded-full"
                    />
                </motion.div>
            </motion.div>

            {/* Core Dot - INSTANT & SHARP */}
            <motion.div
                style={{ x: dotX, y: dotY }}
                className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
            >
                <motion.div
                    animate={{
                        scale: isClicking ? 0.5 : hoverState === 'pointer' ? 0 : 1,
                    }}
                    className="w-2 h-2 bg-white rotate-45"
                />
            </motion.div>

            {/* Crosshair for Pointer State */}
            <motion.div
                style={{ x: dotX, y: dotY }}
                className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
            >
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                        scale: hoverState === 'pointer' ? 1 : 0,
                        opacity: hoverState === 'pointer' ? 1 : 0,
                    }}
                    className="w-4 h-4"
                >
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-neon-purple" />
                    <div className="absolute top-0 left-1/2 w-[1px] h-full bg-neon-purple" />
                </motion.div>
            </motion.div>

        </div>
    );
};

export default CyberCursor;
