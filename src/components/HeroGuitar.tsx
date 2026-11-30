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
      38,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    // Positioned so the guitar body and neck span elegantly
    camera.position.set(0, 0, 9.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Subtle studio lighting highlighting guitar curves & pickups
    const ambientLight = new THREE.AmbientLight(0xd4d4d8, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(6, 8, 8);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xa1a1aa, 1.2, 20);
    rimLight.position.set(-5, -4, 4);
    scene.add(rimLight);

    // ==========================================
    // GUITAR HIERARCHY
    // ==========================================
    const guitarGroup = new THREE.Group();

    // 1. Guitar Body (Stratocaster / Offset silhouette crafted with shapes)
    const bodyShape = new THREE.Shape();
    // Contour of lower and upper bouts
    bodyShape.moveTo(-1.1, -1.8);
    bodyShape.bezierCurveTo(-1.6, -1.5, -1.7, -0.6, -1.3, 0.2); // lower bout
    bodyShape.bezierCurveTo(-1.0, 0.6, -1.4, 1.2, -1.2, 1.6);  // upper horn
    bodyShape.bezierCurveTo(-0.8, 1.4, -0.5, 0.9, -0.3, 0.8);  // neck pocket cutaway
    bodyShape.bezierCurveTo(-0.1, 0.8, 0.1, 0.8, 0.3, 0.8);
    bodyShape.bezierCurveTo(0.5, 0.9, 0.8, 1.4, 1.1, 1.3);    // treble horn
    bodyShape.bezierCurveTo(0.9, 0.8, 1.1, 0.3, 1.2, -0.2);
    bodyShape.bezierCurveTo(1.5, -0.8, 1.4, -1.6, 1.0, -1.8);  // lower treble bout
    bodyShape.bezierCurveTo(0.6, -2.1, -0.6, -2.1, -1.1, -1.8);

    const extrudeSettings = {
      depth: 0.28,
      bevelEnabled: true,
      bevelSegments: 6,
      steps: 2,
      bevelSize: 0.08,
      bevelThickness: 0.08,
    };

    const bodyGeometry = new THREE.ExtrudeGeometry(bodyShape, extrudeSettings);
    // Center geometry so rotation pivots around pickups
    bodyGeometry.center();

    // Matte charcoal / midnight finish
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0x14161a,
      roughness: 0.25,
      metalness: 0.65,
    });
    const bodyMesh = new THREE.Mesh(bodyGeometry, bodyMaterial);
    guitarGroup.add(bodyMesh);

    // 2. Pickguard (Subtle dark plate)
    const pickguardShape = new THREE.Shape();
    pickguardShape.moveTo(-0.7, -1.2);
    pickguardShape.bezierCurveTo(-1.1, -0.8, -1.0, 0.2, -0.8, 0.8);
    pickguardShape.lineTo(-0.25, 0.7);
    pickguardShape.lineTo(0.25, 0.7);
    pickguardShape.bezierCurveTo(0.6, 0.5, 0.7, -0.2, 0.6, -0.8);
    pickguardShape.bezierCurveTo(0.4, -1.2, -0.3, -1.4, -0.7, -1.2);

    const pickguardGeo = new THREE.ExtrudeGeometry(pickguardShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    });
    pickguardGeo.center();
    const pickguardMat = new THREE.MeshStandardMaterial({
      color: 0x22262d,
      roughness: 0.4,
      metalness: 0.3,
    });
    const pickguardMesh = new THREE.Mesh(pickguardGeo, pickguardMat);
    pickguardMesh.position.set(0, -0.2, 0.22);
    guitarGroup.add(pickguardMesh);

    // 3. Neck & Fretboard
    const neckLength = 3.6;
    const neckGeo = new THREE.BoxGeometry(0.38, neckLength, 0.16);
    const neckMat = new THREE.MeshStandardMaterial({
      color: 0x181a1f,
      roughness: 0.4,
      metalness: 0.2,
    });
    const neckMesh = new THREE.Mesh(neckGeo, neckMat);
    neckMesh.position.set(0, 2.3, 0.12);
    guitarGroup.add(neckMesh);

    // 4. Headstock (Angular signature design)
    const headstockShape = new THREE.Shape();
    headstockShape.moveTo(-0.2, 0);
    headstockShape.lineTo(-0.25, 1.0);
    headstockShape.lineTo(0.1, 1.2);
    headstockShape.lineTo(0.25, 0.9);
    headstockShape.lineTo(0.18, 0);
    headstockShape.closePath();

    const headstockGeo = new THREE.ExtrudeGeometry(headstockShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    });
    const headstockMat = new THREE.MeshStandardMaterial({
      color: 0x14161a,
      roughness: 0.3,
      metalness: 0.6,
    });
    const headstockMesh = new THREE.Mesh(headstockGeo, headstockMat);
    headstockMesh.position.set(0, 4.05, 0.08);
    guitarGroup.add(headstockMesh);

    // 5. Tuning Pegs (Chrome / Metallic)
    const pegGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.16, 12);
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe4e4e7,
      metalness: 0.95,
      roughness: 0.1,
    });
    for (let i = 0; i < 6; i++) {
      const peg = new THREE.Mesh(pegGeo, chromeMat);
      peg.rotation.z = Math.PI / 2;
      peg.position.set(i % 2 === 0 ? -0.32 : 0.28, 4.2 + (i * 0.16), 0.14);
      guitarGroup.add(peg);
    }

    // 6. Pickups (Dual Humbuckers / Single Coils)
    const pickupGeo = new THREE.BoxGeometry(0.52, 0.18, 0.08);
    const pickupMat = new THREE.MeshStandardMaterial({
      color: 0x0a0c0e,
      roughness: 0.2,
      metalness: 0.8,
    });

    const bridgePickup = new THREE.Mesh(pickupGeo, pickupMat);
    bridgePickup.position.set(0, -0.6, 0.28);
    guitarGroup.add(bridgePickup);

    const neckPickup = new THREE.Mesh(pickupGeo, pickupMat);
    neckPickup.position.set(0, 0.2, 0.28);
    guitarGroup.add(neckPickup);

    // 7. Bridge & Tailpiece
    const bridgeGeo = new THREE.BoxGeometry(0.5, 0.22, 0.1);
    const bridgeMesh = new THREE.Mesh(bridgeGeo, chromeMat);
    bridgeMesh.position.set(0, -1.05, 0.26);
    guitarGroup.add(bridgeMesh);

    // 8. Volume / Tone Knobs
    const knobGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.07, 16);
    const knob1 = new THREE.Mesh(knobGeo, chromeMat);
    knob1.position.set(0.45, -0.9, 0.26);
    guitarGroup.add(knob1);

    const knob2 = new THREE.Mesh(knobGeo, chromeMat);
    knob2.position.set(0.55, -1.25, 0.26);
    guitarGroup.add(knob2);

    // 9. Steel Strings (6 Silver lines running up the fretboard)
    const stringGroup = new THREE.Group();
    const stringMat = new THREE.LineBasicMaterial({
      color: 0xd4d4d8,
      transparent: true,
      opacity: 0.85,
    });

    for (let s = 0; s < 6; s++) {
      const xOffset = (s - 2.5) * 0.045;
      const points = [
        new THREE.Vector3(xOffset, -1.05, 0.32),
        new THREE.Vector3(xOffset * 0.85, 4.05, 0.22),
      ];
      const stringGeo = new THREE.BufferGeometry().setFromPoints(points);
      const str = new THREE.Line(stringGeo, stringMat);
      stringGroup.add(str);
    }
    guitarGroup.add(stringGroup);

    // Natural slanting orientation: fixed, iconic editorial guitar tilt
    guitarGroup.rotation.z = -0.35; // Characteristic diagonal tilt
    guitarGroup.rotation.y = 0.22;  // Perspective depth angle
    guitarGroup.rotation.x = 0.08;
    guitarGroup.position.set(0, -0.6, 0);

    scene.add(guitarGroup);

    // Static render (no mouse rotation or turning)
    renderer.render(scene, camera);

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[340px] sm:h-[400px] lg:h-[420px] flex items-center justify-center pointer-events-none select-none">
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
}
