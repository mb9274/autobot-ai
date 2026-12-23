export default function RobotArm({
  side = 1,
  materials,
  shoulderRef,
  elbowRef,
}) {
  return (
    <group ref={shoulderRef} position={[side * 0.68, 0.54, 0]} userData={{ part: 'arm' }}>
      {/* Shoulder Joint & Armored Pauldron */}
      <mesh material={materials.darkMetal} castShadow>
        <sphereGeometry args={[0.135, 24, 24]} />
      </mesh>
      <mesh
        position={[side * 0.05, 0.05, 0]}
        rotation={[0, 0, -side * 0.35]}
        material={materials.armorIndigo}
        castShadow
      >
        <sphereGeometry args={[0.155, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
      </mesh>
      <mesh
        position={[side * 0.075, 0.04, 0]}
        rotation={[0, Math.PI / 2, 0]}
        material={materials.cyanGlow}
      >
        <torusGeometry args={[0.125, 0.014, 12, 28]} />
      </mesh>

      {/* Upper Arm */}
      <mesh
        position={[side * 0.04, -0.23, 0]}
        rotation={[0, 0, side * 0.1]}
        material={materials.armorPurple}
        castShadow
      >
        <capsuleGeometry args={[0.085, 0.26, 12, 24]} />
      </mesh>

      {/* Elbow Pivot */}
      <group ref={elbowRef} position={[side * 0.07, -0.46, 0]}>
        <mesh material={materials.darkMetal} castShadow>
          <sphereGeometry args={[0.086, 20, 20]} />
        </mesh>

        {/* Sculpted Forearm */}
        <mesh
          position={[0, -0.21, 0.03]}
          rotation={[-0.14, 0, 0]}
          material={materials.armorIndigo}
          castShadow
        >
          <cylinderGeometry args={[0.09, 0.075, 0.36, 24]} />
        </mesh>
        {/* Forearm Cyan Energy Strip */}
        <mesh
          position={[side * 0.08, -0.2, 0.04]}
          rotation={[-0.14, 0, 0]}
          material={materials.cyanGlow}
        >
          <boxGeometry args={[0.016, 0.24, 0.03]} />
        </mesh>

        {/* Wrist Ring */}
        <mesh
          position={[0, -0.39, 0.06]}
          rotation={[Math.PI / 2 - 0.14, 0, 0]}
          material={materials.silverAccent}
        >
          <torusGeometry args={[0.068, 0.012, 12, 24]} />
        </mesh>

        {/* Detailed 4-Finger Hand + Glowing Cyan Palm Orb */}
        <group position={[0, -0.47, 0.08]} userData={{ part: 'hand' }}>
          <mesh material={materials.armorPurple} castShadow>
            <boxGeometry args={[0.115, 0.12, 0.07]} />
          </mesh>
          {/* Glowing Cyan Palm Orb */}
          <mesh position={[0, 0, 0.038]} material={materials.cyanGlow}>
            <sphereGeometry args={[0.028, 16, 16]} />
          </mesh>
          {/* Thumb */}
          <mesh
            position={[-side * 0.065, -0.01, 0.03]}
            rotation={[0.3, 0, -side * 0.55]}
            material={materials.darkMetal}
          >
            <capsuleGeometry args={[0.017, 0.045, 8, 12]} />
          </mesh>
          {/* 4 Articulated Fingers */}
          {[-0.042, -0.014, 0.014, 0.042].map((fx, i) => (
            <mesh
              key={i}
              position={[fx, -0.085, 0]}
              material={materials.darkMetal}
            >
              <capsuleGeometry args={[0.014, 0.055, 8, 12]} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
