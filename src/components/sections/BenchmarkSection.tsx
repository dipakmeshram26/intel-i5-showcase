'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls, PerspectiveCamera, Text } from '@react-three/drei';
import * as THREE from 'three';
import { cn } from '@/lib/utils';

interface BenchmarkSectionProps {
  className?: string;
}

// Benchmark data
const benchmarkData = {
  singleCore: {
    title: 'Single-Core Performance',
    subtitle: 'Geekbench 6 / Cinebench R23',
    unit: 'Score',
    higher: true,
    data: [
      { label: 'i5-12400', value: 1850, color: '#6bb3f2' },
      { label: 'i5-13600K', value: 2150, color: '#3b8e08eec' },
      { label: 'i5-14600K', value: 2350, color: '#0071e3' },
      { label: 'i5-14600K (OC)', value: 2580, color: '#00d4ff' },
    ],
  },
  multiCore: {
    title: 'Multi-Core Performance',
    subtitle: 'Geekbench 6 / Cinebench R23',
    unit: 'Score',
    higher: true,
    data: [
      { label: 'i5-12400', value: 9200, color: '#6bb3f2' },
      { label: 'i5-13600K', value: 15800, color: '#308eec' },
      { label: 'i5-14600K', value: 18200, color: '#0071e3' },
      { label: 'i5-14600K (OC)', value: 21500, color: '#00d4ff' },
    ],
  },
  gaming: {
    title: 'Gaming Performance (1080p)',
    subtitle: 'Average FPS across 10 titles',
    unit: 'FPS',
    higher: true,
    data: [
      { label: 'i5-12400', value: 142, color: '#6bb3f2' },
      { label: 'i5-13600K', value: 168, color: '#308eec' },
      { label: 'i5-14600K', value: 185, color: '#0071e3' },
      { label: 'i5-14600K (OC)', value: 203, color: '#00d4ff' },
    ],
  },
  efficiency: {
    title: 'Performance per Watt',
    subtitle: 'Cinebench R23 Multi / Package Power',
    unit: 'Score/W',
    higher: true,
    data: [
      { label: 'i5-12400', value: 48.5, color: '#6bb3f2' },
      { label: 'i5-13600K', value: 52.3, color: '#308eec' },
      { label: 'i5-14600K', value: 56.8, color: '#0071e3' },
      { label: 'i5-14600K (OC)', value: 54.2, color: '#00d4ff' },
    ],
  },
};

const chartCategories = ['singleCore', 'multiCore', 'gaming', 'efficiency'] as const;

export const BenchmarkSection = ({ className }: BenchmarkSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { scrollY } = useScroll();
  const scrollProgress = useTransform(scrollY, [0, window.innerHeight * 3], [0, 1]) as unknown as number;
  const [activeChart, setActiveChart] = useState<typeof chartCategories[number]>('singleCore');
  const [animatedValues, setAnimatedValues] = useState<Record<string, number>>({});

  // Animate values when chart changes
  useEffect(() => {
    const data = benchmarkData[activeChart].data;
    const targetValues: Record<string, number> = {};
    data.forEach((d, i) => {
      targetValues[d.label] = d.value;
    });
    
    // Animate each value
    data.forEach((d, i) => {
      const startValue = 0;
      const endValue = d.value;
      const duration = 1000;
      const startTime = Date.now() + i * 150;
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        if (elapsed < 0) {
          requestAnimationFrame(animate);
          return;
        }
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        const currentValue = startValue + (endValue - startValue) * eased;
        setAnimatedValues(prev => ({ ...prev, [d.label]: currentValue }));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    });
  }, [activeChart]);

  return (
    <section
      ref={sectionRef}
      className={cn(
        'relative min-h-screen flex items-center justify-center overflow-hidden',
        'bg-intel-dark-900',
        className
      )}
      style={{ height: '300vh' }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern" />
      <div className="absolute inset-0 radial-glow" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-intel-blue-900/10 to-transparent" />
      
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <BenchmarkScene scrollProgress={scrollProgress} activeChart={activeChart} />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 md:px-12 lg:px-20 h-screen">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-center mb-12 max-w-3xl"
        >
          <span className="text-intel-neon-blue text-sm font-medium tracking-widest uppercase mb-4 block">
            Benchmarks
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 gradient-text text-balance">
            Dominating{' '}
            <span className="text-neon-cyan">Benchmarks</span>
          </h2>
          <p className="text-lg md:text-xl text-intel-blue-100/70 leading-relaxed font-light">
            See how the latest Intel Core i5 outperforms previous generations across every metric.
          </p>
        </motion.div>

        {/* Chart Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="mb-12 flex flex-wrap justify-center gap-2 md:gap-4"
        >
          {chartCategories.map((category, i) => {
            const config = benchmarkData[category];
            return (
              <motion.button
                key={category}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                onClick={() => setActiveChart(category)}
                className={cn(
                  'px-5 md:px-6 py-3 rounded-xl font-medium text-sm md:text-base transition-all duration-300',
                  'flex items-center gap-2',
                  activeChart === category
                    ? 'bg-gradient-to-r from-intel-blue-500 to-intel-neon-blue text-white shadow-neon-blue'
                    : 'glass hover:glass-strong text-intel-blue-100/80 border border-intel-blue-500/20'
                )}
                style={{ 
                  boxShadow: activeChart === category ? '0 0 30px rgba(0, 212, 255, 0.4)' : undefined 
                }}
              >
                <span className="hidden sm:inline">{config.title}</span>
                <span className="sm:hidden">{config.title.split(' ')[0]}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Chart Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
          className="w-full max-w-4xl glass-strong rounded-2xl p-6 md:p-8"
        >
          <BenchmarkChart 
            data={benchmarkData[activeChart]} 
            animatedValues={animatedValues}
            activeChart={activeChart}
          />
        </motion.div>

        {/* Key Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl"
        >
          {benchmarkData[activeChart].data.map((d, i) => (
            <motion.div
              key={d.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.9 + i * 0.1 }}
              className="glass rounded-xl p-4 md:p-6 text-center"
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-1" 
                style={{ background: `linear-gradient(135deg, ${d.color} 0%, #ffffff 100%)` }}
              >
                {animatedValues[d.label] ? Math.round(animatedValues[d.label]).toLocaleString() : '0'}
              </div>
              <div className="text-xs text-intel-blue-300/60 uppercase tracking-wide mb-2">
                {benchmarkData[activeChart].unit}
              </div>
              <div className="text-sm font-medium text-intel-blue-100/80">
                {d.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5, ease: 'easeOut' }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-intel-blue-300/60"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll for 3D Visualization</span>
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

// 3D Scene for Benchmark Section
const BenchmarkScene = ({ 
  scrollProgress, 
  activeChart 
}: { 
  scrollProgress: number; 
  activeChart: typeof chartCategories[number];
}) => {
  return (
    <Canvas
      camera={{ position: [0, 3, 12], fov: 30 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      shadows={{ type: THREE.PCFSoftShadowMap }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <color attach="background" args={['#030408']} />
      <fog attach="fog" args={['#030408', 8, 30]} />
      
      {/* Lighting */}
      <ambientLight color="#001a33" intensity={0.4} />
      <directionalLight
        position={[8, 15, 8]}
        color="#00d4ff"
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.1}
        shadow-camera-far={40}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
        shadow-bias={-0.0001}
      />
      <directionalLight
        position={[-8, 10, -8]}
        color="#00ffff"
        intensity={0.8}
      />
      <pointLight position={[0, 8, 0]} color="#00d4ff" intensity={2} distance={30} decay={2} />
      
      {/* Ground plane */}
      <mesh
        position={[0, -1, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        scale={50}
      >
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#030408"
          transparent
          opacity={0.1}
          depthWrite={false}
        />
      </mesh>
      
      {/* 3D Bar Chart */}
      <Benchmark3DChart 
        activeChart={activeChart} 
        scrollProgress={scrollProgress} 
      />
      
      {/* Camera Controls */}
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        autoRotate={false}
        minDistance={8}
        maxDistance={25}
        minPolarAngle={0.3}
        maxPolarAngle={Math.PI / 2 - 0.1}
        dampingFactor={0.05}
      />
      
      <PerspectiveCamera makeDefault position={[0, 3, 12]} fov={30} />
    </Canvas>
  );
};

// 3D Bar Chart Component
const Benchmark3DChart = ({ 
  activeChart, 
  scrollProgress 
}: { 
  activeChart: typeof chartCategories[number];
  scrollProgress: number;
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  const barsRef = useRef<THREE.Mesh[]>([]);

  const data = benchmarkData[activeChart].data;

  useFrame((state, delta) => {
    timeRef.current += delta;
    
    if (groupRef.current) {
      // Rotate slowly
      groupRef.current.rotation.y = scrollProgress * 0.5 + Math.sin(timeRef.current * 0.1) * 0.05;
      groupRef.current.rotation.x = Math.sin(timeRef.current * 0.05) * 0.03;
      
      // Animate bars
      barsRef.current.forEach((bar, i) => {
        if (bar && bar.userData.targetHeight) {
          const targetHeight = bar.userData.targetHeight;
          const currentScale = bar.scale.y;
          bar.scale.y += (targetHeight - currentScale) * 0.05;
          
          // Pulse glow on active bar
          if (bar.userData.isActive) {
            const pulse = 1 + Math.sin(timeRef.current * 3) * 0.1;
            bar.scale.x = pulse;
            bar.scale.z = pulse;
          }
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {data.map((d, i) => {
        const angle = (i / data.length) * Math.PI * 2 - Math.PI / 2;
        const radius = 3.5;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        // Normalize height (max value = 5 units)
        const maxValue = Math.max(...data.map(d => d.value));
        const height = (d.value / maxValue) * 5;
        
        const barMaterial = new THREE.MeshPhysicalMaterial({
          color: d.color,
          roughness: 0.1,
          metalness: 0.2,
          transmission: 0.2,
          thickness: 0.5,
          ior: 1.5,
          clearcoat: 1,
          clearcoatRoughness: 0.05,
          envMapIntensity: 2,
          emissive: new THREE.Color(d.color),
          emissiveIntensity: 0.2,
        });

        const glowMaterial = new THREE.MeshBasicMaterial({
          color: d.color,
          transparent: true,
          opacity: 0.15,
          side: THREE.BackSide,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });

        return (
          <group key={d.label} position={[x, 0, z]} rotation={[0, -angle, 0]}>
            {/* Glow aura */}
            <mesh
              geometry={new THREE.BoxGeometry(1.2, height + 0.5, 1.2)}
              material={glowMaterial}
              scale={[1, 0, 1]}
            >
              <mesh
                geometry={new THREE.BoxGeometry(1.2, height + 0.5, 1.2)}
                material={glowMaterial}
              />
            </mesh>
            
            {/* Main bar */}
            <mesh
              ref={(el) => { if (el) barsRef.current[i] = el; }}
              geometry={new THREE.BoxGeometry(1, height, 1, 4, Math.max(4, Math.floor(height * 2)), 4)}
              material={barMaterial}
              position={[0, height / 2, 0]}
              castShadow
              receiveShadow
              userData={{ targetHeight: 1, isActive: false }}
              onPointerOver={(e) => { if (e.object) e.object.userData.isActive = true; }}
              onPointerOut={(e) => { if (e.object) e.object.userData.isActive = false; }}
            >
              <mesh
                geometry={new THREE.EdgesGeometry(new THREE.BoxGeometry(1, height, 1, 4, Math.max(4, Math.floor(height * 2)), 4))}
                material={new THREE.MeshBasicMaterial({
                  color: '#00ffff',
                  transparent: true,
                  opacity: 0.3,
                  blending: THREE.AdditiveBlending,
                })}
              />
            </mesh>
            
            {/* Label */}
            <Html
              transform
              position={[0, height + 0.8, 0]}
              style={{ pointerEvents: 'none', width: '140px', textAlign: 'center' }}
            >
              <div className="text-center">
                <div className="text-xs font-bold text-white" style={{ color: d.color }}>
                  {d.label}
                </div>
                <div className="text-[10px] text-intel-blue-300/60 font-mono">
                  {d.value.toLocaleString()} {benchmarkData[activeChart].unit}
                </div>
              </div>
            </Html>
          </group>
        );
      })}
      
      {/* Center label */}
      <Html
        transform
        position={[0, -2, 0]}
        style={{ pointerEvents: 'none', width: '200px', textAlign: 'center' }}
      >
        <div className="text-center">
          <div className="text-sm font-medium text-intel-neon-blue uppercase tracking-widest mb-1">
            {benchmarkData[activeChart].title}
          </div>
          <div className="text-xs text-intel-blue-300/50">
            {benchmarkData[activeChart].subtitle}
          </div>
        </div>
      </Html>
    </group>
  );
};

// 2D Chart Component
const BenchmarkChart = ({ 
  data, 
  animatedValues,
  activeChart 
}: { 
  data: typeof benchmarkData.singleCore;
  animatedValues: Record<string, number>;
  activeChart: typeof chartCategories[number];
}) => {
  const maxValue = Math.max(...data.data.map(d => d.value));
  const chartHeight = 280;

  return (
    <div className="relative">
      {/* Chart Title */}
      <div className="mb-6 text-center">
        <h3 className="text-xl md:text-2xl font-bold gradient-text mb-1" 
          style={{ background: 'linear-gradient(135deg, #00d4ff 0%, #ffffff 100%)' }}
        >
          {data.title}
        </h3>
        <p className="text-sm text-intel-blue-300/60">{data.subtitle}</p>
      </div>

      {/* Chart Area */}
      <div className="relative h-[280px] md:h-[320px] flex items-end justify-center gap-4 md:gap-6 px-4">
        {data.data.map((d, i) => {
          const value = animatedValues[d.label] || 0;
          const heightPercent = (value / maxValue) * 100;
          
          return (
            <motion.div
              key={d.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="flex-1 flex flex-col items-center relative"
            >
              {/* Bar */}
              <div className="relative w-full max-w-24 flex items-end justify-center">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${heightPercent}%` }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: 'easeOut' }}
                  className="relative w-16 md:w-20 rounded-t-xl overflow-hidden"
                  style={{
                    background: `linear-gradient(180deg, ${d.color} 0%, ${d.color}aa 50%, ${d.color}66 100%)`,
                    boxShadow: `0 0 30px ${d.color}66, inset 0 1px 0 rgba(255,255,255,0.2)`,
                    minHeight: '4px',
                  }}
                >
                  {/* Glow top */}
                  <div className="absolute top-0 left-0 right-0 h-2" 
                    style={{ 
                      background: `linear-gradient(90deg, transparent, ${d.color}88, transparent)`,
                      boxShadow: `0 0 20px ${d.color}88`,
                    }}
                  />
                </motion.div>
                
                {/* Value label on top */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.8 + i * 0.1 }}
                  className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap"
                >
                  <div className="px-2 py-1 rounded-lg text-xs font-bold text-white" 
                    style={{ background: `rgba(${parseInt(d.color.slice(1,3),16)}, ${parseInt(d.color.slice(3,5),16)}, ${parseInt(d.color.slice(5,7),16)}, 0.9)` }}
                  >
                    {Math.round(value).toLocaleString()}
                  </div>
                </motion.div>
              </div>

              {/* Label */}
              <div className="mt-4 text-center">
                <div className="text-sm font-medium text-white">{d.label}</div>
                <div className="text-xs text-intel-blue-300/50">{data.unit}</div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Y-axis labels */}
      <div className="absolute left-0 top-0 bottom-12 w-12 flex flex-col justify-between items-end pr-2 pointer-events-none">
        {[1, 0.75, 0.5, 0.25, 0].map((ratio, i) => (
          <div key={i} className="text-[10px] text-intel-blue-300/40 font-mono w-full text-right">
            {Math.round(maxValue * ratio).toLocaleString()}
          </div>
        ))}
      </div>

      {/* X-axis line */}
      <div className="absolute bottom-12 left-12 right-4 h-px" 
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.3), transparent)' }}
      />
    </div>
  );
};

export default BenchmarkSection;