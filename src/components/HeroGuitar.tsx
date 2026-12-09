"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroGuitar() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      37,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0.25, 9.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    // ==========================================
    // STUDIO LIGHTING RIG (Warm Key + Cool Rim + Gold Specular)
    // ==========================================
    const ambientLight = new THREE.AmbientLight(0xe2e8f0, 1.0);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.4);
    keyLight.position.set(6, 9, 8);
    scene.add(keyLight);

    const coolRim = new THREE.PointLight(0x38bdf8, 2.2, 24);
    coolRim.position.set(-5.5, -3, 4.5);
    scene.add(coolRim);

    const amberRim = new THREE.PointLight(0xfbbf24, 2.0, 20);
    amberRim.position.set(4.5, 4, -2.5);
    scene.add(amberRim);

    const violetFill = new THREE.PointLight(0xa78bfa, 1.4, 20);
    violetFill.position.set(-4, 5, -3);
    scene.add(violetFill);

    // ==========================================
    // GUITAR HIERARCHY
    // ==========================================
    const guitarGroup = new THREE.Group();

    // 1. Sculpted Electric Body Silhouette
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-1.12, -1.82);
    bodyShape.bezierCurveTo(-1.66, -1.48, -1.74, -0.58, -1.32, 0.22);
    bodyShape.bezierCurveTo(-1.02, 0.66, -1.42, 1.24, -1.18, 1.66);
    bodyShape.bezierCurveTo(-0.82, 1.44, -0.52, 0.92, -0.30, 0.84);
    bodyShape.bezierCurveTo(-0.10, 0.82, 0.10, 0.82, 0.30, 0.84);
    bodyShape.bezierCurveTo(0.54, 0.94, 0.86, 1.42, 1.14, 1.32);
    bodyShape.bezierCurveTo(0.92, 0.82, 1.12, 0.30, 1.24, -0.22);
    bodyShape.bezierCurveTo(1.56, -0.82, 1.44, -1.62, 1.02, -1.84);
    bodyShape.bezierCurveTo(0.58, -2.14, -0.58, -2.14, -1.12, -1.82);

    const bodyGeometry = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 2,
      bevelSize: 0.09,
      bevelThickness: 0.09,
    });
    bodyGeometry.center();

    // Deep midnight sapphire-obsidian satin metallic finish
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0x111729,
      roughness: 0.18,
      metalness: 0.78,
    });
    const bodyMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);
    guitarGroup.add(bodyMesh);

    // Subtle Warm Amber-Gold Binding Accent Layer behind top bevel
    const bindingGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.098,
      bevelThickness: 0.02,
    });
    bindingGeo.center();
    const bindingMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      emissive: 0x78350f,
      emissiveIntensity: 0.35,
      roughness: 0.28,
      metalness: 0.85,
    });
    const bindingMesh = new THREE.Mesh(bindingGeo, bindingMat);
    bindingMesh.position.z = 0.08;
    guitarGroup.add(bindingMesh);

    // 2. Sculpted Brushed Slate Pickguard
    const pickguardShape = new THREE.Shape();
    pickguardShape.moveTo(-0.74, -1.24);
    pickguardShape.bezierCurveTo(-1.14, -0.80, -1.02, 0.24, -0.80, 0.84);
    pickguardShape.lineTo(-0.24, 0.72);
    pickguardShape.lineTo(0.24, 0.72);
    pickguardShape.bezierCurveTo(0.64, 0.48, 0.74, -0.22, 0.64, -0.84);
    pickguardShape.bezierCurveTo(0.42, -1.24, -0.32, -1.42, -0.74, -1.24);

    const pickguardGeo = new THREE.ExtrudeGeometry(pickguardShape, {
      depth: 0.035,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.02,
      bevelThickness: 0.015,
    });
    pickguardGeo.center();
    const pickguardMat = new THREE.MeshStandardMaterial({
      color: 0x1f2638,
      roughness: 0.32,
      metalness: 0.45,
    });
    const pickguardMesh = new THREE.Mesh(pickguardGeo, pickguardMat);
    pickguardMesh.position.set(0, -0.18, 0.24);
    guitarGroup.add(pickguardMesh);

    // 3. Tapered Neck & Rosewood Fretboard
    const neckShape = new THREE.Shape();
    neckShape.moveTo(-0.23, 0);
    neckShape.lineTo(-0.18, 3.6);
    neckShape.lineTo(0.18, 3.6);
    neckShape.lineTo(0.23, 0);
    neckShape.closePath();

    const neckGeo = new THREE.ExtrudeGeometry(neckShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.015,
      bevelThickness: 0.02,
    });
    const neckMat = new THREE.MeshStandardMaterial({
      color: 0x1e191c,
      roughness: 0.42,
      metalness: 0.18,
    });
    const neckMesh = new THREE.Mesh(neckGeo, neckMat);
    neckMesh.position.set(0, 0.52, 0.11);
    guitarGroup.add(neckMesh);

    // Metallic Chrome & Gold Materials
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      metalness: 0.96,
      roughness: 0.12,
    });

    const goldHardwareMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0x92400e,
      emissiveIntensity: 0.25,
      metalness: 0.9,
      roughness: 0.18,
    });

    // Ivory Nut
    const nutGeo = new THREE.BoxGeometry(0.36, 0.05, 0.04);
    const nutMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      roughness: 0.3,
    });
    const nutMesh = new THREE.Mesh(nutGeo, nutMat);
    nutMesh.position.set(0, 4.10, 0.27);
    guitarGroup.add(nutMesh);

    // 18 Realistic Fret Wires + Mother-of-Pearl Inlay Dots
    const pearlMat = new THREE.MeshStandardMaterial({
      color: 0xfef9c3,
      emissive: 0xfde68a,
      emissiveIntensity: 0.35,
      roughness: 0.15,
      metalness: 0.4,
    });
    const inlayFrets = new Set([3, 5, 7, 9, 12, 15, 17]);
    const scaleTop = 4.08;
    const fretSpan = 3.25;

    for (let f = 1; f <= 18; f++) {
      // Logarithmic-inspired fret spacing
      const t = 1 - Math.pow(0.9438, f);
      const fretY = scaleTop - (t / (1 - Math.pow(0.9438, 22))) * fretSpan;
      const widthAtY = 0.36 + (scaleTop - fretY) * 0.028;

      const fretWire = new THREE.Mesh(
        new THREE.BoxGeometry(widthAtY, 0.018, 0.025),
        chromeMat
      );
      fretWire.position.set(0, fretY, 0.27);
      guitarGroup.add(fretWire);

      if (inlayFrets.has(f)) {
        const prevT = 1 - Math.pow(0.9438, f - 1);
        const prevY = scaleTop - (prevT / (1 - Math.pow(0.9438, 22))) * fretSpan;
        const midY = (fretY + prevY) * 0.5;
        const dotGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.01, 12);

        if (f === 12) {
          const dotL = new THREE.Mesh(dotGeo, pearlMat);
          dotL.rotation.x = Math.PI / 2;
          dotL.position.set(-0.085, midY, 0.275);
          guitarGroup.add(dotL);

          const dotR = new THREE.Mesh(dotGeo, pearlMat);
          dotR.rotation.x = Math.PI / 2;
          dotR.position.set(0.085, midY, 0.275);
          guitarGroup.add(dotR);
        } else {
          const dot = new THREE.Mesh(dotGeo, pearlMat);
          dot.rotation.x = Math.PI / 2;
          dot.position.set(0, midY, 0.275);
          guitarGroup.add(dot);
        }
      }
    }

    // 4. Sculpted Angular Headstock
    const headstockShape = new THREE.Shape();
    headstockShape.moveTo(-0.18, 0);
    headstockShape.lineTo(-0.27, 0.96);
    headstockShape.bezierCurveTo(-0.24, 1.18, 0.05, 1.28, 0.16, 1.20);
    headstockShape.lineTo(0.28, 0.88);
    headstockShape.lineTo(0.18, 0);
    headstockShape.closePath();

    const headstockGeo = new THREE.ExtrudeGeometry(headstockShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    });
    const headstockMesh = new THREE.Mesh(headstockGeo, bodyMaterial);
    headstockMesh.position.set(0, 4.10, 0.10);
    guitarGroup.add(headstockMesh);

    // 6 Detailed Tuning Pegs (Chrome shafts + Gold/Pearl buttons)
    const pegShaftGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.16, 12);
    const pegButtonGeo = new THREE.BoxGeometry(0.09, 0.06, 0.035);
    for (let i = 0; i < 6; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const yPos = 4.28 + Math.floor(i / 2) * 0.24 + (side > 0 ? 0.09 : 0);

      const shaft = new THREE.Mesh(pegShaftGeo, chromeMat);
      shaft.rotation.z = Math.PI / 2;
      shaft.position.set(side * 0.28, yPos, 0.16);
      guitarGroup.add(shaft);

      const button = new THREE.Mesh(pegButtonGeo, goldHardwareMat);
      button.position.set(side * 0.37, yPos, 0.16);
      guitarGroup.add(button);
    }

    // 5. Detailed Pickups (Dual Humbuckers + Center Slanted Single Coil + Pole Pieces)
    const pickupMat = new THREE.MeshStandardMaterial({
      color: 0x090b10,
      roughness: 0.22,
      metalness: 0.82,
    });
    const poleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.02, 10);

    const addHumbucker = (yPos: number) => {
      const bezel = new THREE.Mesh(
        new THREE.BoxGeometry(0.60, 0.30, 0.04),
        chromeMat
      );
      bezel.position.set(0, yPos, 0.26);
      guitarGroup.add(bezel);

      const coil = new THREE.Mesh(
        new THREE.BoxGeometry(0.52, 0.24, 0.075),
        pickupMat
      );
      coil.position.set(0, yPos, 0.28);
      guitarGroup.add(coil);

      for (let row = -1; row <= 1; row += 2) {
        for (let s = 0; s < 6; s++) {
          const pole = new THREE.Mesh(poleGeo, goldHardwareMat);
          pole.rotation.x = Math.PI / 2;
          pole.position.set((s - 2.5) * 0.065, yPos + row * 0.055, 0.322);
          guitarGroup.add(pole);
        }
      }
    };

    addHumbucker(-0.62);
    addHumbucker(0.24);

    // Center Slanted Single Coil
    const midCoil = new THREE.Mesh(
      new THREE.BoxGeometry(0.50, 0.13, 0.07),
      pickupMat
    );
    midCoil.position.set(0, -0.19, 0.28);
    midCoil.rotation.z = -0.08;
    guitarGroup.add(midCoil);

    for (let s = 0; s < 6; s++) {
      const pole = new THREE.Mesh(poleGeo, chromeMat);
      pole.rotation.x = Math.PI / 2;
      const x = (s - 2.5) * 0.065;
      pole.position.set(x, -0.19 - x * 0.08, 0.318);
      guitarGroup.add(pole);
    }

    // 6. Tremolo Bridge, 6 Saddles & Whammy Bar
    const bridgePlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.26, 0.08),
      chromeMat
    );
    bridgePlate.position.set(0, -1.08, 0.26);
    guitarGroup.add(bridgePlate);

    for (let s = 0; s < 6; s++) {
      const saddle = new THREE.Mesh(
        new THREE.BoxGeometry(0.062, 0.10, 0.05),
        goldHardwareMat
      );
      saddle.position.set((s - 2.5) * 0.076, -1.05, 0.31);
      guitarGroup.add(saddle);
    }

    // Curved Whammy / Tremolo Arm
    const armCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.25, -1.12, 0.31),
      new THREE.Vector3(0.36, -1.26, 0.44),
      new THREE.Vector3(0.42, -1.55, 0.46),
      new THREE.Vector3(0.38, -1.78, 0.42),
    ]);
    const armGeo = new THREE.TubeGeometry(armCurve, 16, 0.016, 8, false);
    const armMesh = new THREE.Mesh(armGeo, chromeMat);
    guitarGroup.add(armMesh);

    // 7. Volume / Tone Knobs & 3-Way Pickup Selector
    const knobGeo = new THREE.CylinderGeometry(0.075, 0.085, 0.08, 20);
    const knobPositions: [number, number][] = [
      [0.52, -0.78],
      [0.64, -1.08],
      [0.48, -1.36],
    ];
    knobPositions.forEach(([kx, ky]) => {
      const knob = new THREE.Mesh(knobGeo, goldHardwareMat);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(kx, ky, 0.28);
      guitarGroup.add(knob);
    });

    const switchBlade = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 0.11, 0.10),
      chromeMat
    );
    switchBlade.position.set(0.76, -0.52, 0.28);
    switchBlade.rotation.x = 0.35;
    guitarGroup.add(switchBlade);

    // 8. 6 Interactive Multi-Segment Steel Strings (Pluckable!)
    const SEGMENTS = 24;
    const stringEntries: {
      line: THREE.Line;
      xBottom: number;
      xTop: number;
      amp: number;
      freq: number;
      mat: THREE.LineBasicMaterial;
    }[] = [];

    for (let s = 0; s < 6; s++) {
      const xBottom = (s - 2.5) * 0.072;
      const xTop = (s - 2.5) * 0.050;
      const positions = new Float32Array((SEGMENTS + 1) * 3);

      for (let i = 0; i <= SEGMENTS; i++) {
        const u = i / SEGMENTS;
        positions[i * 3] = xBottom + (xTop - xBottom) * u;
        positions[i * 3 + 1] = -1.05 + (4.10 - -1.05) * u;
        positions[i * 3 + 2] = 0.335 - 0.045 * u;
      }

      const stringGeo = new THREE.BufferGeometry();
      stringGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const stringMat = new THREE.LineBasicMaterial({
        color: s < 3 ? 0xfde68a : 0xe2e8f0,
        transparent: true,
        opacity: 0.9,
      });

      const line = new THREE.Line(stringGeo, stringMat);
      guitarGroup.add(line);
      stringEntries.push({
        line,
        xBottom,
        xTop,
        amp: 0,
        freq: 28 + s * 6,
        mat: stringMat,
      });
    }

    // 9. Creative Orbital Harmonic Halo Ring + Floating Studio Sparks
    const ringGeo = new THREE.TorusGeometry(2.35, 0.012, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.22,
    });
    const haloRing = new THREE.Mesh(ringGeo, ringMat);
    haloRing.position.set(0, 0.4, -0.9);
    haloRing.rotation.x = 0.35;
    haloRing.rotation.y = -0.25;
    scene.add(haloRing);

    const sparkCount = 46;
    const sparkPositions = new Float32Array(sparkCount * 3);
    const sparkSeeds: { angle: number; radius: number; y: number; speed: number }[] = [];
    for (let i = 0; i < sparkCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.6 + Math.random() * 1.9;
      const y = (Math.random() - 0.5) * 5.2;
      sparkSeeds.push({ angle, radius, y, speed: 0.15 + Math.random() * 0.25 });
      sparkPositions[i * 3] = Math.cos(angle) * radius;
      sparkPositions[i * 3 + 1] = y;
      sparkPositions[i * 3 + 2] = Math.sin(angle) * radius * 0.5;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPositions, 3));
    const sparkMat = new THREE.PointsMaterial({
      color: 0xfde68a,
      size: 0.048,
      transparent: true,
      opacity: 0.65,
    });
    const sparks = new THREE.Points(sparkGeo, sparkMat);
    scene.add(sparks);

    // Base Editorial Orientation
    const baseRotZ = -0.34;
    const baseRotY = 0.24;
    const baseRotX = 0.07;
    const basePosY = -0.82;

    guitarGroup.rotation.set(baseRotX, baseRotY, baseRotZ);
    guitarGroup.position.set(0, basePosY, 0);
    scene.add(guitarGroup);

    // ==========================================
    // INTERACTIVE POINTER PARALLAX & STRUM TRIGGER
    // ==========================================
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let ringPulse = 0;

    const triggerStrum = (intensity = 0.055) => {
      stringEntries.forEach((entry, idx) => {
        setTimeout(() => {
          entry.amp = intensity * (0.85 + Math.random() * 0.3);
        }, idx * 28);
      });
      ringPulse = 1.0;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouseX = Math.max(-1, Math.min(1, nx));
      targetMouseY = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerEnter = () => {
      triggerStrum(0.032);
    };

    const handlePointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    const handleClick = () => {
      triggerStrum(0.075);
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerenter", handlePointerEnter);
    container.addEventListener("pointerleave", handlePointerLeave);
    container.addEventListener("click", handleClick);

    // Gentle initial strum on mount
    const initStrum = setTimeout(() => triggerStrum(0.042), 650);

    let frameId: number;
    const startTime = performance.now();

    const animate = (now: number) => {
      const t = (now - startTime) * 0.001;

      smoothMouseX += (targetMouseX - smoothMouseX) * 0.06;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.06;

      // Studio float + responsive 3D tilt
      guitarGroup.position.y = basePosY + Math.sin(t * 1.15) * 0.075;
      guitarGroup.rotation.y = baseRotY + Math.sin(t * 0.65) * 0.055 + smoothMouseX * 0.28;
      guitarGroup.rotation.x = baseRotX - smoothMouseY * 0.16;
      guitarGroup.rotation.z = baseRotZ + Math.cos(t * 0.5) * 0.02;

      // Update vibrating strings
      stringEntries.forEach((entry) => {
        if (entry.amp > 0.0005) {
          const posAttr = entry.line.geometry.getAttribute("position") as THREE.BufferAttribute;
          const arr = posAttr.array as Float32Array;
          for (let i = 0; i <= SEGMENTS; i++) {
            const u = i / SEGMENTS;
            const envelope = Math.sin(u * Math.PI);
            const wave = Math.sin(t * entry.freq + u * 5.0) * entry.amp * envelope;
            arr[i * 3] = entry.xBottom + (entry.xTop - entry.xBottom) * u + wave;
          }
          posAttr.needsUpdate = true;
          entry.amp *= 0.945;
          entry.mat.opacity = Math.min(1, 0.85 + entry.amp * 4);
        }
      });

      // Update orbital sparks & harmonic halo ring
      const sparkAttr = sparkGeo.getAttribute("position") as THREE.BufferAttribute;
      const sArr = sparkAttr.array as Float32Array;
      for (let i = 0; i < sparkCount; i++) {
        const seed = sparkSeeds[i];
        const a = seed.angle + t * seed.speed;
        sArr[i * 3] = Math.cos(a) * seed.radius;
        sArr[i * 3 + 1] = seed.y + Math.sin(t * 0.8 + i) * 0.22;
        sArr[i * 3 + 2] = Math.sin(a) * seed.radius * 0.45 - 0.3;
      }
      sparkAttr.needsUpdate = true;

      haloRing.rotation.z = t * 0.15;
      ringPulse *= 0.93;
      const scale = 1 + ringPulse * 0.07;
      haloRing.scale.set(scale, scale, 1);
      ringMat.opacity = 0.18 + ringPulse * 0.32;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(initStrum);
      cancelAnimationFrame(frameId);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerenter", handlePointerEnter);
      container.removeEventListener("pointerleave", handlePointerLeave);
      container.removeEventListener("click", handleClick);
      window.removeEventListener("resize", handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className="relative w-full h-[360px] sm:h-[420px] lg:h-[460px] flex items-center justify-center select-none cursor-pointer"
      title="Move cursor to tilt · Click to strum"
    >
      {/* Multi-tone ambient studio glow behind the guitar */}
      <div
        className="absolute inset-6 rounded-full blur-3xl opacity-55 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 48% 48%, rgba(251,191,36,0.24), rgba(139,92,246,0.18) 48%, rgba(56,189,248,0.14) 76%, transparent)",
        }}
      />
      <div ref={mountRef} className="relative w-full h-full" />
    </div>
  );
}
