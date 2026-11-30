"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Play, Pause, Layers, Cpu, Zap, Activity } from "lucide-react";

type PrecisionMode = "fp16" | "int8" | "int4";

export default function KVCacheVisualizer() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [precision, setPrecision] = useState<PrecisionMode>("int8");
  const [contextLength, setContextLength] = useState<number>(8192);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [activeHead, setActiveHead] = useState<number>(0);

  const precisionRef = useRef<PrecisionMode>("int8");
  const isPlayingRef = useRef<boolean>(true);

  useEffect(() => {
    precisionRef.current = precision;
  }, [precision]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 3.2, 11);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Warm, precise studio lighting targeting memory matrix
    const ambientLight = new THREE.AmbientLight(0xd4d4d8, 0.85);
    scene.add(ambientLight);

    const overheadLight = new THREE.DirectionalLight(0xffffff, 1.8);
    overheadLight.position.set(5, 12, 8);
    scene.add(overheadLight);

    const rimLight = new THREE.PointLight(0xa1a1aa, 1.2, 25);
    rimLight.position.set(-6, -4, -4);
    scene.add(rimLight);

    // ==========================================================
    // 3D KV-CACHE VOLUMETRIC MEMORY MATRIX (Attention Heads x Layers)
    // ==========================================================
    const matrixGroup = new THREE.Group();

    // 8 Attention Heads x 6 Layers matrix
    const heads = 8;
    const layers = 6;
    const totalBlocks = heads * layers;

    const blockGeometry = new THREE.BoxGeometry(0.55, 0.55, 0.55);
    
    // Instanced meshes for Key Blocks and Value Blocks
    const keyMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.85,
      roughness: 0.2,
      transparent: true,
      opacity: 0.9,
    });

    const keyMesh = new THREE.InstancedMesh(blockGeometry, keyMaterial, totalBlocks);
    const valueMesh = new THREE.InstancedMesh(
      blockGeometry,
      new THREE.MeshStandardMaterial({
        color: 0x71717a,
        metalness: 0.9,
        roughness: 0.3,
        transparent: true,
        opacity: 0.8,
      }),
      totalBlocks
    );

    const dummy = new THREE.Object3D();

    // Arrange memory blocks in a layered floating memory bus
    for (let h = 0; h < heads; h++) {
      for (let l = 0; l < layers; l++) {
        const index = h * layers + l;
        const x = (h - (heads - 1) / 2) * 0.95;
        const y = (l - (layers - 1) / 2) * 0.95;
        
        // Key tensor column
        dummy.position.set(x, y, -0.6);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        keyMesh.setMatrixAt(index, dummy.matrix);

        // Value tensor column
        dummy.position.set(x, y, 0.6);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        valueMesh.setMatrixAt(index, dummy.matrix);
      }
    }

    keyMesh.instanceMatrix.needsUpdate = true;
    valueMesh.instanceMatrix.needsUpdate = true;

    matrixGroup.add(keyMesh);
    matrixGroup.add(valueMesh);

    // Memory Bus Backbone Rails (Unified Memory Highway)
    const railMat = new THREE.LineBasicMaterial({
      color: 0x3f3f46,
      transparent: true,
      opacity: 0.45,
    });

    for (let l = 0; l < layers; l++) {
      const y = (l - (layers - 1) / 2) * 0.95;
      const railGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-4.2, y, -0.6),
        new THREE.Vector3(4.2, y, -0.6),
        new THREE.Vector3(4.2, y, 0.6),
        new THREE.Vector3(-4.2, y, 0.6),
      ]);
      const rail = new THREE.Line(railGeo, railMat);
      matrixGroup.add(rail);
    }

    // Token query attention vector (scanning beam)
    const scanBeamGeo = new THREE.CylinderGeometry(0.04, 0.04, 6.2, 16);
    const scanBeamMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.6,
    });
    const scanBeam = new THREE.Mesh(scanBeamGeo, scanBeamMat);
    scanBeam.rotation.z = Math.PI / 2;
    scanBeam.position.set(0, 0, 0);
    matrixGroup.add(scanBeam);

    scene.add(matrixGroup);

    // Initial slight isometric tilt
    matrixGroup.rotation.x = 0.28;
    matrixGroup.rotation.y = -0.35;

    // Mouse steering
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = x * 0.85;
      targetY = y * 0.55;

      const hoveredH = Math.min(7, Math.max(0, Math.floor(((x + 1) / 2) * 8)));
      setActiveHead(hoveredH);
    };

    container.addEventListener("mousemove", handleMouseMove);

    let clock = new THREE.Clock();
    let frameId: number;

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      if (!isPlayingRef.current) return;

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Damped mouse rotation
      mouseX += (targetX - mouseX) * 0.06;
      mouseY += (targetY - mouseY) * 0.06;

      matrixGroup.rotation.y = -0.35 + mouseX * Math.PI * 0.75;
      matrixGroup.rotation.x = 0.28 - mouseY * Math.PI * 0.4;

      // Animate attention scan beam across context heads
      scanBeam.position.y = Math.sin(time * 2.2) * 2.2;
      scanBeam.position.z = Math.cos(time * 1.8) * 0.7;

      // Precision block dynamic scaling (FP16 large volume -> INT8 46% reduced -> INT4 dense compact)
      const currentPrec = precisionRef.current;
      let targetScale = 1.0;
      if (currentPrec === "int8") targetScale = 0.68;
      if (currentPrec === "int4") targetScale = 0.46;

      for (let h = 0; h < heads; h++) {
        for (let l = 0; l < layers; l++) {
          const index = h * layers + l;
          const x = (h - (heads - 1) / 2) * 0.95;
          const y = (l - (layers - 1) / 2) * 0.95;
          
          // Subtle pulsation when scan beam crosses layer
          const distToBeam = Math.abs(y - scanBeam.position.y);
          const pulse = distToBeam < 0.6 ? (1 - distToBeam / 0.6) * 0.2 : 0;
          const scale = targetScale + pulse;

          dummy.position.set(x, y, -0.6);
          dummy.scale.set(scale, scale, scale);
          dummy.updateMatrix();
          keyMesh.setMatrixAt(index, dummy.matrix);

          dummy.position.set(x, y, 0.6);
          dummy.scale.set(scale, scale, scale);
          dummy.updateMatrix();
          valueMesh.setMatrixAt(index, dummy.matrix);
        }
      }

      keyMesh.instanceMatrix.needsUpdate = true;
      valueMesh.instanceMatrix.needsUpdate = true;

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
      cancelAnimationFrame(frameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Quantized stats based on precision
  const stats = {
    fp16: {
      memory: "224 MB",
      saving: "Baseline (0%)",
      bandwidth: "368 GB/s",
      decodeLatency: "18.4 ms",
      perplexityDelta: "+0.00 (Uncompromised)",
      detail: "Full FP16 half-precision tensor allocation on Apple Silicon unified memory.",
    },
    int8: {
      memory: "119 MB",
      saving: "-46.88% Allocation",
      bandwidth: "418 GB/s (Saturation point)",
      decodeLatency: "20.9 ms (+13.77% overhead at BS1)",
      perplexityDelta: "+0.04 (Negligible quality loss)",
      detail: "Per-channel quantized keys & values; memory saved with 13.77% dequantization trade-off at batch size 1.",
    },
    int4: {
      memory: "64 MB",
      saving: "-71.4% Allocation",
      bandwidth: "284 GB/s",
      decodeLatency: "24.1 ms",
      perplexityDelta: "+1.82 (High outlier risk)",
      detail: "Aggressive sub-4-bit quantization; suffers long-context needle retrieval failure on critical tokens.",
    },
  }[precision];

  return (
    <div className="relative w-full rounded-xl overflow-hidden bg-[#0c0d11] border border-white/[0.08] my-8">
      {/* Visualizer Top Bar */}
      <div className="p-4 sm:p-5 border-b border-white/[0.08] bg-[#0f1115] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <h3 className="text-sm font-semibold text-white tracking-wide font-mono uppercase">
              TurboKV — 8K Context Memory Quantization Visualizer
            </h3>
          </div>
          <p className="text-xs font-mono text-zinc-400 mt-0.5">
            Volumetric 3D model of Key & Value attention heads across Apple Silicon Metal buffers
          </p>
        </div>

        {/* Precision Mode Switcher */}
        <div className="flex items-center gap-1 p-1 bg-[#08090b] rounded-lg border border-white/[0.08] self-start sm:self-auto">
          {(["fp16", "int8", "int4"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setPrecision(mode)}
              className={`px-3 py-1 text-xs font-mono uppercase transition-all rounded ${
                precision === mode
                  ? "bg-white/[0.12] text-white font-semibold"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* 3D WebGL Canvas Area */}
      <div className="relative w-full h-[360px] sm:h-[400px]">
        <div ref={mountRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />

        {/* Live Head Overlay pill */}
        <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#08090b]/90 border border-white/[0.08] text-xs font-mono text-zinc-400 pointer-events-none">
          <Cpu className="w-3.5 h-3.5 text-zinc-300" />
          <span>Active Head: Layer {activeHead + 1} / 8 · Attention Dimension: 128</span>
        </div>

        {/* Bottom controls */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-zinc-500 pointer-events-none">
          <div className="pointer-events-auto flex items-center gap-2.5">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? "pause bus" : "resume"}</span>
            </button>
            <span>·</span>
            <span>move mouse to tilt 3D memory bus</span>
          </div>
          <div className="hidden sm:block text-[11px]">Metal Shading Language (MSL) / MLX</div>
        </div>
      </div>

      {/* Live Hardware Telemetry Panel */}
      <div className="p-4 sm:p-5 border-t border-white/[0.08] bg-[#08090b] grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
        <div className="space-y-0.5">
          <div className="text-[11px] text-zinc-500 uppercase tracking-wider">Cache Allocation</div>
          <div className="text-base font-bold text-white tracking-tight">{stats.memory}</div>
          <div className="text-[11px] text-zinc-400">{stats.saving}</div>
        </div>

        <div className="space-y-0.5">
          <div className="text-[11px] text-zinc-500 uppercase tracking-wider">Memory Bandwidth</div>
          <div className="text-base font-bold text-white tracking-tight">{stats.bandwidth}</div>
          <div className="text-[11px] text-zinc-400">Apple Unified Bus</div>
        </div>

        <div className="space-y-0.5">
          <div className="text-[11px] text-zinc-500 uppercase tracking-wider">Decode Latency</div>
          <div className="text-base font-bold text-white tracking-tight">{stats.decodeLatency}</div>
          <div className="text-[11px] text-zinc-400">Batch Size 1</div>
        </div>

        <div className="space-y-0.5">
          <div className="text-[11px] text-zinc-500 uppercase tracking-wider">Quality (Perplexity)</div>
          <div className="text-base font-bold text-white tracking-tight">{stats.perplexityDelta}</div>
          <div className="text-[11px] text-zinc-400">Wikitext-2 Eval</div>
        </div>
      </div>
    </div>
  );
}
