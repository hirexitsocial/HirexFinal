'use client';

import { motion } from 'framer-motion';

export const BackgroundFX = () => {
  return (
    <div className="fixed inset-0 z-[-1] bg-black overflow-hidden pointer-events-none">
      {/* Center ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white opacity-[0.03] blur-[120px] rounded-full" />
      
      {/* Slowly panning grid */}
      <motion.div 
        animate={{ 
          backgroundPosition: ['0px 0px', '24px 24px'] 
        }}
        transition={{ 
          repeat: Infinity, 
          duration: 4, 
          ease: "linear" 
        }}
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px'
        }}
      />

      {/* Vignette effect (darkens the edges) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)]" />
    </div>
  );
};