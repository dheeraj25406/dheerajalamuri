"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Play, Pause } from "lucide-react";

interface DualCanvasProps {
  initialMode?: "lattice" | "acoustics";
}

export default function DualCanvas({ initialMode = "lattice" }: DualCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"lattice" | "acoustics">(initialMode);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeFrequency, setActiveFrequency] = useState<string>("E2 · 82.4 Hz (6th String)");

  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const modeRef = useRef<"lattice" | "acoustics">(initialMode);
  const isPlayingRef = useRef<boolean>(true);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 15);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;
    container.appendChild(renderer.domElement);

    // Warm, studio illumination
    const ambientLight = new THREE.AmbientLight(0xd4d4d8, 0.75);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(10, 12, 10);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0xa1a1aa, 0.8, 30);
    fillLight.position.set(-10, -8, -5);
    scene.add(fillLight);

    // ==========================================
    // 1. LATTICE: Sparse Memory Graph & Wireframe Tensor
    // ==========================================
    const latticeGroup = new THREE.Group();
    const nodeCount = 130;
    const nodePositions: THREE.Vector3[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.08, 12, 12);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xe4e4e7,
      roughness: 0.3,
      metalness: 0.7,
    });

    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();

    for (let i = 0; i < nodeCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = Math.cbrt(Math.random()) * 4.4;
      const sinPhi = Math.sin(phi);
      const x = r * sinPhi * Math.cos(theta);
      const y = r * sinPhi * Math.sin(theta);
      const z = r * Math.cos(phi);

      const pos = new THREE.Vector3(x, y, z);
      nodePositions.push(pos);

      dummy.position.copy(pos);
      const scale = 0.5 + Math.random() * 0.7;
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      instancedNodes.setMatrixAt(i, dummy.matrix);
    }
    instancedNodes.instanceMatrix.needsUpdate = true;
    latticeGroup.add(instancedNodes);

    // Connecting synaptic lines
    const edgeCoords: number[] = [];
    const maxDist = 2.1;
    for (let i = 0; i < nodeCount; i++) {
      let connections = 0;
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < maxDist && connections < 3) {
          edgeCoords.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
          connections++;
        }
      }
    }

    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute("position", new THREE.Float32BufferAttribute(edgeCoords, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x52525b,
      transparent: true,
      opacity: 0.35,
    });
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    latticeGroup.add(edgeLines);

    // Central Tensor wireframe cube
    const tensorBoxGeo = new THREE.BoxGeometry(2.2, 2.2, 2.2);
    const tensorBoxMat = new THREE.MeshBasicMaterial({
      color: 0x71717a,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const tensorBox = new THREE.Mesh(tensorBoxGeo, tensorBoxMat);
    latticeGroup.add(tensorBox);

    scene.add(latticeGroup);

    // ==========================================
    // 2. ACOUSTICS: Fretboard & Harmonic Waveforms
    // ==========================================
    const acousticGroup = new THREE.Group();
    const stringCount = 6;
    const segments = 160;
    const stringWidth = 11.5;
    const stringLines: THREE.Line[] = [];
    const stringPositions: Float32Array[] = [];

    const stringFreqs = [82.4, 110.0, 146.8, 196.0, 246.9, 329.6];

    for (let s = 0; s < stringCount; s++) {
      const yBase = (s - 2.5) * 1.05;
      const positions = new Float32Array((segments + 1) * 3);
      stringPositions.push(positions);

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const color = s < 3 ? 0xa1a1aa : 0xe4e4e7;
      const mat = new THREE.LineBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0.85,
      });

      const line = new THREE.Line(geo, mat);
      stringLines.push(line);
      acousticGroup.add(line);
    }

    // Fret marker hairlines
    const fretGeo = new THREE.BufferGeometry();
    const fretX = [-4.6, -2.8, -1.2, 0.2, 1.4, 2.5, 3.5, 4.4];
    const fretCoords: number[] = [];
    fretX.forEach((fx) => {
      fretCoords.push(fx, -3.2, -0.05, fx, 3.2, -0.05);
    });
    fretGeo.setAttribute("position", new THREE.Float32BufferAttribute(fretCoords, 3));
    const fretMat = new THREE.LineBasicMaterial({
      color: 0x27272a,
      transparent: true,
      opacity: 0.5,
    });
    acousticGroup.add(new THREE.LineSegments(fretGeo, fretMat));

    acousticGroup.visible = false;
    scene.add(acousticGroup);

    // Mouse movement tracking across container and window
    let mouseNormX = 0; // -1 to 1
    let mouseNormY = 0; // -1 to 1
    let currentRotX = 0;
    let currentRotY = 0;
    let isHovered = false;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      // Normalized coords relative to center of canvas container
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseNormX = x;
      mouseNormY = y;
      isHovered = true;

      if (modeRef.current === "acoustics") {
        const idx = Math.floor(((y + 0.8) / 1.6) * 6);
        if (idx >= 0 && idx < 6) {
          const notes = [
            "E2 · 82.4 Hz (6th String)",
            "A2 · 110.0 Hz (5th String)",
            "D3 · 146.8 Hz (4th String)",
            "G3 · 196.0 Hz (3rd String)",
            "B3 · 246.9 Hz (2nd String)",
            "E4 · 329.6 Hz (1st String)",
          ];
          setActiveFrequency(notes[idx]);
        }
      }
    };

    const handleMouseLeave = () => {
      isHovered = false;
      mouseNormX = 0;
      mouseNormY = 0;
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    let clock = new THREE.Clock();
    let frameId: number;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isPlayingRef.current) return;

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      const isLattice = modeRef.current === "lattice";
      latticeGroup.visible = isLattice;
      acousticGroup.visible = !isLattice;

      if (isLattice) {
        // Target rotation directly steered by mouse position
        // Moving mouse right tilts Y rotation clockwise; moving mouse up tilts X rotation
        const targetRotY = mouseNormX * Math.PI * 0.9;
        const targetRotX = -mouseNormY * Math.PI * 0.45;

        // Smooth damping interpolation (lerp) toward target mouse angles
        currentRotY += (targetRotY - currentRotY) * 0.08;
        currentRotX += (targetRotX - currentRotX) * 0.08;

        // Apply mouse-driven rotation with subtle ambient float
        latticeGroup.rotation.y = currentRotY + (isHovered ? 0 : time * 0.15);
        latticeGroup.rotation.x = currentRotX + (isHovered ? 0 : Math.sin(time * 0.3) * 0.1);

        tensorBox.rotation.x += delta * 0.4;
        tensorBox.rotation.y += delta * 0.45;

        // Smooth camera parallax
        camera.position.x += (mouseNormX * 1.5 - camera.position.x) * 0.05;
        camera.position.y += (mouseNormY * 1.2 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);
      } else {
        // Acoustics mode: camera responds subtly, strings vibrate with standing waves
        camera.position.x += (mouseNormX * 1.2 - camera.position.x) * 0.05;
        camera.position.y += (mouseNormY * 0.8 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);

        for (let s = 0; s < stringCount; s++) {
          const positions = stringPositions[s];
          const yBase = (s - 2.5) * 1.05;
          const freq = stringFreqs[s];

          for (let i = 0; i <= segments; i++) {
            const frac = i / segments;
            const x = (frac - 0.5) * stringWidth;
            const wave = Math.sin(Math.PI * frac) * Math.sin(time * (freq * 0.04) + s);
            const overtone = Math.sin(2 * Math.PI * frac) * Math.sin(time * (freq * 0.08)) * 0.28;
            const amp = (0.24 / (s * 0.15 + 1)) * (wave + overtone);

            const idx = i * 3;
            positions[idx] = x;
            positions[idx + 1] = yBase + amp;
            positions[idx + 2] = 0;
          }
          stringLines[s].geometry.attributes.position.needsUpdate = true;
        }
        acousticGroup.rotation.y = Math.sin(time * 0.2) * 0.04;
      }

      renderer.render(scene, camera);
    };

    animate();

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
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(frameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[400px] sm:h-[450px] rounded-xl overflow-hidden bg-[#0c0d11] border border-white/[0.07]">
      {/* 3D WebGL Canvas */}
      <div ref={mountRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />

      {/* Mode Switcher Pill */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-1 p-1 bg-[#08090b]/92 backdrop-blur-md rounded-lg border border-white/[0.07]">
          <button
            onClick={() => setMode("lattice")}
            className={`px-3 py-1 text-xs font-mono transition-all rounded ${
              mode === "lattice"
                ? "bg-white/[0.1] text-white font-medium"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Memory Lattice
          </button>
          <button
            onClick={() => setMode("acoustics")}
            className={`px-3 py-1 text-xs font-mono transition-all rounded ${
              mode === "acoustics"
                ? "bg-white/[0.1] text-white font-medium"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Acoustic Waves
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded bg-[#0e1013]/80 border border-white/[0.08] text-xs font-mono text-zinc-400">
          <span className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
          <span>{mode === "lattice" ? "Mouse-interactive 3D Lattice · pgvector" : activeFrequency}</span>
        </div>
      </div>

      {/* Controls & Status */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-zinc-500 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? "pause simulation" : "resume"}</span>
          </button>
          <span>·</span>
          <span>move mouse to rotate 3d lattice in real-time</span>
        </div>
        <div className="hidden sm:block text-[11px]">Three.js WebGL / 60 FPS</div>
      </div>
    </div>
  );
}
