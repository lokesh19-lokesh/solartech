import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, MeshDistortMaterial } from "@react-three/drei";

// Sun component with solar energy theme
const Sun = () => {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.y += 0.01;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -10]}>
      <sphereGeometry args={[2, 32, 32]} />
      <MeshDistortMaterial
        color="#FFD700"
        attach="material"
        distort={0.3}
        speed={2}
        roughness={0}
        metalness={0.8}
      />
    </mesh>
  );
};

// Solar Panel component
const SolarPanel = ({ position, rotation }) => {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.y += 0.005;
  });

  return (
    <group ref={meshRef} position={position} rotation={rotation}>
      {/* Panel base */}
      <mesh>
        <boxGeometry args={[3, 0.1, 2]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      {/* Solar cells */}
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} position={[(i % 4) * 0.7 - 1.05, 0.06, Math.floor(i / 4) * 0.7 - 0.35]}>
          <boxGeometry args={[0.6, 0.02, 0.6]} />
          <meshStandardMaterial color="#000" />
        </mesh>
      ))}
    </group>
  );
};

// Energy particles representing solar energy flow
const EnergyParticles = () => {
  const particlesRef = useRef();

  useFrame((state) => {
    particlesRef.current.rotation.y += 0.002;
    particlesRef.current.children.forEach((particle, i) => {
      particle.position.y += Math.sin(state.clock.elapsedTime + i) * 0.01;
    });
  });

  const particles = Array.from({ length: 50 }, (_, i) => (
    <mesh
      key={i}
      // position={[
      //   (Math.random() - 0.5) * 20,
      //   (Math.random() - 0.5) * 20,
      //   (Math.random() - 0.5) * 10 - 5,
      // ]}
      position={[
  (Math.random() - 0.5) * 6,
  (Math.random() - 0.5) * 6,
  (Math.random() - 0.5) * 4 - 4,
]}
    >
      <sphereGeometry args={[0.05, 8, 8]} />
      <meshBasicMaterial color="#00FF00" />
    </mesh>
  ));

  return <group ref={particlesRef}>{particles}</group>;
};

export default function ThreeBackground() {
  return (
    <Canvas
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
      }}
      camera={{ position: [0, 0, 5], fov: 75 }}
    >
      {/* Ambient light */}
      <ambientLight intensity={0.5} />

      {/* Directional light from sun */}
      <directionalLight position={[0, 0, -10]} intensity={1} color="#FFD700" />

      {/* Stars background representing space/solar system */}
      <Stars radius={100} depth={40} count={4000} factor={3} saturation={0} fade />

      {/* Sun */}
      <Sun />

      {/* Solar Panels */}
      <SolarPanel position={[-5, -2, -5]} rotation={[0, Math.PI / 4, 0]} />
      <SolarPanel position={[5, -2, -5]} rotation={[0, -Math.PI / 4, 0]} />
      <SolarPanel position={[0, 2, -8]} rotation={[Math.PI / 6, 0, 0]} />

      {/* Energy particles */}
      <EnergyParticles />

      {/* Soft moving camera */}
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  );
}
