import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { createRobotMaterials } from './parts/RobotMaterials';
import RobotHead from './parts/RobotHead';
import RobotTorso from './parts/RobotTorso';
import RobotArm from './parts/RobotArm';
import RobotLeg from './parts/RobotLeg';

const lerp = (a, b, f) => a + (b - a) * f;

/**
 * Modular RobotModel wrapper.
 * Supports swapping in a rigged Blender GLB (/models/autobot.glb) via useGLTF
 * while preserving independent head, arm, and hand pivot kinematics.
 */
export default function RobotModel({
  mood = 'idle',
  isSpeaking = false,
  onClick,
  onPartTouched,
  targetPos = [0, 0]
}) {
  const rootRef = useRef();
  const headRef = useRef();
  const leftShoulderRef = useRef();
  const leftElbowRef = useRef();
  const rightShoulderRef = useRef();
  const rightElbowRef = useRef();
  const leftHipRef = useRef();
  const leftKneeRef = useRef();
  const rightHipRef = useRef();
  const rightKneeRef = useRef();

  const materials = useMemo(() => createRobotMaterials(), []);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    const s = 0.1;

    // --- Spatial 3D Movement and Walking Kinematics ---
    let currentX = rootRef.current?.position.x || 0;
    let currentZ = rootRef.current?.position.z || 0;
    
    const dx = targetPos[0] - currentX;
    const dz = targetPos[1] - currentZ;
    const distanceToTarget = Math.sqrt(dx * dx + dz * dz);
    const isWalking = distanceToTarget > 0.05;

    let targetY = -0.05 + Math.sin(t * 2.0) * 0.06;
    let lShoulderX = Math.sin(t * 2.0) * 0.04;
    let lShoulderY = 0;
    let lShoulderZ = -0.1;
    let lElbowX = -0.18;
    let lElbowZ = 0;
    
    let rShoulderX = -Math.sin(t * 2.0) * 0.04;
    let rShoulderY = 0;
    let rShoulderZ = 0.1;
    let rElbowX = -0.18;
    let rElbowZ = 0;
    
    let lHipX = 0;
    let lKneeX = 0;
    let rHipX = 0;
    let rKneeX = 0;

    let headRotX = -pointer.y * 0.12;
    let headRotY = pointer.x * 0.25;
    let headRotZ = 0;

    let targetRotY = 0; // Body rotation

    if (isWalking) {
      // 1. Rotate body to face target
      targetRotY = Math.atan2(dx, dz);
      
      // 2. Move body towards target in world space
      const speed = 1.8 * 0.016; // rough delta time approximation
      currentX += (dx / distanceToTarget) * speed;
      currentZ += (dz / distanceToTarget) * speed;
      
      // 3. Walk Cycle Kinematics
      const stride = Math.sin(t * 6.5);
      const strideCos = Math.cos(t * 6.5);
      
      targetY = -0.05 + Math.abs(strideCos) * 0.06; // Head bob
      lHipX = stride * 0.48;
      rHipX = -stride * 0.48;
      lKneeX = Math.max(0, -strideCos * 0.55);
      rKneeX = Math.max(0, strideCos * 0.55);
      
      // Arms swing opposite to legs
      lShoulderX = -stride * 0.45;
      rShoulderX = stride * 0.45;
      lElbowX = -0.25;
      rElbowX = -0.25;
      
      // Head looks around slightly while walking
      headRotY = Math.sin(t * 3.25) * 0.06;
    } else {
      // Idle / Stationary animations
      if (mood === 'welcome') {
      // Natural outward-and-upward right-hand wave with palm facing viewer
      targetY = -0.02 + Math.sin(t * 2.4) * 0.05;
      rShoulderZ = 2.15;
      rShoulderX = -0.25;
      rShoulderY = 0.35;
      rElbowX = -0.55;
      rElbowZ = Math.sin(t * 6.5) * 0.36;
      lShoulderZ = -0.14;
      headRotZ = -0.06;
      headRotY = Math.sin(t * 2.0) * 0.1;
    } else if (mood === 'listening') {
      headRotY = pointer.x * 0.28;
      headRotX = -0.06;
      headRotZ = 0.07;
    } else if (mood === 'thinking') {
      // Right hand raised naturally toward chin
      rShoulderX = -1.15;
      rShoulderZ = -0.22;
      rElbowX = -1.25;
      rElbowZ = -0.35;
      lShoulderZ = -0.12;
      headRotZ = -0.09;
      headRotY = Math.sin(t * 1.4) * 0.16;
      headRotX = -0.08;
    } else if (mood === 'speaking' || isSpeaking) {
      lShoulderX = -0.25 + Math.sin(t * 4) * 0.08;
      rShoulderX = -0.25 + Math.cos(t * 4) * 0.08;
      lElbowX = -0.4;
      rElbowX = -0.4;
      headRotY = Math.sin(t * 2.2) * 0.08;
    } else if (mood === 'success') {
      // Both arms raised outward & up in celebration
      targetY = 0.06 + Math.abs(Math.sin(t * 5)) * 0.12;
      lShoulderZ = -2.18;
      rShoulderZ = 2.18;
      lElbowX = -0.35;
      rElbowX = -0.35;
      headRotX = -0.06;
    } else if (mood === 'error') {
      headRotY = Math.sin(t * 8) * 0.14;
      headRotX = 0.12;
      lShoulderZ = -0.22;
      rShoulderZ = 0.22;
    }
    }

    if (rootRef.current) {
      if (isWalking) {
        rootRef.current.position.x = currentX;
        rootRef.current.position.z = currentZ;
        // Smoothly rotate the body to face the walking direction
        let diff = targetRotY - rootRef.current.rotation.y;
        while (diff < -Math.PI) diff += Math.PI * 2;
        while (diff > Math.PI) diff -= Math.PI * 2;
        rootRef.current.rotation.y += diff * 0.1;
      } else {
        // Smoothly return body rotation to face front
        rootRef.current.rotation.y = lerp(rootRef.current.rotation.y, 0, s);
      }
      rootRef.current.position.y = lerp(rootRef.current.position.y, targetY, s);
    }
    if (headRef.current) {
      headRef.current.rotation.x = lerp(headRef.current.rotation.x, headRotX, s);
      headRef.current.rotation.y = lerp(headRef.current.rotation.y, headRotY, s);
      headRef.current.rotation.z = lerp(headRef.current.rotation.z, headRotZ, s);
    }
    if (leftShoulderRef.current && leftElbowRef.current) {
      leftShoulderRef.current.rotation.x = lerp(leftShoulderRef.current.rotation.x, lShoulderX, s);
      leftShoulderRef.current.rotation.y = lerp(leftShoulderRef.current.rotation.y, lShoulderY, s);
      leftShoulderRef.current.rotation.z = lerp(leftShoulderRef.current.rotation.z, lShoulderZ, s);
      leftElbowRef.current.rotation.x = lerp(leftElbowRef.current.rotation.x, lElbowX, s);
      leftElbowRef.current.rotation.z = lerp(leftElbowRef.current.rotation.z, lElbowZ, s);
    }
    if (rightShoulderRef.current && rightElbowRef.current) {
      rightShoulderRef.current.rotation.x = lerp(rightShoulderRef.current.rotation.x, rShoulderX, s);
      rightShoulderRef.current.rotation.y = lerp(rightShoulderRef.current.rotation.y, rShoulderY, s);
      rightShoulderRef.current.rotation.z = lerp(rightShoulderRef.current.rotation.z, rShoulderZ, s);
      rightElbowRef.current.rotation.x = lerp(rightElbowRef.current.rotation.x, rElbowX, s);
      rightElbowRef.current.rotation.z = lerp(rightElbowRef.current.rotation.z, rElbowZ, s);
    }
    if (leftHipRef.current && leftKneeRef.current) {
      leftHipRef.current.rotation.x = lerp(leftHipRef.current.rotation.x, lHipX, s);
      leftKneeRef.current.rotation.x = lerp(leftKneeRef.current.rotation.x, lKneeX, s);
    }
    if (rightHipRef.current && rightKneeRef.current) {
      rightHipRef.current.rotation.x = lerp(rightHipRef.current.rotation.x, rHipX, s);
      rightKneeRef.current.rotation.x = lerp(rightKneeRef.current.rotation.x, rKneeX, s);
    }
  });

  return (
    <group
      ref={rootRef}
      onClick={(e) => {
        e.stopPropagation();
        const part = e.object.userData?.part;
        if (part && onPartTouched) {
          onPartTouched(part);
        } else if (onClick) {
          onClick();
        }
      }}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      <RobotTorso materials={materials} />
      <RobotHead
        headRef={headRef}
        materials={materials}
        mood={mood}
        isSpeaking={isSpeaking}
      />
      <RobotArm side={-1} materials={materials} shoulderRef={leftShoulderRef} elbowRef={leftElbowRef} />
      <RobotArm side={1} materials={materials} shoulderRef={rightShoulderRef} elbowRef={rightElbowRef} />
      <RobotLeg side={-1} materials={materials} hipRef={leftHipRef} kneeRef={leftKneeRef} />
      <RobotLeg side={1} materials={materials} hipRef={rightHipRef} kneeRef={rightKneeRef} />
    </group>
  );
}
