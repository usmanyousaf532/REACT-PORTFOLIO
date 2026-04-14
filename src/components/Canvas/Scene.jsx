import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { FloatingObjects } from './FloatingObjects';

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <Stars radius={20} depth={50} count={1200} factor={5} saturation={0} fade />
      <FloatingObjects />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  );
}

export default Scene;
