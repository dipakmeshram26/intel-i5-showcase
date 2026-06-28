'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ProcessorScene } from '@/components/three/ProcessorChip';
import { cn } from '@/lib/utils';

interface HeroSectionProps {
  className?: string;
}

export const HeroSection = ({ className }: HeroSectionProps) => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const { scrollY } = useScroll();
  
  // Parallax transforms for scroll-based camera movement
  const cameraZ = useTransform(scrollY, [0, window.innerHeight * 2], [5, 2]);
  const cameraY = useTransform(scrollY, [0, window.innerHeight * 2], [0.5, 1.5]);
  const processorRotationY = useTransform(scrollY, [0, window.innerHeight * 2], [0, Math.PI * 0.5]);
  const processorRotationX = useTransform(scrollY, [0, window.innerHeight * 2], [0, Math.PI * 0.3]);
  const particleOpacity = useTransform(scrollY, [0, window.innerHeight], [1, 0.3]);
  const headlineOpacity = useTransform(scrollY, [0, window.innerHeight * 0.5], [1, 0]);
  const headlineScale = useTransform(scrollY, [0, window.innerHeight * 0.5], [1, 0.8]);
  const ctaOpacity = useTransform(scrollY, [0, window.innerHeight * 0.5], [1, 0]);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section 
      className={cn(
        'relative min-h-screen flex items-center justify-center overflow-hidden',
        'bg-intel-dark-900',
        className
      )}
      style={{ height: '300vh' }} // Extended height for scroll storytelling
    >
      {/* Background atmospheric effects */}
      <div className="absolute inset-0 bg-grid-pattern" />
      <div className="absolute inset-0 radial-glow" />
      <div 
        className="absolute inset-0 bg-gradient-to-b from-transparent via-intel-blue-900/10 to-transparent" 
      />
      
      {/* 3D Canvas Container */}
      <div 
        ref={canvasRef}
        className="absolute inset-0 z-0"
        style={{ 
          transform: `translateZ(0)`,
          willChange: 'transform',
        }}
      >
        <ProcessorScene />
      </div>

      {/* Floating particles overlay (CSS-based for performance) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: Math.random() > 0.5 
                ? 'rgba(0, 212, 255, 0.6)' 
                : 'rgba(0, 255, 255, 0.4)',
              boxShadow: Math.random() > 0.5
                ? '0 0 10px rgba(0, 212, 255, 0.8), 0 0 20px rgba(0, 212, 255, 0.4)'
                : '0 0 10px rgba(0, 255, 255, 0.6), 0 0 20px rgba(0, 255, 255, 0.3)',
            }}
            animate={{
              y: [`${Math.random() * 100 - 50}px`, `${-Math.random() * 100 - 50}px`],
              x: [`${Math.random() * 50 - 25}px`, `${Math.random() * 50 - 25}px`],
              opacity: [0, Math.random() * 0.5 + 0.2, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Content Overlay */}
      <div className="relative z-20 flex flex-col items-center justify-center px-6 md:px-12 lg:px-20 h-screen">
        {/* Intel Logo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
          className="mb-8"
        >
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <linearGradient id="intelLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0071e3" />
                    <stop offset="50%" stopColor="#00d4ff" />
                    <stop offset="100%" stopColor="#00ffff" />
                  </linearGradient>
                  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <rect x="10" y="10" width="80" height="80" rx="12" fill="url(#intelLogoGradient)" filter="url(#glow)" />
                <text x="50" y="68" fontFamily="system-ui, sans-serif" fontSize="50" fontWeight="bold" fill="white" textAnchor="middle" filter="url(#glow)">i</text>
              </svg>
            </div>
            <span className="text-2xl md:text-3xl font-bold gradient-text-intel tracking-tight">
              Intel Core i5
            </span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.div
          style={{ opacity: headlineOpacity, transform: `scale(${headlineScale})` }}
          className="text-center mb-8 max-w-5xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 gradient-text text-balance">
            Powering the{' '}
            <span className="text-neon-cyan">Future</span>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-intel-blue-100/80 max-w-2xl mx-auto leading-relaxed font-light">
            Experience unprecedented performance with up to 14 cores, 
            AI-accelerated computing, and revolutionary efficiency.
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: 'easeOut' }}
          className="flex flex-wrap justify-center gap-8 md:gap-16 mb-12 px-4"
        >
          <StatItem value="14" label="Cores" />
          <StatItem value="5.4" suffix="GHz" label="Max Turbo" />
          <StatItem value="24" label="Threads" />
          <StatItem value="NPU" label="AI Engine" />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          style={{ opacity: ctaOpacity }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <button className="btn-primary group">
            <span>Explore Performance</span>
            <svg 
              className="w-5 h-5 ml-2 inline-block transition-transform group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          <button className="btn-secondary">
            <span>View Specifications</span>
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2, ease: 'easeOut' }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-intel-blue-300/60"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll to Explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-10 border-2 border-current rounded-full flex justify-center pt-2"
          >
            <motion.div
              animate={{ y: [0, 6, 0], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 bg-current rounded-full"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-intel-dark-900 to-transparent pointer-events-none" />
    </section>
  );
};

const StatItem = ({ value, suffix = '', label }: { value: string; suffix?: string; label: string }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, ease: 'easeOut' }}
    className="text-center group"
    whileHover={{ scale: 1.05 }}
  >
    <div className="flex items-baseline justify-center gap-1 mb-1">
      <span className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text-intel tabular-nums">
        {value}
      </span>
      {suffix && (
        <span className="text-xl md:text-2xl font-medium text-intel-blue-300 mb-2">
          {suffix}
        </span>
      )}
    </div>
    <span className="text-sm md:text-base text-intel-blue-200/70 font-medium tracking-wide uppercase">
      {label}
    </span>
    <motion.div
      className="w-full h-0.5 mt-3 bg-gradient-to-r from-transparent via-intel-neon-blue to-transparent"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
    />
  </motion.div>
);

export default HeroSection;