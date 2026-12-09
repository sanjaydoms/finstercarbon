"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface IntroLoaderProps {
  onComplete?: () => void;
  minDuration?: number;
}

export function IntroLoader({ onComplete, minDuration = 1800 }: IntroLoaderProps) {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING CARBON MATRIX');
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // If user already saw loader this session or prefers reduced motion, finish quickly
    const alreadySeen = typeof window !== 'undefined' && sessionStorage.getItem('finster_loader_seen');
    if (reduceMotion || alreadySeen) {
      onComplete?.();
      return;
    }

    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const rawProgress = Math.min(100, Math.floor((elapsed / minDuration) * 100));
      setProgress(rawProgress);

      if (rawProgress < 30) {
        setStatusText('INITIALIZING CARBON FIBER MATRIX');
      } else if (rawProgress < 70) {
        setStatusText('PRECISION COMPOSITE MOLDING');
      } else {
        setStatusText('FINSTER CARBON READY');
      }

      if (elapsed >= minDuration) {
        clearInterval(interval);
        setProgress(100);
        sessionStorage.setItem('finster_loader_seen', 'true');
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(() => {
            onComplete?.();
          }, 350);
        }, 150);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [minDuration, onComplete, reduceMotion]);

  // Handle manual skip
  const handleSkip = () => {
    sessionStorage.setItem('finster_loader_seen', 'true');
    setIsExiting(true);
    setTimeout(() => onComplete?.(), 250);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') handleSkip();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="finster-intro-loader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            scale: 1.01,
            transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#07020d] select-none overflow-hidden"
          style={{ willChange: 'opacity, transform' }}
        >
          {/* ========================================================
              PHASE 1: CARBON FIBER AWAKENING BACKGROUND & PARTICLES
              ======================================================== */}
          {/* Procedural Carbon Fiber Diagonal Twill Weave */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-45 mix-blend-screen"
            style={{
              backgroundImage: `
                linear-gradient(45deg, rgba(25, 7, 50, 0.95) 25%, transparent 25%),
                linear-gradient(-45deg, rgba(25, 7, 50, 0.95) 25%, transparent 25%),
                linear-gradient(45deg, transparent 75%, rgba(25, 7, 50, 0.95) 75%),
                linear-gradient(-45deg, transparent 75%, rgba(25, 7, 50, 0.95) 75%),
                radial-gradient(circle at 50% 50%, rgba(55, 12, 105, 0.3) 0%, transparent 80%)
              `,
              backgroundSize: '12px 12px, 12px 12px, 12px 12px, 12px 12px, 100% 100%',
              backgroundColor: '#07020d'
            }}
          />

          {/* Authentic Finster Brand Pattern Subtle Overlay */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-[0.16] mix-blend-overlay"
            style={{
              backgroundImage: 'url(/brand-pattern-purple.png)',
              backgroundSize: '420px auto',
              backgroundRepeat: 'repeat'
            }}
          />

          {/* Sweeping Purple Light Cone / Beam */}
          <motion.div
            initial={{ opacity: 0, x: '-30%', y: '-15%' }}
            animate={{ 
              opacity: [0.25, 0.6, 0.35], 
              x: ['-20%', '20%', '0%'], 
              y: ['-10%', '10%', '0%'] 
            }}
            transition={{ duration: 3.5, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }}
            className="absolute w-[180vw] h-[180vh] pointer-events-none -translate-x-1/2 -translate-y-1/2"
            style={{
              background: 'radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.2) 0%, rgba(109, 24, 189, 0.08) 35%, transparent 65%)',
            }}
          />

          {/* Subtle Ambient Dots */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
            <div className="absolute top-[30%] left-[15%] w-1.5 h-1.5 rounded-full bg-purple-300 shadow-[0_0_8px_rgba(192,132,252,0.8)]" />
            <div className="absolute top-[60%] left-[80%] w-1 h-1 rounded-full bg-purple-400 shadow-[0_0_6px_rgba(192,132,252,0.6)]" />
            <div className="absolute top-[75%] left-[25%] w-1.5 h-1.5 rounded-full bg-purple-300 shadow-[0_0_8px_rgba(192,132,252,0.8)]" />
            <div className="absolute top-[20%] left-[70%] w-1 h-1 rounded-full bg-purple-400 shadow-[0_0_6px_rgba(192,132,252,0.6)]" />
          </div>

          {/* Skip Button (discrete, luxury styling) */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute top-6 right-6 sm:top-8 sm:right-10 z-50 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-[11px] uppercase tracking-[0.2em] text-white/50 hover:text-white hover:border-white/30 transition-all backdrop-blur-sm"
          >
            Skip [ESC]
          </button>

          {/* ========================================================
              PHASE 2 & 3: EMBLEM REVEAL + WORDMARK FORMATION
              ======================================================== */}
          <div className="relative z-20 flex flex-col items-center justify-center px-6 text-center max-w-md w-full">
            
            {/* Emblem Container with Layered Material Contour Sweep */}
            <div className="relative flex items-center justify-center mb-6 sm:mb-8">
              {/* Outer Radiant Aura Glow */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: progress > 12 ? 0.75 : 0, 
                  scale: progress > 12 ? 1 : 0.8 
                }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="absolute -inset-10 rounded-full bg-gradient-to-r from-purple-600/30 via-[#a855f7]/45 to-purple-600/30 blur-2xl pointer-events-none"
              />

              {/* High-Resolution Emblem Contour Stroke */}
              <motion.img
                src="/logo-icon-stroke-purple.png"
                alt="Finster Carbon Emblem Contour"
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ 
                  opacity: progress > 8 ? [0, 0.95, 0.45] : 0,
                  scale: progress > 8 ? 1 : 0.88,
                }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute h-20 sm:h-24 md:h-28 w-auto object-contain pointer-events-none mix-blend-screen filter drop-shadow-[0_0_16px_rgba(192,132,252,0.7)]"
              />

              {/* Primary Signature Emblem */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 8 }}
                animate={{ 
                  opacity: progress > 12 ? 1 : 0, 
                  scale: progress > 12 ? 1 : 0.9,
                  y: progress > 12 ? 0 : 8
                }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-20 sm:h-24 md:h-28 w-auto flex items-center justify-center overflow-hidden rounded-xl"
              >
                {/* Original Emblem Image */}
                <img
                  src="/loader/finster-emblem-white.png"
                  alt="Finster Emblem"
                  className="h-full w-auto object-contain drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] filter brightness-105"
                />

                {/* Moving Specular Light Sweep Contour */}
                <motion.div
                  initial={{ x: '-150%' }}
                  animate={{ x: progress > 22 ? '180%' : '-150%' }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], repeat: 1, repeatDelay: 0.6 }}
                  className="absolute inset-y-0 w-24 pointer-events-none"
                  style={{
                    background: 'linear-gradient(105deg, transparent 0%, rgba(216, 180, 254, 0.85) 50%, rgba(255, 255, 255, 0.95) 60%, transparent 100%)',
                    mixBlendMode: 'overlay',
                    filter: 'blur(2px)'
                  }}
                />
              </motion.div>
            </div>

            {/* Wordmark Formation: Original FINSTER Lettering + CARBON Subtitle */}
            <div className="flex flex-col items-center space-y-2.5 overflow-hidden">
              {/* FINSTER Wordmark */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ 
                  opacity: progress > 35 ? 1 : 0, 
                  y: progress > 35 ? 0 : 14 
                }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="h-6 sm:h-8 md:h-9 flex items-center justify-center relative"
              >
                <img
                  src="/loader/finster-wordmark-white.png"
                  alt="FINSTER"
                  className="h-full w-auto object-contain filter drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]"
                />
              </motion.div>

              {/* Spaced CARBON Typography */}
              <motion.div
                initial={{ opacity: 0, y: 8, letterSpacing: '0.3em' }}
                animate={{ 
                  opacity: progress > 50 ? 1 : 0, 
                  y: progress > 50 ? 0 : 8,
                  letterSpacing: progress > 50 ? '0.55em' : '0.3em'
                }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-[11px] sm:text-xs font-semibold text-[#c084fc] pl-[0.55em] uppercase select-none drop-shadow-[0_0_14px_rgba(168,85,247,0.55)]"
              >
                CARBON
              </motion.div>
            </div>

            {/* ========================================================
                PHASE 4: LOADING INDICATOR & TELEMETRY PROGRESS LINE
                ======================================================== */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ 
                opacity: progress > 18 ? 1 : 0, 
                y: progress > 18 ? 0 : 10 
              }}
              transition={{ duration: 0.5 }}
              className="w-60 sm:w-72 mt-8 sm:mt-10 space-y-3"
            >
              {/* Precision Track Line */}
              <div className="relative w-full h-[2px] bg-white/[0.08] rounded-full overflow-hidden">
                {/* Glowing Active Purple Progress Bar */}
                <motion.div
                  className="absolute left-0 top-0 bottom-0 rounded-full"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #6d18bd 0%, #a855f7 60%, #e9d5ff 100%)',
                    boxShadow: '0 0 14px rgba(168, 85, 247, 0.95), 0 0 26px rgba(192, 132, 252, 0.45)'
                  }}
                  transition={{ ease: 'easeOut', duration: 0.1 }}
                />
              </div>

              {/* Telemetry Readout */}
              <div className="flex items-center justify-between text-[10px] font-mono tracking-wider text-white/50">
                <span className="uppercase text-purple-300/85 tracking-widest text-[9px] sm:text-[10px]">
                  {statusText}
                </span>
                <span className="text-white/85 font-semibold tabular-nums">
                  {String(progress).padStart(2, '0')}%
                </span>
              </div>
            </motion.div>

          </div>

          {/* Subdued Bottom Engineering Metadata */}
          <div className="absolute bottom-6 sm:bottom-8 inset-x-0 flex items-center justify-between px-8 sm:px-12 text-[10px] tracking-widest uppercase text-white/30 font-mono pointer-events-none">
            <span>AUTOCLAVE SYSTEM 01</span>
            <span className="hidden sm:inline">CIRCULAR COMPOSITES</span>
            <span>VERIFIED PRECISION</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
