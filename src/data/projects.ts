import type { ProjectData } from '@/components/ProjectModal';
import { scalingBySlug } from '@/data/scaling';
import { diagramsBySlug } from '@/data/diagrams';

export type ProjectCategory = 'ai-agents' | 'fullstack' | 'web3' | 'systems';

export interface ProjectEntry extends ProjectData {
  slug: string;
  category: ProjectCategory;
  featured: boolean;
}

const rawProjects: ProjectEntry[] = [
  {
    slug: 'revorbit',
    title: 'Revorbit – AI PR Reviewer',
    subtitle: 'Automated GitHub App for intelligent pull request reviews and inline fix suggestions',
    imageSrc: '/projects/revorbit-thumb.jpg',
    youtubeId: '7BaFNYbhNRQ',
    category: 'ai-agents',
    featured: true,
    role: 'Creator & Full Stack Engineer',
    tags: ['AI Agents', 'GitHub App', 'TypeScript', 'BullMQ', 'Hono', 'PostgreSQL'],
    highlights: [
      { label: 'Review Mode', value: 'Inline PR Diffs' },
      { label: 'Queue Engine', value: 'Redis + BullMQ' },
      { label: 'LLM Support', value: 'Provider-Agnostic' },
      { label: 'Safety Model', value: 'Autonomy Ladder' },
    ],
    overview:
      'Revorbit is a production GitHub App that automatically reviews pull requests with AI. When a developer opens or updates a PR, Revorbit verifies the webhook, authenticates as the installed GitHub App, fetches and chunks changed diffs, runs code analysis via any OpenAI-compatible model, and posts inline review comments — including one-click "Commit suggestion" fixes.',
    inspiration:
      'Manual code review queues slow teams down, while rule-based linters miss semantic bugs, boundary mistakes, and cross-file regressions. I wanted an autonomous reviewer that lives natively inside GitHub PR threads rather than yet another external dashboard.\n\nJust as importantly, I wanted safe autonomy: the reviewer should never silently push code or modify CI workflows and secret files. Designing Revorbit with an explicit capability ladder let me combine fast AI feedback with strict engineering guardrails.',
    tradeoffs: [
      'Decoupled webhook handling from LLM inference with Redis + BullMQ so GitHub webhooks acknowledge immediately without timing out.',
      'Chose an OpenAI-compatible adapter layer over locking into one vendor — works with OpenAI, OpenRouter, Groq, Ollama, or LM Studio.',
      'Restricted write actions via a monotonic autonomy ladder (zero writes in OBSERVE mode) and explicit generated-fix path checks.',
    ],
    systemDesign: {
      description:
        'A Turborepo monorepo cleanly separating webhook ingestion, async BullMQ review workers, GitHub diff position resolution, AI chunking/validation, and the Next.js dashboard.',
      flow: [
        'GitHub PR Webhook',
        'Hono API + HMAC Verify',
        'Redis / BullMQ Queue',
        'Diff Chunker & AI Review',
        'Path & Capability Guard',
        'Inline GitHub Comments',
      ],
      components: [
        {
          label: 'API & Webhook Service',
          description: 'Node.js + Hono + Zod service that verifies GitHub webhook signatures, handles OAuth callbacks, and enqueues PR review jobs.',
        },
        {
          label: 'Queue & Worker',
          description: 'Redis + BullMQ decouples incoming webhooks from long-running LLM analysis jobs with reliable retry semantics.',
        },
        {
          label: 'packages/github',
          description: 'Authenticates as the GitHub App installation and resolves diff positions across added, deleted, context, and multi-hunk patches.',
        },
        {
          label: 'packages/ai',
          description: 'Chunks changed diffs, dispatches reviews to OpenAI-compatible providers, and validates generated fix paths against traversal, CI, and secret files.',
        },
        {
          label: 'packages/shared',
          description: 'Enforces a monotonic autonomy-to-capability mapping (zero write capabilities at OBSERVE), @revorbit mention parsing, and bot-sender guards.',
        },
        {
          label: 'Dashboard UI',
          description: 'Next.js, React, Tailwind CSS, and shadcn/ui interface backed by PostgreSQL + Prisma.',
        },
      ],
    },
    features: [
      'Webhook-verified GitHub App installation and OAuth flow.',
      'Inline PR review comments with GitHub commit suggestions.',
      'Mention-triggered workflows (@revorbit and @revorbit fix) with bot loop prevention.',
      'Autonomy capability ladder restricting write operations safely.',
      'Provider-agnostic AI backend (OpenAI, OpenRouter, Groq, Ollama, LM Studio).',
    ],
    challenges: [
      {
        problem: 'Mapping AI review comments to exact GitHub inline diff hunk positions without failing the GitHub API.',
        solution: 'Built a dedicated diff position resolver in packages/github covering added, deleted, context, and multi-hunk changes.',
      },
      {
        problem: 'Preventing AI-generated fix suggestions from touching sensitive files like secrets or CI workflows.',
        solution: 'Enforced strict path validation checks in packages/ai blocking traversal, secret paths, and workflow modifications.',
      },
    ],
    techStack: ['TypeScript', 'Node.js', 'Hono', 'Zod', 'Next.js', 'React', 'Tailwind CSS', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Turborepo'],
    githubUrl: 'https://github.com/abhilov23/Revorbit',
    liveUrl: 'https://revorbit.abhilov.me',
  },
  {
    slug: 'nexusrag',
    title: 'NexusRAG – Codebase Intelligence',
    subtitle: 'Tree-sitter AST indexing and 3-way hybrid retrieval for grounded answers over repositories',
    imageSrc: '/projects/nexusrag-thumb.jpg',
    youtubeId: 'KYyYkucNmIg',
    category: 'ai-agents',
    featured: true,
    role: 'Creator & Systems Architect',
    tags: ['RAG', 'Tree-sitter', 'Qdrant', 'Elasticsearch', 'Neo4j', 'FastAPI'],
    highlights: [
      { label: 'AST vs Fixed', value: '-32.9% Chunks' },
      { label: 'p50 Latency', value: '-42.5% Faster' },
      { label: 'MRR@10 Lift', value: '+30.7% Gain' },
      { label: 'Recall@10', value: '93.8% Grounded' },
    ],
    overview:
      'Code-aware repository intelligence platform that lets developers ask questions about any GitHub repository and receive answers grounded directly in the actual source code — complete with citations, persistent chat threads, and multi-framework RAG evaluation dashboards.',
    inspiration:
      'Naive fixed-window text chunking slices right through function bodies and misses cross-file call relationships. I built NexusRAG to prove how much retrieval quality improves when you treat code as structured ASTs and dependency graphs rather than flat prose.\n\nTo keep the claims honest, I built a reproducible benchmark suite comparing fixed-window chunking, dense-only, BM25-only, 2-way RRF, and 3-way AST + Graph retrieval across 205 source files and 16 ground-truth QA queries.',
    tradeoffs: [
      'Used Tree-sitter AST chunking over fixed 1200-char windows — cut chunk count from 1,300 to 872 (-32.9%) and lowered p50 latency from 375ms to 216ms.',
      'Added Neo4j 3-way graph traversal alongside Qdrant and Elasticsearch BM25 to lift Symbol Recall@10 from 0.583 to 0.740 (+26.8%).',
      'Bridged TypeScript Next.js ingestion and Python FastAPI compute asynchronously over Redis BullMQ so heavy AST indexing never blocks API traffic.',
    ],
    systemDesign: {
      description:
        'A polyglot queue-decoupled architecture bridging a Next.js 16 + BullMQ TypeScript control plane with a FastAPI + Python indexing, 3-way hybrid retrieval, and evaluation engine.',
      flow: [
        'GitHub URL + Auth Check',
        'Streaming Archive Ingest',
        'Redis BullMQ Bridge',
        'Tree-sitter AST + Graph',
        'Qdrant + ES + Neo4j RRF',
        'Cited Answer & Eval Trace',
      ],
      components: [
        {
          label: 'TypeScript Control Plane',
          description: 'Next.js 16 handles GitHub URL validation, streaming archive ingestion (512 MB cap), object storage, sessions, and BullMQ job dispatch.',
        },
        {
          label: 'Tree-sitter AST Indexer',
          description: 'Python FastAPI worker parses 50+ languages via tree-sitter-language-pack, attaching imports and symbol metadata per chunk.',
        },
        {
          label: '3-Way Hybrid Retrieval',
          description: 'Combines Qdrant vector cosine search, Elasticsearch BM25 (camelCase/snake_case code_shingles), and Neo4j multi-hop CALLS/IMPORTS/CONTAINS graph expansion.',
        },
        {
          label: 'Fusion & Context Packing',
          description: 'Merges rankings with Reciprocal Rank Fusion (k = 60), applies proximity deduplication, and packs token-budgeted context using tiktoken.',
        },
        {
          label: 'Evaluation Suite',
          description: 'Measures Recall@K, Precision@K, MRR, NDCG@K, MAP@K, RAGAS, DeepEval, and built-in LLM faithfulness/relevance judging with a per-query Trace Drawer.',
        },
        {
          label: 'Security Hardening',
          description: 'CSRF Origin/Sec-Fetch-Site validation, Argon2id hashing, SHA-256-hashed Redis sessions, SSRF allowlisting, and Redis fixed-window rate limits.',
        },
      ],
    },
    features: [
      'Two-stage resumable repository ingestion with 512 MB streaming archive cap.',
      '50+ language AST-aware parsing and Neo4j dependency graph extraction (872 nodes, 4,681 edges on self-index).',
      '3-way hybrid retrieval fused via Reciprocal Rank Fusion (RRF, k = 60).',
      'Interactive /evaluations dashboard and per-query retrieval Trace Drawer.',
      'Strict multi-tenant ownership checks and Idempotency-Key replay protection.',
    ],
    challenges: [
      {
        problem: 'Bridging TypeScript Next.js jobs with Python AST parsing and graph indexing cleanly.',
        solution: 'Implemented an async Redis BullMQ protocol bridge (ai_service/bullmq/protocol.py + packages/queue) decoupling ingestion from AI compute.',
      },
      {
        problem: 'Preventing SSRF and zip-slip attacks when ingesting arbitrary repository archives.',
        solution: 'Enforced HTTPS-only github.com URL allowlisting, streaming byte caps, and archive member path sanitization prior to parsing.',
      },
    ],
    techStack: ['Next.js 16', 'TypeScript', 'FastAPI', 'Python', 'Tree-sitter', 'Qdrant', 'Elasticsearch', 'Neo4j', 'Redis', 'BullMQ', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/abhilov23/nexusRAG',
    liveUrl: 'https://nexus.abhilov.me',
  },
  {
    slug: 'agentium',
    title: 'Agentium – Browser MCP Bridge',
    subtitle: 'Local-first Chrome automation for AI assistants over the Model Context Protocol',
    imageSrc: '/projects/agentium-landing.png',
    youtubeId: '1cRZSq4Kqrs',
    category: 'ai-agents',
    featured: true,
    role: 'Creator & Maintainer (npm)',
    tags: ['MCP', 'Chrome Extension', 'TypeScript', 'WebSocket', 'npm'],
    highlights: [
      { label: 'MCP Tools', value: '30 Browser Tools' },
      { label: 'Distribution', value: 'Published on npm' },
      { label: 'Security', value: 'Loopback Only' },
      { label: 'Input Layer', value: 'CDP Trusted Click' },
    ],
    gallery: [
      {
        src: '/projects/agentium-landing.png',
        caption: 'Agentium landing page — local-first Chrome MCP bridge overview',
      },
      {
        src: '/projects/agentium-thumb.jpg',
        caption: 'Demo walkthrough preview — live Chrome automation over MCP',
      },
    ],
    overview:
      'Agentium is a local-first bridge connecting MCP clients to your real Chrome browser. Published on npm as agentium-mcp, it exposes 30 browser tools over stdio and a loopback WebSocket bridge with explicit site permissions and ephemeral element refs.',
    inspiration:
      'Headless browsers throw away real authenticated sessions and break on fragile CSS selectors. I wanted a least-privilege local bridge letting AI assistants inspect and interact with my actual Chrome tabs — only on origins I explicitly authorize — using short session-scoped refs and Chrome Debugger Protocol trusted clicks.',
    tradeoffs: [
      'Bound the bridge strictly to loopback WebSocket with stdio MCP transport (diagnostics isolated to stderr) instead of exposing a remote HTTP server.',
      'Chose ephemeral Map/WeakMap element refs over generated CSS selectors so DOM mutations fail safely and prompt re-inspection rather than clicking wrong controls.',
      'Injected the content script strictly on demand per authorized origin rather than running on every tab automatically.',
    ],
    systemDesign: {
      description:
        'A three-boundary local system connecting an MCP client (via stdio) to a Chrome extension and on-demand page content script through a loopback WebSocket bridge.',
      flow: [
        'MCP Client (stdio)',
        'Zod-Validated MCP Server',
        'Loopback WebSocket Bridge',
        'Chrome Extension Guard',
        'ElementRegistry / CDP',
        'Active Browser Tab',
      ],
      components: [
        {
          label: 'MCP Server (agentium-mcp)',
          description: 'Communicates over stdio (keeping stderr strictly for diagnostics) and validates all 30 tool arguments with Zod.',
        },
        {
          label: 'Loopback WebSocket Bridge',
          description: 'Local-only bridge binding strictly to loopback — no remote access — routing typed discriminated-union messages.',
        },
        {
          label: 'Chrome Extension',
          description: 'Enforces explicit Chrome origin permissions before running page actions and dispatches trusted clicks via Chrome debugger protocol.',
        },
        {
          label: 'ElementRegistry (Refs)',
          description: 'Content script injected on demand maps DOM elements in a Map/WeakMap registry, issuing reusable short refs per session.',
        },
      ],
    },
    features: [
      '30 MCP tools for tabs, navigation, inspection, interaction, screenshots, downloads, cookies, and script evaluation.',
      'Published npm package (agentium-mcp) for quick MCP client setup.',
      'On-demand content-script injection with explicit per-origin authorization.',
      'Trusted input clicks dispatched through Chrome debugger protocol.',
      'Ephemeral element refs that automatically invalidate on navigation or DOM detach.',
    ],
    challenges: [
      {
        problem: 'Preventing stale DOM references from clicking the wrong element after page updates.',
        solution: 'Backed ElementRegistry with Map/WeakMap and rejected disconnected nodes in resolve(), instructing the agent to re-inspect.',
      },
      {
        problem: 'Avoiding privilege creep and malformed payloads across MCP, extension, and page boundaries.',
        solution: 'Validated payloads independently at every boundary using Zod schemas and discriminated unions while checking origin before each action.',
      },
    ],
    techStack: ['TypeScript', 'Model Context Protocol', 'Chrome Extensions API', 'Chrome Debugger Protocol', 'WebSocket', 'Zod', 'Node.js'],
    githubUrl: 'https://github.com/abhilov23/Agentium',
    liveUrl: 'https://agentium.abhilov.me',
  },
  {
    slug: 'webcraft',
    title: 'WebCraft – AI App Builder',
    subtitle: 'Create full Next.js apps by chatting with AI agents inside live E2B sandboxes',
    imageSrc: '/projects/webcraft-thumb.jpg',
    youtubeId: '9mvOCn79Zfs',
    category: 'fullstack',
    featured: true,
    role: 'Creator & Full Stack Engineer',
    tags: ['Next.js', 'AI Agents', 'E2B', 'Inngest', 'Prisma', 'Clerk'],
    highlights: [
      { label: 'Execution', value: 'Isolated E2B VM' },
      { label: 'Orchestration', value: 'Inngest Agent-Kit' },
      { label: 'Workspace', value: 'Live Split-Pane' },
      { label: 'Billing', value: 'Credit Rate-Limit' },
    ],
    overview:
      'AI-powered web application platform where users build and iterate on full Next.js applications conversationally. Asynchronous agents execute inside isolated E2B sandboxes and render live split-pane previews alongside a syntax-highlighted code explorer.',
    inspiration:
      'Prompt-to-app tools only earn trust when the generated app actually compiles, installs packages, and runs right next to the chat. Pairing Inngest background agent workflows with isolated Docker-built E2B sandboxes made safe, iterative full-stack generation feel effortless.',
    tradeoffs: [
      'Executed AI agent loops in Inngest background jobs rather than synchronous Route Handlers to survive long package installs and multi-step tool calls.',
      'Persisted each generated Fragment snapshot (sandbox URL + JSON file map) in PostgreSQL so users can revisit earlier versions cleanly.',
      'Enforced tiered 30-day usage limits (5 free / 100 pro credits) via rate-limiter-flexible backed by Prisma.',
    ],
    systemDesign: {
      description:
        'An event-driven Next.js application using Clerk for auth/billing, Inngest agent-kit for multi-step coding agents, and E2B sandboxes for real-time builds.',
      flow: [
        'User Prompt & Auth',
        'Credit Check (Prisma)',
        'Inngest Event Job',
        'Code Agent in E2B VM',
        'Fragment Snapshot DB',
        'Live Preview + Explorer',
      ],
      components: [
        {
          label: 'Code Agent (Inngest)',
          description: 'Asynchronous senior-engineer agent powered by Inngest agent-kit operating inside an E2B sandbox with three focused tools.',
        },
        {
          label: 'Title & Response Agents',
          description: 'Dedicated lightweight generators creating concise fragment titles and user-friendly summaries for each iteration.',
        },
        {
          label: 'E2B Sandbox Layer',
          description: 'Custom Docker-built E2B template executing Next.js dev servers safely and returning live preview URLs.',
        },
        {
          label: 'Split-Pane Workspace',
          description: 'Resizable Demo & Code tabs with a file tree explorer and Prism.js syntax highlighting.',
        },
        {
          label: 'Usage & Billing',
          description: 'Clerk subscriptions (5 free / 100 pro credits per 30 days) enforced via rate-limiter-flexible backed by Prisma.',
        },
      ],
    },
    features: [
      'Conversational Next.js app generation inside real-time E2B sandboxes.',
      'Split-pane resizable preview, file explorer, and Prism.js code view.',
      'Credit-based rate limiting (Free & Pro plans) with 30-day resets.',
      'Quick-start project templates for dashboards, Kanban boards, and apps.',
      'Light, dark, and system theme support.',
    ],
    challenges: [
      {
        problem: 'Running long-lived AI code generation and package installs without timing out web requests.',
        solution: 'Offloaded agent execution to Inngest background jobs storing each resulting Fragment snapshot in PostgreSQL.',
      },
    ],
    techStack: ['Next.js', 'TypeScript', 'Inngest', 'E2B Sandboxes', 'Clerk', 'PostgreSQL', 'Prisma', 'Prism.js', 'Docker'],
    githubUrl: 'https://github.com/abhilov23/webcraft',
    liveUrl: 'https://webcraft.abhilov.me',
  },
  {
    slug: 'scrapeflow',
    title: 'ScrapeFlow – Visual Scraper Builder',
    subtitle: 'No-code / low-code workflow canvas for headless scraping, AI extraction, and cron runs',
    imageSrc: '/projects/scrapeflow-landing.jpg',
    category: 'fullstack',
    featured: false,
    role: 'Creator & Full Stack Engineer',
    tags: ['React Flow', 'Next.js', 'Puppeteer', 'OpenAI', 'Prisma'],
    highlights: [
      { label: 'Editor', value: 'React Flow Canvas' },
      { label: 'Extraction', value: 'GPT-4o-mini JSON' },
      { label: 'Secrets', value: 'Encrypted Vault' },
      { label: 'Automation', value: 'Cron + Webhooks' },
    ],
    gallery: [
      {
        src: '/projects/scrapeflow-landing.jpg',
        caption: 'Landing Page — visual scraping workflow builder overview',
      },
      {
        src: '/projects/scrapeflow-dashboard.png',
        caption: 'Home Dashboard — execution analytics & credit tracking via Recharts',
      },
      {
        src: '/projects/scrapeflow-workflows.png',
        caption: 'Workflows — managing active visual scraping pipelines and schedules',
      },
      {
        src: '/projects/scrapeflow-credentials.png',
        caption: 'Encrypted Credentials — secure vault for API keys and site secrets',
      },
      {
        src: '/projects/scrapeflow-billing.png',
        caption: 'Billing & Credit Usage — transparent per-execution usage metrics',
      },
    ],
    overview:
      'Visual web scraping workflow builder letting users chain headless browser actions, CSS selectors, AI-powered JSON extraction, encrypted credentials, scheduled cron jobs, and webhook deliveries on an interactive node canvas.',
    inspiration:
      'Most web scrapers break quietly or scatter across brittle one-off scripts without retries, scheduling, or visibility into costs. I built ScrapeFlow to turn repeatable extraction pipelines into visual, scheduled, observable workflows with an encrypted credential vault and usage analytics.',
    tradeoffs: [
      'Combined Puppeteer (JS-rendered pages) with Cheerio (fast static HTML parsing) so workflows only pay browser overhead when necessary.',
      'Structured extraction outputs using OpenAI gpt-4o-mini so dynamic page markup changes are far less brittle than hard-coded regexes.',
      'Documented the serverless Chromium split (puppeteer-core + @sparticuz/chromium or Browserless on Vercel vs full Puppeteer in containers).',
    ],
    systemDesign: {
      description:
        'A Next.js App Router workflow platform combining a React Flow canvas, server actions, Prisma + Neon PostgreSQL storage, encrypted credentials, and cron-triggered Puppeteer + OpenAI execution.',
      flow: [
        'React Flow Node Graph',
        'Server Action Compile',
        'Cron / Manual Trigger',
        'Puppeteer + Cheerio',
        'AI JSON Extraction',
        'Webhook / Analytics DB',
      ],
      components: [
        {
          label: 'Visual Canvas',
          description: 'Interactive React Flow (@xyflow/react) editor for wiring browser, selector, AI extraction, and delivery nodes.',
        },
        {
          label: 'Scraper Runtime',
          description: 'Executes browser automation via Puppeteer and fast HTML parsing with Cheerio.',
        },
        {
          label: 'AI JSON Extraction',
          description: 'Uses OpenAI SDK (gpt-4o-mini) to transform unstructured page content into structured JSON outputs.',
        },
        {
          label: 'Encrypted Credentials',
          description: 'Stores sensitive API keys and target credentials encrypted at rest before injecting them into workflow steps.',
        },
        {
          label: 'Scheduler & Analytics',
          description: 'Supports cron schedules (cron-parser, cronstrue), webhook callbacks, and Recharts execution dashboards.',
        },
        {
          label: 'Auth & Credit Tracking',
          description: 'Clerk authentication paired with Prisma + Neon PostgreSQL tracking per-run credit consumption.',
        },
      ],
    },
    features: [
      'Interactive React Flow workflow builder with chained scraping nodes.',
      'AI-powered structured JSON extraction using gpt-4o-mini.',
      'Encrypted credentials vault and scheduled cron endpoint (/api/workflows/cron).',
      'Dashboard analytics with Recharts and credit usage tracking.',
    ],
    challenges: [
      {
        problem: 'Handling heavy desktop Chromium bundles when deploying headless scraping workflows.',
        solution: 'Separated local/container Puppeteer execution from serverless boundaries (puppeteer-core + @sparticuz/chromium or Browserless).',
      },
    ],
    techStack: ['Next.js 14', 'TypeScript', 'React Flow', 'Puppeteer', 'Cheerio', 'OpenAI SDK', 'Clerk', 'PostgreSQL', 'Prisma', 'Recharts', 'Framer Motion'],
    githubUrl: 'https://github.com/abhilov23/scrapeflow',
    liveUrl: 'https://scrapeflow.abhilov.me',
  },
  {
    slug: 'kairocli',
    title: 'KairoCLI – Terminal AI Agent',
    subtitle: 'Interactive streaming CLI coding agent with 13 tools and safety confirmations',
    imageSrc: '/projects/kairocli-landing.jpg',
    category: 'ai-agents',
    featured: false,
    role: 'Creator & Maintainer',
    tags: ['CLI', 'AI Agents', 'TypeScript', 'Docker', 'Git'],
    highlights: [
      { label: 'Built-in Tools', value: '13 Tools' },
      { label: 'LLM Providers', value: '6+ Backends' },
      { label: 'Safety Gate', value: 'Confirm Prompts' },
      { label: 'Diagnostics', value: 'kairo doctor' },
    ],
    gallery: [
      {
        src: '/projects/kairocli-landing.jpg',
        caption: 'KairoCLI website landing preview — terminal-based AI coding agent',
      },
      {
        src: '/projects/kairocli-diagram.png',
        caption: 'System Architecture Diagram — streaming agent loop, tools, and safety guardrails',
      },
    ],
    overview:
      'KairoCLI is an interactive terminal-based AI agent capable of reading/writing files, executing shell commands, searching codebases, and inspecting git diffs — with multi-provider LLM support, session persistence, and explicit safety guardrails.',
    inspiration:
      'I wanted a transparent, portable terminal coding agent that runs across OpenAI, Anthropic, Groq, NVIDIA, and local Ollama models without locking my workflow to a single IDE — and without ever silently running destructive shell commands on my repositories.',
    tradeoffs: [
      'Intercepted dangerous commands (rm -rf, format, git reset --hard) and protected files (.env, package.json, lockfiles) with interactive confirmation prompts.',
      'Added persistent session history with automatic 200-message trimming so multi-turn refactors stay within token budgets.',
      'Included both interactive streaming mode and non-interactive --task single-shot automation, plus kairo doctor config diagnostics.',
    ],
    systemDesign: {
      description:
        'A modular TypeScript CLI runtime with streaming token rendering, 13 structured tools, persistent session trimming, Docker support, and a built-in diagnostic checker (kairo doctor).',
      diagramSrc: '/projects/kairocli-diagram.png',
      flow: [
        'CLI Input / --task',
        'Session & Context Loader',
        'Multi-Provider Stream',
        'Tool Call Dispatcher',
        'Safety Confirm Gate',
        'FS / Shell / Git Output',
      ],
      components: [
        {
          label: 'Multi-Provider Adapter',
          description: 'Unified streaming interface across OpenAI, Anthropic, Groq, NVIDIA, Ollama, and custom OpenAI-compatible endpoints.',
        },
        {
          label: '13-Tool Agent Loop',
          description: 'Filesystem, search, shell execution, and git-aware tools (status, diff, diff preview) running in workspace-aware context.',
        },
        {
          label: 'Safety Guardrails',
          description: 'Detects dangerous commands and protects sensitive files (.env, package.json, pnpm-lock.yaml) with explicit confirmation prompts.',
        },
        {
          label: 'Session & Diagnostics',
          description: 'Persists history (up to 200 messages) and provides kairo doctor health checks plus v1.x config migration warnings.',
        },
      ],
    },
    features: [
      'Real-time streaming terminal responses with markdown formatting.',
      '13 built-in tools for files, shell, search, and git diff previews.',
      'Interactive safety confirmation for destructive commands and protected files.',
      'Single-shot non-interactive automation via --task flag.',
      'Docker runtime support and GitHub Actions CI (build, typecheck, test).',
    ],
    challenges: [
      {
        problem: 'Allowing an AI agent to run shell and file operations safely on local repositories.',
        solution: 'Added a pre-execution safety layer intercepting destructive command patterns and requiring explicit confirmation for protected files.',
      },
    ],
    techStack: ['TypeScript', 'Node.js', 'OpenAI / Anthropic / Groq / Ollama', 'Docker', 'GitHub Actions'],
    githubUrl: 'https://github.com/abhilov23/KairoCLI',
    liveUrl: 'https://kairo.abhilov.me',
  },
  {
    slug: 'tradehorizon-solana-dex',
    title: 'TradeHorizon – Solana DEX',
    subtitle: 'Decentralized exchange swap platform built on the Solana blockchain',
    videoSrc: '/cosmos/cosmos_5.mp4',
    category: 'web3',
    featured: false,
    role: 'Solo Developer',
    tags: ['Solana', 'Web3', 'DeFi', 'SPL Token', 'Phantom Wallet', 'Next.js'],
    highlights: [
      { label: 'Network', value: 'Solana Devnet' },
      { label: 'Custody', value: 'Non-Custodial' },
      { label: 'Wallet', value: 'Phantom Adapter' },
      { label: 'Standard', value: 'SPL Token API' },
    ],
    overview:
      'Decentralized exchange built on the Solana blockchain enabling Phantom wallet integration, Devnet SOL airdrops, and SPL token transactions. The app interacts directly with on-chain programs — no centralised intermediary — giving users full custody of their assets at all times.',
    inspiration: `I got frustrated watching people pay outrageous gas fees on Ethereum for simple swaps. Solana promised sub-cent fees and sub-second finality, so I decided to see if a solo developer could actually build a functioning DEX on top of it.

The deeper motivation was to understand how decentralised finance actually works at the protocol level — not through an SDK abstraction but through raw Solana Web3.js calls, understanding account models, rent-exemption, and the SPL token program from the ground up.`,
    tradeoffs: [
      'Kept signing 100% client-side via Phantom Wallet Adapter so private keys never leave the user browser.',
      'Built an exponential back-off transaction retry helper to absorb intermittent Devnet congestion.',
    ],
    systemDesign: {
      description:
        'TradeHorizon follows a client-side-heavy architecture. There is no backend server; all state lives on the Solana blockchain and is read via JSON-RPC calls.',
      flow: [
        'Phantom Wallet Sign',
        'Tx Builder + Back-off',
        'Solana Devnet JSON-RPC',
        'SPL Token Program',
        'Confirmed Signature',
        'Explorer Link + UI Poll',
      ],
      components: [
        { label: 'Wallet Adapter', description: 'Phantom wallet connection via @solana/wallet-adapter-react. Signs transactions client-side; private keys never leave the browser.' },
        { label: 'RPC Layer', description: 'Solana Devnet JSON-RPC endpoint for reading balances, sending transactions, and subscribing to account changes.' },
        { label: 'SPL Token Program', description: 'Standard on-chain program used for minting, burning, and transferring SPL tokens without custom smart contracts.' },
        { label: 'Airdrop Service', description: 'Direct call to requestAirdrop() API on Devnet to fund test wallets. Rate-limited to 2 SOL per request.' },
        { label: 'Transaction Builder', description: 'Custom helper that builds, signs, and retries failed transactions with exponential back-off to handle network congestion.' },
        { label: 'UI Layer', description: 'Next.js App Router with Tailwind CSS. Real-time balance polling every 5 seconds via useEffect + interval pattern.' },
      ],
    },
    features: [
      'Secure Phantom Wallet connection & balance display.',
      'One-click request for Solana Devnet SOL airdrops.',
      'Interactive token swap utilities powered by standard SPL programs.',
      'Transaction hash alerts with direct Explorer link mappings.',
    ],
    challenges: [
      {
        problem: 'Dealing with Devnet transaction failures and latency during Solana network congestion.',
        solution: 'Implemented dynamic fee adjustment options, optimized pre-flight validation rules, and built a custom query retry wrapper.',
      },
    ],
    techStack: ['Solana Web3.js', 'SPL Token API', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', '@solana/wallet-adapter'],
    githubUrl: 'https://github.com/abhilov23/TradeHorizon-decentralized-exchange',
    liveUrl: 'https://github.com/abhilov23/TradeHorizon-decentralized-exchange',
  },
  {
    slug: 'rust-http-server',
    title: 'rust-http-server – Systems Core',
    subtitle: 'High-performance, zero-dependency multi-threaded HTTP server in Rust',
    imageSrc: '/projects/rust-http-server.png',
    category: 'systems',
    featured: false,
    role: 'Solo Systems Engineer',
    tags: ['Rust', 'Systems Programming', 'HTTP', 'TCP', 'Multithreading', 'Zero Dependencies'],
    highlights: [
      { label: 'Dependencies', value: '0 External Crates' },
      { label: 'Concurrency', value: '16 Worker Threads' },
      { label: 'Protocol', value: 'HTTP/1.1 Raw TCP' },
      { label: 'Safety', value: 'Arc + Mutex Sync' },
    ],
    gallery: [
      {
        src: '/projects/rust-http-server.png',
        caption: 'Running rust-http-server — live TCP request parsing and HTTP/1.1 responses',
      },
    ],
    overview:
      'High-performance, zero-dependency HTTP server written in Rust from scratch to manage sockets, routing tables, and thread-pooled tasks. Every component — from TCP accept loop to HTTP response serialisation — is hand-rolled without any external crate, demonstrating deep understanding of OS-level networking.',
    inspiration: `Most Rust tutorials stop at "Hello World" or hand you Actix-Web without explaining what is happening underneath. I wanted to experience the raw pain — and raw beauty — of systems programming: handling OS signals, managing socket lifetimes, and making the borrow checker happy across thread boundaries.

Building this taught me more about HTTP/1.1 than reading the RFC ever could. Seeing my own server respond to a real browser request for the first time was one of the most satisfying moments I have had as an engineer.`,
    tradeoffs: [
      'Used a fixed pre-spawned worker pool (up to 16 threads) instead of thread-per-connection to eliminate unbounded spawn overhead under load.',
      'Zero external crates — parsed raw HTTP/1.1 bytes and headers manually to master the wire protocol directly.',
    ],
    systemDesign: {
      description:
        'A classic thread-pool server model. A single listener thread accepts incoming TCP connections and dispatches them to a fixed pool of worker threads via a channel.',
      flow: [
        'std::net::TcpListener',
        'Shared Job Channel',
        '16-Thread Worker Pool',
        'Raw HTTP/1.1 Parser',
        'Arc/Mutex Route Table',
        'HTTP Response Bytes',
      ],
      components: [
        { label: 'TCP Listener', description: 'Binds to a port using std::net::TcpListener. The accept loop runs on the main thread and pushes streams into the job queue.' },
        { label: 'Thread Pool', description: 'Pre-spawned worker threads (up to 16) wait on a Mutex<Receiver<Job>>. Eliminates per-request spawn overhead.' },
        { label: 'HTTP Parser', description: 'Handwritten parser that reads the raw byte stream, extracts the request line, headers, and optional body per HTTP/1.1 spec.' },
        { label: 'Router', description: 'Hash-map based route table mapping (Method, Path) tuples to handler closures. Supports dynamic path segments.' },
        { label: 'Response Serialiser', description: 'Builds raw HTTP/1.1 response bytes with correct status lines, mandatory headers (Content-Length, Connection), and body.' },
        { label: 'Arc / Mutex Sync', description: 'Shared state (e.g. route table) wrapped in Arc<Mutex<T>> to allow safe cross-thread reads without data races.' },
      ],
    },
    features: [
      'Raw TCP Socket bindings using Rust native net package.',
      'Manual HTTP Request parsing and custom route lookup tables.',
      'Custom implementation of a thread pool worker architecture (up to 16 threads).',
      'Memory safe, zero dependencies, lightning fast execution.',
    ],
    challenges: [
      {
        problem: 'Ensuring safe socket stream sharing among multiple threads without memory safety errors.',
        solution: "Used Rust's strong compile-time borrow checker, combined with Arc (Atomic Reference Counting) and Mutex patterns to coordinate thread state.",
      },
    ],
    techStack: ['Rust std', 'std::net (TCP)', 'std::thread', 'Arc / Mutex', 'HashMap routing', 'HTTP/1.1'],
    githubUrl: 'https://github.com/abhilov23/rust-http-server',
    liveUrl: 'https://github.com/abhilov23/rust-http-server',
  },
  {
    slug: 'sketchflow',
    title: 'SketchFlow – Realtime Whiteboard',
    subtitle: 'Collaborative drawing canvas with WebSocket sync, PostgreSQL persistence, and Vercel edition',
    imageSrc: '/projects/sketchflow-thumb.jpg',
    youtubeId: 'Ac3ImSRakRA',
    category: 'fullstack',
    featured: true,
    role: 'Creator & Full Stack Engineer',
    tags: ['Next.js 15', 'WebSockets', 'Express', 'PostgreSQL', 'Turborepo'],
    highlights: [
      { label: 'Architecture', value: '3-Process Monorepo' },
      { label: 'Realtime', value: 'WS + Broadcast' },
      { label: 'Database', value: 'Neon PostgreSQL' },
      { label: 'Deployment', value: 'Live on Vercel' },
    ],
    gallery: [
      {
        src: '/projects/sketchflow-thumb.jpg',
        caption: 'SketchFlow video walkthrough preview — collaborative canvas drawing',
      },
      {
        src: '/projects/sketchflow-diagram.png',
        caption: 'SketchFlow system architecture diagram (Next.js, Express REST, ws-backend, PostgreSQL)',
      },
    ],
    overview:
      'Draw together on a shared canvas with every shape persisted in PostgreSQL so boards reload identically. Features both a 3-process Turborepo architecture (Next.js 15 frontend, Express 4 REST API, ws realtime server) and an all-in-one Vercel edition using HS256 JWTs, Resend OTP emails, BroadcastChannel, and incremental polling.',
    inspiration:
      'I wanted to build an Excalidraw-style collaborative canvas that actually survives refreshes and works both as a dedicated WebSocket backend and as a zero-infrastructure Vercel deployment.',
    tradeoffs: [
      'Split REST auth/boards (Express :3005) from realtime socket broadcast (ws :8089) so socket disconnects never disrupt API reads.',
      'Built an alternate single-app Vercel edition swapping raw WebSockets for BroadcastChannel + incremental Postgres polling so it deploys cleanly with zero separate servers.',
    ],
    systemDesign: {
      description:
        'A Turborepo monorepo running Next.js 15, Express 4, and a dedicated ws server sharing Neon PostgreSQL via Prisma 6.5 — alongside an all-in-one Next.js serverless edition.',
      diagramSrc: '/projects/sketchflow-diagram.png',
      components: [
        { label: 'Next.js 15 Frontend', description: 'React 19 + Tailwind v4 collaborative canvas UI communicating over HTTPS and WSS.' },
        { label: 'http-backend (Express 4)', description: 'Handles user auth, JWT issuance, board CRUD, and persisted shape reads.' },
        { label: 'ws-backend (ws)', description: 'Authenticates upgrade tokens and broadcasts live drawing events across room participants.' },
        { label: 'Neon PostgreSQL + Prisma', description: 'Durable board and shape storage guaranteeing boards match where users left off.' },
      ],
    },
    features: [
      'Realtime collaborative drawing synced over WebSockets.',
      'Durable shape persistence via PostgreSQL and Prisma 6.5.',
      'All-in-one Vercel edition with timing-safe HS256 JWT auth and Resend OTP emails.',
      'Clean Turborepo + pnpm monorepo architecture.',
    ],
    challenges: [
      {
        problem: 'Deploying a realtime whiteboard cleanly to serverless platforms without persistent WebSockets.',
        solution: 'Shipped an alternate Next.js 15 edition combining BroadcastChannel cross-tab sync with incremental PostgreSQL polling.',
      },
    ],
    techStack: ['Next.js 15', 'React 19', 'TypeScript', 'Express 4', 'WebSocket (ws)', 'PostgreSQL', 'Prisma', 'Tailwind CSS v4', 'Turborepo'],
    githubUrl: 'https://github.com/abhilov23/SketchFlow',
    liveUrl: 'https://sketchflow.abhilov.me',
  },
  {
    slug: 'watchtower',
    title: 'Watchtower – Distributed Uptime Monitor',
    subtitle: 'Multi-region synthetic monitoring platform with BullMQ edge workers and security middleware',
    category: 'systems',
    featured: true,
    role: 'Creator & Distributed Systems Engineer',
    tags: ['Distributed Systems', 'BullMQ', 'Redis', 'Express 5', 'Docker', 'Next.js 15'],
    highlights: [
      { label: 'Regions', value: '3 Edge Zones' },
      { label: 'Rate Limit', value: 'Redis Sliding Win' },
      { label: 'CSRF Guard', value: 'Double-Submit' },
      { label: 'Idempotency', value: '24h Replay Cache' },
    ],
    overview:
      'Watchtower is a distributed multi-region synthetic uptime and performance monitoring platform. It decouples the Next.js 15 + Express 5 control plane from containerized edge probe workers across Mumbai (ap-south-1), Virginia (us-east-1), and Frankfurt (eu-central-1) coordinated via region-specific BullMQ queues.',
    inspiration:
      'Single-region uptime pings lie when a regional ISP or CDN edge goes down. I designed Watchtower to practice real production-grade distributed engineering: multi-region job queues, sliding-window rate limits, timing-safe CSRF protection, and 24-hour idempotent request locks.',
    tradeoffs: [
      'Isolated BullMQ queues per regionId so latency or failures in one zone never stall probes in healthy regions.',
      'Implemented atomic Redis sliding-window rate limiting and 24h idempotency locks right in the Express 5 security gateway.',
    ],
    systemDesign: {
      description:
        'A Turborepo control plane + regional Docker worker fleet bridged via Upstash Redis BullMQ queues and Neon PostgreSQL (PrismaPg).',
      components: [
        { label: 'Control Plane', description: 'Next.js 15 dashboard (apps/web) proxying authenticated calls to the Express 5 REST API (apps/backend).' },
        { label: 'Security Gateway', description: 'Dual-tier atomic Redis sliding-window rate limiter, double-submit timing-safe CSRF guard, and 24h idempotency replay cache.' },
        { label: 'Regional BullMQ Queues', description: 'Partitioned monitoring_regionId queues ensuring deterministic edge routing.' },
        { label: 'Docker Edge Workers', description: 'Autonomous probe workers in Mumbai, Virginia, and Frankfurt measuring latency and writing WebsiteTick rows.' },
      ],
    },
    features: [
      'Multi-region synthetic HTTP monitoring (ap-south-1, us-east-1, eu-central-1).',
      'Dual-tier atomic Redis sliding-window rate limiting.',
      'Double-submit timing-safe CSRF protection and 24h idempotency engine.',
      'Dockerized regional worker fleet (docker-compose.workers.yml).',
    ],
    challenges: [
      {
        problem: 'Preventing duplicate checks and race conditions when dashboards trigger on-demand probes.',
        solution: 'Added a Redis-backed idempotency lock with a 24-hour replay cache in the API middleware pipeline.',
      },
    ],
    techStack: ['TypeScript', 'Turborepo', 'Next.js 15', 'Express 5', 'Prisma (PrismaPg)', 'Neon PostgreSQL', 'Upstash Redis', 'BullMQ', 'Docker'],
    githubUrl: 'https://github.com/abhilov23/watchtower',
    liveUrl: 'https://github.com/abhilov23/watchtower',
  },
  {
    slug: 'tokenvesting',
    title: 'Solana Token Vesting Program',
    subtitle: 'On-chain Anchor vesting schedules with cliff periods, treasuries, and revocable grants',
    imageSrc: '/projects/tokenvesting-landing.png',
    category: 'web3',
    featured: false,
    role: 'Solana Smart Contract Developer',
    tags: ['Solana', 'Rust', 'Anchor', 'SPL Token', 'Next.js'],
    highlights: [
      { label: 'Network', value: 'Solana Devnet' },
      { label: 'Program ID', value: '6Q5NBNN...1jMW' },
      { label: 'Unlock Logic', value: 'Linear + Cliff' },
      { label: 'Security', value: 'PDA Treasuries' },
    ],
    gallery: [
      {
        src: '/projects/tokenvesting-landing.png',
        caption: 'Token Vesting dashboard — create and manage vesting schedules on Solana Devnet',
      },
      {
        src: '/projects/tokenvesting-ui.png',
        caption: 'Beneficiary vesting schedule view and token release interface',
      },
    ],
    overview:
      'Deployed on Solana Devnet (Program ID: 6Q5NBNNJNukLLYqdMKtM6nv359wSXQ1h1HRk67mS1jMW), this Rust + Anchor program manages linear token vesting with customizable cliff periods, multi-beneficiary accounts, PDA-controlled treasuries, and optional revocable schedules — paired with a Next.js wallet UI.',
    inspiration:
      'Token launches and startup equity rely heavily on trustless vesting rather than spreadsheets and manual transfers. I built this end-to-end Anchor program and web app to lock SPL tokens inside deterministic PDAs and compute exact linear releases on-chain.',
    tradeoffs: [
      'Isolated each treasury and beneficiary inside separate PDAs so funds move strictly through verified Anchor program instructions.',
      'Computed unlockable balances lazily on claim time rather than running recurring off-chain payout bots.',
    ],
    systemDesign: {
      description:
        'An Anchor on-chain program coordinating Company Vesting PDAs, Employee Schedule PDAs, and SPL Token Treasury ATAs, driven by a Next.js Wallet Adapter frontend.',
      components: [
        { label: 'Vesting Schedule PDA', description: 'Stores token mint, treasury ATA, start time, cliff, duration, and admin authority.' },
        { label: 'Employee Account PDA', description: 'Tracks beneficiary allocation, withdrawn amount, cliff rules, and revocable flag.' },
        { label: 'SPL Treasury ATA', description: 'Program-owned token account locking funds until beneficiaries pass cliff eligibility.' },
        { label: 'Next.js Client UI', description: 'Wallet-connected dashboard for creating schedules, claiming tokens, and inspecting vesting state.' },
      ],
    },
    features: [
      'Deployed live on Solana Devnet (6Q5NBNNJNukLLYqdMKtM6nv359wSXQ1h1HRk67mS1jMW).',
      'Linear vesting schedules with customizable start times, durations, and cliff periods.',
      'Support for multiple beneficiaries and optional owner revocation.',
      'Full Next.js + Wallet Adapter frontend for claim execution.',
    ],
    challenges: [
      {
        problem: 'Preventing premature withdrawals or treasury draining during beneficiary claims.',
        solution: 'Enforced strict PDA signer seeds, cliff timestamp validation, and checked arithmetic inside Rust instructions.',
      },
    ],
    techStack: ['Rust', 'Anchor Framework', 'Solana Web3.js', 'SPL Token', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    githubUrl: 'https://github.com/abhilov23/tokenvesting',
    liveUrl: 'https://github.com/abhilov23/tokenvesting',
  },
  {
    slug: 'multisig-wallet',
    title: 'Solana Multisig Wallet',
    subtitle: 'On-chain M-of-N threshold wallet built with Anchor, CPI execution, and nonce replay guards',
    category: 'web3',
    featured: false,
    role: 'Solana Smart Contract Developer',
    tags: ['Solana', 'Rust', 'Anchor', 'Multisig', 'CPI', 'Security'],
    highlights: [
      { label: 'Approval Rule', value: 'M-of-N Threshold' },
      { label: 'Execution', value: 'Arbitrary CPI' },
      { label: 'Replay Defense', value: 'Nonce Tracking' },
      { label: 'Framework', value: 'Rust + Anchor' },
    ],
    overview:
      'A secure on-chain multi-signature wallet built with Rust and Anchor on Solana. Allows multiple parties to jointly control a treasury by requiring M-of-N owner approvals before executing Cross-Program Invocations (CPI) to any target Solana program, complete with nonce replay protection and event emissions.',
    inspiration:
      'Single-key wallets are a catastrophic single point of failure for teams and protocols. Building a Solana multisig from scratch let me go deep on PDA signing authority, CPI forwarding, duplicate-owner validation, and replay protection.',
    tradeoffs: [
      'Used per-proposal Transaction PDAs storing approval vectors to keep proposal execution auditable and atomic.',
      'Added optional system nonce account integration and internal nonce tracking to stop duplicate/replayed executions.',
    ],
    systemDesign: {
      description:
        'Two core Anchor accounts — Multisig (owners, threshold, metadata) and Transaction (proposal + approvals) — gating arbitrary CPI calls behind strict owner and threshold verification.',
      components: [
        { label: 'Multisig Account', description: 'Maintains authorized owner pubkeys, M-of-N threshold, and wallet metadata.' },
        { label: 'Transaction Proposal PDA', description: 'Records target program, instruction accounts, data, and per-owner approval bitmap/list.' },
        { label: 'Threshold & Replay Guard', description: 'Verifies unique owner membership, prevents double approvals, and checks nonce validity.' },
        { label: 'CPI Forwarder', description: 'Invokes any downstream Solana program using PDA signer authority once M approvals are met.' },
      ],
    },
    features: [
      'Flexible M-of-N threshold governance (e.g., 2-of-3, 3-of-5).',
      'Arbitrary Cross-Program Invocation (CPI) execution to any Solana program.',
      'Nonce account integration and built-in replay/duplicate prevention.',
      'Comprehensive event emission across proposal lifecycle.',
    ],
    challenges: [
      {
        problem: 'Guarding against duplicate owner approvals and transaction replay attacks.',
        solution: 'Validated unique owner sets, tracked per-owner approval flags on Transaction PDAs, and integrated nonce verification.',
      },
    ],
    techStack: ['Rust', 'Anchor Framework', 'Solana', 'CPI', 'TypeScript', 'Mocha/Anchor Tests'],
    githubUrl: 'https://github.com/abhilov23/multisig-wallet',
    liveUrl: 'https://github.com/abhilov23/multisig-wallet',
  },
  {
    slug: 'cross-chain-rebase-token',
    title: 'Cross-Chain Rebase Token',
    subtitle: 'Chainlink CCIP vault bridging linearly accruing rebase tokens between Ethereum & zkSync Sepolia',
    category: 'web3',
    featured: false,
    role: 'Solidity / DeFi Developer',
    tags: ['Solidity', 'Chainlink CCIP', 'Foundry', 'zkSync', 'DeFi'],
    highlights: [
      { label: 'Chains', value: 'ETH ↔ zkSync' },
      { label: 'Bridge', value: 'Chainlink CCIP' },
      { label: 'Rate Policy', value: 'Only Decreases' },
      { label: 'Tooling', value: 'Foundry Suite' },
    ],
    overview:
      'Cross-chain DeFi protocol where users deposit ETH into a Vault on Ethereum Sepolia and receive ERC-20 Rebase Tokens whose balance grows linearly over time at their deposit-time rate. Users can seamlessly bridge tokens to and from zkSync Sepolia via Chainlink CCIP while preserving each holder’s exact individual interest rate.',
    inspiration:
      'Cross-chain bridges usually strip away protocol-specific state like personalized yield rates. I built this protocol in Foundry to learn how Chainlink CCIP token pools carry custom encoded state across L1 and L2 testnets.',
    tradeoffs: [
      'Computed accrued interest lazily inside balanceOf() / mint / burn / transfer instead of mutating every holder balance on a timer.',
      'Enforced monotonically decreasing global interest rates so early depositors retain permanent yield advantage.',
    ],
    systemDesign: {
      description:
        'A Vault contract on Ethereum Sepolia paired with custom RebaseToken and RebaseTokenPool contracts connected across Ethereum Sepolia and zkSync Sepolia via Chainlink CCIP.',
      components: [
        { label: 'Vault Contract', description: 'Accepts ETH deposits on Ethereum Sepolia and mints rebase tokens locked to the current global rate.' },
        { label: 'RebaseToken (ERC-20)', description: 'Dynamically computes linearly accruing balances per user without gas-heavy rebase loops.' },
        { label: 'RebaseTokenPool', description: 'Burns/locks source tokens and mints/releases destination tokens while forwarding the user interest rate.' },
        { label: 'Chainlink CCIP', description: 'Decentralized oracle messaging layer relaying cross-chain transfers between Sepolia and zkSync Sepolia.' },
      ],
    },
    features: [
      'Ethereum Sepolia ↔ zkSync Sepolia bridging via Chainlink CCIP.',
      'Individual deposit-time interest rate preservation across chains.',
      'Strictly decreasing global interest rate rewarding early participants.',
      'Foundry deployment, bridging scripts (bridgeToZksync.sh), and tests.',
    ],
    challenges: [
      {
        problem: 'Preserving each user’s unique interest rate accurately when bridging tokens to another chain.',
        solution: 'Customized RebaseTokenPool encoding/decoding hooks to transmit the holder’s rate inside CCIP pool payloads.',
      },
    ],
    techStack: ['Solidity', 'Foundry', 'Chainlink CCIP', 'Ethereum Sepolia', 'zkSync Sepolia', 'Bash'],
    githubUrl: 'https://github.com/abhilov23/cross-chain-rebase-token',
    liveUrl: 'https://github.com/abhilov23/cross-chain-rebase-token',
  },
  {
    slug: 'merkle-airdrop-contract',
    title: 'Merkle Airdrop Contract',
    subtitle: 'Gas-efficient ERC-20 airdrop deployed on Sepolia using Merkle tree proofs and Foundry',
    category: 'web3',
    featured: false,
    role: 'Solidity Developer',
    tags: ['Solidity 0.8.28', 'Merkle Proofs', 'Foundry', 'ERC-20', 'Sepolia'],
    highlights: [
      { label: 'Network', value: 'ETH Sepolia' },
      { label: 'Token Supply', value: '100K BagelToken' },
      { label: 'Proof Cost', value: 'O(log N) Gas' },
      { label: 'GitHub', value: '★ 1 Star' },
    ],
    overview:
      'Production-patterned Solidity 0.8.28 airdrop system deployed live on Ethereum Sepolia pairing BagelToken (0xCdf758455a9Ebbea73D85b90b8C411c509c79881) with MerkleAirdrop (0x32E925cA0b161ef0Cf2a5227fDa1623F2e160A15). Uses a single on-chain Merkle root to distribute 100,000 ERC-20 tokens with minimal gas cost.',
    inspiration:
      'Looping over thousands of recipient addresses on-chain hits block gas limits fast. Merkle trees shrink arbitrary allowlists down to one 32-byte root while giving every eligible wallet cryptographic self-claim verification.',
    tradeoffs: [
      'Stored only a single bytes32 Merkle root on-chain and pushed proof generation off-chain via Foundry scripts.',
      'Followed strict checks-effects-interactions (marking addresses claimed before token transfers).',
    ],
    systemDesign: {
      description:
        'Off-chain Foundry Merkle tree generation paired with BagelToken (ERC-20) and MerkleAirdrop contracts deployed reproducibly via DeployMerkleAirdrop.s.sol.',
      components: [
        { label: 'Merkle Generator', description: 'Hashes eligible recipient/amount pairs into a verifiable tree root and per-user proof JSON.' },
        { label: 'BagelToken (ERC-20)', description: 'Deployed at 0xCdf7...9881 minting 100,000 tokens (10^20 wei) to fund the airdrop.' },
        { label: 'MerkleAirdrop Contract', description: 'Deployed at 0x32E9...0A15 validating proofs, preventing double claims, and releasing tokens.' },
      ],
    },
    features: [
      'Live Sepolia deployments for both BagelToken and MerkleAirdrop.',
      'O(log N) cryptographic claim verification using Merkle proofs.',
      'Automated Foundry deploy & fund scripts (Makefile + DeployMerkleAirdrop.s.sol).',
    ],
    challenges: [
      {
        problem: 'Preventing double claims and reentrancy during ERC-20 claim calls.',
        solution: 'Recorded claimed status in state before executing external ERC-20 transfer calls and verified proof uniqueness.',
      },
    ],
    techStack: ['Solidity 0.8.28', 'Foundry', 'ERC-20', 'Merkle Proofs', 'Makefile', 'Ethereum Sepolia'],
    githubUrl: 'https://github.com/abhilov23/merkle-airdrop-contract',
    liveUrl: 'https://github.com/abhilov23/merkle-airdrop-contract',
  },
  {
    slug: 'defi-stablecoin',
    title: 'DeFi Stablecoin Protocol',
    subtitle: 'Algorithmic, exogenous crypto-collateralized $1.00 stablecoin powered by Chainlink feeds',
    category: 'web3',
    featured: false,
    role: 'Solidity / DeFi Developer',
    tags: ['Solidity', 'DeFi', 'Chainlink', 'Foundry', 'wETH / wBTC'],
    highlights: [
      { label: 'Peg Target', value: '$1.00 USD' },
      { label: 'Collateral', value: 'wETH & wBTC' },
      { label: 'Oracles', value: 'Chainlink Feeds' },
      { label: 'Minting', value: 'Over-Collateral' },
    ],
    overview:
      'Decentralized, MakerDAO-inspired stablecoin protocol built with Solidity and Foundry. Anchors its $1.00 peg via Chainlink ETH/USD & BTC/USD price feeds and enforces algorithmic over-collateralization strictly backed by exogenous wETH and wBTC deposits.',
    inspiration:
      'Endogenous algorithmic stablecoins can collapse in death spirals. I built this exogenous-collateral design in Foundry to master health-factor accounting, oracle integration, and liquidation mechanics.',
    tradeoffs: [
      'Accepted only exogenous crypto collateral (wETH, wBTC) rather than protocol-minted governance tokens.',
      'Relied on external Chainlink price feeds with over-collateralization buffers to absorb sudden price swings.',
    ],
    systemDesign: {
      description:
        'A core DSCEngine governing collateral deposits, health-factor checks, liquidations, and minting/burning of the pegged DSC ERC-20 token using Chainlink USD feeds.',
      components: [
        { label: 'DSCEngine', description: 'Handles wETH/wBTC collateral deposits, health-factor calculations, mint/burn caps, and liquidations.' },
        { label: 'DSC Token (ERC-20)', description: 'Decentralized stablecoin minted strictly when caller collateral exceeds safe thresholds.' },
        { label: 'Chainlink Price Feeds', description: 'Converts exogenous collateral balances into real-time USD values.' },
      ],
    },
    features: [
      'Exogenous wETH & wBTC collateralized $1.00 pegged stablecoin.',
      'Chainlink USD price feed valuation.',
      'Algorithmic minting/burning restricted strictly to sufficient collateralization.',
      'Foundry project structure with unit scripts and tests.',
    ],
    challenges: [
      {
        problem: 'Maintaining protocol solvency when collateral asset prices fall sharply.',
        solution: 'Enforced over-collateralization ratios and liquidation paths inside DSCEngine.',
      },
    ],
    techStack: ['Solidity', 'Foundry', 'Chainlink Price Feeds', 'ERC-20', 'DeFi'],
    githubUrl: 'https://github.com/abhilov23/Defi-stablecoin',
    liveUrl: 'https://github.com/abhilov23/Defi-stablecoin',
  },
  {
    slug: 'token-launchpad',
    title: 'Solana Token Launchpad',
    subtitle: 'Non-custodial browser pipeline to mint SPL tokens, derive ATAs, and attach Metaplex metadata on Devnet',
    imageSrc: '/projects/token-launchpad-landing.png',
    category: 'web3',
    featured: false,
    role: 'Web3 Engineer',
    tags: ['Solana', 'SPL Token', 'Metaplex', 'Wallet Adapter', 'React'],
    highlights: [
      { label: 'Status', value: 'Live on Vercel' },
      { label: 'On-Chain Flow', value: '4-Step SPL Pipeline' },
      { label: 'Metadata', value: 'Metaplex Upload' },
      { label: 'Custody', value: '100% Client-Side' },
    ],
    gallery: [
      {
        src: '/projects/token-launchpad-landing.png',
        caption: 'Solana Token Launchpad — wallet-connected SPL token creator with image metadata upload',
      },
    ],
    overview:
      'Live non-custodial web app that replaces manual Solana CLI scripts with a guided 4-step browser pipeline for launching custom SPL tokens on Solana Devnet. Handles keypair generation, rent-exemption math, partial transaction signing, idempotent Associated Token Account (ATA) creation, decimal-scaled minting, and binary image metadata upload via Metaplex.',
    inspiration:
      'Launching test SPL tokens with custom images and metadata normally requires juggling spl-token CLI commands, rent calculations, and JSON hosting. I built this launchpad to understand the raw Solana instruction lifecycle end-to-end — from allocating a rent-exempt mint account and partial-signing with an ephemeral Keypair to encoding binary image files for Metaplex.',
    tradeoffs: [
      'Used client-side partial signing (mintKeypair + wallet adapter) so private keys and image Buffers never route through a custodial backend.',
      'Checked getAccountInfo(ata) before creating the Associated Token Account to keep ATA initialization idempotent.',
      'MVP sends sequential transactions for step-by-step confirmation; next iteration bundles Mint + ATA + MintTo into one atomic transaction with BigInt supply scaling.',
    ],
    systemDesign: {
      description:
        'A pure browser-executed React + Vite Web3 client using vite-plugin-node-polyfills, @solana/wallet-adapter-react, @solana/spl-token, and @metaplex-foundation/js to construct, partial-sign, and confirm raw Solana transactions directly against Devnet RPC.',
      components: [
        {
          label: 'Mint Allocation & Init',
          description: 'Generates an ephemeral mint Keypair, queries getMinimumBalanceForRentExemption(MINT_SIZE), verifies SOL balance, bundles SystemProgram.createAccount + createInitializeMintInstruction (9 decimals), and partialSigns before wallet approval.',
        },
        {
          label: 'Idempotent ATA Setup',
          description: 'Derives the owner Associated Token Account via getAssociatedTokenAddress and inspects getAccountInfo before submitting createAssociatedTokenAccountInstruction.',
        },
        {
          label: 'Supply Scaling & MintTo',
          description: 'Converts human-readable token supply into 9-decimal base units, validates integer bounds, and dispatches createMintToInstruction to fund the creator ATA.',
        },
        {
          label: 'Metaplex Metadata Pipeline',
          description: 'Reads uploaded images as ArrayBuffer -> Buffer, wraps them via toMetaplexFile, uploads off-chain JSON metadata, and registers on-chain creator shares via Metaplex SDK.',
        },
      ],
    },
    features: [
      'Live browser deployment on Vercel with Phantom & Solana Wallet Adapter support.',
      'Raw SPL mint account creation with dynamic rent-exemption lamport checks.',
      'Ephemeral keypair partial signing paired with non-custodial user wallet approval.',
      'Idempotent Associated Token Account derivation and initial supply minting (9 decimals).',
      'Image-to-Buffer Metaplex metadata upload with creator share registration.',
    ],
    challenges: [
      {
        problem: 'Coordinating a brand-new mint account that must authorize its own creation alongside the user paying rent.',
        solution: 'Generated the mint Keypair client-side, called createTx.partialSign(mintKeypair), and handed the partially signed transaction to wallet.sendTransaction.',
      },
      {
        problem: 'Handling Node.js Buffer and binary file uploads inside a Vite browser bundle for Metaplex.',
        solution: 'Configured vite-plugin-node-polyfills and converted browser File uploads through arrayBuffer() → Buffer → toMetaplexFile with MIME-type checks.',
      },
    ],
    techStack: ['React 18', 'Vite', 'Tailwind CSS', '@solana/web3.js', '@solana/spl-token', '@metaplex-foundation/js', '@solana/wallet-adapter-react', 'Radix UI'],
    githubUrl: 'https://github.com/abhilov23/token-launchpad',
    liveUrl: 'https://token-launchpad-liard.vercel.app',
  },
];

/** Ordered from highest resume/recruiter engineering signal (#1) to earlier builds (#16). */
const RESUME_RANK: string[] = [
  'nexusrag',
  'revorbit',
  'watchtower',
  'agentium',
  'sketchflow',
  'webcraft',
  'kairocli',
  'scrapeflow',
  'rust-http-server',
  'cross-chain-rebase-token',
  'defi-stablecoin',
  'multisig-wallet',
  'tokenvesting',
  'merkle-airdrop-contract',
  'token-launchpad',
  'tradehorizon-solana-dex',
];

export const projects: ProjectEntry[] = rawProjects
  .map((project) => ({
    ...project,
    systemDesign: project.systemDesign
      ? {
          ...project.systemDesign,
          scaling: scalingBySlug[project.slug],
          mermaidDiagram: diagramsBySlug[project.slug],
        }
      : undefined,
  }))
  .sort((a, b) => {
    const rankA = RESUME_RANK.indexOf(a.slug);
    const rankB = RESUME_RANK.indexOf(b.slug);
    return (rankA === -1 ? 999 : rankA) - (rankB === -1 ? 999 : rankB);
  });

export const featuredProjects = projects.filter((p) => p.featured);

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return projects.find((p) => p.slug === slug);
}
