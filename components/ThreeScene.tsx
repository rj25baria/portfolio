"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float, PerspectiveCamera } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";
import { EffectComposer, Bloom, Noise, Vignette, ChromaticAberration } from "@react-three/postprocessing";

function FloatingParticles({ count = 200 }) {
  const points = useRef<THREE.Points>(null!);
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20; // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20; // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20; // z
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    const { clock, mouse } = state;
    if (points.current) {
      points.current.rotation.y = clock.getElapsedTime() * 0.05;
      points.current.rotation.x = mouse.y * 0.1;
      points.current.rotation.y += mouse.x * 0.1;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesPosition.length / 3}
          array={particlesPosition}
          itemSize={3}
          args={[particlesPosition, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00f3ff"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

function FloatingShapes() {
  return (
    <group>
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[-4, 2, -10]}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#bd00ff"
            emissive="#bd00ff"
            emissiveIntensity={2}
            roughness={0}
            metalness={1}
          />
        </mesh>
      </Float>
      
      <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
        <mesh position={[5, -2, -8]}>
          <octahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial
            color="#00f3ff"
            emissive="#00f3ff"
            emissiveIntensity={2}
            roughness={0}
            metalness={1}
          />
        </mesh>
      </Float>

      <Float speed={1} rotationIntensity={2} floatIntensity={1}>
        <mesh position={[0, 4, -15]}>
          <torusGeometry args={[2, 0.2, 16, 100]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={1}
            roughness={0}
            metalness={1}
          />
        </mesh>
      </Float>
    </group>
  );
}

function Rig() {
    useFrame((state) => {
        state.camera.position.lerp(
            new THREE.Vector3(state.mouse.x * 1, state.mouse.y * 1, 5),
            0.05
        );
        state.camera.lookAt(0, 0, 0);
    });
    return null;
}

export default function ThreeScene() {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 bg-[#0b0c10]">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <color attach="background" args={["#0b0c10"]} />
        <fog attach="fog" args={["#0b0c10", 5, 25]} />
        
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#00f3ff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#bd00ff" />
        <spotLight position={[0, 10, 0]} intensity={2} color="#ffffff" angle={0.5} penumbra={1} />
        
        <Stars radius={100} depth={50} count={7000} factor={4} saturation={0} fade speed={1.5} />
        <FloatingParticles count={400} />
        <FloatingShapes />
        <Rig />

        <EffectComposer>
            <Bloom 
                intensity={1.5} 
                luminanceThreshold={0.2} 
                luminanceSmoothing={0.9} 
                height={300} 
            />
            <Noise opacity={0.05} />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
            <ChromaticAberration offset={new THREE.Vector2(0.001, 0.001)} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
