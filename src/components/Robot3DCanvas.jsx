import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function drawFaceCanvas(ctx, mood, time, blinkAmount, isSpeaking) {
  const w = 512;
  const h = 256;
  ctx.clearRect(0, 0, w, h);

  // Glossy black digital face screen
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#090e1c');
  bgGrad.addColorStop(1, '#02040a');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle glass reflection highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
  ctx.beginPath();
  ctx.ellipse(256, 38, 210, 44, 0, 0, Math.PI * 2);
  ctx.fill();

  const isListening = mood === 'listening';
  const isThinking = mood === 'thinking';
  const isWorking = mood === 'working';
  const isWelcome = mood === 'welcome';
  const isWalking = mood === 'walking';
  const isSuccess = mood === 'success' || mood === 'completed';
  const isError = mood === 'error';

  const primaryColor = isError
    ? '#fb7185'
    : isThinking
      ? '#a855f7'
      : isListening
        ? '#00f0ff'
        : '#00d4ff';

  const glowColor = isError
    ? 'rgba(251, 113, 133, 0.85)'
    : isThinking
      ? 'rgba(168, 85, 247, 0.85)'
      : 'rgba(0, 212, 255, 0.92)';

  ctx.save();
  ctx.shadowColor = glowColor;
  ctx.shadowBlur = isListening ? 32 : 22;
  ctx.fillStyle = primaryColor;
  ctx.strokeStyle = primaryColor;

  const leftEyeX = 178;
  const rightEyeX = 334;
  const eyeY = 108;

  if (isSuccess) {
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(leftEyeX, eyeY + 8, 28, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rightEyeX, eyeY + 8, 28, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (isError) {
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(leftEyeX - 28, eyeY - 18);
    ctx.lineTo(leftEyeX + 24, eyeY - 4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(rightEyeX + 28, eyeY - 18);
    ctx.lineTo(rightEyeX - 24, eyeY - 4);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(leftEyeX, eyeY + 10, 16, 0, Math.PI * 2);
    ctx.arc(rightEyeX, eyeY + 10, 16, 0, Math.PI * 2);
    ctx.fill();
  } else if (isThinking) {
    const shiftX = Math.sin(time * 2.8) * 12;
    ctx.beginPath();
    ctx.roundRect(leftEyeX - 24 + shiftX, eyeY - 18, 48, 36, 16);
    ctx.roundRect(rightEyeX - 24 + shiftX, eyeY - 18, 48, 36, 16);
    ctx.fill();
  } else {
    const baseHeight = isListening ? 54 : isWorking ? 42 : isWelcome ? 50 : 48;
    const currentHeight = Math.max(4, baseHeight * (1 - blinkAmount));
    const eyeWidth = isListening ? 54 : 50;

    ctx.beginPath();
    ctx.roundRect(
      leftEyeX - eyeWidth / 2,
      eyeY - currentHeight / 2,
      eyeWidth,
      currentHeight,
      20
    );
    ctx.roundRect(
      rightEyeX - eyeWidth / 2,
      eyeY - currentHeight / 2,
      eyeWidth,
      currentHeight,
      20
    );
    ctx.fill();

    if (blinkAmount < 0.5) {
      ctx.fillStyle = '#e0f7ff';
      ctx.beginPath();
      ctx.arc(leftEyeX - 10, eyeY - 10, 6, 0, Math.PI * 2);
      ctx.arc(rightEyeX - 10, eyeY - 10, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Animated friendly mouth (supports lip-sync when speaking)
  ctx.strokeStyle = primaryColor;
  ctx.fillStyle = primaryColor;
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';

  if (isSpeaking) {
    const openH = 8 + Math.abs(Math.sin(time * 16)) * 18;
    ctx.beginPath();
    ctx.ellipse(256, 174, 24, openH, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (isError) {
    ctx.beginPath();
    ctx.arc(256, 198, 22, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (isSuccess || isWelcome) {
    ctx.beginPath();
    ctx.arc(256, 158, 34, Math.PI * 0.12, Math.PI * 0.88);
    ctx.stroke();
  } else if (isThinking) {
    ctx.beginPath();
    ctx.moveTo(234, 176);
    ctx.lineTo(278, 172);
    ctx.stroke();
  } else if (isWalking) {
    ctx.beginPath();
    ctx.arc(256, 162, 24, Math.PI * 0.2, Math.PI * 0.8);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(256, 162, 26, Math.PI * 0.18, Math.PI * 0.82);
    ctx.stroke();
  }

  ctx.restore();
}

function createChestBadgeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#0ea5e9');
  grad.addColorStop(0.55, '#2563eb');
  grad.addColorStop(1, '#7c3aed');

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(12, 12, 232, 232, 48);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 116px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(255,255,255,0.7)';
  ctx.shadowBlur = 16;
  ctx.fillText('AI', 128, 134);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function Robot3DCanvas({ mood = 'idle', isSpeaking = false }) {
  const mountRef = useRef(null);
  const moodRef = useRef(mood);
  const speakingRef = useRef(isSpeaking);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    speakingRef.current = isSpeaking;
  }, [isSpeaking]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 540;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();

    // Framed so the complete humanoid robot (antenna to feet + platform) fits head-to-toe
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.85, 7.6);
    camera.lookAt(0, 0.35, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    // Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xc7d2fe, 1.3);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 8, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimBlue = new THREE.PointLight(0x00d4ff, 4.2, 14);
    rimBlue.position.set(-2.8, 1.2, 2.8);
    scene.add(rimBlue);

    const rimPurple = new THREE.PointLight(0xa855f7, 3.0, 14);
    rimPurple.position.set(2.8, 2.2, -1.5);
    scene.add(rimPurple);

    const underGlow = new THREE.PointLight(0x0ea5e9, 3.6, 6);
    underGlow.position.set(0, -1.45, 0.8);
    scene.add(underGlow);

    // Materials
    const whiteShellMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      metalness: 0.12,
      roughness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.85,
      roughness: 0.22,
    });

    const darkJointMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.72,
      roughness: 0.34,
    });

    const blueGlowMat = new THREE.MeshStandardMaterial({
      color: 0x00d4ff,
      emissive: 0x00b4ff,
      emissiveIntensity: 1.8,
      roughness: 0.2,
    });

    // Circular Futuristic Platform
    const platformGroup = new THREE.Group();
    platformGroup.position.set(0, -1.78, 0);
    scene.add(platformGroup);

    const baseDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 1.92, 0.2, 64),
      silverMat
    );
    baseDisc.receiveShadow = true;
    platformGroup.add(baseDisc);

    const topPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.48, 1.54, 0.08, 64),
      whiteShellMat
    );
    topPlate.position.y = 0.12;
    topPlate.receiveShadow = true;
    platformGroup.add(topPlate);

    const neonRingOuter = new THREE.Mesh(
      new THREE.TorusGeometry(1.66, 0.032, 16, 80),
      blueGlowMat
    );
    neonRingOuter.rotation.x = Math.PI / 2;
    neonRingOuter.position.y = 0.11;
    platformGroup.add(neonRingOuter);

    const neonRingInner = new THREE.Mesh(
      new THREE.TorusGeometry(1.22, 0.02, 16, 80),
      blueGlowMat
    );
    neonRingInner.rotation.x = Math.PI / 2;
    neonRingInner.position.y = 0.16;
    platformGroup.add(neonRingInner);

    // Full-Body Humanoid Robot Root
    const robotGroup = new THREE.Group();
    robotGroup.position.set(0, -0.05, 0);
    scene.add(robotGroup);

    // Upper Body Group (Torso, Chest, Neck, Head, Arms)
    const upperBody = new THREE.Group();
    robotGroup.add(upperBody);

    // Pelvis / Waist
    const pelvis = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.36, 0.28, 32),
      silverMat
    );
    pelvis.position.y = -0.36;
    pelvis.castShadow = true;
    robotGroup.add(pelvis);

    const waistRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.4, 0.02, 16, 48),
      blueGlowMat
    );
    waistRing.rotation.x = Math.PI / 2;
    waistRing.position.y = -0.24;
    robotGroup.add(waistRing);

    // Chest / Torso
    const torso = new THREE.Mesh(
      new THREE.SphereGeometry(0.58, 48, 48),
      whiteShellMat
    );
    torso.scale.set(1.02, 1.08, 0.85);
    torso.position.y = 0.24;
    torso.castShadow = true;
    upperBody.add(torso);

    // Illuminated AI Logo on Chest
    const badgeBezel = new THREE.Mesh(
      new THREE.BoxGeometry(0.44, 0.44, 0.08),
      silverMat
    );
    badgeBezel.position.set(0, 0.25, 0.46);
    upperBody.add(badgeBezel);

    const badgeTex = createChestBadgeTexture();
    const badgeScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.37, 0.37),
      new THREE.MeshBasicMaterial({ map: badgeTex })
    );
    badgeScreen.position.set(0, 0.25, 0.505);
    upperBody.add(badgeScreen);

    // Neck
    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.2, 0.22, 32),
      darkJointMat
    );
    neck.position.y = 0.88;
    upperBody.add(neck);

    // Large Rounded Head
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.4, 0);
    upperBody.add(headGroup);

    const headShell = new THREE.Mesh(
      new THREE.SphereGeometry(0.72, 48, 48),
      whiteShellMat
    );
    headShell.scale.set(1.16, 0.96, 0.98);
    headShell.castShadow = true;
    headGroup.add(headShell);

    // Ear Cups + Blue Glow Rings
    [-1, 1].forEach((side) => {
      const earCup = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.2, 0.13, 32),
        silverMat
      );
      earCup.rotation.z = Math.PI / 2;
      earCup.position.set(side * 0.84, 0, 0);
      headGroup.add(earCup);

      const earGlow = new THREE.Mesh(
        new THREE.TorusGeometry(0.145, 0.022, 16, 36),
        blueGlowMat
      );
      earGlow.rotation.y = Math.PI / 2;
      earGlow.position.set(side * 0.905, 0, 0);
      headGroup.add(earGlow);
    });

    // Antenna
    const antennaStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.028, 0.3, 16),
      silverMat
    );
    antennaStem.position.set(0, 0.8, 0);
    headGroup.add(antennaStem);

    const antennaTip = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 24, 24),
      blueGlowMat
    );
    antennaTip.position.set(0, 0.97, 0);
    headGroup.add(antennaTip);

    // Glossy Black Digital Face Screen (+Z)
    const faceCanvas = document.createElement('canvas');
    faceCanvas.width = 512;
    faceCanvas.height = 256;
    const faceCtx = faceCanvas.getContext('2d');
    const faceTexture = new THREE.CanvasTexture(faceCanvas);
    faceTexture.colorSpace = THREE.SRGBColorSpace;

    const visorFrame = new THREE.Mesh(
      new THREE.SphereGeometry(
        0.745,
        48,
        48,
        Math.PI / 2 - 0.78,
        1.56,
        0.96,
        1.2
      ),
      new THREE.MeshPhysicalMaterial({
        map: faceTexture,
        emissiveMap: faceTexture,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.95,
        roughness: 0.06,
        metalness: 0.1,
        clearcoat: 1.0,
      })
    );
    visorFrame.scale.set(1.16, 0.96, 1.0);
    visorFrame.position.z = 0.02;
    headGroup.add(visorFrame);

    // Articulated Metallic Arms & Hands (with Elbow Pivot for Wave & Chin-Touch)
    const createArm = (side) => {
      const shoulderPivot = new THREE.Group();
      shoulderPivot.position.set(side * 0.68, 0.62, 0);

      const shoulder = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 24, 24),
        silverMat
      );
      shoulderPivot.add(shoulder);

      const upperArm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.088, 0.078, 0.44, 24),
        whiteShellMat
      );
      upperArm.position.set(side * 0.04, -0.24, 0);
      upperArm.rotation.z = side * 0.12;
      upperArm.castShadow = true;
      shoulderPivot.add(upperArm);

      const elbowPivot = new THREE.Group();
      elbowPivot.position.set(side * 0.07, -0.48, 0);
      shoulderPivot.add(elbowPivot);

      const elbow = new THREE.Mesh(
        new THREE.SphereGeometry(0.088, 20, 20),
        darkJointMat
      );
      elbowPivot.add(elbow);

      const forearm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.078, 0.068, 0.4, 24),
        silverMat
      );
      forearm.position.set(0, -0.22, 0.04);
      forearm.rotation.x = -0.18;
      forearm.castShadow = true;
      elbowPivot.add(forearm);

      const hand = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 24, 24),
        whiteShellMat
      );
      hand.position.set(0, -0.44, 0.08);
      elbowPivot.add(hand);

      const handGlow = new THREE.Mesh(
        new THREE.SphereGeometry(0.04, 16, 16),
        blueGlowMat
      );
      handGlow.position.set(0, -0.44, 0.15);
      elbowPivot.add(handGlow);

      upperBody.add(shoulderPivot);
      return { shoulderPivot, elbowPivot };
    };

    const leftArm = createArm(-1);
    const rightArm = createArm(1);

    // Full Humanoid Legs, Knees & Feet
    const createLeg = (side) => {
      const hipPivot = new THREE.Group();
      hipPivot.position.set(side * 0.25, -0.48, 0);

      const hipJoint = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 20, 20),
        darkJointMat
      );
      hipPivot.add(hipJoint);

      const thigh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.115, 0.095, 0.46, 24),
        whiteShellMat
      );
      thigh.position.y = -0.26;
      thigh.castShadow = true;
      hipPivot.add(thigh);

      const kneePivot = new THREE.Group();
      kneePivot.position.set(0, -0.52, 0);
      hipPivot.add(kneePivot);

      const kneeJoint = new THREE.Mesh(
        new THREE.SphereGeometry(0.095, 20, 20),
        darkJointMat
      );
      kneePivot.add(kneeJoint);

      const shin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.095, 0.082, 0.44, 24),
        silverMat
      );
      shin.position.y = -0.24;
      shin.castShadow = true;
      kneePivot.add(shin);

      // Glowing blue ankle ring
      const ankleRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.09, 0.015, 12, 32),
        blueGlowMat
      );
      ankleRing.rotation.x = Math.PI / 2;
      ankleRing.position.y = -0.43;
      kneePivot.add(ankleRing);

      // Sculpted Robotic Foot
      const foot = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.12, 0.36),
        whiteShellMat
      );
      foot.position.set(0, -0.52, 0.07);
      foot.castShadow = true;
      kneePivot.add(foot);

      const sole = new THREE.Mesh(
        new THREE.BoxGeometry(0.23, 0.04, 0.37),
        darkJointMat
      );
      sole.position.set(0, -0.58, 0.07);
      kneePivot.add(sole);

      robotGroup.add(hipPivot);
      return { hipPivot, kneePivot };
    };

    const leftLeg = createLeg(-1);
    const rightLeg = createLeg(1);

    // Mouse parallax
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 540;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // 60fps Animation Loop for all 8 states
    let frameId;
    const clock = new THREE.Timer();

    const lerp = (a, b, f) => a + (b - a) * f;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      clock.update();
      const t = clock.getElapsed();
      const activeMood = moodRef.current;

      // Natural blinking
      const blinkCycle = t % 4.2;
      const blinkAmount =
        blinkCycle > 4.02
          ? Math.sin(((blinkCycle - 4.02) / 0.18) * Math.PI)
          : 0;

      drawFaceCanvas(
        faceCtx,
        activeMood,
        t,
        blinkAmount,
        speakingRef.current
      );
      faceTexture.needsUpdate = true;

      // Mood-based accent lighting
      if (activeMood === 'error') {
        blueGlowMat.color.setHex(0xfb7185);
        blueGlowMat.emissive.setHex(0xe11d48);
        underGlow.color.setHex(0xf43f5e);
      } else if (activeMood === 'thinking') {
        blueGlowMat.color.setHex(0xc084fc);
        blueGlowMat.emissive.setHex(0x9333ea);
        underGlow.color.setHex(0x8b5cf6);
      } else if (activeMood === 'listening') {
        blueGlowMat.color.setHex(0x00f0ff);
        blueGlowMat.emissive.setHex(0x00d4ff);
        underGlow.color.setHex(0x00e5ff);
        blueGlowMat.emissiveIntensity = 2.1 + Math.sin(t * 7) * 0.5;
      } else {
        blueGlowMat.color.setHex(0x00d4ff);
        blueGlowMat.emissive.setHex(0x00b4ff);
        underGlow.color.setHex(0x0ea5e9);
        blueGlowMat.emissiveIntensity = 1.8;
      }

      // Target joint poses for each of the 8 states
      let targetY = -0.05;
      let lShoulderX = 0;
      let lShoulderZ = 0.08;
      let lElbowX = -0.15;
      let rShoulderX = 0;
      let rShoulderZ = -0.08;
      let rElbowX = -0.15;
      let lHipX = 0;
      let lKneeX = 0;
      let rHipX = 0;
      let rKneeX = 0;
      let headRotX = 0;
      let headRotY = 0;
      let headRotZ = 0;

      if (activeMood === 'welcome') {
        // Waving right hand warmly
        targetY = -0.03 + Math.sin(t * 3) * 0.03;
        rShoulderZ = -2.35;
        rShoulderX = -0.25;
        rElbowX = -0.5 + Math.sin(t * 7) * 0.35;
        lShoulderZ = 0.14;
        headRotZ = -0.08;
        headRotY = Math.sin(t * 2) * 0.1;
      } else if (activeMood === 'listening') {
        targetY = -0.05 + Math.sin(t * 2.2) * 0.02;
        headRotY = mouseRef.current.x * 0.25;
        headRotX = -0.06;
        headRotZ = 0.07;
      } else if (activeMood === 'thinking') {
        // Right hand touching chin
        rShoulderX = -1.15;
        rShoulderZ = 0.35;
        rElbowX = -1.55;
        lShoulderZ = 0.12;
        headRotZ = -0.1;
        headRotY = Math.sin(t * 1.4) * 0.15;
        headRotX = -0.08;
      } else if (activeMood === 'walking') {
        // Full-body walking cycle
        const stride = Math.sin(t * 6.5);
        const strideCos = Math.cos(t * 6.5);
        targetY = -0.05 + Math.abs(strideCos) * 0.06;
        lHipX = stride * 0.48;
        rHipX = -stride * 0.48;
        lKneeX = Math.max(0, -strideCos * 0.55);
        rKneeX = Math.max(0, strideCos * 0.55);
        lShoulderX = -stride * 0.45;
        rShoulderX = stride * 0.45;
        lElbowX = -0.25;
        rElbowX = -0.25;
        headRotY = Math.sin(t * 3.25) * 0.06;
      } else if (activeMood === 'working') {
        // Interacting with computer / typing gestures
        targetY = -0.04 + Math.sin(t * 4) * 0.025;
        lShoulderX = -0.7 + Math.sin(t * 9) * 0.14;
        rShoulderX = -0.7 + Math.cos(t * 9) * 0.14;
        lElbowX = -0.75;
        rElbowX = -0.75;
        headRotX = 0.1;
        headRotY = Math.sin(t * 2.5) * 0.14;
      } else if (activeMood === 'success' || activeMood === 'completed') {
        // Celebrating with raised arms & happy bounce
        targetY = 0.04 + Math.abs(Math.sin(t * 5.2)) * 0.14;
        lShoulderZ = 2.25;
        rShoulderZ = -2.25;
        lElbowX = -0.35 + Math.sin(t * 6) * 0.15;
        rElbowX = -0.35 + Math.sin(t * 6) * 0.15;
        headRotX = -0.06;
      } else if (activeMood === 'error') {
        // Concerned head shake
        headRotY = Math.sin(t * 8) * 0.14;
        headRotX = 0.12;
        lShoulderZ = 0.2;
        rShoulderZ = -0.2;
      } else {
        // Idle: standing naturally with subtle breathing & cursor tracking
        targetY = -0.05 + Math.sin(t * 2) * 0.025;
        lShoulderX = Math.sin(t * 2) * 0.04;
        rShoulderX = -Math.sin(t * 2) * 0.04;
        headRotY = mouseRef.current.x * 0.24;
        headRotX = -mouseRef.current.y * 0.12;
      }

      // Smoothly interpolate all joints
      const s = 0.12;
      robotGroup.position.y = lerp(robotGroup.position.y, targetY, s);

      leftArm.shoulderPivot.rotation.x = lerp(leftArm.shoulderPivot.rotation.x, lShoulderX, s);
      leftArm.shoulderPivot.rotation.z = lerp(leftArm.shoulderPivot.rotation.z, lShoulderZ, s);
      leftArm.elbowPivot.rotation.x = lerp(leftArm.elbowPivot.rotation.x, lElbowX, s);

      rightArm.shoulderPivot.rotation.x = lerp(rightArm.shoulderPivot.rotation.x, rShoulderX, s);
      rightArm.shoulderPivot.rotation.z = lerp(rightArm.shoulderPivot.rotation.z, rShoulderZ, s);
      rightArm.elbowPivot.rotation.x = lerp(rightArm.elbowPivot.rotation.x, rElbowX, s);

      leftLeg.hipPivot.rotation.x = lerp(leftLeg.hipPivot.rotation.x, lHipX, s);
      leftLeg.kneePivot.rotation.x = lerp(leftLeg.kneePivot.rotation.x, lKneeX, s);

      rightLeg.hipPivot.rotation.x = lerp(rightLeg.hipPivot.rotation.x, rHipX, s);
      rightLeg.kneePivot.rotation.x = lerp(rightLeg.kneePivot.rotation.x, rKneeX, s);

      headGroup.rotation.x = lerp(headGroup.rotation.x, headRotX, s);
      headGroup.rotation.y = lerp(headGroup.rotation.y, headRotY, s);
      headGroup.rotation.z = lerp(headGroup.rotation.z, headRotZ, s);

      platformGroup.rotation.y = t * 0.15;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      faceTexture.dispose();
      badgeTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="h-[380px] w-full sm:h-[440px] lg:h-[480px]"
      aria-label="Full-Body 3D AutoBot AI Humanoid Robot"
    />
  );
}
