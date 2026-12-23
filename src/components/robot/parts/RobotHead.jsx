import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function drawDigitalFace(ctx, mood, time, blinkAmount, isSpeaking) {
  const w = 512;
  const h = 256;
  ctx.clearRect(0, 0, w, h);

  // Glossy dark obsidian visor background
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#070b18');
  bg.addColorStop(1, '#02040a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle top glass reflection
  ctx.fillStyle = 'rgba(255, 255, 255, 0.055)';
  ctx.beginPath();
  ctx.ellipse(256, 34, 195, 36, 0, 0, Math.PI * 2);
  ctx.fill();

  const isListening = mood === 'listening';
  const isThinking = mood === 'thinking';
  const isSpeakingState = mood === 'speaking' || isSpeaking;
  const isSuccess = mood === 'success';
  const isError = mood === 'error';
  const isWelcome = mood === 'welcome';

  const eyeColor = isError
    ? '#fb7185'
    : isListening
      ? '#00f5ff'
      : '#00d8ff';

  ctx.save();
  ctx.shadowColor = isError ? 'rgba(251,113,133,0.9)' : 'rgba(0,224,255,0.95)';
  ctx.shadowBlur = isListening ? 30 : 20;
  ctx.strokeStyle = eyeColor;
  ctx.fillStyle = eyeColor;

  const leftX = 176;
  const rightX = 336;
  const eyeY = 122;

  if (isSuccess) {
    // Happy crescent eyes
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(leftX, eyeY + 8, 30, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rightX, eyeY + 8, 30, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (isError) {
    // Concerned angled eyebrows & dimmed eyes
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(leftX - 30, eyeY - 38);
    ctx.lineTo(leftX + 24, eyeY - 22);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(rightX + 30, eyeY - 38);
    ctx.lineTo(rightX - 24, eyeY - 22);
    ctx.stroke();

    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(leftX, eyeY + 4, 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rightX, eyeY + 4, 24, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // Concept-art style: expressive glowing cyan ring eyes with inner dark pupil, specular highlight, and curved brow
    const shiftX = isThinking ? Math.sin(time * 2.8) * 12 : 0;
    const scaleY = Math.max(0.08, 1 - blinkAmount);
    const radius = isListening ? 36 : 33;

    [leftX + shiftX, rightX + shiftX].forEach((cx, idx) => {
      // Curved glowing eyebrow
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      const browTilt = isThinking && idx === 1 ? -10 : 0;
      ctx.arc(cx, eyeY - 24 + browTilt, 34, Math.PI * 1.18, Math.PI * 1.82);
      ctx.stroke();

      // Glowing outer eye ring
      ctx.save();
      ctx.translate(cx, eyeY);
      ctx.scale(1, scaleY);

      ctx.fillStyle = '#031229';
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.lineWidth = 9;
      ctx.strokeStyle = eyeColor;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Bright cyan/white specular catchlight
      if (blinkAmount < 0.5) {
        ctx.fillStyle = '#cffafe';
        ctx.beginPath();
        ctx.ellipse(-9, -11, 10, 7, -0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  // Friendly glowing smile / lip-sync mouth
  ctx.strokeStyle = eyeColor;
  ctx.fillStyle = eyeColor;
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';

  if (isSpeakingState) {
    const openH = 7 + Math.abs(Math.sin(time * 15)) * 15;
    ctx.beginPath();
    ctx.ellipse(256, 178, 22, openH, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (isError) {
    ctx.beginPath();
    ctx.arc(256, 198, 20, Math.PI * 1.18, Math.PI * 1.82);
    ctx.stroke();
  } else if (isThinking) {
    ctx.beginPath();
    ctx.moveTo(238, 178);
    ctx.lineTo(274, 174);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(
      256,
      isSuccess || isWelcome ? 162 : 165,
      isSuccess || isWelcome ? 28 : 24,
      Math.PI * 0.16,
      Math.PI * 0.84
    );
    ctx.stroke();
  }

  ctx.restore();
}

export default function RobotHead({
  headRef,
  materials,
  mood = 'idle',
  isSpeaking = false,
}) {
  const { ctx, texture } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const context = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return { ctx: context, texture: tex };
  }, []);

  const visorMatRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const blinkCycle = t % 4.2;
    const blinkAmount =
      blinkCycle > 4.02
        ? Math.sin(((blinkCycle - 4.02) / 0.18) * Math.PI)
        : 0;
    drawDigitalFace(ctx, mood, t, blinkAmount, isSpeaking);
    texture.needsUpdate = true;
  });

  return (
    <group ref={headRef} position={[0, 1.38, 0]} userData={{ part: 'head' }}>
      {/* Main Midnight-Purple Armored Helmet */}
      <mesh scale={[1.18, 0.96, 0.98]} material={materials.armorPurple} castShadow userData={{ part: 'head' }}>
        <sphereGeometry args={[0.72, 48, 48]} />
      </mesh>

      {/* Forehead Glowing Cyan Trim Arc (symmetric & flush on front +Z helmet) */}
      <group scale={[1.18, 0.96, 0.98]} rotation={[Math.PI * 0.3, 0, 0]}>
        <mesh rotation={[0, 0, Math.PI * 0.22]} material={materials.cyanGlow}>
          <torusGeometry args={[0.73, 0.016, 12, 48, Math.PI * 0.56]} />
        </mesh>
      </group>

      {/* Sleek Antenna with Glowing Cyan Orb */}
      <mesh position={[0, 0.82, -0.02]} material={materials.darkMetal}>
        <cylinderGeometry args={[0.022, 0.032, 0.3, 16]} />
      </mesh>
      <mesh position={[0, 0.99, -0.02]} material={materials.cyanGlow}>
        <sphereGeometry args={[0.072, 24, 24]} />
      </mesh>

      {/* Silver & Cyan-Lit Ear Headphones */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.85, 0, 0]} userData={{ part: 'cheeks' }}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={materials.silverAccent} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.13, 32]} />
          </mesh>
          <mesh
            position={[side * 0.068, 0, 0]}
            rotation={[0, Math.PI / 2, 0]}
            material={materials.cyanGlow}
          >
            <torusGeometry args={[0.155, 0.024, 16, 36]} />
          </mesh>
        </group>
      ))}

      {/* Glossy Dark Digital Face Screen (+Z front) */}
      <mesh position={[0, -0.02, 0.02]} scale={[1.18, 0.96, 1.0]} userData={{ part: 'face' }}>
        <sphereGeometry
          args={[0.745, 48, 48, Math.PI / 2 - 0.8, 1.6, 0.94, 1.24]}
        />
        <meshPhysicalMaterial
          ref={visorMatRef}
          map={texture}
          emissiveMap={texture}
          emissive="#ffffff"
          emissiveIntensity={0.95}
          roughness={0.05}
          metalness={0.1}
          clearcoat={1.0}
        />
      </mesh>
    </group>
  );
}
