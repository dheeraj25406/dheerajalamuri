"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";

export default function ReliabilityPlayground() {
  const [selectedIncident, setSelectedIncident] = useState<"kv-leak" | "db-hiccup" | "drift">("kv-leak");
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(3);

  const incidents = {
    "kv-leak": {
      name: "Unified Memory KV-Cache Saturation",
      service: "TurboKV Inference Daemon (8K Context, M-Series Metal)",
      metric: "Bandwidth: 418 GB/s (Saturated)",
      steps: [
        { time: "0.00s", type: "telemetry", text: "Isolation Forest flagged 3.4σ deviation in batch token decoding latency" },
        { time: "0.82s", type: "triage", text: "LightGBM model isolated pattern: 'DEQUANT_MEM_BOUND_INT8'" },
        { time: "1.94s", type: "agent", text: "LangGraph state machine invoked Metal memory buffer inspector via MCP" },
        { time: "4.92s", type: "remediation", text: "Dispatched adaptive cache eviction & fallback to FP16 chunking. Zero downtime." },
      ],
    },
    "db-hiccup": {
      name: "Bitemporal Knowledge Graph Lock Contention",
      service: "Mnemos PostgreSQL / pgvector HNSW",
      metric: "P95 Latency: 58.4ms (Threshold < 15ms)",
      steps: [
        { time: "0.00s", type: "telemetry", text: "pgvector HNSW index lock latency exceeded 45ms alerting boundary" },
        { time: "0.64s", type: "triage", text: "LightGBM identified BM25 disjunctive token merge queue congestion" },
        { time: "1.80s", type: "agent", text: "LangGraph dispatched MCP query router to shard read-replicas for valid-time queries" },
        { time: "4.10s", type: "remediation", text: "Hybrid P95 retrieval latency dropped to 9.2ms. Bitemporal commit consistency verified." },
      ],
    },
    "drift": {
      name: "Degenerate Polygon Division Anomaly",
      service: "OpenCV Core Ingestion Pipeline",
      metric: "Division-by-zero trap in cv::moments()",
      steps: [
        { time: "0.00s", type: "telemetry", text: "Worker telemetry captured floating-point zero-denominator trap" },
        { time: "0.75s", type: "triage", text: "Traced input to collinear polygon coordinate stream in camera feed" },
        { time: "2.10s", type: "agent", text: "Invoked PR #28227 regression guardrail via container patch" },
        { time: "4.35s", type: "remediation", text: "Contour safely sanitized without pipeline termination. 0 dropped frames." },
      ],
    },
  };

  const handleSimulate = () => {
    setIsRunning(true);
    setCurrentStep(0);

    const t1 = setTimeout(() => setCurrentStep(1), 750);
    const t2 = setTimeout(() => setCurrentStep(2), 1600);
    const t3 = setTimeout(() => {
      setCurrentStep(3);
      setIsRunning(false);
    }, 2700);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  };

  const active = incidents[selectedIncident];

  return (
    <div className="rounded-xl overflow-hidden border border-white/[0.07] bg-[#0c0d11] my-8">
      {/* Console Masthead */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border-b border-white/[0.07] bg-[#101216] gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-mono uppercase tracking-wider text-white font-medium">
              Autonomous Incident Workbench
            </span>
          </div>
          <p className="text-xs font-mono text-zinc-400 mt-0.5">
            Real-time simulation of LangGraph state machine & MCP diagnostics
          </p>
        </div>

        <button
          onClick={handleSimulate}
          disabled={isRunning}
          className="inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded text-xs font-mono bg-white/[0.08] hover:bg-white/[0.15] text-white border border-white/[0.08] transition-all disabled:opacity-50"
        >
          <Play className={`w-3 h-3 ${isRunning ? "animate-spin" : ""}`} />
          <span>{isRunning ? "Simulating DAG..." : "Trigger Fault Injection"}</span>
        </button>
      </div>

      {/* Incident Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border-b border-white/[0.08] bg-[#101215] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
        {(["kv-leak", "db-hiccup", "drift"] as const).map((key) => {
          const inc = incidents[key];
          const isSelected = selectedIncident === key;
          return (
            <button
              key={key}
              onClick={() => {
                setSelectedIncident(key);
                setCurrentStep(3);
              }}
              className={`p-3.5 text-left font-mono text-xs transition-colors ${
                isSelected
                  ? "bg-[#17191e] text-white"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-[#131519]"
              }`}
            >
              <div className="text-[10px] text-zinc-500 mb-0.5 uppercase tracking-wider">
                Case #{key}
              </div>
              <div className="truncate font-medium text-zinc-200">{inc.name}</div>
            </button>
          );
        })}
      </div>

      {/* Terminal Output */}
      <div className="p-5 font-mono text-xs space-y-3 bg-[#0d0f12]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-white/[0.06] text-zinc-500 text-[11px] gap-1">
          <span>Target: <span className="text-zinc-200">{active.service}</span></span>
          <span className="text-zinc-300 font-semibold">{active.metric}</span>
        </div>

        <div className="space-y-2 pt-1">
          {active.steps.map((s, idx) => {
            const isVisible = idx <= currentStep;
            return (
              <div
                key={idx}
                className={`flex items-start gap-3 p-2 rounded transition-opacity ${
                  isVisible ? "text-zinc-200 opacity-100 bg-white/[0.02]" : "text-zinc-600 opacity-30"
                }`}
              >
                <span className="text-zinc-500 shrink-0 text-[11px]">[{s.time}]</span>
                <span className="text-zinc-400 uppercase text-[10px] tracking-wider shrink-0 mt-0.5 font-semibold">
                  {s.type}
                </span>
                <span className="leading-relaxed text-[12px]">{s.text}</span>
              </div>
            );
          })}
        </div>

        <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-zinc-500">
          <span>State machine: 16 nodes</span>
          <span className="text-zinc-300 font-medium">Recorded Latency: 4.92s P95 (Pass)</span>
        </div>
      </div>
    </div>
  );
}
