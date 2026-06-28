'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform, MotionValue } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { cn } from '@/lib/utils';

interface PerformanceSectionProps {
  className?: string;
}

// Performance data
const performanceData = [
  {
    title: 'Up to 14 Cores',
    subtitle: 'Hybrid Architecture',
    description: '6 Performance-cores + 8 Efficient-cores for optimal workload distribution',
    icon: 'cpu',
    stats: ['6 P-Cores', '8 E-Cores', '20 Threads'],
    color: '#00d4ff',
    bgColor: 'rgba(0, 212, 255, 0.1)',
  },
  {
    title: 'Turbo Boost Technology',
    subtitle: 'Up to 5.4 GHz',
    description: 'Intel Thermal Velocity Boost dynamically increases frequency for peak performance',
    icon: 'bolt',
    stats: ['5.4 GHz Max', 'TVB 3.0', 'Adaptive Boost'],
    color: '#00ffff',
    bgColor: 'rgba(0, 255, 255, 0.1)',
  },
  {
    title: 'High-Speed Multitasking',
    subtitle: 'Intel Thread Director',
    description: 'AI-enhanced scheduler optimizes thread placement for maximum efficiency',
    icon: 'layers',
    stats: ['Smart Scheduling', 'OS Integration', 'Real-time Optimization'],
    color: '#a855f7',
    bgColor: 'rgba(168, 85, 247, 0.1)',
  },
];

// 3D Card Component
const PerformanceCard3D = ({ 
  data, 
  index, 
  isInView,
  scrollProgress 
}: { 
  data: typeof performanceData[0];
  index: number;
  isInView: boolean;
  scrollProgress: number;
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const cardRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);

  const cardMaterial = useRef(
    new THREE.MeshPhysicalMaterial({
      color: 0x0a1628,
      roughness: 0.2,
      metalness: 0.1,
      transmission: 0.1,
      thickness: 0.5,
      ior: 1.5,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1,
      side: THREE.DoubleSide,
    })
  ).current;

  const glowMaterial = useRef(
    new THREE.MeshBasicMaterial({
      color: data.color,
      transparent: true,
      opacity: 0,
      side: THREE.BackSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  ).current;

  const edgeMaterial = useRef(
    new THREE.MeshBasicMaterial({
      color: data.color,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
    })
  ).current;

  // Create rounded box geometry using BoxGeometry with beveled edges
  const cardGeometry = useRef(
    new THREE.BoxGeometry(3, 4, 0.2, 8, 8, 8)
  ).current;

  const glowGeometry = useRef(
    new THREE.BoxGeometry(3.2, 4.2, 0.3, 8, 8, 8)
  ).current;

  useFrame((state, delta) => {
    timeRef.current += delta;
    
    if (groupRef.current) {
      // Floating animation
      const floatOffset = Math.sin(timeRef.current * 0.5 + index) * 0.1;
      groupRef.current.position.y = floatOffset;
      
      // Subtle rotation based on scroll
      groupRef.current.rotation.y = scrollProgress * 0.1 + Math.sin(timeRef.current * 0.2) * 0.02;
      groupRef.current.rotation.x = Math.sin(timeRef.current * 0.3) * 0.02;
      
      // Glow pulse when in view
      if (glowRef.current && isInView) {
        const pulse = 0.15 + Math.sin(timeRef.current * 2) * 0.1;
        (glowRef.current.material as THREE.MeshBasicMaterial).opacity = pulse;
        glowRef.current.scale.setScalar(1.05 + pulse * 0.5);
      } else if (glowRef.current) {
        (glowRef.current.material as THREE.MeshBasicMaterial).opacity = 0;
      }
      
      // Edge glow animation
      if (cardRef.current) {
        const edgeOpacity = 0.3 + (isInView ? Math.sin(timeRef.current * 3) * 0.2 : 0);
        (edgeMaterial as THREE.MeshBasicMaterial).opacity = edgeOpacity;
      }
    }
  });

  return (
    <group ref={groupRef} position={[index * 4 - 4, 0, 0]}>
      {/* Glow aura */}
      <mesh
        ref={glowRef}
        geometry={glowGeometry}
        material={glowMaterial}
      />
      
      {/* Main card */}
      <mesh
        ref={cardRef}
        geometry={cardGeometry}
        material={cardMaterial}
        castShadow
        receiveShadow
      >
        {/* Edges */}
        <mesh
          geometry={new THREE.EdgesGeometry(cardGeometry)}
          material={edgeMaterial}
        />
      </mesh>
      
      {/* HTML Content Overlay */}
      <Html
        transform
        position={[0, 0, 0.2]}
        style={{
          width: '300px',
          height: '400px',
          pointerEvents: 'none',
        }}
      >
        <PerformanceCardContent data={data} isInView={isInView} />
      </Html>
    </group>
  );
};

const PerformanceCardContent = ({ data, isInView }: { data: typeof performanceData[0]; isInView: boolean }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.2 }}
    className="h-full p-6 flex flex-col"
    style={{
      background: 'linear-gradient(145deg, rgba(10, 22, 40, 0.9) 0%, rgba(5, 15, 30, 0.95) 100%)',
      border: `1px solid ${data.color}33`,
      borderRadius: '16px',
      backdropFilter: 'blur(20px)',
      boxShadow: `0 20px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 0 40px ${data.color}22`,
    }}
  >
    {/* Icon */}
    <motion.div
      initial={{ scale: 0, rotate: -90 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 0.5, delay: 0.3, type: 'spring', stiffness: 200 }}
      className="w-16 h-16 mb-6 flex items-center justify-center"
      style={{
        background: data.bgColor,
        borderRadius: '16px',
        border: `1px solid ${data.color}44`,
        boxShadow: `0 0 30px ${data.color}44`,
      }}
    >
      <IconComponent name={data.icon} color={data.color} size={32} />
    </motion.div>

    {/* Title */}
    <motion.h3
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="text-2xl font-bold mb-2 gradient-text"
      style={{ background: `linear-gradient(135deg, ${data.color} 0%, #ffffff 100%)` }}
    >
      {data.title}
    </motion.h3>

    {/* Subtitle */}
    <motion.p
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="text-intel-blue-300/80 mb-4"
      style={{ color: data.color }}
    >
      {data.subtitle}
    </motion.p>

    {/* Description */}
    <motion.p
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.6 }}
      className="text-intel-blue-100/60 text-base leading-relaxed mb-6 flex-1"
    >
      {data.description}
    </motion.p>

    {/* Stats */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.7 }}
      className="flex flex-wrap gap-2"
    >
      {data.stats.map((stat, i) => (
        <motion.span
          key={stat}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.8 + i * 0.1, type: 'spring' }}
          className="px-3 py-1 text-xs font-medium rounded-full"
          style={{
            background: data.bgColor,
            border: `1px solid ${data.color}44`,
            color: data.color,
          }}
        >
          {stat}
        </motion.span>
      ))}
    </motion.div>
  </motion.div>
);

// Icon Components
const IconComponent = ({ name, color, size }: { name: string; color: string; size: number }) => {
  const icons: Record<string, React.ReactNode> = {
    cpu: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 1h6v6H9z" />
        <path d="M15 15h6v6h-6z" />
        <path d="M3 9h6v6H3z" />
        <path d="M9 15h6v6H9z" />
      </svg>
    ),
    bolt: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    layers: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  };
  
  return icons[name] || icons.cpu;
};

// 3D Scene for Performance Section
const PerformanceScene = ({ scrollProgress }: { scrollProgress: number }) => {
  return (
    <Canvas
      camera={{ position: [0, 1, 8], fov: 35 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      shadows={{ type: THREE.PCFSoftShadowMap }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <color attach="background" args={['#030408']} />
      <fog attach="fog" args={['#030408', 5, 20]} />
      
      {/* Lighting */}
      <ambientLight color="#001a33" intensity={0.6} />
      <directionalLight
        position={[5, 10, 5]}
        color="#00d4ff"
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.1}
        shadow-camera-far={20}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-bias={-0.0001}
      />
      <directionalLight
        position={[-5, 5, -5]}
        color="#00ffff"
        intensity={1}
      />
      <pointLight position={[0, 3, 0]} color="#00d4ff" intensity={1} distance={15} decay={2} />
      
      {/* Ground plane for shadows */}
      <mesh
        position={[0, -2, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        scale={30}
      >
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#030408"
          transparent
          opacity={0.2}
          depthWrite={false}
        />
      </mesh>
      
      {/* Performance Cards */}
      {performanceData.map((data, index) => (
        <PerformanceCard3D
          key={data.title}
          data={data}
          index={index}
          isInView={true}
          scrollProgress={scrollProgress}
        />
      ))}
      
      {/* Camera Controls */}
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        enableRotate={true}
        autoRotate={false}
        minDistance={6}
        maxDistance={15}
        minPolarAngle={0.4}
        maxPolarAngle={Math.PI / 2 - 0.1}
        dampingFactor={0.05}
      />
      
      <PerspectiveCamera makeDefault position={[0, 1, 8]} fov={35} />
    </Canvas>
  );
};

export const PerformanceSection = ({ className }: PerformanceSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { scrollY } = useScroll();
  const scrollProgress = useTransform(scrollY, [0, window.innerHeight * 3], [0, 1]) as unknown as number;

  return (
    <section
      ref={sectionRef}
      className={cn(
        'relative min-h-screen flex items-center justify-center overflow-hidden',
        'bg-intel-dark-900',
        className
      )}
      style={{ height: '400vh' }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern" />
      <div className="absolute inset-0 radial-glow" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-intel-blue-900/10 to-transparent" />
      
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <PerformanceScene scrollProgress={scrollProgress} />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 md:px-12 lg:px-20 h-screen">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-center mb-16 max-w-3xl"
        >
          <span className="text-intel-neon-blue text-sm font-medium tracking-widest uppercase mb-4 block">
            Performance
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 gradient-text text-balance">
            Unmatched{' '}
            <span className="text-neon-cyan">Performance</span>
          </h2>
          <p className="text-lg md:text-xl text-intel-blue-100/70 leading-relaxed font-light">
            Revolutionary hybrid architecture delivers exceptional single-thread and multi-thread performance 
            for gaming, content creation, and heavy multitasking.
          </p>
        </motion.div>

        {/* Scroll Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5, ease: 'easeOut' }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-intel-blue-300/60"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll to Explore Cards</span>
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

export default PerformanceSection;