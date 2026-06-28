'use client';

import { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls, PerspectiveCamera, ContactShadows, Points } from '@react-three/drei';
import * as THREE from 'three';
import { cn } from '@/lib/utils';

interface GamingSectionProps {
  className?: string;
}

// Gaming data
const gamingData = {
  fpsImprovements: [
    { game: 'Cyberpunk 2077', i5_12400: 85, i5_13600K: 112, i5_14600K: 135, genre: 'Open World RPG' },
    { game: 'CS2', i5_12400: 285, i5_13600K: 380, i5_14600K: 445, genre: 'Competitive FPS' },
    { game: 'Valorant', i5_12400: 420, i5_13600K: 580, i5_14600K: 680, genre: 'Tactical FPS' },
    { game: 'Warzone 2.0', i5_12400: 145, i5_13600K: 195, i5_14600K: 230, genre: 'Battle Royale' },
    { game: 'Alan Wake 2', i5_12400: 62, i5_13600K: 88, i5_14600K: 108, genre: 'Survival Horror' },
    { game: 'Baldur\'s Gate 3', i5_12400: 95, i5_13600K: 132, i5_14600K: 158, genre: 'CRPG' },
  ],
  features: [
    { title: 'Intel Thread Director', desc: 'AI-enhanced scheduling for optimal gaming performance', icon: 'brain' },
    { title: 'High Turbo Frequencies', desc: 'Up to 5.4 GHz for maximum single-thread speed', icon: 'bolt' },
    { title: 'DDR5 & DDR4 Support', desc: 'Flexible memory options for any build', icon: 'memory' },
    { title: 'PCIe 5.0 & 4.0', desc: 'Next-gen GPU and storage bandwidth', icon: 'gpu' },
    { title: 'Thunderbolt 4', desc: '40 Gbps for external GPUs and peripherals', icon: 'thunderbolt' },
    { title: 'Wi-Fi 7 Ready', desc: 'Ultra-low latency wireless gaming', icon: 'wifi' },
  ],
};

export const GamingSection = ({ className }: GamingSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { scrollY } = useScroll();
  const scrollProgress = useTransform(scrollY, [0, window.innerHeight * 3], [0, 1]) as unknown as number;
  const [hoveredGame, setHoveredGame] = useState<string | null>(null);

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
        <GamingScene scrollProgress={scrollProgress} />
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
            Gaming Experience
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 gradient-text text-balance">
            Ultimate{' '}
            <span className="text-neon-cyan">Gaming</span>
          </h2>
          <p className="text-lg md:text-xl text-intel-blue-100/70 leading-relaxed font-light">
            Experience buttery-smooth gameplay with industry-leading frame rates and ultra-low latency.
          </p>
        </motion.div>

        {/* FPS Comparison Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="mb-12 w-full max-w-6xl"
        >
          <h3 className="text-xl md:text-2xl font-bold gradient-text mb-6 text-center" 
            style={{ background: 'linear-gradient(135deg, #00d4ff 0%, #ffffff 100%)' }}
          >
            1080p Ultra Settings - Average FPS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {gamingData.fpsImprovements.map((game, i) => (
              <motion.div
                key={game.game}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                className={cn(
                  'relative glass rounded-2xl p-5 md:p-6 overflow-hidden transition-all duration-300',
                  'hover:glass-strong hover:scale-[1.02]',
                  hoveredGame === game.game ? 'ring-2 ring-intel-neon-blue/50' : ''
                )}
                onMouseEnter={() => setHoveredGame(game.game)}
                onMouseLeave={() => setHoveredGame(null)}
              >
                {/* Game Icon/Art */}
                <div className="relative mb-4 h-32 md:h-40 rounded-xl overflow-hidden"
                  style={{ background: `linear-gradient(145deg, #0a1628 0%, #05080f 100%)` }}
                >
                  <GameIcon game={game.game} className="absolute inset-0 w-full h-full opacity-20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.6 + i * 0.08 }}
                      className="text-5xl md:text-6xl"
                    >
                      {getGameEmoji(game.game)}
                    </motion.div>
                  </div>
                  {/* Genre badge */}
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium"
                    style={{ background: 'rgba(0, 212, 255, 0.2)', color: '#00d4ff', border: '1px solid rgba(0, 212, 255, 0.3)' }}
                  >
                    {game.genre}
                  </div>
                </div>

                {/* FPS Bars */}
                <div className="space-y-3">
                  {[
                    { label: 'i5-12400', value: game.i5_12400, color: '#6bb3f2' },
                    { label: 'i5-13600K', value: game.i5_13600K, color: '#308eec' },
                    { label: 'i5-14600K', value: game.i5_14600K, color: '#00d4ff' },
                  ].map((cpu, j) => (
                    <motion.div
                      key={cpu.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.7 + i * 0.08 + j * 0.05 }}
                      className="group"
                    >
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-intel-blue-100/70 font-medium">{cpu.label}</span>
                        <span className="font-bold text-white" style={{ color: cpu.color }}>
                          {cpu.value} FPS
                        </span>
                      </div>
                      <div className="relative h-2 rounded-full overflow-hidden" 
                        style={{ background: 'rgba(0, 212, 255, 0.1)' }}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(cpu.value / game.i5_14600K) * 100}%` }}
                          transition={{ duration: 1, delay: 0.8 + i * 0.08 + j * 0.05, ease: 'easeOut' }}
                          className="h-full rounded-full relative"
                          style={{
                            background: `linear-gradient(90deg, ${cpu.color} 0%, ${cpu.color}aa 100%)`,
                            boxShadow: `0 0 10px ${cpu.color}88`,
                          }}
                        >
                          {/* Shimmer */}
                          <div className="absolute inset-0 animate-shimmer" 
                            style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)', backgroundSize: '200% 100%' }}
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Improvement badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 1 + i * 0.08 }}
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #00d4ff 0%, #a855f7 100%)' }}
                >
                  +{Math.round(((game.i5_14600K - game.i5_12400) / game.i5_12400) * 100)}%
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Gaming Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
          className="w-full max-w-6xl"
        >
          <h3 className="text-xl md:text-2xl font-bold gradient-text mb-6 text-center" 
            style={{ background: 'linear-gradient(135deg, #00d4ff 0%, #ffffff 100%)' }}
          >
            Gaming-Optimized Features
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {gamingData.features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 1 + i * 0.1 }}
                className="glass rounded-2xl p-5 md:p-6 hover:glass-strong transition-all duration-300 group"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%)', border: '1px solid rgba(0, 212, 255, 0.3)' }}
                >
                  <FeatureIcon name={feature.icon} size={28} color="#00d4ff" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{feature.title}</h4>
                <p className="text-intel-blue-300/70 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Scroll Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5, ease: 'easeOut' }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-intel-blue-300/60"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll for 3D Gaming Setup</span>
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

// 3D Scene for Gaming Section
const GamingScene = ({ scrollProgress }: { scrollProgress: number }) => {
  return (
    <Canvas
      camera={{ position: [0, 2, 10], fov: 40 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      shadows={{ type: THREE.PCFSoftShadowMap }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <color attach="background" args={['#030408']} />
      <fog attach="fog" args={['#030408', 5, 25]} />
      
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
      <pointLight position={[-5, 3, 5]} color="#a855f7" intensity={1} distance={15} decay={2} />
      <pointLight position={[5, 3, -5]} color="#ec4899" intensity={1} distance={15} decay={2} />
      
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
          opacity={0.15}
          depthWrite={false}
        />
      </mesh>
      
      {/* Gaming Setup */}
      <GamingSetup scrollProgress={scrollProgress} />
      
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
      
      <PerspectiveCamera makeDefault position={[0, 2, 10]} fov={40} />
    </Canvas>
  );
};

// Gaming Setup 3D Model
const GamingSetup = ({ scrollProgress }: { scrollProgress: number }) => {
  const groupRef = useRef<THREE.Group>(null);
  const monitorRef = useRef<THREE.Mesh>(null);
  const keyboardRef = useRef<THREE.Mesh>(null);
  const mouseRef = useRef<THREE.Mesh>(null);
  const pcRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);
  const particlesRef = useRef<THREE.Points[]>([]);

  useFrame((state, delta) => {
    timeRef.current += delta;
    
    if (groupRef.current) {
      // Subtle rotation based on scroll
      groupRef.current.rotation.y = scrollProgress * 0.3 + Math.sin(timeRef.current * 0.05) * 0.02;
      
      // Monitor screen glow pulse
      if (monitorRef.current) {
        const pulse = 0.5 + Math.sin(timeRef.current * 2) * 0.3;
        (monitorRef.current.material as THREE.MeshPhysicalMaterial).emissiveIntensity = pulse;
      }
      
      // PC RGB lighting
      if (pcRef.current) {
        const hue = (timeRef.current * 0.1) % 1;
        const color = new THREE.Color().setHSL(hue, 0.8, 0.5);
        pcRef.current.traverse((child) => {
          if (child instanceof THREE.Mesh && child.userData.isRGB) {
            (child.material as THREE.MeshBasicMaterial).color = color;
          }
        });
      }
      
      // Floating particles
      particlesRef.current.forEach((particles, i) => {
        if (particles.geometry.attributes.position) {
          const positions = particles.geometry.attributes.position.array;
          for (let j = 0; j < positions.length; j += 3) {
            positions[j + 1] += delta * 0.5 * (i + 1);
            if (positions[j + 1] > 3) positions[j + 1] = -2;
          }
          particles.geometry.attributes.position.needsUpdate = true;
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Gaming PC Tower */}
      <group position={[-4, 0, -2]} ref={pcRef}>
        {/* PC Case */}
        <mesh
          geometry={new THREE.BoxGeometry(2.5, 4, 3.5, 4, 4, 4)}
          material={new THREE.MeshPhysicalMaterial({
            color: 0x0a0a12,
            roughness: 0.1,
            metalness: 0.8,
            clearcoat: 1,
            clearcoatRoughness: 0.05,
            envMapIntensity: 2,
          })}
          castShadow
          receiveShadow
        >
          <mesh
            geometry={new THREE.EdgesGeometry(new THREE.BoxGeometry(2.5, 4, 3.5, 4, 4, 4))}
            material={new THREE.MeshBasicMaterial({ color: '#00d4ff', transparent: true, opacity: 0.3 })}
          />
        </mesh>
        
        {/* Tempered glass side panel */}
        <mesh
          position={[1.26, 0, 0]}
          geometry={new THREE.BoxGeometry(0.05, 3.8, 3.3)}
          material={new THREE.MeshPhysicalMaterial({
            color: 0x001a33,
            roughness: 0,
            metalness: 0,
            transmission: 0.95,
            thickness: 0.1,
            ior: 1.5,
            envMapIntensity: 2,
          })}
        />
        
        {/* Internal RGB components */}
        <group>
          {/* Motherboard */}
          <mesh
            position={[-0.3, -0.5, 0]}
            geometry={new THREE.BoxGeometry(1.8, 0.1, 2.8)}
            material={new THREE.MeshStandardMaterial({ color: 0x0a1628, roughness: 0.3, metalness: 0.2 })}
          />
          
          {/* CPU Cooler with RGB */}
          <group position={[0, 1.2, 0]}>
            <mesh
              geometry={new THREE.CylinderGeometry(0.4, 0.4, 0.8, 16)}
              material={new THREE.MeshPhysicalMaterial({
                color: 0x1a1a2e,
                roughness: 0.2,
                metalness: 0.8,
                clearcoat: 1,
              })}
              userData={{ isRGB: true }}
            />
            <mesh
              position={[0, 0.5, 0]}
              geometry={new THREE.CylinderGeometry(0.35, 0.35, 0.1, 16)}
              material={new THREE.MeshBasicMaterial({ color: '#00d4ff', transparent: true, opacity: 0.8 })}
              userData={{ isRGB: true }}
            />
          </group>
          
          {/* GPU */}
          <mesh
            position={[0, -1, -1]}
            geometry={new THREE.BoxGeometry(1.5, 0.3, 2.2)}
            material={new THREE.MeshPhysicalMaterial({
              color: 0x0a0a12,
              roughness: 0.1,
              metalness: 0.9,
              clearcoat: 1,
            })}
          >
            <mesh
              position={[0, 0.2, 0]}
              geometry={new THREE.BoxGeometry(1.4, 0.05, 0.3)}
              material={new THREE.MeshBasicMaterial({ color: '#00d4ff', transparent: true, opacity: 0.9 })}
              userData={{ isRGB: true }}
            />
          </mesh>
          
          {/* RAM sticks with RGB */}
          {[-0.8, -0.4, 0.4, 0.8].map((x, i) => (
            <mesh
              key={i}
              position={[x, 0.3, 1.2]}
              geometry={new THREE.BoxGeometry(0.15, 0.8, 0.05)}
              material={new THREE.MeshPhysicalMaterial({ color: 0x0a0a12, roughness: 0.1, metalness: 0.8 })}
            >
              <mesh
                position={[0, 0, 0.04]}
                geometry={new THREE.BoxGeometry(0.14, 0.7, 0.02)}
                material={new THREE.MeshBasicMaterial({ color: '#00d4ff', transparent: true, opacity: 0.8 })}
                userData={{ isRGB: true }}
              />
            </mesh>
          ))}
        </group>
        
        {/* Front panel RGB strip */}
        <mesh
          position={[-1.26, 0, 0]}
          geometry={new THREE.BoxGeometry(0.02, 3.5, 0.3)}
          material={new THREE.MeshBasicMaterial({ color: '#00d4ff', transparent: true, opacity: 0.6 })}
          userData={{ isRGB: true }}
        />
      </group>
      
      {/* Monitor */}
      <group position={[0, 1.2, 3]}>
        {/* Monitor Stand */}
        <mesh
          geometry={new THREE.CylinderGeometry(0.15, 0.4, 0.3, 16)}
          material={new THREE.MeshPhysicalMaterial({ color: 0x1a1a2e, roughness: 0.2, metalness: 0.8 })}
          castShadow
        />
        <mesh
          position={[0, 0.25, 0]}
          geometry={new THREE.BoxGeometry(0.6, 0.05, 0.6)}
          material={new THREE.MeshPhysicalMaterial({ color: 0x1a1a2e, roughness: 0.2, metalness: 0.8 })}
        />
        <mesh
          position={[0, 0.5, 0]}
          geometry={new THREE.CylinderGeometry(0.08, 0.08, 0.8, 8)}
          material={new THREE.MeshPhysicalMaterial({ color: 0x1a1a2e, roughness: 0.2, metalness: 0.8 })}
        />
        
        {/* Monitor Screen */}
        <group position={[0, 1.2, 0]}>
          {/* Screen bezel */}
          <mesh
            geometry={new THREE.BoxGeometry(5.5, 3.2, 0.15, 4, 4, 4)}
            material={new THREE.MeshPhysicalMaterial({ color: 0x0a0a12, roughness: 0.1, metalness: 0.8 })}
          />
          
          {/* Screen content */}
          <mesh
            ref={monitorRef}
            position={[0, 0, 0.08]}
            geometry={new THREE.PlaneGeometry(5.1, 2.9)}
            material={new THREE.MeshPhysicalMaterial({
              color: 0x000a1a,
              roughness: 0,
              metalness: 0,
              emissive: new THREE.Color('#00d4ff'),
              emissiveIntensity: 0.5,
              transparent: true,
              opacity: 0.9,
            })}
          >
            {/* Screen content overlay */}
            <Html
              transform
              position={[0, 0, 0.05]}
              style={{ width: '510px', height: '290px', pointerEvents: 'none' }}
            >
              <div className="w-full h-full flex flex-col items-center justify-center p-8" 
                style={{ background: 'linear-gradient(135deg, rgba(0, 10, 30, 0.9) 0%, rgba(0, 5, 15, 0.95) 100%)' }}
              >
                <div className="text-center">
                  <motion.div
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-6xl md:text-8xl mb-4"
                  >
                    🎮
                  </motion.div>
                  <h3 className="text-2xl md:text-3xl font-bold gradient-text mb-2" 
                    style={{ background: 'linear-gradient(135deg, #00d4ff 0%, #00ffff 100%)' }}
                  >
                    Intel Core i5
                  </h3>
                  <p className="text-intel-blue-300/80 text-lg mb-4">Gaming Session Active</p>
                  <div className="flex gap-4 text-sm font-mono">
                    <div className="flex items-center gap-2 px-3 py-1 rounded bg-intel-blue-500/20 border border-intel-blue-500/30">
                      <span className="text-intel-neon-blue">FPS:</span>
                      <span className="text-white font-bold">247</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded bg-intel-blue-500/20 border border-intel-blue-500/30">
                      <span className="text-intel-neon-blue">Temp:</span>
                      <span className="text-white font-bold">42°C</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded bg-intel-blue-500/20 border border-intel-blue-500/30">
                      <span className="text-intel-neon-blue">CPU:</span>
                      <span className="text-white font-bold">68%</span>
                    </div>
                  </div>
                </div>
              </div>
            </Html>
          </mesh>
          
          {/* Screen glow effect */}
          <mesh
            position={[0, 0, 0.1]}
            geometry={new THREE.PlaneGeometry(5.3, 3.1)}
            material={new THREE.MeshBasicMaterial({
              color: '#00d4ff',
              transparent: true,
              opacity: 0.05,
              side: THREE.BackSide,
              depthWrite: false,
              blending: THREE.AdditiveBlending,
            })}
          />
        </group>
      </group>
      
      {/* Keyboard */}
      <group position={[0, -0.3, 5.5]} ref={keyboardRef}>
        <mesh
          geometry={new THREE.BoxGeometry(4.5, 0.3, 1.5, 4, 2, 2)}
          material={new THREE.MeshPhysicalMaterial({ color: 0x0a0a12, roughness: 0.2, metalness: 0.3, clearcoat: 0.5 })}
          castShadow
          receiveShadow
        >
          <mesh
            geometry={new THREE.EdgesGeometry(new THREE.BoxGeometry(4.5, 0.3, 1.5, 4, 2, 2))}
            material={new THREE.MeshBasicMaterial({ color: '#00d4ff', transparent: true, opacity: 0.2 })}
          />
        </mesh>
        
        {/* Keycaps */}
        <group position={[0, 0.18, 0]}>
          {Array.from({ length: 48 }, (_, i) => {
            const row = Math.floor(i / 12);
            const col = i % 12;
            const x = (col - 5.5) * 0.35;
            const z = (row - 1.5) * 0.35;
            return (
              <mesh
                key={i}
                position={[x, 0.03, z]}
                geometry={new THREE.BoxGeometry(0.28, 0.08, 0.28, 2, 1, 2)}
                material={new THREE.MeshPhysicalMaterial({ 
                  color: 0x1a1a2e, 
                  roughness: 0.3, 
                  metalness: 0.1,
                  emissive: new THREE.Color('#00d4ff'),
                  emissiveIntensity: 0.1,
                })}
              />
            );
          })}
        </group>
        
        {/* RGB underglow */}
        <mesh
          position={[0, -0.15, 0]}
          geometry={new THREE.BoxGeometry(4.7, 0.02, 1.7)}
          material={new THREE.MeshBasicMaterial({ color: '#00d4ff', transparent: true, opacity: 0.4 })}
          userData={{ isRGB: true }}
        />
      </group>
      
      {/* Mouse */}
      <group position={[3.5, -0.2, 5.5]} ref={mouseRef}>
        <mesh
          geometry={new THREE.BoxGeometry(1.2, 0.4, 0.7, 8, 4, 4)}
          material={new THREE.MeshPhysicalMaterial({ color: 0x0a0a12, roughness: 0.1, metalness: 0.5, clearcoat: 1 })}
          castShadow
        >
          <mesh
            position={[0, 0.22, 0]}
            geometry={new THREE.BoxGeometry(1.1, 0.02, 0.6)}
            material={new THREE.MeshBasicMaterial({ color: '#00d4ff', transparent: true, opacity: 0.8 })}
            userData={{ isRGB: true }}
          />
        </mesh>
      </group>
      
      {/* Headset stand */}
      <group position={[-5.5, 0, 3]}>
        <mesh
          geometry={new THREE.CylinderGeometry(0.3, 0.3, 0.1, 16)}
          material={new THREE.MeshPhysicalMaterial({ color: 0x1a1a2e, roughness: 0.2, metalness: 0.8 })}
        />
        <mesh
          position={[0, 0.2, 0]}
          geometry={new THREE.CylinderGeometry(0.05, 0.05, 1.5, 8)}
          material={new THREE.MeshPhysicalMaterial({ color: 0x1a1a2e, roughness: 0.2, metalness: 0.8 })}
        />
        <mesh
          position={[0, 1.0, 0]}
          geometry={new THREE.TorusGeometry(0.4, 0.05, 8, 16, Math.PI)}
          material={new THREE.MeshPhysicalMaterial({ color: 0x1a1a2e, roughness: 0.2, metalness: 0.8 })}
        />
        <mesh
          position={[0, 1.0, 0.3]}
          geometry={new THREE.BoxGeometry(0.8, 0.3, 0.2)}
          material={new THREE.MeshPhysicalMaterial({ color: 0x0a0a12, roughness: 0.3, metalness: 0.2 })}
        >
          <mesh
            position={[0, 0, 0.12]}
            geometry={new THREE.BoxGeometry(0.7, 0.2, 0.02)}
            material={new THREE.MeshBasicMaterial({ color: '#00d4ff', transparent: true, opacity: 0.6 })}
            userData={{ isRGB: true }}
          />
        </mesh>
      </group>
      
      {/* Floating particles */}
      <group>
        {Array.from({ length: 3 }, (_, i) => (
          <Points
            key={i}
            ref={(el) => { if (el) particlesRef.current[i] = el; }}
            geometry={(() => {
              const geo = new THREE.BufferGeometry();
              const count = 100;
              const positions = new Float32Array(count * 3);
              const colors = new Float32Array(count * 3);
              const sizes = new Float32Array(count);
              
              for (let j = 0; j < count; j++) {
                positions[j * 3] = (Math.random() - 0.5) * 15;
                positions[j * 3 + 1] = Math.random() * 5 - 2;
                positions[j * 3 + 2] = (Math.random() - 0.5) * 15;
                colors[j * 3] = 0;
                colors[j * 3 + 1] = 0.8 + Math.random() * 0.2;
                colors[j * 3 + 2] = 1;
                sizes[j] = Math.random() * 2 + 0.5;
              }
              
              geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
              geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
              geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
              return geo;
            })()}
            material={new THREE.PointsMaterial({
              size: 0.05,
              vertexColors: true,
              transparent: true,
              opacity: 0.6,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
            })}
          />
        ))}
      </group>
      
      {/* Contact shadows */}
      <ContactShadows position={[0, -1, 0]} opacity={0.3} scale={20} blur={2} color="#00d4ff" />
    </group>
  );
};

// Helper components
const getGameEmoji = (game: string) => {
  const emojis: Record<string, string> = {
    'Cyberpunk 2077': '🌆',
    'CS2': '🎯',
    'Valorant': '⚡',
    'Warzone 2.0': '🪖',
    'Alan Wake 2': '🔦',
    'Baldur\'s Gate 3': '🎲',
  };
  return emojis[game] || '🎮';
};

const GameIcon = ({ game, className }: { game: string; className?: string }) => (
  <div className={cn('absolute inset-0 bg-cover bg-center', className)} 
    style={{ 
      backgroundImage: `linear-gradient(135deg, #0a1628 0%, #05080f 100%)`,
      opacity: 0.3,
    }}
  />
);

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
    gpu: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 17h8" />
        <path d="M12 11v6" />
        <rect x="6" y="17" width="4" height="4" rx="1" />
        <rect x="14" y="17" width="4" height="4" rx="1" />
      </svg>
    ),
    thunderbolt: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        <polygon points="11 2 21 14 12 14 13 22 3 10 12 10 11 2" />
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
  };
  return icons[name] || icons.brain;
};

export default GamingSection;