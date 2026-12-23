export default function RobotLeg({ side = 1, materials, hipRef, kneeRef }) {
  const x = side * 0.27;

  return (
    <group ref={hipRef} position={[x, -0.5, 0]} userData={{ part: 'feet' }}>
      {/* Hip Ball Joint */}
      <mesh material={materials.darkMetal} castShadow>
        <sphereGeometry args={[0.13, 24, 24]} />
      </mesh>

      {/* Armored Thigh with Cyan Trim */}
      <mesh position={[0, -0.26, 0]} material={materials.armorPurple} castShadow>
        <capsuleGeometry args={[0.125, 0.26, 12, 24]} />
      </mesh>
      <mesh position={[side * 0.115, -0.25, 0.02]} material={materials.cyanGlow}>
        <boxGeometry args={[0.022, 0.22, 0.05]} />
      </mesh>

      {/* Knee Joint + Silver Knee Guard */}
      <group ref={kneeRef} position={[0, -0.54, 0]}>
        <mesh material={materials.darkMetal} castShadow>
          <sphereGeometry args={[0.11, 24, 24]} />
        </mesh>
        <mesh position={[0, 0.02, 0.1]} material={materials.silverAccent} castShadow>
          <boxGeometry args={[0.12, 0.14, 0.06]} />
        </mesh>
        <mesh position={[0, 0.02, 0.132]} material={materials.cyanGlow}>
          <boxGeometry args={[0.06, 0.08, 0.015]} />
        </mesh>

        {/* Chunky Futuristic Shin Greave */}
        <mesh position={[0, -0.28, 0.01]} material={materials.armorIndigo} castShadow>
          <cylinderGeometry args={[0.115, 0.145, 0.44, 24]} />
        </mesh>
        {/* Front Cyan Shin Line */}
        <mesh position={[0, -0.26, 0.132]} rotation={[-0.08, 0, 0]} material={materials.cyanGlow}>
          <boxGeometry args={[0.024, 0.28, 0.015]} />
        </mesh>

        {/* Silver Ankle Discs */}
        <mesh
          position={[side * 0.14, -0.45, 0]}
          rotation={[0, 0, Math.PI / 2]}
          material={materials.silverAccent}
          castShadow
        >
          <cylinderGeometry args={[0.075, 0.075, 0.05, 24]} />
        </mesh>
        <mesh
          position={[side * 0.168, -0.45, 0]}
          rotation={[0, Math.PI / 2, 0]}
          material={materials.cyanGlow}
        >
          <torusGeometry args={[0.045, 0.012, 12, 24]} />
        </mesh>

        {/* Chunky Futuristic Robotic Boot */}
        <group position={[0, -0.54, 0.08]}>
          <mesh material={materials.armorPurple} castShadow>
            <boxGeometry args={[0.25, 0.13, 0.38]} />
          </mesh>
          {/* Glowing Cyan Toe Trim */}
          <mesh position={[0, -0.02, 0.185]} material={materials.cyanGlow}>
            <boxGeometry args={[0.2, 0.025, 0.02]} />
          </mesh>
          {/* Dark Metallic Sole */}
          <mesh position={[0, -0.075, 0]} material={materials.darkMetal}>
            <boxGeometry args={[0.27, 0.04, 0.4]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
