'use client';

import { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { cn } from '@/lib/utils';

interface FeaturesSectionProps {
  className?: string;
}

// Features data
const featuresData = [
  {
    id: 'ai-optimization',
    title: 'AI Performance Optimization',
    description: 'Intel Thread Director intelligently routes workloads to the right cores at the right time, maximizing performance for AI-enhanced applications and multitasking.',
    icon: 'brain',
    color: '#00d4ff',
    stats: ['NPU for AI workloads', 'Smart task scheduling', 'Adaptive performance'],
    highlight: true,
  },
  {
    id: 'energy-efficiency',
    title: 'Energy Efficiency',
    description: 'Advanced 7nm/Intel 4 process technology delivers exceptional performance per watt, reducing power consumption while maintaining peak performance.',
    icon: 'leaf',
    color: '#308eec',
    stats: ['Performance hybrid architecture', 'Dynamic power management', 'Eco-friendly computing'],
    highlight: false,
  },
  {
    id: 'hyperthreading',
    title: 'Intel Hyper-Threading',
    description: 'Each Performance-core handles two threads simultaneously, effectively doubling the processing capacity for heavily threaded workloads.',
    icon: 'cpu',
    color: '#a855f7',
    stats: ['2 threads per P-core', 'Up to 20 threads total', 'Enhanced multitasking'],
    highlight: false,
  },
  {
    id: 'turbo-boost',
    title: 'Turbo Boost Technology',
    description: 'Intel Turbo Boost Max Technology 3.0 identifies the fastest cores and directs critical workloads to them, reaching frequencies up to 5.4 GHz.',
    icon: 'bolt',
    color: '#ec4899',
    stats: ['Up to 5.4 GHz max turbo', 'Thermal Velocity Boost', 'Adaptive frequency scaling'],
    highlight: true,
  },
  {
    id: 'memory-support',
    title: 'DDR5 & DDR4 Support',
    description: 'Flexible memory controller supports both DDR5 (up to 5600 MT/s) and DDR4 (up to 3200 MT/s), giving you freedom to choose your platform.',
    icon: 'memory',
    color: '#f59e0b',
    stats: ['DDR5 up to 5600 MT/s', 'DDR4 up to 3200 MT/s', 'Dual-channel architecture'],
    highlight: false,
  },
  {
    id: 'connectivity',
    title: 'Next-Gen Connectivity',
    description: 'Integrated Wi-Fi 7, Bluetooth 5.4, Thunderbolt 4, and PCIe 5.0 provide the fastest wired and wireless connections available.',
    icon: 'wifi',
    color: '#10b981',
    stats: ['Wi-Fi 7 (802.11be)', 'Thunderbolt 4 (40 Gbps)', 'PCIe 5.0 & 4.0 lanes'],
    highlight: false,
  },
  {
    id: 'graphics',
    title: 'Integrated Graphics',
    description: 'Intel UHD Graphics 770 with Xe architecture supports 4K60, AV1 decode, Quick Sync Video, and up to 4 simultaneous displays.',
    icon: 'monitor',
    color: '#8b5cf6',
    stats: ['Xe architecture', 'AV1 hardware decode', '4x 4K60 displays', 'Quick Sync Video'],
    highlight: false,
  },
  {
    id: 'security',
    title: 'Hardware Security',
    description: 'Built-in security features including Intel SGX, TME, CET, and Intel vPro® Essentials protect your data and system integrity.',
    icon: 'shield',
    color: '#ef4444',
    stats: ['Intel SGX enclaves', 'Total Memory Encryption', 'Control-flow Enforcement', 'vPro® Essentials'],
    highlight: false,
  },
];

export const FeaturesSection = ({ className }: FeaturesSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { scrollY } = useScroll();
  const scrollProgress = useTransform(scrollY, [0, window.innerHeight * 2], [0, 1]) as unknown as number;
  const [hoveredFeature, setHoveredFeature] = useState<string | null>(null);
  const [expandedFeature, setExpandedFeature] = useState<string | null>(null);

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
        <FeaturesScene scrollProgress={scrollProgress} hoveredFeature={hoveredFeature} />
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
            Key Features
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 gradient-text text-balance">
            Advanced{' '}
            <span className="text-neon-cyan">Features</span>
          </h2>
          <p className="text-lg md:text-xl text-intel-blue-100/70 leading-relaxed font-light">
            Cutting-edge technologies that make Intel Core i5 the ultimate choice for creators, gamers, and professionals.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="w-full max-w-6xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuresData.map((feature, i) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                className={cn(
                  'relative glass rounded-2xl p-5 md:p-6 overflow-hidden transition-all duration-500',
                  'hover:glass-strong hover:scale-[1.02] hover:-translate-y-1',
                  hoveredFeature === feature.id ? 'ring-2 ring-intel-neon-blue/50 z-10' : '',
                  expandedFeature === feature.id ? 'fixed inset-0 z-50 m-auto max-w-2xl max-h-[80vh] overflow-y-auto' : ''
                )}
                onMouseEnter={() => setHoveredFeature(feature.id)}
                onMouseLeave={() => setHoveredFeature(null)}
                onClick={() => setExpandedFeature(expandedFeature === feature.id ? null : feature.id)}
                style={{
                  borderColor: hoveredFeature === feature.id ? feature.color : undefined,
                  boxShadow: hoveredFeature === feature.id ? `0 0 40px ${feature.color}44` : undefined,
                }}
              >
                {/* Highlight badge */}
                {feature.highlight && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.6 + i * 0.08 }}
                    className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: `linear-gradient(135deg, ${feature.color} 0%, ${feature.color}aa 100%)` }}
                  >
                    NEW
                  </motion.div>
                )}

                {/* Icon Container */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.08, type: 'spring', stiffness: 260, damping: 20 }}
                  className="w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ 
                    background: `linear-gradient(135deg, ${feature.color}22 0%, ${feature.color}11 100%)`,
                    border: `1px solid ${feature.color}44`,
                  }}
                >
                  <FeatureIcon name={feature.icon} size={32} color={feature.color} />
                </motion.div>

                {/* Content */}
                <div className="pr-8">
                  <h3 className="text-lg md:text-xl font-bold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-intel-blue-300/70 text-sm leading-relaxed mb-4">
                    {feature.description}
                  </p>
                  
                  {/* Stats */}
                  <div className="space-y-2">
                    {feature.stats.map((stat, j) => (
                      <motion.div
                        key={stat}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.7 + i * 0.08 + j * 0.05 }}
                        className="flex items-center gap-2 text-xs text-intel-blue-200/80"
                      >
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: feature.color }} />
                        <span>{stat}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Hover glow effect */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: hoveredFeature === feature.id ? 1 : 0, scale: hoveredFeature === feature.id ? 1 : 0.5 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 pointer-events-none rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at center, ${feature.color}22 0%, transparent 70%)`,
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Expanded Feature Detail */}
        <AnimatePresence>
          {expandedFeature && (
            <motion.div
              key={expandedFeature}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={() => setExpandedFeature(null)}
            >
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={(e) => e.stopPropagation()}
              />
              
              {/* Modal Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                className="relative glass-strong rounded-3xl p-8 md:p-10 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
                style={{ borderColor: featuresData.find(f => f.id === expandedFeature)?.color }}
              >
                <button
                  onClick={() => setExpandedFeature(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-xl glass hover:glass-strong flex items-center justify-center transition-all"
                >
                  <svg className="w-5 h-5 text-intel-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                
                <FeatureDetail 
                  feature={featuresData.find(f => f.id === expandedFeature)!}
                />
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
          <span className="text-xs font-medium tracking-widest uppercase">Hover & Click Features for Details</span>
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
}

// 3D Scene for Features Section
const FeaturesScene = ({ 
  scrollProgress, 
  hoveredFeature 
}: { 
  scrollProgress: number; 
  hoveredFeature: string | null;
}) => {
  return (
    <Canvas
      camera={{ position: [0, 2, 10], fov: 35 }}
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
        shadow-camera-far={30}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0001}
      />
      <directionalLight
        position={[-8, 10, -8]}
        color="#00ffff"
        intensity={0.8}
      />
      <pointLight position={[0, 5, 0]} color="#00d4ff" intensity={1.5} distance={20} decay={2} />
      
      {/* Ground plane */}
      <mesh
        position={[0, -1, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        scale={40}
      >
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#030408"
          transparent
          opacity={0.1}
          depthWrite={false}
        />
      </mesh>
      
      {/* Floating Feature Orbs */}
      <FeatureOrbs hoveredFeature={hoveredFeature} scrollProgress={scrollProgress} />
      
      {/* Camera Controls */}
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        autoRotate={false}
        minDistance={6}
        maxDistance={20}
        minPolarAngle={0.3}
        maxPolarAngle={Math.PI / 2 - 0.1}
        dampingFactor={0.05}
      />
      
      <PerspectiveCamera makeDefault position={[0, 2, 10]} fov={35} />
    </Canvas>
  );
};

// Floating Feature Orbs
const FeatureOrbs = ({ 
  hoveredFeature, 
  scrollProgress 
}: { 
  hoveredFeature: string | null;
  scrollProgress: number;
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  const orbsRef = useRef<THREE.Mesh[]>([]);

  const features = featuresData;

  useFrame((state, delta) => {
    timeRef.current += delta;
    
    if (groupRef.current) {
      groupRef.current.rotation.y = scrollProgress * 0.2 + Math.sin(timeRef.current * 0.03) * 0.02;
      
      orbsRef.current.forEach((orb, i) => {
        if (orb) {
          const feature = features[i];
          const isHovered = hoveredFeature === feature.id;
          
          // Floating animation
          orb.position.y = Math.sin(timeRef.current * 0.5 + i) * 0.3;
          orb.rotation.y += delta * 0.2;
          
          // Hover effect
          if (orb.material && Array.isArray(orb.material)) {
            orb.material.forEach((mat: THREE.Material) => {
              if ('emissiveIntensity' in mat) {
                (mat as THREE.MeshPhysicalMaterial).emissiveIntensity = isHovered ? 0.8 : 0.3;
              }
            });
          } else if (orb.material && 'emissiveIntensity' in orb.material) {
            (orb.material as THREE.MeshPhysicalMaterial).emissiveIntensity = isHovered ? 0.8 : 0.3;
          }
          
          // Scale pulse on hover
          if (isHovered) {
            const pulse = 1 + Math.sin(timeRef.current * 3) * 0.1;
            orb.scale.setScalar(pulse);
          } else {
            orb.scale.setScalar(1);
          }
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {features.map((feature, i) => {
        const angle = (i / features.length) * Math.PI * 2;
        const radius = 5;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = (i % 3 - 1) * 1.5;

        const orbMaterial = new THREE.MeshPhysicalMaterial({
          color: feature.color,
          roughness: 0.1,
          metalness: 0.2,
          transmission: 0.3,
          thickness: 0.5,
          ior: 1.5,
          clearcoat: 1,
          clearcoatRoughness: 0.05,
          envMapIntensity: 2,
          emissive: new THREE.Color(feature.color),
          emissiveIntensity: 0.3,
        });

        const glowMaterial = new THREE.MeshBasicMaterial({
          color: feature.color,
          transparent: true,
          opacity: 0.15,
          side: THREE.BackSide,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });

        return (
          <group key={feature.id} position={[x, y, z]}>
            {/* Outer glow */}
            <mesh
              geometry={new THREE.SphereGeometry(0.8, 32, 32)}
              material={glowMaterial}
              scale={1.5}
            />
            
            {/* Main orb */}
            <mesh
              ref={(el) => { if (el) orbsRef.current[i] = el; }}
              geometry={new THREE.SphereGeometry(0.5, 32, 32)}
              material={orbMaterial}
              castShadow
              receiveShadow
              onPointerOver={() => {}}
              onPointerOut={() => {}}
            >
              <mesh
                geometry={new THREE.IcosahedronGeometry(0.5, 1)}
                material={new THREE.MeshBasicMaterial({
                  color: feature.color,
                  transparent: true,
                  opacity: 0.1,
                  wireframe: true,
                  blending: THREE.AdditiveBlending,
                })}
              />
            </mesh>
            
            {/* Inner core */}
            <mesh
              geometry={new THREE.OctahedronGeometry(0.2, 0)}
              material={new THREE.MeshBasicMaterial({
                color: feature.color,
                transparent: true,
                opacity: 0.8,
                blending: THREE.AdditiveBlending,
              })}
            />
            
            {/* Label */}
            <Html
              transform
              position={[0, -1.2, 0]}
              style={{ pointerEvents: 'none', width: '160px', textAlign: 'center' }}
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                className="text-xs font-medium text-white/80 px-2 py-1 rounded bg-intel-dark-900/80 backdrop-blur-sm border"
                style={{ borderColor: `${feature.color}44`, color: feature.color }}
              >
                {feature.title}
              </motion.div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

// Feature Detail Modal Content
const FeatureDetail = ({ feature }: { feature: typeof featuresData[0] }) => (
  <div className="space-y-6">
    <div className="flex items-center gap-4">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${feature.color}22 0%, ${feature.color}11 100%)`, border: `1px solid ${feature.color}44` }}
      >
        <FeatureIcon name={feature.icon} size={40} color={feature.color} />
      </div>
      <div>
        <h3 className="text-2xl md:text-3xl font-bold gradient-text mb-1" 
          style={{ background: `linear-gradient(135deg, ${feature.color} 0%, #ffffff 100%)` }}
        >
          {feature.title}
        </h3>
        {feature.highlight && (
          <span className="px-3 py-1 rounded-full text-xs font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${feature.color} 0%, ${feature.color}aa 100%)` }}
          >
            NEW
          </span>
        )}
      </div>
    </div>

    <p className="text-intel-blue-100/80 text-lg leading-relaxed">
      {feature.description}
    </p>

    <div className="pt-4 border-t border-intel-blue-500/20">
      <h4 className="text-sm font-medium text-intel-neon-blue uppercase tracking-widest mb-4">
        Key Capabilities
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {feature.stats.map((stat, i) => (
          <motion.div
            key={stat}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
            className="flex items-center gap-3 p-3 rounded-xl glass"
          >
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: feature.color }} />
            <span className="text-intel-blue-100/90 text-sm">{stat}</span>
          </motion.div>
        ))}
      </div>
    </div>

    <div className="pt-4 border-t border-intel-blue-500/20">
      <button className="w-full px-6 py-3 rounded-xl font-medium text-white transition-all"
        style={{ 
          background: `linear-gradient(135deg, ${feature.color} 0%, ${feature.color}aa 100%)`,
          boxShadow: `0 0 30px ${feature.color}44`,
        }}
      >
        Learn More →
      </button>
    </div>
  </div>
);

// Feature Icons
const FeatureIcon = ({ name, size, color }: { name: string; size: number; color: string }) => {
  const icons: Record<string, React.ReactNode> = {
    brain: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z" />
        <path d="M9 17h6" />
        <path d="M9 13h6" />
        <path d="M9 9h6" />
      </svg>
    ),
    leaf: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 6.1 17 10.3 17 10.3a1 1 0 0 1 0 1.4c0 2.5-4.3 4.5-8.3 4.5-2.5 0-4.8-1.2-6.2-3.1a1 1 0 0 1 1.4-1.4c1.9 2.6 4.4 3.1 6.8 3.1 2.5 0 4.8-1.2 6.2-3.1a1 1 0 0 1 1.4 1.4c-1.9 2.6-4.4 3.1-6.8 3.1z" />
        <path d="M12 22v-4" />
      </svg>
    ),
    cpu: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 15h6M9 12h6M9 9h6" strokeWidth="1" opacity="0.5" />
        <path d="M4 9h2M18 9h2M4 15h2M18 15h2" />
      </svg>
    ),
    bolt: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    memory: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="18" rx="2" />
        <path d="M6 7h12M6 11h12M6 15h8" />
      </svg>
    ),
    wifi: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 13a10 10 0 0 1 14 0" />
        <path d="M8.5 16.5a5 5 0 0 1 7 0" />
        <path d="M12 20h.01" />
        <path d="M12 10a2 2 0 0 1 2 2v4" />
      </svg>
    ),
    monitor: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <rect x="6" y="17" width="4" height="4" rx="1" />
        <rect x="14" y="17" width="4" height="4" rx="1" />
      </svg>
    ),
    shield: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  };
  return icons[name] || icons.brain;
};

export default FeaturesSection;
