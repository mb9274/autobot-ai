import { useMemo } from 'react';
import * as THREE from 'three';

function createEmblemTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 256, 256);

  // Glowing cyan diamond geometric emblem matching concept art
  ctx.save();
  ctx.translate(128, 128);
  ctx.shadowColor = '#00e5ff';
  ctx.shadowBlur = 24;

  // Outer diamond
  ctx.strokeStyle = '#00e5ff';
  ctx.lineWidth = 14;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -86);
  ctx.lineTo(82, 0);
  ctx.lineTo(0, 86);
  ctx.lineTo(-82, 0);
  ctx.closePath();
  ctx.stroke();

  // Inner upward twin-chevron crystal
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.moveTo(0, -54);
  ctx.lineTo(44, 6);
  ctx.lineTo(14, 6);
  ctx.lineTo(14, 46);
  ctx.lineTo(-14, 46);
  ctx.lineTo(-14, 6);
  ctx.lineTo(-44, 6);
  ctx.closePath();
  ctx.fill();

  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function RobotTorso({ materials }) {
  const emblemTex = useMemo(() => createEmblemTexture(), []);

  return (
    <group userData={{ part: 'body' }}>
      {/* Pelvis / Hip Armor */}
      <mesh position={[0, -0.38, 0]} material={materials.armorIndigo} castShadow>
        <cylinderGeometry args={[0.38, 0.32, 0.28, 32]} />
      </mesh>
      {/* Glowing Cyan Waist Indicator Bars */}
      <mesh position={[0, -0.25, 0.36]} material={materials.cyanGlow}>
        <boxGeometry args={[0.18, 0.025, 0.02]} />
      </mesh>
      <mesh position={[0, -0.32, 0.35]} material={materials.cyanGlow}>
        <boxGeometry args={[0.12, 0.022, 0.02]} />
      </mesh>

      {/* Main Armored Chest */}
      <mesh
        position={[0, 0.22, 0]}
        scale={[1.05, 1.04, 0.86]}
        material={materials.armorPurple}
        castShadow
      >
        <sphereGeometry args={[0.56, 48, 48]} />
      </mesh>

      {/* Glowing Cyan V-Chevron Chest Trim Lines */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.28, 0.3, 0.44]}
          rotation={[0.25, side * 0.38, -side * 0.55]}
          material={materials.cyanGlow}
        >
          <boxGeometry args={[0.28, 0.022, 0.02]} />
        </mesh>
      ))}

      {/* Silver Collar Trim */}
      <mesh
        position={[0, 0.62, 0.05]}
        rotation={[0.2, 0, 0]}
        material={materials.silverAccent}
        castShadow
      >
        <torusGeometry args={[0.3, 0.05, 16, 40]} />
      </mesh>

      {/* Unique Glowing Geometric Chest Emblem */}
      <mesh position={[0, 0.24, 0.495]} userData={{ part: 'emblem' }}>
        <planeGeometry args={[0.36, 0.36]} />
        <meshBasicMaterial map={emblemTex} transparent />
      </mesh>

      {/* Articulated Neck */}
      <mesh position={[0, 0.84, 0]} material={materials.darkMetal} castShadow>
        <cylinderGeometry args={[0.16, 0.2, 0.24, 32]} />
      </mesh>
      <mesh
        position={[0, 0.82, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        material={materials.cyanGlow}
      >
        <torusGeometry args={[0.175, 0.015, 12, 32]} />
      </mesh>
    </group>
  );
}
