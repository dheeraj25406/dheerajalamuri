export interface Project {
  id: string;
  year: string;
  index: string;
  title: string;
  role: string;
  synopsis: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  insights: string[];
}

export interface Contribution {
  org: string;
  repo: string;
  pr: string;
  title: string;
  narrative: string;
  url: string;
  tags: string[];
}

export interface CareerMilestone {
  role: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  highlight: string;
}

export const PROJECTS: Project[] = [
  {
    id: "wingman-ai",
    year: "2025",
    index: "01",
    title: "Wingman AI",
    role: "Autonomous Reliability Agent",
    synopsis:
      "Telemetry-driven incident remediation platform for microservice meshes. Orchestrates a 16-node LangGraph state machine across logs, metrics, and MCP diagnostics to detect anomalies, isolate root causes, and propose gated, human-verified mitigations before downtime strikes.",
    metrics: [
      { value: "4.92s", label: "P95 diagnostic & dispatch latency (cut from 9.46s)" },
      { value: "0", label: "False recoveries recorded across 30 live fault injections" },
      { value: "16", label: "Coordinated LangGraph DAG execution nodes" },
    ],
    stack: ["LangGraph", "Model Context Protocol", "Isolation Forest", "LightGBM", "FastAPI", "Docker"],
    githubUrl: "https://github.com/dheeraj25406",
    liveUrl: "https://wingman-ai.up.railway.app/",
    insights: [
      "Continuous Isolation Forest scoring on real-time Prometheus telemetry streams",
      "Multi-class LightGBM classification isolating fault categories across 6 microservices",
      "Human-in-the-loop approval barrier preceding automated container state changes",
    ],
  },
  {
    id: "mnemos",
    year: "2025",
    index: "02",
    title: "Mnemos",
    role: "Temporal Agent Memory Infrastructure",
    synopsis:
      "Persistent agentic knowledge infrastructure featuring bitemporal state storage. Distinguishes world-valid time from assertion transaction time, paired with pgvector HNSW indexing and adaptive BM25 disjunctive scoring to solve temporal contradictions in long-running agent contexts.",
    metrics: [
      { value: "20.8x", label: "Recall@5 surge (0.030 to 0.625) via adaptive BM25 disjunction" },
      { value: "10.7ms", label: "P95 hybrid retrieval latency (80.1% latency reduction)" },
      { value: "240", label: "Evaluation query suites benchmarked across 8 distinct categories" },
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "HNSW", "BM25 Disjunction"],
    githubUrl: "https://github.com/dheeraj25406",
    insights: [
      "Bitemporal knowledge graph separating state assertion time from commit transaction time",
      "Hybrid sparse-dense retrieval uniting dense embeddings with BM25 keyword tokens",
      "Multi-tenant HNSW index partitioning tuned for consistent sub-15ms lookups",
    ],
  },
  {
    id: "turbokv",
    year: "2024",
    index: "03",
    title: "TurboKV",
    role: "Memory-Adaptive KV-Cache Quantization",
    synopsis:
      "Low-level KV-cache optimization harness on Apple Silicon Metal and MLX. Benchmarked memory footprint, decoding latency, and attention cache efficiency across long-context sequences, mapping out the precise hardware trade-offs between FP16, INT8, and INT4 precision.",
    metrics: [
      { value: "46.88%", label: "KV-cache memory reduction at 8K context (224MB to 119MB)" },
      { value: "1K–8K", label: "Context window precision profiling across FP16, INT8 & INT4" },
      { value: "13.77%", label: "Characterized INT8 decode overhead at batch size 1" },
    ],
    stack: ["Apple MLX", "Metal Shading Language", "Quantization", "Unified Memory", "Python"],
    githubUrl: "https://github.com/dheeraj25406",
    insights: [
      "Custom INT8 per-channel quantization kernels targeting Apple unified memory bandwidth",
      "Empirical characterization of memory-bandwidth saturation during token decoding",
      "Identified critical retrieval failure boundaries when quantizing key tensors to INT4",
    ],
  },
];

export const OPEN_SOURCE_CONTRIBUTIONS: Contribution[] = [
  {
    org: "OpenCV",
    repo: "opencv/opencv",
    pr: "PR #28227",
    title: "Degenerate contour handling in cv::moments()",
    narrative:
      "Identified numerical divergence and division-by-zero traps in cv::moments() when processing zero-area, self-intersecting, or collinear contour polygons. Implemented the numerical patch along with comprehensive unit and regression test suites.",
    url: "https://github.com/opencv/opencv/pull/28227",
    tags: ["C++", "Computer Vision", "Numerical Algorithms", "Core Upstream"],
  },
  {
    org: "Kornia",
    repo: "kornia/kornia",
    pr: "PR #3468 & #3465",
    title: "TPS coordinate normalization & batch transformation fix",
    narrative:
      "Collaborated with core maintainers to resolve Thin Plate Spline (TPS) coordinate normalization artifacts and patched inconsistent batch dimension transformations in PyTorch-accelerated vision pipelines.",
    url: "https://github.com/kornia/kornia/pull/3468",
    tags: ["PyTorch", "Differentiable Vision", "Tensors", "GPU Runtime"],
  },
];

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    role: "Open Source Contributor",
    organization: "OpenCV & Kornia",
    period: "Dec 2025 – Present",
    location: "Remote",
    description:
      "Engineering numerical stability, tensor transformation consistency, and regression test suites for widely relied-upon C++ and PyTorch computer vision codebases.",
    highlight: "Core PRs merged directly into upstream main branches.",
  },
  {
    role: "Machine Learning Research Assistant",
    organization: "IIIT Bhopal",
    period: "Nov 2023 – Feb 2024",
    location: "Bhopal, India",
    description:
      "Evaluated Random Forest, Logistic Regression, and Decision Trees for cardiovascular disease prognosis. Conducted feature importance ranking and hyperparameter optimization, achieving 88.16% accuracy and 85.71% F1-score.",
    highlight: "Published in IEEE SCEECS'24; received 8 academic citations.",
  },
];

export const COMPETITIVE_BENCHMARKS = [
  {
    metric: "LeetCode Knight",
    score: "1919 Rating",
    standing: "Top 4.19% Worldwide",
    details: "400+ problems solved spanning dynamic programming, graphs, and complex trees.",
  },
  {
    metric: "Codeforces",
    score: "1363 Rating",
    standing: "10+ Ranked Contests",
    details: "High-pressure binary search, combinatorics, and graph algorithms under strict time limits.",
  },
  {
    metric: "Google Big Code",
    score: "Top 1500",
    standing: "Global Participants",
    details: "Qualified competitive round among thousands of international software engineers.",
  },
  {
    metric: "JEE Mains 2023",
    score: "Top 3.5%",
    standing: "Out of 1.2M Candidates",
    details: "National rank in one of the world's most demanding mathematical and engineering exams.",
  },
];

export const SKILL_DOMAINS = [
  {
    domain: "Languages",
    skills: ["Python", "C++", "Go", "TypeScript / JavaScript", "SQL", "C"],
  },
  {
    domain: "AI & Machine Learning",
    skills: [
      "PyTorch",
      "Apple MLX & Metal",
      "KV-Cache Quantization",
      "LightGBM & Isolation Forest",
      "Transformers & LLMs",
      "Vector Search & pgvector HNSW",
    ],
  },
  {
    domain: "Distributed Systems & Backend",
    skills: [
      "FastAPI",
      "LangGraph State Machines",
      "Model Context Protocol (MCP)",
      "RESTful API Architecture",
      "Docker & Kubernetes",
      "Distributed Tracing & SRE",
    ],
  },
  {
    domain: "Storage & Databases",
    skills: ["PostgreSQL", "Bitemporal Knowledge Graphs", "Redis", "MongoDB", "MySQL", "SQLAlchemy"],
  },
];
