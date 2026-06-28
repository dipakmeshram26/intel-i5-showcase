'use client';

import { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { cn } from '@/lib/utils';

interface ArchitectureSectionProps {
  className?: string;
}

// Architecture components data
const architectureComponents = [
  {
    id: 'ihs',
    name: 'Integrated Heat Spreader (IHS)',
    description: 'Nickel-plated copper lid that protects the silicon die and transfers heat to the cooler',
    position: [0, 1.8, 0],
    explodedPosition: [0, 3.5, 0],
    color: '#1a2a3a',
    size: [3.2, 0.35, 3.2],
    details: ['Nickel-plated copper', 'Thermal interface material', 'Protects silicon die', 'Heat distribution'],
  },
  {
    id: 'die',
    name: 'Silicon Die',
    description: 'The actual processor core containing billions of transistors on 7nm/10nm process',
    position: [0, 0.1, 0],
    explodedPosition: [0, 1.5, -1.5],
    color: '#001a33',
    size: [1.7, 0.15, 1.7],
    details: ['x86 hybrid architecture', 'P-Cores + E-Cores', 'Integrated graphics', 'NPU for AI workloads'],
  },
  {
    id: 'pcb',
    name: 'PCB Substrate',
    description: 'Multi-layer fiberglass board with gold contact pads (LGA1700 socket)',
    position: [0, -0.2, 0],
    explodedPosition: [-2, 0, 0],
    color: '#0a1628',
    size: [3.9, 0.2, 3.9],
    details: ['10+ layer PCB', '1700 gold contacts', 'Power delivery network', 'Signal integrity optimized'],
  },
  {
    id: 'capacitors',
    name: 'SMD Capacitors',
    description: 'Decoupling capacitors for stable power delivery to the processor',
    position: [1.5, 0.15, 1.5],
    explodedPosition: [3, 1, 2],
    color: '#0d1b2a',
    size: [0.12, 0.3, 0.12],
    count: 8,
    details: ['MLCC capacitors', 'Low ESR design', 'High frequency filtering', 'Thermal stability'],
  },
  {
    id: 'resistors',
    name: 'SMD Resistors',
    description: 'Precision resistors for voltage regulation and signal conditioning',
    position: [-1.5, 0.15, -1.5],
    explodedPosition: [-3, 1, -2],
    color: '#1a1a2e',
    size: [0.15, 0.04, 0.08],
    count: 12,
    details: ['0402/0603 packages', '1% tolerance', 'Temperature stable', 'Power management'],
  },
];

export const ArchitectureSection = ({ className }: ArchitectureSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { scrollY } = useScroll();
  const scrollProgress = useTransform(scrollY, [0, window.innerHeight * 2], [0, 1]) as unknown as number;
  const explodeProgress = useTransform(scrollY, [0, window.innerHeight], [0, 1]) as unknown as number;
  const [hoveredComponent, setHoveredComponent] = useState<string | null>(null);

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
        <ArchitectureScene 
          explodeProgress={explodeProgress} 
          hoveredComponent={hoveredComponent}
        />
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
            Architecture
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 gradient-text text-balance">
            Revolutionary{' '}
            <span className="text-neon-cyan">Architecture</span>
          </h2>
          <p className="text-lg md:text-xl text-intel-blue-100/70 leading-relaxed font-light">
            Explore the innovative hybrid architecture combining Performance-cores and Efficient-cores 
            with advanced packaging technology.
          </p>
        </motion.div>

        {/* Component Info Panel */}
        <AnimatePresence mode="wait">
          {hoveredComponent && (
            <motion.div
              key={hoveredComponent}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="absolute bottom-24 left-1/2 -translate-x-1/2 w-full max-w-2xl glass-strong rounded-2xl p-6 md:p-8 z-20"
            >
              <ComponentInfoPanel 
                component={architectureComponents.find(c => c.id === hoveredComponent)!}
                onClose={() => setHoveredComponent(null)}
              />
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
          <span className="text-xs font-medium tracking-widest uppercase">Scroll to Explode View</span>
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

// 3D Scene for Architecture Section
const ArchitectureScene = ({ 
  explodeProgress, 
  hoveredComponent,
 
}: { 
  explodeProgress: number; 
  hoveredComponent: string | null;
}) => {
  return (
    <Canvas
      camera={{ position: [0, 2, 8], fov: 35 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      shadows={{ type: THREE.PCFSoftShadowMap }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <color attach="background" args={['#030408']} />
      <fog attach="fog" args={['#030408', 5, 25]} />
      
      {/* Lighting */}
      <ambientLight color="#001a33" intensity={0.5} />
      <directionalLight
        position={[5, 10, 5]}
        color="#00d4ff"
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.1}
        shadow-camera-far={30}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0001}
      />
      <directionalLight
        position={[-5, 5, -5]}
        color="#00ffff"
        intensity={1}
      />
      <pointLight position={[0, 5, 0]} color="#00d4ff" intensity={1.5} distance={20} decay={2} />
      <pointLight position={[0, -2, 0]} color="#0071e3" intensity={0.5} distance={10} decay={2} />
      
      {/* Ground plane for shadows */}
      <mesh
        position={[0, -0.5, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        scale={40}
      >
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#030408"
          transparent
          opacity={0.15}
          depthWrite={false}
        />
      </mesh>
      
      {/* Architecture Components */}
      {architectureComponents.map((comp) => (
        <ArchitectureComponent
          key={comp.id}
          data={comp}
          explodeProgress={explodeProgress}
          isHovered={hoveredComponent === comp.id}
        />
      ))}
      
      {/* Camera Controls */}
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        autoRotate={false}
        minDistance={4}
        maxDistance={20}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2 - 0.05}
        dampingFactor={0.05}
      />
      
      <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={35} />
    </Canvas>
  );
};

// Individual Architecture Component
const ArchitectureComponent = ({ 
  data, 
  explodeProgress, 
  isHovered 
}: { 
  data: typeof architectureComponents[0];
  explodeProgress: number;
  isHovered: boolean;
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);
  const [isHoveredLocal, setIsHoveredLocal] = useState(false);

  const material = useRef(
    new THREE.MeshPhysicalMaterial({
      color: data.color,
      roughness: data.id === 'ihs' ? 0.2 : data.id === 'die' ? 0.1 : 0.4,
      metalness: data.id === 'ihs' ? 0.8 : data.id === 'die' ? 0.9 : 0.3,
      transmission: data.id === 'die' ? 0.1 : 0,
      thickness: 0.5,
      ior: 1.5,
      clearcoat: data.id === 'ihs' ? 1 : 0,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.5,
      emissive: isHovered ? new THREE.Color(data.color) : new THREE.Color(0x000000),
      emissiveIntensity: isHovered ? 0.3 : 0,
    })
  ).current;

  const edgeMaterial = useRef(
    new THREE.MeshBasicMaterial({
      color: isHovered ? '#00ffff' : '#00d4ff',
      transparent: true,
      opacity: isHovered ? 0.6 : 0.2,
      blending: THREE.AdditiveBlending,
    })
  ).current;

  useFrame((state, delta) => {
    timeRef.current += delta;
    
    if (groupRef.current) {
      // Calculate exploded position
      const targetPos = new THREE.Vector3().fromArray(data.position);
      const explodedPos = new THREE.Vector3().fromArray(data.explodedPosition);
      const currentPos = targetPos.lerp(explodedPos, explodeProgress);
      
      groupRef.current.position.lerp(currentPos, 0.1);
      
      // Subtle floating animation
      const floatOffset = Math.sin(timeRef.current * 0.5) * 0.02;
      groupRef.current.position.y += floatOffset;
      
      // Rotation for die
      if (data.id === 'die') {
        groupRef.current.rotation.y += delta * 0.1;
      }
      
      // Hover glow pulse
      if (meshRef.current && isHoveredLocal) {
        const pulse = 0.3 + Math.sin(timeRef.current * 3) * 0.2;
        material.emissiveIntensity = pulse;
        (edgeMaterial as THREE.MeshBasicMaterial).opacity = 0.6 + Math.sin(timeRef.current * 4) * 0.2;
      } else if (meshRef.current) {
        material.emissiveIntensity = 0;
        (edgeMaterial as THREE.MeshBasicMaterial).opacity = 0.2;
      }
    }
  });

  const handlePointerOver = () => setIsHoveredLocal(true);
  const handlePointerOut = () => setIsHoveredLocal(false);

  // Create geometry based on component type
  const createGeometry = () => {
    switch (data.id) {
      case 'ihs':
        return new THREE.BoxGeometry(...data.size, 4, 2, 4);
      case 'die':
        return new THREE.BoxGeometry(...data.size);
      case 'pcb':
        return new THREE.BoxGeometry(...data.size);
      case 'capacitors':
        return new THREE.CylinderGeometry(0.06, 0.06, 0.25, 8);
      case 'resistors':
        return new THREE.BoxGeometry(0.12, 0.03, 0.06);
      default:
        return new THREE.BoxGeometry(...data.size);
    }
  };

  const geometry = createGeometry();

  // For capacitors and resistors, render multiple instances
  if (data.id === 'capacitors' || data.id === 'resistors') {
    return (
      <group ref={groupRef} onPointerOver={handlePointerOver} onPointerOut={handlePointerOut}>
        {Array.from({ length: data.count || 1 }, (_, i) => {
          const angle = (i / (data.count || 1)) * Math.PI * 2;
          const radius = data.id === 'capacitors' ? 1.5 : 1.8;
          const pos = new THREE.Vector3(
            Math.cos(angle) * radius,
            0.15,
            Math.sin(angle) * radius
          );
          const explodedPos = new THREE.Vector3(
            Math.cos(angle) * radius * 2,
            1,
            Math.sin(angle) * radius * 2
          );
          const currentPos = pos.lerp(explodedPos, explodeProgress);
          
          return (
            <group key={i} position={currentPos.toArray()}>
              <mesh
                geometry={data.id === 'capacitors' 
                  ? new THREE.CylinderGeometry(0.06, 0.06, 0.25, 8)
                  : new THREE.BoxGeometry(0.12, 0.03, 0.06)
                }
                material={material}
                castShadow
                receiveShadow
              >
                <mesh
                  geometry={data.id === 'capacitors' 
                    ? new THREE.EdgesGeometry(new THREE.CylinderGeometry(0.06, 0.06, 0.25, 8))
                    : new THREE.EdgesGeometry(new THREE.BoxGeometry(0.12, 0.03, 0.06))
                  }
                  material={edgeMaterial}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    );
  }

  return (
    <group ref={groupRef} onPointerOver={handlePointerOver} onPointerOut={handlePointerOut}>
      <mesh
        ref={meshRef}
        geometry={geometry}
        material={material}
        castShadow
        receiveShadow
      >
        <mesh
          geometry={new THREE.EdgesGeometry(geometry)}
          material={edgeMaterial}
        />
      </mesh>
      
      {/* Label */}
      <Html
        transform
        position={[0, (data.size[1] || 0.2) / 2 + 0.3, 0]}
        style={{ pointerEvents: 'none', width: '200px', textAlign: 'center' }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isHoveredLocal ? 1 : 0.6, scale: isHoveredLocal ? 1 : 0.9 }}
          className="text-xs font-medium text-white/80 px-2 py-1 rounded bg-intel-dark-900/80 backdrop-blur-sm border border-intel-blue-500/30"
          style={{ color: data.color }}
        >
          {data.name}
        </motion.div>
      </Html>
    </group>
  );
};

// Component Info Panel
const ComponentInfoPanel = ({ 
  component, 
  onClose 
}: { 
  component: typeof architectureComponents[0];
  onClose: () => void;
}) => (
  <div className="flex flex-col md:flex-row gap-6">
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex-shrink-0 w-32 h-32 md:w-40 md:h-40 relative"
    >
      <div 
        className="w-full h-full rounded-2xl flex items-center justify-center"
        style={{
          background: `linear-gradient(145deg, ${component.color} 0%, ${component.color}dd 100%)`,
          boxShadow: `0 0 40px ${component.color}66`,
        }}
      >
        <ComponentIcon name={component.id} size={48} color="#ffffff" />
      </div>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex-1 flex flex-col"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h3 className="text-2xl md:text-3xl font-bold gradient-text mb-2" style={{ background: `linear-gradient(135deg, ${component.color} 0%, #ffffff 100%)` }}>
            {component.name}
          </h3>
          <p className="text-intel-blue-300/80 leading-relaxed">
            {component.description}
          </p>
        </div>
        <button
          onClick={onClose}
          className="flex-shrink-0 w-10 h-10 rounded-xl bg-intel-dark-700/50 hover:bg-intel-blue-500/30 border border-intel-blue-500/20 flex items-center justify-center transition-all"
        >
          <svg className="w-5 h-5 text-intel-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {component.details.map((detail, i) => (
          <motion.span
            key={detail}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
            className="px-3 py-1 text-sm font-medium rounded-full"
            style={{
              background: `rgba(${parseInt(component.color.slice(1,3),16)}, ${parseInt(component.color.slice(3,5),16)}, ${parseInt(component.color.slice(5,7),16)}, 0.15)`,
              border: `1px solid ${component.color}44`,
              color: component.color,
            }}
          >
            {detail}
          </motion.span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-intel-blue-500/20">
        <div>
          <span className="text-xs text-intel-blue-400/60 uppercase tracking-wide block mb-1">Position</span>
          <span className="font-mono text-intel-blue-100">
            {component.position.map(v => v.toFixed(1)).join(', ')}
          </span>
        </div>
        <div>
          <span className="text-xs text-intel-blue-400/60 uppercase tracking-wide block mb-1">Size</span>
          <span className="font-mono text-intel-blue-100">
            {component.size.map(v => v.toFixed(1)).join(' × ')}
          </span>
        </div>
      </div>
    </motion.div>
  </div>
);

// Component Icons
const ComponentIcon = ({ name, size, color }: { name: string; size: number; color: string }) => {
  const icons: Record<string, React.ReactNode> = {
    ihs: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 10h18M3 14h18" strokeWidth="0.5" opacity="0.5" />
      </svg>
    ),
    die: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="8" y="8" width="8" height="8" />
        <path d="M8 12h8M12 8v8" strokeWidth="1" opacity="0.5" />
      </svg>
    ),
    pcb: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="2" />
        <path d="M2 10h20M10 2v20" strokeWidth="0.5" opacity="0.3" />
        <circle cx="6" cy="6" r="1" fill={color} />
        <circle cx="18" cy="6" r="1" fill={color} />
        <circle cx="6" cy="18" r="1" fill={color} />
        <circle cx="18" cy="18" r="1" fill={color} />
      </svg>
    ),
    capacitors: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="4" x2="12" y2="8" />
        <line x1="12" y1="16" x2="12" y2="20" />
        <line x1="8" y1="12" x2="16" y2="12" strokeWidth="3" />
        <line x1="8" y1="10" x2="16" y2="10" strokeWidth="3" />
      </svg>
    ),
    resistors: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="4" y1="12" x2="8" y2="12" />
        <polyline points="8 12 10 8 12 16 14 8 16 12" />
        <line x1="16" y1="12" x2="20" y2="12" />
      </svg>
    ),
  };
  
  return icons[name] || icons.die;
};

export default ArchitectureSection;