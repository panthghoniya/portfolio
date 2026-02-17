import React, { useState } from 'react';
import PortalLoader from './components/PortalLoader';
import CyberCursor from './components/CyberCursor';
import BackgroundV2 from './components/BackgroundV2';
import HeroV2 from './components/HeroV2';
import PremiumCountdown from './components/PremiumCountdown';
import HolographicCards from './components/HolographicCards';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative min-h-screen bg-bg-dark font-inter text-white selection:bg-neon-purple/30 selection:text-white">
      <AnimatePresence mode="wait">
        {loading ? (
          <PortalLoader key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center"
          >
            <BackgroundV2 />
            <CyberCursor />

            <main className="relative z-10 w-full flex flex-col items-center">
              <HeroV2 />

              <div className="w-full flex flex-col items-center gap-24 pb-32">
                <PremiumCountdown />

                <div className="w-full py-20 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent">
                  <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-4 text-white">Why It's Worth the Wait</h2>
                    <p className="text-white/30 tracking-[0.2em] uppercase text-xs font-bold">The Three Pillars of Excellence</p>
                  </div>
                  <HolographicCards />
                </div>
              </div>
            </main>

            {/* Scroll Shake Simulation - Subtle non-scroll screen hint */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-20 pointer-events-none">
              <div className="w-px h-12 bg-gradient-to-b from-neon-purple to-transparent" />
              <span className="text-[10px] uppercase tracking-[0.3em] mt-4">Scroll Disabled</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Overlays */}
      <div className="grain-overlay" />
    </div>
  );
}

export default App;
