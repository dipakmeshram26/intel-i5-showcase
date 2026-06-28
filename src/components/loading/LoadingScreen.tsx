'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  children: React.ReactNode;
}

export const LoadingScreen = ({ children }: LoadingScreenProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoaded(true), 300);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    // Fallback timeout
    const timeout = setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
      setTimeout(() => setIsLoaded(true), 300);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  if (isLoaded) return <>{children}</>;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-intel-dark-900"
        role="status"
        aria-label="Loading Intel Core i5 Showcase"
      >
        {/* Background grid animation */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="absolute inset-0 radial-glow" />

        {/* Loading Content */}
        <div className="relative z-10 flex flex-col items-center gap-8">
          {/* Intel Logo Animation */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0, rotate: -180 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            className="relative"
          >
            <svg viewBox="0 0 120 120" className="w-24 h-24 md:w-32 md:h-32">
              <defs>
                <linearGradient id="loadingLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0071e3" />
                  <stop offset="50%" stopColor="#00d4ff" />
                  <stop offset="100%" stopColor="#00ffff" />
                </linearGradient>
                <filter id="loadingGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <rect x="10" y="10" width="100" height="100" rx="16" fill="url(#loadingLogoGradient)" filter="url(#loadingGlow)" />
              <text x="60" y="82" fontFamily="system-ui, sans-serif" fontSize="60" fontWeight="bold" fill="white" textAnchor="middle" filter="url(#loadingGlow)">i</text>
            </svg>
            
            {/* Pulsing ring */}
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 border-2 border-intel-neon-blue rounded-[16px] pointer-events-none"
            />
          </motion.div>

          {/* Product Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold gradient-text-intel tracking-tight mb-2">
              Intel Core i5
            </h2>
            <p className="text-intel-blue-300/70 font-light tracking-wide uppercase text-sm">
              Powering the Future
            </p>
          </motion.div>

          {/* Progress Bar */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
            className="w-full max-w-md"
          >
            <div className="flex justify-between text-xs text-intel-blue-400/60 mb-2 font-mono">
              <span>Initializing...</span>
              <span>{Math.floor(progress)}%</span>
            </div>
            <div className="relative h-1.5 bg-intel-dark-700 rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-intel-blue-500 via-intel-neon-blue to-intel-cyan-400 rounded-full relative"
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
              </motion.div>
            </div>
          </motion.div>

          {/* Loading Steps */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1, ease: 'easeOut' }}
            className="flex flex-wrap justify-center gap-4 md:gap-8 text-xs text-intel-blue-400/50 font-mono"
          >
            <LoadingStep label="Loading 3D Assets" active={progress > 10} />
            <LoadingStep label="Initializing WebGL" active={progress > 30} />
            <LoadingStep label="Building Scene" active={progress > 50} />
            <LoadingStep label="Optimizing Shaders" active={progress > 70} />
            <LoadingStep label="Ready" active={progress >= 100} />
          </motion.div>

          {/* Floating particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: `${Math.random() * 3 + 1}px`,
                  height: `${Math.random() * 3 + 1}px`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  background: Math.random() > 0.5 
                    ? 'rgba(0, 212, 255, 0.6)' 
                    : 'rgba(0, 255, 255, 0.4)',
                }}
                animate={{
                  y: [`${Math.random() * 50 - 25}px`, `${-Math.random() * 50 - 25}px`],
                  x: [`${Math.random() * 30 - 15}px`, `${Math.random() * 30 - 15}px`],
                  opacity: [0, Math.random() * 0.5 + 0.2, 0],
                  scale: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: Math.random() * 5 + 3,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

const LoadingStep = ({ label, active }: { label: string; active: boolean }) => (
  <motion.span
    className="flex items-center gap-1.5 transition-colors duration-300"
    style={{ color: active ? '#00d4ff' : 'rgba(0, 212, 255, 0.3)' }}
    animate={{ opacity: active ? 1 : 0.4 }}
  >
    <motion.div
      className="w-1.5 h-1.5 rounded-full bg-intel-neon-blue"
      animate={{ 
        scale: active ? [1, 1.5, 1] : 0.5,
        boxShadow: active ? ['0 0 0 rgba(0, 212, 255, 0)', '0 0 10px rgba(0, 212, 255, 0.8)', '0 0 0 rgba(0, 212, 255, 0)'] : 'none'
      }}
      transition={{ duration: 1, repeat: active ? Infinity : 0, ease: 'easeInOut' }}
    />
    <span>{label}</span>
  </motion.span>
);

export default LoadingScreen;