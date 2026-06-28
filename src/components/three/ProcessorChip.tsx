'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

// Processor chip geometry - creates a realistic Intel Core i5 processor
const ProcessorGeometry = () => {
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);

  // Materials
  const pcbMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x0a1628,
    roughness: 0.3,
    metalness: 0.1,
    side: THREE.DoubleSide,
  }), []);

  const dieMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x001a33,
    roughness: 0.1,
    metalness: 0.9,
    envMapIntensity: 2,
  }), []);

  const heatspreaderMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x1a2a3a,
    roughness: 0.2,
    metalness: 0.8,
    envMapIntensity: 1.5,
  }), []);

  const goldMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0xffd700,
    roughness: 0.1,
    metalness: 1.0,
    envMapIntensity: 2,
  }), []);

  const silverMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0xc0c0c0,
    roughness: 0.2,
    metalness: 0.9,
    envMapIntensity: 1.5,
  }), []);

  const capacitorMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x0d1b2a,
    roughness: 0.4,
    metalness: 0.3,
  }), []);

  const resistorMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x1a1a2e,
    roughness: 0.5,
    metalness: 0.2,
  }), []);

  // Create the processor geometry
  const createProcessor = () => {
    const group = new THREE.Group();

    // PCB Base (green fiberglass board)
    const pcbGeometry = new THREE.BoxGeometry(3.75, 0.15, 3.75);
    const pcb = new THREE.Mesh(pcbGeometry, pcbMaterial);
    pcb.position.y = -0.075;
    pcb.castShadow = true;
    pcb.receiveShadow = true;
    group.add(pcb);

    // PCB Layers (subtle layers)
    for (let i = 0; i < 3; i++) {
      const layerGeometry = new THREE.BoxGeometry(3.7, 0.02, 3.7);
      const layer = new THREE.Mesh(layerGeometry, new THREE.MeshStandardMaterial({
        color: 0x05101a,
        roughness: 0.4,
        metalness: 0.1,
      }));
      layer.position.y = -0.075 + 0.02 + i * 0.03;
      group.add(layer);
    }

    // Gold contact pads on bottom (LGA contacts)
    const padGeometry = new THREE.BoxGeometry(0.08, 0.02, 0.08);
    const padCount = 24;
    const padSpacing = 3.2 / (padCount - 1);
    
    for (let x = 0; x < padCount; x++) {
      for (let z = 0; z < padCount; z++) {
        // Skip center area (where die sits)
        const centerX = (padCount - 1) / 2;
        const centerZ = (padCount - 1) / 2;
        const distX = Math.abs(x - centerX);
        const distZ = Math.abs(z - centerZ);
        
        if (distX < 6 && distZ < 6) continue; // Center clearance for die
        
        const pad = new THREE.Mesh(padGeometry, goldMaterial);
        pad.position.set(
          (x - centerX) * padSpacing,
          -0.14,
          (z - centerZ) * padSpacing
        );
        group.add(pad);
      }
    }

    // Heat Spreader (IHS - Integrated Heat Spreader)
    const ihsGeometry = new THREE.BoxGeometry(3.0, 0.3, 3.0, 4, 2, 4);
    const ihs = new THREE.Mesh(ihsGeometry, heatspreaderMaterial);
    ihs.position.y = 0.15;
    ihs.castShadow = true;
    ihs.receiveShadow = true;
    group.add(ihs);

    // IHS Top surface details (Intel branding area)
    const brandGeometry = new THREE.BoxGeometry(2.2, 0.01, 0.8);
    const brandMaterial = new THREE.MeshStandardMaterial({
      color: 0x003366,
      roughness: 0.1,
      metalness: 0.9,
    });
    const brand = new THREE.Mesh(brandGeometry, brandMaterial);
    brand.position.set(0, 0.305, 0);
    group.add(brand);

    // Silicon Die (under heat spreader, visible through cutout)
    const dieGeometry = new THREE.BoxGeometry(1.6, 0.12, 1.6);
    const die = new THREE.Mesh(dieGeometry, dieMaterial);
    die.position.y = 0.01;
    die.castShadow = true;
    group.add(die);

    // Die details - transistor pattern
    const transistorGeometry = new THREE.BoxGeometry(0.08, 0.02, 0.08);
    for (let x = -6; x <= 6; x++) {
      for (let z = -6; z <= 6; z++) {
        if (Math.random() > 0.3) {
          const transistor = new THREE.Mesh(transistorGeometry, new THREE.MeshStandardMaterial({
            color: 0x002244,
            roughness: 0.1,
            metalness: 0.8,
          }));
          transistor.position.set(x * 0.12, 0.075, z * 0.12);
          die.add(transistor);
        }
      }
    }

    // Capacitors around the die
    const capGeometry = new THREE.CylinderGeometry(0.06, 0.06, 0.25, 8);
    const capPositions = [
      [-1.3, 0.125, -1.3], [1.3, 0.125, -1.3],
      [-1.3, 0.125, 1.3], [1.3, 0.125, 1.3],
      [-1.6, 0.125, 0], [1.6, 0.125, 0],
      [0, 0.125, -1.6], [0, 0.125, 1.6],
    ];
    
    capPositions.forEach(pos => {
      const cap = new THREE.Mesh(capGeometry, capacitorMaterial);
      cap.position.set(pos[0], pos[1], pos[2]);
      cap.castShadow = true;
      group.add(cap);
      
      // Capacitor top
      const topGeometry = new THREE.CylinderGeometry(0.04, 0.04, 0.03, 8);
      const top = new THREE.Mesh(topGeometry, silverMaterial);
      top.position.set(pos[0], pos[1] + 0.14, pos[2]);
      group.add(top);
    });

    // Resistors/SMD components
    const resistorGeometry = new THREE.BoxGeometry(0.12, 0.03, 0.06);
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2;
      const radius = 1.8 + Math.random() * 0.4;
      const resistor = new THREE.Mesh(resistorGeometry, resistorMaterial);
      resistor.position.set(
        Math.cos(angle) * radius,
        0.015,
        Math.sin(angle) * radius
      );
      resistor.rotation.y = angle + Math.PI / 2;
      group.add(resistor);
    }

    // Corner mounting holes
    const holeGeometry = new THREE.CylinderGeometry(0.08, 0.08, 0.2, 16);
    const holeMaterial = new THREE.MeshStandardMaterial({
      color: 0x000000,
      roughness: 0.9,
      metalness: 0.1,
    });
    const corners = [
      [-1.7, -0.1, -1.7], [1.7, -0.1, -1.7],
      [-1.7, -0.1, 1.7], [1.7, -0.1, 1.7],
    ];
    corners.forEach(pos => {
      const hole = new THREE.Mesh(holeGeometry, holeMaterial);
      hole.position.set(pos[0], pos[1], pos[2]);
      group.add(hole);
    });

    // Subtle PCB traces (lines)
    const traceMaterial = new THREE.LineBasicMaterial({ 
      color: 0x00d4ff, 
      opacity: 0.15, 
      transparent: true 
    });
    
    for (let i = 0; i < 30; i++) {
      const points = [];
      const startX = (Math.random() - 0.5) * 3.5;
      const startZ = (Math.random() - 0.5) * 3.5;
      const segments = 3 + Math.floor(Math.random() * 4);
      
      points.push(new THREE.Vector3(startX, -0.06, startZ));
      for (let s = 0; s < segments; s++) {
        points.push(new THREE.Vector3(
          startX + (Math.random() - 0.5) * 0.5,
          -0.06,
          startZ + (Math.random() - 0.5) * 0.5
        ));
      }
      
      const traceGeometry = new THREE.BufferGeometry().setFromPoints(points);
      const trace = new THREE.Line(traceGeometry, traceMaterial);
      group.add(trace);
    }

    return group;
  };

  const processor = useMemo(() => createProcessor(), []);

  useFrame((state, delta) => {
    timeRef.current += delta;
    if (groupRef.current) {
      // Subtle floating animation
      groupRef.current.position.y = Math.sin(timeRef.current * 0.5) * 0.05;
      // Very slow rotation
      groupRef.current.rotation.y += delta * 0.05;
      groupRef.current.rotation.x = Math.sin(timeRef.current * 0.3) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={processor} />
    </group>
  );
};

// Particle system around the processor
const ParticleSystem = ({ count = 500 }: { count?: number }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const lifetimes = new Float32Array(count);
    const maxLifetimes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Spherical distribution around processor
      const radius = 1.5 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      
      sizes[i] = Math.random() * 0.03 + 0.01;
      
      // Blue to cyan gradient
      const colorChoice = Math.random();
      if (colorChoice < 0.5) {
        colors[i * 3] = 0;
        colors[i * 3 + 1] = 0.8 + Math.random() * 0.2;
        colors[i * 3 + 2] = 1;
      } else {
        colors[i * 3] = 0;
        colors[i * 3 + 1] = 0.4 + Math.random() * 0.4;
        colors[i * 3 + 2] = 1;
      }
      
      // Orbital velocities
      velocities[i * 3] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
      
      lifetimes[i] = Math.random() * 100;
      maxLifetimes[i] = 50 + Math.random() * 100;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
    geo.setAttribute('lifetime', new THREE.BufferAttribute(lifetimes, 1));
    geo.setAttribute('maxLifetime', new THREE.BufferAttribute(maxLifetimes, 1));

    return geo;
  }, [count]);

  const material = useMemo(() => new THREE.PointsMaterial({
    size: 0.02,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

  useFrame((state, delta) => {
    timeRef.current += delta;
    
    if (pointsRef.current) {
      const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
      const velocities = pointsRef.current.geometry.attributes.velocity.array as Float32Array;
      const lifetimes = pointsRef.current.geometry.attributes.lifetime.array as Float32Array;
      const maxLifetimes = pointsRef.current.geometry.attributes.maxLifetime.array as Float32Array;
      const sizes = pointsRef.current.geometry.attributes.size.array as Float32Array;

      for (let i = 0; i < count; i++) {
        // Update position
        positions[i * 3] += velocities[i * 3] * delta * 60;
        positions[i * 3 + 1] += velocities[i * 3 + 1] * delta * 60;
        positions[i * 3 + 2] += velocities[i * 3 + 2] * delta * 60;

        // Orbital motion around center
        const x = positions[i * 3];
        const y = positions[i * 3 + 1];
        const z = positions[i * 3 + 2];
        const dist = Math.sqrt(x * x + y * y + z * z);
        
        if (dist > 0) {
          const force = 0.0005 / (dist * dist);
          positions[i * 3] -= x * force * delta * 60;
          positions[i * 3 + 1] -= y * force * delta * 60;
          positions[i * 3 + 2] -= z * force * delta * 60;
        }

        // Lifetime and respawn
        lifetimes[i] += delta * 10;
        if (lifetimes[i] > maxLifetimes[i]) {
          lifetimes[i] = 0;
          maxLifetimes[i] = 50 + Math.random() * 100;
          
          // Respawn at random position
          const radius = 1.5 + Math.random() * 2.5;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          
          positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
          positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
          positions[i * 3 + 2] = radius * Math.cos(phi);
          
          sizes[i] = Math.random() * 0.03 + 0.01;
        }

        // Pulsing size based on lifetime
        const lifeRatio = lifetimes[i] / maxLifetimes[i];
        sizes[i] = (0.01 + Math.random() * 0.02) * (1 + Math.sin(lifeRatio * Math.PI * 4) * 0.5);
      }

      pointsRef.current.geometry.attributes.position.needsUpdate = true;
      pointsRef.current.geometry.attributes.size.needsUpdate = true;
      
      // Slow rotation of entire particle system
      pointsRef.current.rotation.y += delta * 0.02;
      pointsRef.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry} material={material} />
  );
};

// Volumetric light beams
const LightBeams = () => {
  const beamsRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);

  const beamGeometry = useMemo(() => new THREE.ConeGeometry(0.5, 3, 16, 1, true), []);
  const beamMaterial = useMemo(() => new THREE.MeshBasicMaterial({
    color: 0x00d4ff,
    transparent: true,
    opacity: 0.03,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }), []);

  const beams = useMemo(() => {
    const group = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const beam = new THREE.Mesh(beamGeometry, beamMaterial.clone());
      beam.rotation.x = -Math.PI / 2;
      beam.rotation.y = (i / 4) * Math.PI * 2;
      beam.position.y = -1.5;
      beam.scale.setScalar(0.5 + Math.random() * 0.5);
      group.add(beam);
    }
    return group;
  }, [beamGeometry, beamMaterial]);

  useFrame((state, delta) => {
    timeRef.current += delta;
    if (beamsRef.current) {
      beamsRef.current.rotation.y += delta * 0.03;
      beamsRef.current.children.forEach((beam, i) => {
        const scale = 0.5 + Math.sin(timeRef.current * 2 + i) * 0.3;
        beam.scale.y = scale;
        if (beam instanceof THREE.Mesh) {
          const mat = beam.material as THREE.MeshBasicMaterial;
          mat.opacity = 0.02 + Math.sin(timeRef.current * 3 + i) * 0.01;
        }
      });
    }
  });

  return <group ref={beamsRef}><primitive object={beams} /></group>;
};

// Floating geometric shapes (tech aesthetic)
const FloatingGeometry = () => {
  const shapesRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);

  const geometries = useMemo(() => [
    new THREE.OctahedronGeometry(0.15, 0),
    new THREE.TetrahedronGeometry(0.12, 0),
    new THREE.IcosahedronGeometry(0.1, 0),
    new THREE.BoxGeometry(0.1, 0.1, 0.1),
  ], []);

  const materials = useMemo(() => [
    new THREE.MeshStandardMaterial({ color: 0x00d4ff, roughness: 0.1, metalness: 0.9, emissive: 0x003366, emissiveIntensity: 0.3 }),
    new THREE.MeshStandardMaterial({ color: 0x00ffff, roughness: 0.1, metalness: 0.9, emissive: 0x003366, emissiveIntensity: 0.3 }),
    new THREE.MeshStandardMaterial({ color: 0x0071e3, roughness: 0.1, metalness: 0.9, emissive: 0x001a33, emissiveIntensity: 0.3 }),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0.9, emissive: 0x003366, emissiveIntensity: 0.2 }),
  ], []);

  const shapes = useMemo(() => {
    const group = new THREE.Group();
    for (let i = 0; i < 20; i++) {
      const geo = geometries[Math.floor(Math.random() * geometries.length)];
      const mat = materials[Math.floor(Math.random() * materials.length)];
      const mesh = new THREE.Mesh(geo, mat.clone());
      
      // Random position in sphere around processor
      const radius = 2 + Math.random() * 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      mesh.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta) - 0.5,
        radius * Math.cos(phi)
      );
      
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      
      mesh.userData = {
        initialPosition: mesh.position.clone(),
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.5,
          y: (Math.random() - 0.5) * 0.5,
          z: (Math.random() - 0.5) * 0.5,
        },
        orbitSpeed: 0.1 + Math.random() * 0.2,
        orbitOffset: Math.random() * Math.PI * 2,
        radius,
        theta,
        phi,
      };
      
      group.add(mesh);
    }
    return group;
  }, [geometries, materials]);

  useFrame((state, delta) => {
    timeRef.current += delta;
    if (shapesRef.current) {
      shapesRef.current.children.forEach((mesh, i) => {
        const data = mesh.userData;
        
        // Orbit around center
        const angle = timeRef.current * data.orbitSpeed + data.orbitOffset;
        mesh.position.x = data.radius * Math.sin(data.phi) * Math.cos(data.theta + angle);
        mesh.position.z = data.radius * Math.cos(data.phi + angle * 0.5);
        mesh.position.y = data.initialPosition.y + Math.sin(timeRef.current * 0.5 + i) * 0.3;
        
        // Rotate
        mesh.rotation.x += data.rotationSpeed.x * delta;
        mesh.rotation.y += data.rotationSpeed.y * delta;
        mesh.rotation.z += data.rotationSpeed.z * delta;
      });
    }
  });

  return <group ref={shapesRef}><primitive object={shapes} /></group>;
};

// Main Processor Scene Component
export const ProcessorScene = () => {
  const spotLightTarget = useRef<THREE.Object3D>(null);
  
  useMemo(() => {
    if (spotLightTarget.current) {
      spotLightTarget.current.position.set(0, 0, 0);
    }
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0.5, 5], fov: 45 }}
      gl={{ 
        antialias: true, 
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      }}
      shadows={{ 
        type: THREE.PCFSoftShadowMap,
        autoUpdate: true,
      }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <color attach="background" args={['#030408']} />
      <fog attach="fog" args={['#030408', 5, 20]} />
      
      {/* Lighting */}
      <ambientLight color="#001a33" intensity={0.5} />
      
      {/* Main key light - blue neon */}
      <directionalLight
        position={[3, 5, 3]}
        color="#00d4ff"
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.1}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0001}
      />
      
      {/* Rim light - cyan */}
      <directionalLight
        position={[-3, 3, -3]}
        color="#00ffff"
        intensity={1}
        castShadow={false}
      />
      
      {/* Fill light - warm */}
      <directionalLight
        position={[0, -3, 0]}
        color="#004490"
        intensity={0.5}
        castShadow={false}
      />
      
      {/* Point lights for glow */}
      <pointLight position={[0, 2, 0]} color="#00d4ff" intensity={1} distance={10} decay={2} />
      <pointLight position={[0, -1, 0]} color="#0071e3" intensity={0.5} distance={5} decay={2} />
      
      {/* Spotlight for dramatic effect */}
      <spotLight
        position={[0, 5, 0]}
        target={spotLightTarget.current}
        color="#00d4ff"
        intensity={3}
        angle={0.5}
        penumbra={0.5}
        decay={2}
        distance={15}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      
      {/* Scene Objects */}
      <ProcessorGeometry />
      <ParticleSystem count={800} />
      <LightBeams />
      <FloatingGeometry />
      
      {/* Ground plane for shadows */}
      <mesh
        position={[0, -0.2, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        scale={20}
      >
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#030408"
          transparent
          opacity={0.3}
          depthWrite={false}
        />
      </mesh>
      
      {/* Camera Controls */}
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        enableRotate={true}
        autoRotate={false}
        autoRotateSpeed={0.5}
        minDistance={3}
        maxDistance={10}
        minPolarAngle={0.3}
        maxPolarAngle={Math.PI / 2 - 0.1}
        dampingFactor={0.05}
      />
      
      <PerspectiveCamera makeDefault position={[0, 0.5, 5]} fov={45} />
    </Canvas>
  );
};

// Export individual components for reuse
export { ProcessorGeometry, ParticleSystem, LightBeams, FloatingGeometry };