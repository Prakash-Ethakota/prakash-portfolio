"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface MiniatureCharacter3DProps {
  isSpeaking?: boolean;
}

export default function MiniatureCharacter3D({
  isSpeaking = true,
}: MiniatureCharacter3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const speakingRef = useRef(isSpeaking);

  useEffect(() => {
    speakingRef.current = isSpeaking;
  }, [isSpeaking]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.95, 4.3);
    camera.lookAt(0, 0.35, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lighting — cinematic studio key + indigo/cyan rim
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.75);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(3, 5, 4);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimIndigo = new THREE.PointLight(0x6366f1, 4.5, 10);
    rimIndigo.position.set(-2.5, 2.2, -1.5);
    scene.add(rimIndigo);

    const rimCyan = new THREE.PointLight(0x22d3ee, 3.5, 10);
    rimCyan.position.set(2.5, 1.2, -1.5);
    scene.add(rimCyan);

    // Root group for cursor & scroll responsiveness
    const rootGroup = new THREE.Group();
    rootGroup.position.y = -0.58;
    scene.add(rootGroup);

    // Holographic Pedestal
    const pedestalGroup = new THREE.Group();
    rootGroup.add(pedestalGroup);

    const baseGeo = new THREE.CylinderGeometry(1.15, 1.32, 0.16, 48);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x0f101a,
      metalness: 0.75,
      roughness: 0.25,
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = 0.08;
    baseMesh.receiveShadow = true;
    pedestalGroup.add(baseMesh);

    const glowRingGeo = new THREE.TorusGeometry(1.14, 0.018, 16, 64);
    const glowRingMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.9,
    });
    const glowRing = new THREE.Mesh(glowRingGeo, glowRingMat);
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.y = 0.165;
    pedestalGroup.add(glowRing);

    const outerOrbitGeo = new THREE.TorusGeometry(1.48, 0.01, 12, 80);
    const outerOrbitMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.45,
    });
    const outerOrbit = new THREE.Mesh(outerOrbitGeo, outerOrbitMat);
    outerOrbit.rotation.x = Math.PI / 2 - 0.18;
    outerOrbit.position.y = 0.28;
    pedestalGroup.add(outerOrbit);

    // Stylized Miniature Male Character
    const character = new THREE.Group();
    character.position.y = 0.16;
    rootGroup.add(character);

    // Materials
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xd9a077,
      roughness: 0.55,
      metalness: 0.05,
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x181822,
      roughness: 0.7,
    });
    const hoodieMat = new THREE.MeshStandardMaterial({
      color: 0x232542,
      roughness: 0.65,
      metalness: 0.1,
    });
    const hoodieAccentMat = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.45,
      roughness: 0.35,
    });
    const pantsMat = new THREE.MeshStandardMaterial({
      color: 0x141622,
      roughness: 0.75,
    });
    const shoeMat = new THREE.MeshStandardMaterial({
      color: 0xe4e4e7,
      roughness: 0.4,
    });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x09090f });

    // Legs & Sneakers
    const createLeg = (xOffset: number) => {
      const legGroup = new THREE.Group();
      legGroup.position.set(xOffset, 0.72, 0);

      const thigh = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.105, 0.46, 8, 16),
        pantsMat
      );
      thigh.position.y = -0.3;
      thigh.castShadow = true;
      legGroup.add(thigh);

      const shoe = new THREE.Mesh(
        new THREE.BoxGeometry(0.19, 0.11, 0.31),
        shoeMat
      );
      shoe.position.set(0, -0.64, 0.05);
      shoe.castShadow = true;
      legGroup.add(shoe);

      return legGroup;
    };

    const leftLeg = createLeg(-0.16);
    const rightLeg = createLeg(0.16);
    character.add(leftLeg, rightLeg);

    // Upper Body Group (breathes & leans)
    const upperBody = new THREE.Group();
    upperBody.position.y = 0.75;
    character.add(upperBody);

    // Torso (Hoodie)
    const torso = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.27, 0.44, 12, 24),
      hoodieMat
    );
    torso.scale.set(1.05, 1, 0.72);
    torso.position.y = 0.36;
    torso.castShadow = true;
    upperBody.add(torso);

    // Glowing AI/Code Chest Emblem
    const emblem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.065, 0),
      hoodieAccentMat
    );
    emblem.position.set(0.1, 0.46, 0.2);
    upperBody.add(emblem);

    // Hoodie Collar
    const collar = new THREE.Mesh(
      new THREE.TorusGeometry(0.16, 0.045, 12, 24),
      hoodieMat
    );
    collar.rotation.x = Math.PI / 2 + 0.15;
    collar.position.set(0, 0.67, -0.01);
    upperBody.add(collar);

    // Arms & Hands
    const leftShoulder = new THREE.Group();
    leftShoulder.position.set(-0.34, 0.56, 0);
    upperBody.add(leftShoulder);

    const leftArm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.078, 0.38, 8, 16),
      hoodieMat
    );
    leftArm.position.y = -0.22;
    leftShoulder.add(leftArm);

    const leftHand = new THREE.Mesh(
      new THREE.SphereGeometry(0.072, 16, 16),
      skinMat
    );
    leftHand.position.y = -0.46;
    leftShoulder.add(leftHand);

    const rightShoulder = new THREE.Group();
    rightShoulder.position.set(0.34, 0.56, 0);
    upperBody.add(rightShoulder);

    const rightArm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.078, 0.38, 8, 16),
      hoodieMat
    );
    rightArm.position.y = -0.22;
    rightShoulder.add(rightArm);

    const rightHand = new THREE.Mesh(
      new THREE.SphereGeometry(0.072, 16, 16),
      skinMat
    );
    rightHand.position.y = -0.46;
    rightShoulder.add(rightHand);

    // Head Group (tracks cursor)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.88, 0);
    upperBody.add(headGroup);

    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.085, 0.14, 16),
      skinMat
    );
    neck.position.y = -0.14;
    headGroup.add(neck);

    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 28, 28),
      skinMat
    );
    head.scale.set(0.96, 1.04, 0.94);
    head.position.y = 0.05;
    head.castShadow = true;
    headGroup.add(head);

    // Stylized Hair
    const hairTop = new THREE.Mesh(
      new THREE.SphereGeometry(0.25, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.58),
      hairMat
    );
    hairTop.position.set(0, 0.09, -0.02);
    hairTop.rotation.x = -0.22;
    headGroup.add(hairTop);

    const hairFront = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.09, 0.14),
      hairMat
    );
    hairFront.position.set(0.02, 0.24, 0.12);
    hairFront.rotation.z = -0.08;
    headGroup.add(hairFront);

    // Eyes (with blink)
    const leftEye = new THREE.Mesh(
      new THREE.SphereGeometry(0.026, 12, 12),
      eyeMat
    );
    leftEye.position.set(-0.082, 0.06, 0.215);
    const rightEye = new THREE.Mesh(
      new THREE.SphereGeometry(0.026, 12, 12),
      eyeMat
    );
    rightEye.position.set(0.082, 0.06, 0.215);
    headGroup.add(leftEye, rightEye);

    // Subtle Glasses Frame for Tech/AI vibe
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x818cf8,
      metalness: 0.85,
      roughness: 0.2,
    });
    const leftRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.055, 0.008, 8, 24),
      glassMat
    );
    leftRim.position.set(-0.082, 0.06, 0.228);
    const rightRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.055, 0.008, 8, 24),
      glassMat
    );
    rightRim.position.set(0.082, 0.06, 0.228);
    const bridge = new THREE.Mesh(
      new THREE.BoxGeometry(0.055, 0.01, 0.01),
      glassMat
    );
    bridge.position.set(0, 0.065, 0.23);
    headGroup.add(leftRim, rightRim, bridge);

    // Ambient Floating Particles
    const particleCount = 48;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 4.5;
      positions[i * 3 + 1] = Math.random() * 3.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.0;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x818cf8,
      size: 0.035,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    // Mouse tracking
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouse.x = THREE.MathUtils.clamp(nx, -1, 1);
      targetMouse.y = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation loop
    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.06;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.06;

      // Idle breathing & subtle sway
      upperBody.position.y = 0.75 + Math.sin(t * 2.1) * 0.015;
      character.rotation.y = currentMouse.x * 0.28 + Math.sin(t * 0.7) * 0.04;

      // Head tracks cursor
      headGroup.rotation.y = currentMouse.x * 0.35;
      headGroup.rotation.x = -currentMouse.y * 0.18 + (speakingRef.current ? Math.sin(t * 5.2) * 0.035 : 0);

      // Blink every ~3.8 seconds
      const blinkCycle = t % 3.8;
      const eyeScaleY = blinkCycle > 3.66 ? 0.12 : 1;
      leftEye.scale.y = eyeScaleY;
      rightEye.scale.y = eyeScaleY;

      // Expressive hand gestures while speaking vs calm idle
      if (speakingRef.current) {
        rightShoulder.rotation.z = 0.55 + Math.sin(t * 3.4) * 0.25;
        rightShoulder.rotation.x = -0.45 + Math.cos(t * 2.6) * 0.15;
        leftShoulder.rotation.z = -0.18 - Math.sin(t * 2.1) * 0.08;
        leftShoulder.rotation.x = -0.12;
      } else {
        rightShoulder.rotation.z = 0.12 + Math.sin(t * 1.4) * 0.04;
        rightShoulder.rotation.x = 0;
        leftShoulder.rotation.z = -0.12 - Math.sin(t * 1.4) * 0.04;
        leftShoulder.rotation.x = 0;
      }

      // Pedestal & emblem spin
      outerOrbit.rotation.z = t * 0.35;
      emblem.rotation.y = t * 1.2;
      particles.rotation.y = t * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[340px] w-full sm:h-[380px] lg:h-[420px]"
      aria-label="Interactive 3D miniature character representing Prakash Ethakota"
    />
  );
}
