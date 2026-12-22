import * as THREE from 'three';

export function createRobotMaterials() {
  return {
    armorPurple: new THREE.MeshPhysicalMaterial({
      color: 0x261758, // Deep midnight purple
      metalness: 0.42,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    }),
    armorIndigo: new THREE.MeshPhysicalMaterial({
      color: 0x312e81, // Rich indigo
      metalness: 0.38,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    }),
    darkMetal: new THREE.MeshStandardMaterial({
      color: 0x0f172a, // Dark metallic inner frame
      metalness: 0.85,
      roughness: 0.28,
    }),
    silverAccent: new THREE.MeshStandardMaterial({
      color: 0xcbd5e1, // Subtle silver accents
      metalness: 0.9,
      roughness: 0.18,
    }),
    cyanGlow: new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x00d4ff,
      emissiveIntensity: 2.2,
      roughness: 0.15,
    }),
    electricBlueGlow: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x2563eb,
      emissiveIntensity: 1.8,
      roughness: 0.2,
    }),
  };
}
