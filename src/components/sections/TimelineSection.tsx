'use client';

import { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { cn } from '@/lib/utils';

interface TimelineSectionProps {
  className?: string;
}

// Intel Processor Timeline Data
const timelineData = [
  {
    year: '1971',
    processor: 'Intel 4004',
    description: 'World\'s first commercially available microprocessor. 4-bit, 740 kHz, 2,300 transistors.',
    cores: 1,
    threads: 1,
    process: '10 µm',
    transistors: '2,300',
    frequency: '740 kHz',
    icon: 'chip',
    color: '#6bb3f2',
    milestone: 'First Microprocessor',
  },
  {
    year: '1978',
    processor: 'Intel 8086',
    description: '16-bit processor that established the x86 architecture still used today.',
    cores: 1,
    threads: 1,
    process: '3 µm',
    transistors: '29,000',
    frequency: '5-10 MHz',
    icon: 'architecture',
    color: '#308eec',
    milestone: 'x86 Architecture Born',
  },
  {
    year: '1993',
    processor: 'Intel Pentium',
    description: 'First superscalar x86 processor with dual integer pipelines and branch prediction.',
    cores: 1,
    threads: 1,
    process: '0.8 µm',
    transistors: '3.1M',
    frequency: '60-66 MHz',
    icon: 'speed',
    color: '#0071e3',
    milestone: 'Superscalar Architecture',
  },
  {
    year: '2000',
    processor: 'Intel Pentium 4',
    description: 'NetBurst microarchitecture with hyper-pipelined design, introducing SSE2.',
    cores: 1,
    threads: 1,
    process: '180 nm',
    transistors: '42M',
    frequency: '1.3-3.8 GHz',
    icon: 'frequency',
    color: '#00d4ff',
    milestone: 'GHz Era Begins',
  },
  {
    year: '2006',
    processor: 'Intel Core 2 Duo',
    description: 'First dual-core desktop processor with shared L2 cache, revolutionizing multitasking.',
    cores: 2,
    threads: 2,
    process: '65 nm',
    transistors: '291M',
    frequency: '1.8-3.0 GHz',
    icon: 'cores',
    color: '#a855f7',
    milestone: 'Multi-Core Era',
  },
  {
    year: '2008',
    processor: 'Intel Core i7 (Nehalem)',
    description: 'First "Core i" series with integrated memory controller, QuickPath Interconnect, and Hyper-Threading.',
    cores: 4,
    threads: 8,
    process: '45 nm',
    transistors: '731M',
    frequency: '2.66-3.33 GHz',
    icon: 'threading',
    color: '#ec4899',
    milestone: 'Core i Series Launch',
  },
  {
    year: '2011',
    processor: 'Intel Core i7-2600K (Sandy Bridge)',
    description: '2nd Gen Core with 32nm process, integrated graphics, and massive IPC improvements.',
    cores: 4,
    threads: 8,
    process: '32 nm',
    transistors: '1.16B',
    frequency: '3.4-3.8 GHz',
    icon: 'graphics',
    color: '#f59e0b',
    milestone: 'Integrated Graphics',
  },
  {
    year: '2017',
    processor: 'Intel Core i7-8700K (Coffee Lake)',
    description: '8th Gen with 6 cores mainstream, solder TIM, and significant gaming performance gains.',
    cores: 6,
    threads: 12,
    process: '14 nm++',
    transistors: '3B+',
    frequency: '3.7-4.7 GHz',
    icon: 'gaming',
    color: '#10b981',
    milestone: '6 Cores Mainstream',
  },
  {
    year: '2020',
    processor: 'Intel Core i9-10900K (Comet Lake)',
    description: '10th Gen with 10 cores, 20 threads, Thermal Velocity Boost up to 5.3 GHz.',
    cores: 10,
    threads: 20,
    process: '14 nm+++',
    transistors: '3.8B+',
    frequency: '3.7-5.3 GHz',
    icon: 'boost',
    color: '#ef4444',
    milestone: '10 Cores / 5.3 GHz',
  },
  {
    year: '2021',
    processor: 'Intel Core i9-12900K (Alder Lake)',
    description: '12th Gen hybrid architecture with P-cores and E-cores, DDR5, PCIe 5.0, Intel 7 process.',
    cores: 16,
    threads: 24,
    process: 'Intel 7 (10nm)',
    transistors: '8B+',
    frequency: '3.2-5.2 GHz',
    icon: 'hybrid',
    color: '#8b5cf6',
    milestone: 'Hybrid Architecture',
  },
  {
    year: '2022',
    processor: 'Intel Core i9-13900K (Raptor Lake)',
    description: '13th Gen with up to 24 cores (8P+16E), 32 threads, enhanced hybrid architecture.',
    cores: 24,
    threads: 32,
    process: 'Intel 7 (10nm)',
    transistors: '10B+',
    frequency: '3.0-5.8 GHz',
    icon: 'performance',
    color: '#00d4ff',
    milestone: '24 Cores / 5.8 GHz',
  },
  {
    year: '2023',
    processor: 'Intel Core i9-14900K (Raptor Lake Refresh)',
    description: '14th Gen with 24 cores, 32 threads, up to 6.0 GHz TVB, AI-optimized performance.',
    cores: 24,
    threads: 32,
    process: 'Intel 7 (10nm)',
    transistors: '10B+',
    frequency: '3.2-6.0 GHz',
    icon: 'ai',
    color: '#a855f7',
    milestone: '6.0 GHz / AI Ready',
  },
  {
    year: '2024',
    processor: 'Intel Core Ultra Series 2 (Arrow Lake)',
    description: 'Next-gen with NPU for AI, new Lion Cove/Skymont cores, TSMC 3nm, Xe2 graphics.',
    cores: 'Up to 24',
    threads: 'Up to 24',
    process: 'TSMC 3nm',
    transistors: '15B+',
    frequency: 'Up to 5.7+ GHz',
    icon: 'future',
    color: '#00ffff',
    milestone: 'AI-First Architecture',
    highlight: true,
  },
];

const iconComponents: Record<string, React.ReactNode> = {
  chip: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 12h6M9 8h6M9 16h6" />
      <path d="M4 8h2M18 8h2M4 16h2M18 16h2" />
    </svg>
  ),
  architecture: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 17h8" />
      <path d="M12 11v6" />
      <rect x="6" y="17" width="4" height="4" rx="1" />
      <rect x="14" y="17" width="4" height="4" rx="1" />
    </svg>
  ),
  speed: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 19 22 12 13 5 13 19" />
      <polygon points="2 19 11 12 2 5 2 19" />
    </svg>
  ),
  frequency: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <path d="M2 12h20" />
    </svg>
  ),
  cores: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  threading: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v20" />
      <path d="M17 2v20" />
      <path d="M7 2v20" />
      <path d="M2 12h20" />
      <path d="M2 7h20" />
      <path d="M2 17h20" />
    </svg>
  ),
  graphics: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  gaming: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      <path d="M2 12h20" />
    </svg>
  ),
  boost: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  hybrid: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2v20M2 12h20" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 8v8M8 12h8" strokeWidth="2" />
    </svg>
  ),
  performance: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 20V10" />
      <path d="M12 20V4" />
      <path d="M6 20v-6" />
      <path d="M18 10a6 6 0 0 0-12 0" />
    </svg>
  ),
  ai: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z" />
      <path d="M9 17h6" />
      <path d="M9 13h6" />
      <path d="M9 9h6" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  future: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a10 10 0 1 0 10 10" />
      <path d="M12 6v6l4 2" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
};

export const TimelineSection = ({ className }: TimelineSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { scrollX } = useScroll();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Scroll progress for 3D scene
  const scrollProgress = useTransform(scrollX, [0, 3000], [0, 1]) as unknown as number;

  const scrollToItem = (index: number) => {
    if (scrollContainerRef.current) {
      const itemWidth = 380; // card width + gap
      const containerWidth = scrollContainerRef.current.offsetWidth;
      const scrollLeft = index * itemWidth - (containerWidth - itemWidth) / 2;
      scrollContainerRef.current.scrollTo({ left: scrollLeft, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className={cn(
        'relative min-h-screen flex items-center justify-center overflow-hidden',
        'bg-intel-dark-900',
        className
      )}
      style={{ height: '200vh' }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern" />
      <div className="absolute inset-0 radial-glow" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-intel-blue-900/10 to-transparent" />
      
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <TimelineScene scrollProgress={scrollProgress} hoveredIndex={hoveredIndex} />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 md:px-12 lg:px-20 h-screen w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-center mb-12 max-w-3xl"
        >
          <span className="text-intel-neon-blue text-sm font-medium tracking-widest uppercase mb-4 block">
            Evolution
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 gradient-text text-balance">
            Intel Processor{' '}
            <span className="text-neon-cyan">Timeline</span>
          </h2>
          <p className="text-lg md:text-xl text-intel-blue-100/70 leading-relaxed font-light">
            From the 4004 to Core Ultra - five decades of innovation that changed computing forever.
          </p>
        </motion.div>

        {/* Timeline Scroll Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="w-full max-w-7xl"
        >
          <div 
            ref={scrollContainerRef}
            className="relative flex gap-6 pb-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {/* Timeline Track Line */}
            <div className="absolute top-20 left-0 right-0 h-px pointer-events-none">
              <div className="h-full bg-gradient-to-r from-transparent via-intel-neon-blue/50 to-transparent" />
            </div>
            
            {/* Timeline Nodes */}
            <div className="absolute top-20 left-0 right-0 flex gap-6 px-4 pointer-events-none">
              {timelineData.map((_, i) => (
                <motion.div
                  key={i}
                  className="w-4 h-4 rounded-full flex-shrink-0"
                  style={{ 
                    background: hoveredIndex === i || selectedIndex === i 
                      ? timelineData[i].color 
                      : 'rgba(0, 212, 255, 0.3)',
                    boxShadow: hoveredIndex === i || selectedIndex === i 
                      ? `0 0 20px ${timelineData[i].color}` 
                      : 'none',
                    transform: hoveredIndex === i || selectedIndex === i ? 'scale(1.5)' : 'scale(1)',
                  }}
                  transition={{ duration: 0.3 }}
                />
              ))}
            </div>

            {/* Timeline Cards */}
            <div className="flex gap-6 pb-8 px-4 relative z-10">
              {timelineData.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
                  className={cn(
                    'relative flex-shrink-0 snap-center snap-always',
                    'w-96 md:w-[380px] glass rounded-2xl p-6 md:p-8',
                    'transition-all duration-500',
                    'hover:glass-strong hover:scale-[1.02] hover:-translate-y-2',
                    hoveredIndex === i ? 'ring-2 z-10' : '',
                    selectedIndex === i ? 'ring-2 z-20 fixed inset-0 m-auto max-w-2xl max-h-[80vh] overflow-y-auto' : '',
                  )}
                  style={{ 
                    borderColor: (hoveredIndex === i || selectedIndex === i) ? item.color : undefined,
                    boxShadow: (hoveredIndex === i || selectedIndex === i) ? `0 0 40px ${item.color}44` : undefined,
                  }}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => setSelectedIndex(selectedIndex === i ? null : i)}
                >
                  {/* Year Badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: -90 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + i * 0.08, type: 'spring', stiffness: 260, damping: 20 }}
                    className="absolute -top-8 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full text-sm font-bold text-white"
                    style={{ background: `linear-gradient(135deg, ${item.color} 0%, ${item.color}aa 100%)` }}
                  >
                    {item.year}
                  </motion.div>

                  {/* Milestone Badge */}
                  {item.highlight && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.7 + i * 0.08 }}
                      className="absolute -top-8 right-4 px-3 py-1 rounded-full text-xs font-bold text-white"
                      style={{ background: `linear-gradient(135deg, ${item.color} 0%, #00ffff 100%)` }}
                    >
                      {item.milestone}
                    </motion.div>
                  )}

                  {/* Processor Icon */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 + i * 0.08, type: 'spring', stiffness: 260, damping: 20 }}
                    className="w-16 h-16 rounded-xl flex items-center justify-center mb-4 mx-auto"
                    style={{ 
                      background: `linear-gradient(135deg, ${item.color}22 0%, ${item.color}11 100%)`,
                      border: `1px solid ${item.color}44`,
                    }}
                  >
                    {iconComponents[item.icon] && (
                      <span className="text-3xl" style={{ color: item.color }}>
                        {iconComponents[item.icon]}
                      </span>
                    )}
                  </motion.div>

                  {/* Processor Name */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.8 + i * 0.08 }}
                    className="text-center mb-2"
                  >
                    <h3 className="text-xl md:text-2xl font-bold gradient-text" 
                      style={{ background: `linear-gradient(135deg, ${item.color} 0%, #ffffff 100%)` }}
                    >
                      {item.processor}
                    </h3>
                  </motion.div>

                  {/* Description */}
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.9 + i * 0.08 }}
                    className="text-intel-blue-300/70 text-sm leading-relaxed mb-6 text-center"
                  >
                    {item.description}
                  </motion.p>

                  {/* Specs Grid */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 1.0 + i * 0.08 }}
                    className="grid grid-cols-2 gap-3 mb-6"
                  >
                    <SpecItem label="Cores" value={item.cores.toString()} color={item.color} />
                    <SpecItem label="Threads" value={item.threads.toString()} color={item.color} />
                    <SpecItem label="Process" value={item.process} color={item.color} />
                    <SpecItem label="Transistors" value={item.transistors} color={item.color} />
                    <SpecItem label="Frequency" value={item.frequency} color={item.color} />
                    <SpecItem label="Milestone" value={item.milestone} color={item.color} colSpan={2} />
                  </motion.div>

                  {/* Click Hint */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredIndex === i || selectedIndex === i ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-intel-blue-300/50 flex items-center gap-1"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                    </svg>
                    Click for details
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Scroll Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {timelineData.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => scrollToItem(i)}
                className={cn(
                  'w-2 h-2 rounded-full transition-all duration-300',
                  i === Math.round(hoveredIndex ?? 0) 
                    ? 'w-6 bg-intel-neon-blue' 
                    : 'bg-intel-blue-500/30 hover:bg-intel-neon-blue/50'
                )}
                style={{ boxShadow: i === Math.round(hoveredIndex ?? 0) ? '0 0 10px #00d4ff' : undefined }}
              />
            ))}
          </div>
        </motion.div>

        {/* Selected Item Detail Modal */}
        <AnimatePresence>
          {selectedIndex !== null && (
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedIndex(null)}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={(e) => e.stopPropagation()}
              />
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                className="relative glass-strong rounded-3xl p-8 md:p-10 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
                style={{ borderColor: timelineData[selectedIndex].color }}
              >
                <button
                  onClick={() => setSelectedIndex(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-xl glass hover:glass-strong flex items-center justify-center transition-all"
                >
                  <svg className="w-5 h-5 text-intel-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                
                <TimelineDetail item={timelineData[selectedIndex]} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5, ease: 'easeOut' }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-intel-blue-300/60"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll Horizontally →</span>
          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-10 h-6 border-2 border-current rounded-full flex items-center justify-center"
          >
            <motion.div
              animate={{ x: [0, 6, 0], opacity: [1, 0.5, 1] }}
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

// Spec Item Component
const SpecItem = ({ label, value, color, colSpan = 1 }: { label: string; value: string; color: string; colSpan?: number }) => (
  <div className={cn('glass rounded-xl p-3 text-center', colSpan === 2 && 'col-span-2')}>
    <div className="text-xs font-medium text-intel-neon-blue uppercase tracking-widest mb-1">{label}</div>
    <div className="text-sm font-bold text-white" style={{ color }}>{value}</div>
  </div>
);

// Timeline Detail Modal
const TimelineDetail = ({ item }: { item: typeof timelineData[0] }) => (
  <div className="space-y-6">
    <div className="flex items-center gap-4">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${item.color}22 0%, ${item.color}11 100%)`, border: `1px solid ${item.color}44` }}
      >
        {iconComponents[item.icon] && (
          <span className="text-4xl" style={{ color: item.color }}>
            {iconComponents[item.icon]}
          </span>
        )}
      </div>
      <div>
        <h3 className="text-2xl md:text-3xl font-bold gradient-text mb-1" 
          style={{ background: `linear-gradient(135deg, ${item.color} 0%, #ffffff 100%)` }}
        >
          {item.processor}
        </h3>
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${item.color} 0%, ${item.color}aa 100%)` }}
          >
            {item.year}
          </span>
          {item.highlight && (
            <span className="px-3 py-1 rounded-full text-xs font-bold text-white"
              style={{ background: `linear-gradient(135deg, ${item.color} 0%, #00ffff 100%)` }}
            >
              {item.milestone}
            </span>
          )}
        </div>
      </div>
    </div>

    <p className="text-intel-blue-100/80 text-lg leading-relaxed">
      {item.description}
    </p>

    <div className="pt-4 border-t border-intel-blue-500/20">
      <h4 className="text-sm font-medium text-intel-neon-blue uppercase tracking-widest mb-4">
        Technical Specifications
      </h4>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <DetailSpec label="Cores" value={item.cores.toString()} color={item.color} />
        <DetailSpec label="Threads" value={item.threads.toString()} color={item.color} />
        <DetailSpec label="Process Node" value={item.process} color={item.color} />
        <DetailSpec label="Transistors" value={item.transistors} color={item.color} />
        <DetailSpec label="Frequency" value={item.frequency} color={item.color} />
        <DetailSpec label="Milestone" value={item.milestone} color={item.color} />
      </div>
    </div>

    <div className="pt-4 border-t border-intel-blue-500/20">
      <h4 className="text-sm font-medium text-intel-neon-blue uppercase tracking-widest mb-4">
        Historical Impact
      </h4>
      <p className="text-intel-blue-300/70 text-sm leading-relaxed">
        {getHistoricalImpact(item.year, item.processor)}
      </p>
    </div>
  </div>
);

const DetailSpec = ({ label, value, color }: { label: string; value: string; color: string }) => (
  <div className="flex items-center gap-3 p-3 rounded-xl glass">
    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }} />
    <div>
      <div className="text-xs text-intel-blue-300/60 uppercase tracking-wide">{label}</div>
      <div className="text-sm font-medium text-white" style={{ color }}>{value}</div>
    </div>
  </div>
);

const getHistoricalImpact = (year: string, processor: string): string => {
  const impacts: Record<string, string> = {
    '1971': 'The 4004 started the microprocessor revolution, enabling the first calculators and embedded systems.',
    '1978': 'The 8086 established the x86 architecture that powers virtually all modern PCs and servers today.',
    '1993': 'Pentium brought superscalar execution to consumers, making multimedia PCs practical.',
    '2000': 'Pentium 4 pushed clock speeds to GHz territory, defining the "megahertz myth" era.',
    '2006': 'Core 2 Duo ended the MHz wars, proving efficiency and multi-core mattered more than raw frequency.',
    '2008': 'Nehalem introduced integrated memory controller and Hyper-Threading, the foundation of modern Core i.',
    '2011': 'Sandy Bridge brought integrated graphics to every CPU, changing laptop and desktop design forever.',
    '2017': 'Coffee Lake broke the 4-core mainstream barrier, making 6-core CPUs standard for gamers.',
    '2020': 'Comet Lake pushed 14nm to its limits with 10 cores and 5.3 GHz, the peak of Skylake architecture.',
    '2021': 'Alder Lake revolutionized x86 with hybrid P-core/E-core architecture, DDR5, and PCIe 5.0.',
    '2022': 'Raptor Lake scaled hybrid to 24 cores, winning back gaming and productivity crowns.',
    '2023': 'Raptor Lake Refresh hit 6.0 GHz out of the box, the highest stock frequency ever.',
    '2024': 'Arrow Lake moves to TSMC 3nm, adds NPU for AI, and introduces new core microarchitectures.',
  };
  return impacts[year] || 'A pivotal milestone in Intel\'s processor evolution.';
};

// 3D Scene for Timeline Section
const TimelineScene = ({ 
  scrollProgress, 
  hoveredIndex 
}: { 
  scrollProgress: number; 
  hoveredIndex: number | null;
}) => {
  return (
    <Canvas
      camera={{ position: [0, 3, 15], fov: 30 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      shadows={{ type: THREE.PCFSoftShadowMap }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <color attach="background" args={['#030408']} />
      <fog attach="fog" args={['#030408', 10, 40]} />
      
      {/* Lighting */}
      <ambientLight color="#001a33" intensity={0.4} />
      <directionalLight
        position={[10, 20, 10]}
        color="#00d4ff"
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.1}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-bias={-0.0001}
      />
      <directionalLight
        position={[-10, 15, -10]}
        color="#00ffff"
        intensity={0.8}
      />
      <pointLight position={[0, 8, 0]} color="#00d4ff" intensity={1.5} distance={30} decay={2} />
      
      {/* Ground plane */}
      <mesh
        position={[0, -1, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        scale={60}
      >
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#030408"
          transparent
          opacity={0.1}
          depthWrite={false}
        />
      </mesh>
      
      {/* Timeline 3D Visualization */}
      <Timeline3D scrollProgress={scrollProgress} hoveredIndex={hoveredIndex} />
      
      {/* Camera Controls */}
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        autoRotate={false}
        minDistance={8}
        maxDistance={30}
        minPolarAngle={0.3}
        maxPolarAngle={Math.PI / 2 - 0.1}
        dampingFactor={0.05}
      />
      
      <PerspectiveCamera makeDefault position={[0, 3, 15]} fov={30} />
    </Canvas>
  );
};

// 3D Timeline Visualization
const Timeline3D = ({ 
  scrollProgress, 
  hoveredIndex 
}: { 
  scrollProgress: number; 
  hoveredIndex: number | null;
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  const nodesRef = useRef<THREE.Mesh[]>([]);
  const linesRef = useRef<THREE.Line[]>([]);

  useFrame((state, delta) => {
    timeRef.current += delta;
    
    if (groupRef.current) {
      // Subtle rotation based on scroll
      groupRef.current.rotation.y = scrollProgress * 0.15 + Math.sin(timeRef.current * 0.02) * 0.01;
      
      // Animate nodes
      nodesRef.current.forEach((node, i) => {
        if (node) {
          const isHovered = hoveredIndex === i;
          
          // Floating animation
          node.position.y = Math.sin(timeRef.current * 0.4 + i * 0.5) * 0.2;
          node.rotation.y += delta * 0.15;
          
          // Hover effect
          if (node.material && Array.isArray(node.material)) {
            node.material.forEach((mat: THREE.Material) => {
              if ('emissiveIntensity' in mat) {
                (mat as THREE.MeshPhysicalMaterial).emissiveIntensity = isHovered ? 0.8 : 0.3;
              }
            });
          } else if (node.material && 'emissiveIntensity' in node.material) {
            (node.material as THREE.MeshPhysicalMaterial).emissiveIntensity = isHovered ? 0.8 : 0.3;
          }
          
          // Scale pulse on hover
          if (isHovered) {
            const pulse = 1 + Math.sin(timeRef.current * 3) * 0.15;
            node.scale.setScalar(pulse);
          } else {
            node.scale.setScalar(1);
          }
        }
      });
      
      // Animate connection lines
      linesRef.current.forEach((line, i) => {
        if (line && line.material) {
          const dashOffset = (timeRef.current * 0.5) % 1;
          (line.material as THREE.LineDashedMaterial).dashOffset = dashOffset;
        }
      });
      
      // Update line distances for dashed lines
      linesRef.current.forEach((line) => {
        if (line && line.geometry) {
          line.geometry.computeBoundingSphere();
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Central Timeline Path */}
      <TimelinePath />
      
      {/* Processor Nodes */}
      {timelineData.map((item, i) => {
        const progress = i / (timelineData.length - 1);
        const x = (progress - 0.5) * 20;
        const z = Math.sin(progress * Math.PI * 2) * 3;
        const y = (i % 3 - 1) * 1.5;

        const nodeMaterial = new THREE.MeshPhysicalMaterial({
          color: item.color,
          roughness: 0.1,
          metalness: 0.2,
          transmission: 0.3,
          thickness: 0.5,
          ior: 1.5,
          clearcoat: 1,
          clearcoatRoughness: 0.05,
          envMapIntensity: 2,
          emissive: new THREE.Color(item.color),
          emissiveIntensity: 0.3,
        });

        const glowMaterial = new THREE.MeshBasicMaterial({
          color: item.color,
          transparent: true,
          opacity: 0.15,
          side: THREE.BackSide,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });

        return (
          <group key={item.year} position={[x, y, z]}>
            {/* Connection line to center path */}
            <TimelineConnection 
              start={[x, y, z]} 
              end={[x, 0, 0]} 
              color={item.color}
              ref={(el) => { if (el) linesRef.current[i] = el; }}
            />
            
            {/* Outer glow */}
            <mesh
              geometry={new THREE.SphereGeometry(0.6, 32, 32)}
              material={glowMaterial}
              scale={1.8}
            />
            
            {/* Main node */}
            <mesh
              ref={(el) => { if (el) nodesRef.current[i] = el; }}
              geometry={new THREE.IcosahedronGeometry(0.4, 1)}
              material={nodeMaterial}
              castShadow
              receiveShadow
              onPointerOver={() => {}}
              onPointerOut={() => {}}
            >
              <mesh
                geometry={new THREE.OctahedronGeometry(0.4, 0)}
                material={new THREE.MeshBasicMaterial({
                  color: item.color,
                  transparent: true,
                  opacity: 0.1,
                  wireframe: true,
                  blending: THREE.AdditiveBlending,
                })}
              />
            </mesh>
            
            {/* Inner core */}
            <mesh
              geometry={new THREE.TetrahedronGeometry(0.15, 0)}
              material={new THREE.MeshBasicMaterial({
                color: item.color,
                transparent: true,
                opacity: 0.9,
                blending: THREE.AdditiveBlending,
              })}
            />
            
            {/* Year Label */}
            <Html
              transform
              position={[0, -1.5, 0]}
              style={{ pointerEvents: 'none', width: '100px', textAlign: 'center' }}
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                className="text-xs font-mono font-medium px-2 py-1 rounded bg-intel-dark-900/80 backdrop-blur-sm border"
                style={{ borderColor: `${item.color}44`, color: item.color }}
              >
                {item.year}
              </motion.div>
            </Html>
          </group>
        );
      })}
      
      {/* Floating Particles */}
      <TimelineParticles />
    </group>
  );
};

// Timeline Path
const TimelinePath = () => {
  const points = timelineData.map((_, i) => {
    const progress = i / (timelineData.length - 1);
    const x = (progress - 0.5) * 20;
    const z = Math.sin(progress * Math.PI * 2) * 3;
    return new THREE.Vector3(x, 0, z);
  });

  const curve = new THREE.CatmullRomCurve3(points);
  const geometry = new THREE.TubeGeometry(curve, 200, 0.08, 8, false);
  
  const material = new THREE.MeshPhysicalMaterial({
    color: '#00d4ff',
    roughness: 0.1,
    metalness: 0.8,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    envMapIntensity: 2,
    emissive: new THREE.Color('#00d4ff'),
    emissiveIntensity: 0.4,
  });

  return (
    <mesh geometry={geometry} material={material}>
      <mesh
        geometry={new THREE.TubeGeometry(curve, 200, 0.12, 8, false)}
        material={new THREE.MeshBasicMaterial({
          color: '#00ffff',
          transparent: true,
          opacity: 0.1,
          side: THREE.BackSide,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })}
      />
    </mesh>
  );
};

// Timeline Connection Lines
const TimelineConnection = ({ 
  start, 
  end, 
  color 
}: { 
  start: [number, number, number]; 
  end: [number, number, number]; 
  color: string;
}) => {
  const points = [
    new THREE.Vector3(...start),
    new THREE.Vector3(...end),
  ];
  
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  geometry.computeBoundingSphere();
  
  const material = new THREE.LineDashedMaterial({
    color: color,
    linewidth: 2,
    dashSize: 0.3,
    gapSize: 0.15,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending,
  });

  return (
    <primitive object={new THREE.Line(geometry, material)} computeLineDistances />
  );
};

// Floating Particles
const TimelineParticles = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);

  useFrame((state, delta) => {
    timeRef.current += delta;
    
    if (pointsRef.current && pointsRef.current.geometry.attributes.position) {
      const positions = pointsRef.current.geometry.attributes.position.array;
      const count = positions.length / 3;
      
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += delta * 0.3;
        if (positions[i * 3 + 1] > 5) {
          positions[i * 3 + 1] = -3;
          positions[i * 3] = (Math.random() - 0.5) * 25;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  const geometry = new THREE.BufferGeometry();
  const count = 300;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 25;
    positions[i * 3 + 1] = Math.random() * 8 - 3;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    
    const colorChoice = Math.random();
    if (colorChoice < 0.4) {
      colors[i * 3] = 0;
      colors[i * 3 + 1] = 0.8 + Math.random() * 0.2;
      colors[i * 3 + 2] = 1;
    } else if (colorChoice < 0.7) {
      colors[i * 3] = 0.5 + Math.random() * 0.5;
      colors[i * 3 + 1] = 0;
      colors[i * 3 + 2] = 1;
    } else {
      colors[i * 3] = 1;
      colors[i * 3 + 1] = 0.3 + Math.random() * 0.4;
      colors[i * 3 + 2] = 0;
    }
    
    sizes[i] = Math.random() * 1.5 + 0.3;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  return (
    <points
      ref={pointsRef}
      geometry={geometry}
      material={new THREE.PointsMaterial({
        size: 0.05,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      })}
    />
  );
};

export default TimelineSection;