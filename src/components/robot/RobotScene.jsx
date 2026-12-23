import { Canvas } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import RobotModel from './RobotModel';

export default function RobotScene({
  mood = 'idle',
  isSpeaking = false,
  onRobotClick,
}) {
  return (
    <Canvas
      shadows={{ type: THREE.PCFShadowMap }}
      dpr={[1, 2]}
      camera={{ position: [0, 0.45, 7.2], fov: 36 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      {/* Realistic Studio & Futuristic Lighting */}
      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#c7d2fe', '#090d1f', 1.1]} />

      <directionalLight
        position={[4, 7, 6]}
        intensity={2.4}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Electric-blue & cyan rim lights */}
      <pointLight position={[-3.2, 1.5, 3]} intensity={14} color="#00e5ff" />
      <pointLight position={[3.2, 2.2, -2]} intensity={12} color="#6366f1" />
      <pointLight position={[0, -2.1, 1.2]} intensity={10} color="#0ea5e9" />

      <RobotModel
        mood={mood}
        isSpeaking={isSpeaking}
        onClick={onRobotClick}
      />

      {/* Soft Realistic Shadow Beneath Hovering Robot */}
      <ContactShadows
        position={[0, -1.78, 0]}
        opacity={0.55}
        scale={5.5}
        blur={2.4}
        far={3.5}
        color="#020617"
      />
    </Canvas>
  );
}
