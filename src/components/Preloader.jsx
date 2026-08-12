'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Preloader = () => (
  <motion.div
    initial={{ opacity: 1 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5, delay: 1.9 }}
    className="fixed inset-0 z-[9999] flex items-center justify-center"
    style={{ backgroundColor: '#050714' }}
  >
    <div className="flex flex-col items-center gap-6">
      {/* Spinning rings */}
      <div className="relative w-28 h-28 flex items-center justify-center">
        {/* Ring 1 - clockwise fast */}
        <div
          className="absolute w-28 h-28 rounded-full border-2 border-transparent animate-spin-cw-fast"
          style={{ borderTopColor: '#6C63FF', borderRightColor: '#6C63FF' }}
        />
        {/* Ring 2 - counter-clockwise */}
        <div
          className="absolute w-20 h-20 rounded-full border-2 border-transparent animate-spin-ccw"
          style={{ borderBottomColor: '#00D4FF', borderLeftColor: '#00D4FF' }}
        />
        {/* Ring 3 - clockwise medium */}
        <div
          className="absolute w-12 h-12 rounded-full border-2 border-transparent animate-spin-cw-med"
          style={{ borderTopColor: '#00FF94' }}
        />
        {/* Center logo */}
        <div
          className="relative w-11 h-11 rounded-full flex items-center justify-center text-[0.65rem] font-black text-white tracking-wide"
          style={{ background: 'linear-gradient(135deg, #6C63FF, #00D4FF)', boxShadow: '0 0 20px rgba(108,99,255,0.6)', fontFamily: 'Space Grotesk, sans-serif' }}
        >
          DSA
        </div>
      </div>

      {/* Name */}
      <h2 className="text-xl font-bold gradient-text" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
        DSA Soft Tech Solutions
      </h2>

      {/* Progress bar */}
      <div className="w-52 h-0.5 rounded-full overflow-hidden" style={{ background: 'rgba(108,99,255,0.2)' }}>
        <div
          className="h-full rounded-full animate-progress-fill"
          style={{ background: 'linear-gradient(135deg, #6C63FF, #00D4FF)', width: '0%' }}
        />
      </div>

      {/* Tagline */}
      <p className="text-xs tracking-[3px] uppercase animate-pulse" style={{ color: '#637197' }}>
        Building Digital Excellence
      </p>
    </div>
  </motion.div>
);

export default Preloader;
