import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function FloatingObjects() {
  const group = useRef();

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime / 8;
    }
  });

  return (
    <group ref={group}>
      <mesh position={[-1.4, 0.4, 0]}>
        <icosahedronGeometry args={[0.8, 0]} />
        <meshStandardMaterial color="#60a5fa" metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[1.3, -0.6, -0.5]} rotation={[0.4, 0.6, 0.2]}>
        <torusKnotGeometry args={[0.35, 0.12, 120, 16]} />
        <meshStandardMaterial color="#ec4899" metalness={0.45} roughness={0.3} />
      </mesh>
      <mesh position={[0.2, -1.1, 0.8]} rotation={[0.8, 0.2, 0.3]}>
        <boxGeometry args={[0.7, 0.7, 0.7]} />
        <meshStandardMaterial color="#22c55e" metalness={0.5} roughness={0.25} />
      </mesh>
    </group>
  );
}

export { FloatingObjects };
