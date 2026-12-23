import type { ProjectScaling } from '@/components/ProjectModal';

export const scalingBySlug: Record<string, ProjectScaling> = {
  revorbit: {
    bottleneck:
      'LLM review latency (5–30s per PR) and GitHub API rate limits during bursty PR pushes across many repositories.',
    stages: [
      {
        stage: 'MVP',
        target: 'Single team / ~50 repos',
        architecture: '1 Hono API + 1 BullMQ worker + Neon Postgres + Upstash Redis',
        changes: [
          'Acknowledge GitHub webhooks immediately and process diffs asynchronously in BullMQ.',
          'Chunk large PR diffs to stay well inside LLM context windows.',
          'Validate generated fix paths before posting any suggestion comments.',
        ],
      },
      {
        stage: 'Growth',
        target: '1K+ repos / bursty CI',
        architecture: 'Stateless API replicas + autoscaled worker pool + priority queues',
        changes: [
          'Split BullMQ queues into fast (mention/@revorbit) vs background (full PR review) lanes.',
          'Cache GitHub installation tokens in Redis and deduplicate repeated synchronize commits via jobId.',
          'Add per-installation token-bucket rate limiting so one monorepo cannot starve other tenants.',
        ],
      },
      {
        stage: 'Hyperscale',
        target: 'Enterprise / 100K+ PRs/day',
        architecture: 'Multi-region ingress + LLM routing gateway + read-replica Postgres',
        changes: [
          'Introduce an LLM router with fallback providers, streaming batching, and semantic diff-hash caching.',
          'Partition review logs and audit events in PostgreSQL by month or tenant, offloading raw diffs to object storage.',
          'Run dedicated isolated worker pools per compliance tier with GitHub App sharding.',
        ],
      },
    ],
    reliability: [
      'HMAC webhook signature verification plus idempotent commit-SHA deduplication prevent duplicate reviews.',
      'Exponential backoff with dead-letter queues (DLQ) isolates flaky provider responses without losing PR jobs.',
      'Monotonic autonomy ladder blocks accidental writes or CI/secret edits even if an LLM hallucinates.',
    ],
    observability: [
      'Webhook-to-comment p50 / p95 latency and queue depth per priority lane.',
      'LLM token cost, retry rate, and fallback-provider hit ratio per repository.',
      'Inline comment rejection rate (GitHub 422s) and DLQ count alerts.',
    ],
  },
  nexusrag: {
    bottleneck:
      'CPU-heavy Tree-sitter AST indexing plus 3-way fan-out retrieval latency across Qdrant, Elasticsearch, and Neo4j.',
    stages: [
      {
        stage: 'MVP',
        target: 'Single-node / ~100 repos',
        architecture: 'Next.js 16 + FastAPI + Redis BullMQ + single Qdrant / ES / Neo4j',
        changes: [
          'Keep streaming archive ingest (512 MB cap) decoupled from Python AST compute via BullMQ.',
          'Run Qdrant, Elasticsearch BM25, and Neo4j lookups in parallel and merge with RRF (k = 60).',
          'Pack context deterministically with tiktoken budgets to control cost and latency.',
        ],
      },
      {
        stage: 'Growth',
        target: '10K users / multi-tenant repos',
        architecture: 'Horizontal FastAPI workers + incremental commit diff re-indexing',
        changes: [
          'Replace full-repo re-indexing with git-diff incremental updates (re-parse only changed AST subtrees).',
          'Autoscale Python embedding/AST workers on queue lag; add Redis query-result caching keyed by (repoId, commitSha, queryHash).',
          'Add tenant-isolated Qdrant collection payloads + Neo4j read replicas for concurrent traversal.',
        ],
      },
      {
        stage: 'Hyperscale',
        target: '1M+ repos / global teams',
        architecture: 'Sharded vector + lexical clusters + warm graph caches + GPU batching',
        changes: [
          'Shard Qdrant by repo hash with HNSW quantization (int8/binary) to cut RAM footprint dramatically.',
          'Batch embedding requests on dedicated GPU workers (vLLM/TEI) and tier cold repos to S3/object storage.',
          'Continuously gate model/chunker upgrades using the built-in Recall@K, MRR@10, and RAGAS eval pipeline.',
        ],
      },
    ],
    reliability: [
      'Two-stage resumable ingestion lets failed workers retry indexing without re-downloading large archives.',
      'Circuit breakers gracefully degrade 3-way retrieval to 2-way (Qdrant + BM25) if Neo4j slows down.',
      'Idempotency-Key replay protection plus strict tenant ownership checks across every API route.',
    ],
    observability: [
      'Per-stage retrieval latency breakdown (Qdrant, ES, Neo4j, RRF, LLM synthesis) in the Trace Drawer.',
      'Offline & online Recall@10, MRR@10, Symbol Recall@10, and faithfulness drift alerts.',
      'Worker memory peaks, archive ingest throughput, and per-tenant rate-limit rejections.',
    ],
  },
  agentium: {
    bottleneck:
      'Local single-tab execution serialization and fragile browser DOM state transitions under concurrent agent commands.',
    stages: [
      {
        stage: 'Local (Current)',
        target: '1 developer / real Chrome',
        architecture: 'MCP client → stdio server → loopback WebSocket → Chrome Extension',
        changes: [
          'Keep all traffic strictly loopback-bound so authenticated sessions never traverse remote servers.',
          'Inject content scripts on demand per authorized origin to minimize memory overhead.',
          'Map elements via ephemeral Map/WeakMap refs invalidated on navigation.',
        ],
      },
      {
        stage: 'Team / Multi-Tab',
        target: 'Parallel browser workflows',
        architecture: 'Per-tab command locks + multiplexed WS sessions + structured retries',
        changes: [
          'Add session-scoped tab locking so two concurrent agent steps cannot race on the same DOM state.',
          'Queue CDP actions sequentially per tab while allowing parallel inspection across separate tabs.',
          'Stream compact DOM accessibility snapshots instead of full HTML to slash LLM token overhead.',
        ],
      },
      {
        stage: 'Fleet Scale',
        target: 'Enterprise QA / automation farms',
        architecture: 'Hybrid local extension + ephemeral remote Chromium grid for CI jobs',
        changes: [
          'Keep personal authenticated flows local-only, routing unauthenticated CI runs to pooled headless containers.',
          'Centralize signed policy allowlists so security teams control permitted origins and tool scopes.',
          'Add encrypted audit logs capturing tool calls, origin checks, and screenshots per session.',
        ],
      },
    ],
    reliability: [
      'Independent Zod validation at all three process boundaries (MCP, extension, content script).',
      'Stale-ref detection rejects disconnected DOM nodes immediately and forces fresh inspection.',
      'Diagnostics isolated to stderr so stdio MCP protocol frames are never corrupted.',
    ],
    observability: [
      'Per-tool execution duration, timeout rate, and stale-ref re-inspection frequency.',
      'WebSocket reconnect count and per-origin permission denial metrics.',
      'Payload size telemetry to catch oversized screenshot or DOM responses.',
    ],
  },
  webcraft: {
    bottleneck:
      'E2B sandbox cold-start time, container memory/CPU cost per active user, and long multi-step agent build loops.',
    stages: [
      {
        stage: 'MVP',
        target: 'Early adopters / hundreds of apps',
        architecture: 'Next.js + Inngest agent-kit + on-demand Docker E2B sandboxes + Postgres',
        changes: [
          'Run agent tool loops asynchronously in Inngest so web requests never time out.',
          'Save each generated Fragment (preview URL + file JSON) in PostgreSQL.',
          'Protect spend with Prisma-backed 30-day credit limits (5 free / 100 pro).',
        ],
      },
      {
        stage: 'Growth',
        target: '10K builders / peak bursts',
        architecture: 'Pre-warmed sandbox pool + incremental file diffs + CDN snapshots',
        changes: [
          'Maintain a warm pool of base Next.js E2B sandboxes with pre-installed dependencies to cut cold starts.',
          'Auto-hibernate idle sandboxes after inactivity and restore from compressed file snapshots on reopen.',
          'Move generated file JSON blobs out of Postgres rows into S3/R2 object storage to prevent DB bloat.',
        ],
      },
      {
        stage: 'Hyperscale',
        target: '1M+ projects / global previews',
        architecture: 'Multi-region microVM pools + static preview publishing + model tiering',
        changes: [
          'Route simple UI edits to fast smaller models and complex architecture bugs to stronger reasoning models.',
          'Compile finished projects into static/edge-deployed preview URLs so viewing never consumes live VMs.',
          'Isolate sandbox egress networking with strict quotas to prevent abuse and noisy-neighbor spikes.',
        ],
      },
    ],
    reliability: [
      'Durable Inngest step retries recover safely from transient sandbox or LLM API failures.',
      'Credit reservation/refund semantics avoid charging users when builds fail with system errors.',
      'Immutable Fragment snapshots let users roll back cleanly to any previous working version.',
    ],
    observability: [
      'Sandbox boot latency (p50/p95), active VM density, and idle-reap savings.',
      'First-build compile success rate and average agent tool iterations per prompt.',
      'Token cost per generated app vs credit tier revenue.',
    ],
  },
  scrapeflow: {
    bottleneck:
      'Heavy Chromium memory footprint (~300–500 MB per instance) and target-site rate limits / dynamic markup churn.',
    stages: [
      {
        stage: 'MVP',
        target: 'Dozens of scheduled workflows',
        architecture: 'Next.js Server Actions + Neon Postgres + Puppeteer/Cheerio + Cron route',
        changes: [
          'Use Cheerio for static HTML pages and launch Puppeteer only when JS rendering is required.',
          'Use gpt-4o-mini JSON extraction to survive minor layout shifts without brittle regex breaks.',
          'Encrypt stored target secrets at rest inside the Credentials vault.',
        ],
      },
      {
        stage: 'Growth',
        target: '10K+ workflows/day',
        architecture: 'Queue-backed scraper workers + remote Browserless / Chromium pool',
        changes: [
          'Replace direct serverless browser launches with a durable job queue and dedicated containerized Chromium pool.',
          'Reuse warm browser instances with isolated BrowserContexts (instead of launching full Chromium per run).',
          'Add per-domain concurrency throttles and proxy rotation to avoid IP bans and polite-crawl spikes.',
        ],
      },
      {
        stage: 'Hyperscale',
        target: 'Millions of pages/day',
        architecture: 'Distributed DAG scheduler + tiered fetchers + object-store payload lake',
        changes: [
          'Split DAG step execution across specialized worker pools (HTTP/Cheerio, Headless Chrome, LLM extract).',
          'Deduplicate fetched DOM chunks with content hashes so unchanged pages skip redundant LLM extraction.',
          'Partition execution logs and stream raw HTML/JSON results to S3/object storage with TTL policies.',
        ],
      },
    ],
    reliability: [
      'Per-node retries with exponential backoff and checkpointed DAG state avoid re-scraping completed steps.',
      'Dead-letter alerts and webhook signing ensure downstream consumers verify delivered payloads.',
      'Short-lived decrypted secret scopes keep credentials strictly in worker memory during step execution.',
    ],
    observability: [
      'Node execution success rate, average credits consumed per workflow, and Chromium OOM kills.',
      'Target-domain HTTP 429/403 block rates and LLM extraction schema validation failures.',
      'Cron trigger drift (scheduled time vs actual worker pickup time).',
    ],
  },
  kairocli: {
    bottleneck:
      'Growing conversation context on large repos, slow sequential shell/file tool loops, and multi-provider latency variance.',
    stages: [
      {
        stage: 'Local (Current)',
        target: 'Single developer CLI',
        architecture: 'Node/TS streaming runtime + 13 local tools + JSON session persistence',
        changes: [
          'Trim saved session history (up to 200 messages) to stay inside context budgets.',
          'Gate destructive shell commands and sensitive files (.env, package.json, lockfiles) behind confirmations.',
          'Verify provider endpoints and config health via kairo doctor.',
        ],
      },
      {
        stage: 'Large Repo Scale',
        target: '100K+ file monorepos',
        architecture: 'Indexed workspace search + parallel read-only tool calls + compaction',
        changes: [
          'Swap linear scans for ripgrep/indexed symbol search respecting .gitignore boundaries.',
          'Execute read-only tools (search, read, git diff) concurrently while serializing file edits.',
          'Summarize older turns into compact working memory instead of naive message truncation.',
        ],
      },
      {
        stage: 'Org / CI Automation',
        target: 'Headless --task fleet runs',
        architecture: 'Sandboxed Docker runners + org policy gateway + audit traces',
        changes: [
          'Run non-interactive --task jobs inside ephemeral read/write-scoped Docker containers in CI.',
          'Route provider calls through a central org LLM proxy for key rotation, spend caps, and fallback routing.',
          'Export deterministic diff bundles and tool-execution logs for human PR approval.',
        ],
      },
    ],
    reliability: [
      'Pre-execution safety matcher catches destructive commands before spawning child processes.',
      'Atomic file writes and git-diff previews prevent half-written files on interrupted runs.',
      'Graceful provider switching lets developers drop to Ollama or fallback APIs during outages.',
    ],
    observability: [
      'Time-to-first-token (TTFT), tool execution latency, and token consumption per --task run.',
      'Safety-gate trigger count, cancelled commands, and kairo doctor diagnostic pass rate.',
      'Local structured JSON traces without leaking secrets or .env values.',
    ],
  },
  'tradehorizon-solana-dex': {
    bottleneck:
      'Public Solana Devnet RPC rate limits, intermittent transaction confirmation latency, and client-side polling storms.',
    stages: [
      {
        stage: 'MVP',
        target: 'Devnet demo / low traffic',
        architecture: 'Client-side Next.js + Phantom Adapter + single public JSON-RPC',
        changes: [
          'Keep signing 100% client-side with zero custodial backend.',
          'Poll balances on a 5-second interval and retry failed txs with exponential backoff.',
          'Link confirmed transaction signatures directly to Solana Explorer.',
        ],
      },
      {
        stage: 'Growth',
        target: '10K active wallets',
        architecture: 'Dedicated RPC pool + WebSocket subscriptions + quote cache',
        changes: [
          'Replace public polling with WebSocket accountChange subscriptions via dedicated RPC providers (Helius/QuickNode).',
          'Add automatic multi-RPC failover with health scoring and dynamic priority fees.',
          'Cache pool reserves and token metadata briefly at the edge to absorb read spikes.',
        ],
      },
      {
        stage: 'Hyperscale',
        target: 'Mainnet / high-frequency swaps',
        architecture: 'Edge BFF indexer + Jito/priority routing + simulation pre-flight',
        changes: [
          'Index on-chain events via Geyser/webhook streams into Postgres + Redis instead of hammering RPC nodes.',
          'Add transaction simulation, slippage protection, and idempotent versioned-tx retry handling.',
          'Serve real-time order/quote updates over SSE/WebSockets from edge workers.',
        ],
      },
    ],
    reliability: [
      'Blockhash freshness tracking prevents sending expired transactions during congestion.',
      'Pre-flight simulation catches insufficient-balance and slippage errors before user signing.',
      'Non-custodial wallet design eliminates server-side private key breach risk.',
    ],
    observability: [
      'RPC error/429 rate, failover switches, and confirmation landing time (slots/seconds).',
      'Transaction simulation failure breakdown and priority-fee percentile metrics.',
      'Client WebSocket disconnect/recovery rates.',
    ],
  },
  'rust-http-server': {
    bottleneck:
      'Blocking I/O with a fixed 16-thread pool — 16 slow or keep-alive clients can exhaust every worker thread.',
    stages: [
      {
        stage: 'MVP (Current)',
        target: 'Learning core / ~16 concurrent slow clients',
        architecture: 'std::net::TcpListener + Mutex job queue + 16 OS worker threads',
        changes: [
          'Eliminate per-request thread spawn overhead using a fixed pool.',
          'Hand-parse HTTP/1.1 request lines, headers, and Content-Length manually.',
          'Share the route table safely via Arc<Mutex<T>>.',
        ],
      },
      {
        stage: 'Growth',
        target: '10K+ concurrent connections',
        architecture: 'Async epoll/kqueue runtime (Tokio/mio) + lock-free route lookup',
        changes: [
          'Replace blocking threads with an event-driven non-blocking reactor (epoll/io_uring) to handle 10K+ keep-alive sockets cheaply.',
          'Swap Arc<Mutex<HashMap>> for immutable read-only route tables (Arc<Router>) to remove lock contention on every request.',
          'Enforce read/write socket timeouts, max header/body limits, and graceful SIGTERM shutdown.',
        ],
      },
      {
        stage: 'Hyperscale',
        target: 'Millions of req/sec across nodes',
        architecture: 'SO_REUSEPORT sharded listeners + HTTP/2 & TLS + zero-copy + L4 LB',
        changes: [
          'Pin one event loop per CPU core using SO_REUSEPORT to avoid cross-core accept-queue contention.',
          'Adopt SIMD header parsing, zero-copy sendfile/buffer pooling, and HTTP/2/3 multiplexing behind TLS termination.',
          'Scale horizontally behind an L4/Anycast load balancer (Envoy/HAProxy) with connection draining.',
        ],
      },
    ],
    reliability: [
      'Strict body/header caps and slowloris idle timeouts protect against memory exhaustion.',
      'Graceful drain finishes in-flight requests before terminating worker threads on deploy.',
      'Rust ownership guarantees prevent data races and buffer overflows at compile time.',
    ],
    observability: [
      'Request latency histograms (p50/p95/p99), active socket gauge, and worker queue saturation.',
      'HTTP status-code distribution, malformed-parse rejections, and timeout drops.',
      'Zero-allocation hit rate and RSS memory usage under sustained load tests.',
    ],
  },
  sketchflow: {
    bottleneck:
      'WebSocket fan-out per room and PostgreSQL write amplification if every mouse-move/drag event persists directly.',
    stages: [
      {
        stage: 'MVP',
        target: 'Small teams / tens of boards',
        architecture: 'Next.js 15 + Express 4 API + single ws-backend + Neon Postgres',
        changes: [
          'Persist completed shapes via Prisma so boards reload identically.',
          'Authenticate both REST and WebSocket upgrades with signed JWTs.',
          'Ship a zero-WS Vercel edition using BroadcastChannel + incremental polling.',
        ],
      },
      {
        stage: 'Growth',
        target: '10K concurrent editors',
        architecture: 'Stateless WS fleet + Redis Pub/Sub room fan-out + batched writes',
        changes: [
          'Broadcast room events across multiple ws-backend instances via Redis Pub/Sub.',
          'Keep active stroke state in memory/Redis and batch-flush committed shape deltas to PostgreSQL.',
          'Separate ephemeral cursor presence (best-effort) from durable shape mutations.',
        ],
      },
      {
        stage: 'Hyperscale',
        target: '1M+ boards / global latency',
        architecture: 'CRDT room actors (Yjs) + regional edge relays + snapshot compaction',
        changes: [
          'Adopt CRDT state syncing per room to handle offline edits and conflict-free merges.',
          'Route users to the nearest regional WS relay and periodically compact old shape logs into snapshots in S3/R2.',
          'Partition board storage by workspace/room hash.',
        ],
      },
    ],
    reliability: [
      'JWT verification on both HTTP routes and WebSocket upgrade handshakes.',
      'Server-authoritative sequencing + reconnect resync fetches missed shapes after drops.',
      'Zero-WS fallback edition lets single-app serverless deployments stay responsive.',
    ],
    observability: [
      'Active sockets per room, broadcast fan-out latency (p95), and reconnect rate.',
      'Shape write-batch flush duration and DB connection pool utilization.',
      'Dropped presence frames vs durable shape ACK success rate.',
    ],
  },
  watchtower: {
    bottleneck:
      'Periodic tick-scheduling bursts and time-series write amplification in PostgreSQL across thousands of monitored URLs.',
    stages: [
      {
        stage: 'MVP',
        target: 'Hundreds of endpoints / 3 regions',
        architecture: 'Next.js 15 + Express 5 + Upstash Redis + 3 Docker regional workers',
        changes: [
          'Enforce dual-tier atomic Redis sliding-window rate limits, double-submit CSRF, and 24h idempotency locks.',
          'Isolate regional execution with BullMQ queues keyed by regionId (Mumbai, Virginia, Frankfurt).',
          'Persist every probe tick into Neon PostgreSQL via PrismaPg.',
        ],
      },
      {
        stage: 'Growth',
        target: '50K checks/min across 10+ regions',
        architecture: 'TimescaleDB/partitioned ticks + autoscaled probe workers + alert bus',
        changes: [
          'Migrate WebsiteTick storage to partitioned tables / TimescaleDB hypertables with continuous rollups.',
          'Add staggered jitter scheduling so 1-minute checks spread evenly instead of spiking at :00 seconds.',
          'Decouple alerting (Slack, PagerDuty, webhooks) onto a dedicated notification queue with deduplication.',
        ],
      },
      {
        stage: 'Hyperscale',
        target: 'Millions of probes/min globally',
        architecture: 'Stream ingestion (Kafka/ClickHouse) + multi-region consensus quorum',
        changes: [
          'Ingest ticks through Kafka/Redpanda into ClickHouse for instant percentile dashboards over billions of rows.',
          'Require multi-region failure quorum (e.g., 2 of 3 regions failing) before paging to kill false positives.',
          'Cold-tier raw probe payloads to object storage after retention rollups.',
        ],
      },
    ],
    reliability: [
      'Redis lock + 24h replay cache makes mutating API calls safely idempotent.',
      'Timing-safe double-submit CSRF + dual-tier sliding-window rate limiting protect the control plane.',
      'Independent regional BullMQ queues prevent one degraded region from stalling global checks.',
    ],
    observability: [
      'Probe lag (scheduled vs executed timestamp) per geographic worker fleet.',
      'Target DNS/TLS/TTFB latency percentiles and false-positive alert suppression rate.',
      'Queue depth, worker heartbeat freshness, and DB write batch latency.',
    ],
  },
  tokenvesting: {
    bottleneck:
      'Public Solana Devnet RPC limits during concurrent claim spikes and PDA rent/account sizing for large beneficiary lists.',
    stages: [
      {
        stage: 'Devnet (Current)',
        target: 'Single org / small team',
        architecture: 'Anchor program (6Q5NBNN...1jMW) + Next.js Wallet Adapter UI',
        changes: [
          'Isolate each company treasury and employee schedule inside deterministic PDAs.',
          'Enforce linear unlock math and cliff gates strictly on-chain inside Rust.',
          'Support optional revocable schedules controlled by owner authority.',
        ],
      },
      {
        stage: 'Growth',
        target: 'Thousands of beneficiaries',
        architecture: 'Dedicated RPC pool + indexed schedule dashboard + batch claiming',
        changes: [
          'Index program events into PostgreSQL so dashboards list schedules instantly without scanning all PDAs.',
          'Add priority-fee estimation and multi-RPC failover during TGE / unlock-day spikes.',
          'Batch schedule creation transactions to streamline onboarding hundreds of recipients.',
        ],
      },
      {
        stage: 'Protocol Scale',
        target: 'Multi-org audited mainnet SaaS',
        architecture: 'Multisig admin authority + Merkle-backed vesting + security audits',
        changes: [
          'Put vesting admin/revoke authority behind a multisig wallet (Squads / custom M-of-N).',
          'Evaluate Merkle-compressed schedules for massive community distributions to minimize rent costs.',
          'Complete third-party smart contract audit + formal invariant fuzzing before mainnet custody.',
        ],
      },
    ],
    reliability: [
      'Checked integer arithmetic in Rust prevents overflow/underflow during vesting calculation.',
      'PDA signer seeds ensure treasury withdrawals occur only through verified program instructions.',
      'Explicit cliff validation blocks premature claims at the program boundary.',
    ],
    observability: [
      'On-chain claim success rate, failed instruction error codes, and confirmation slot latency.',
      'Unclaimed vested liability vs treasury balance alerts.',
      'RPC 429 rate and indexer sync lag behind finalized slot.',
    ],
  },
  'multisig-wallet': {
    bottleneck:
      'Rent/storage limits on Transaction proposal accounts and concurrent signer race conditions during execution.',
    stages: [
      {
        stage: 'Devnet (Current)',
        target: 'Small DAO / team wallet',
        architecture: 'Anchor M-of-N multisig + proposal PDAs + nonce replay guard',
        changes: [
          'Validate owner membership and prevent duplicate approvals on-chain.',
          'Enforce exact M-of-N threshold before firing Cross-Program Invocations (CPI).',
          'Emit lifecycle events for every proposal, approval, and execution.',
        ],
      },
      {
        stage: 'Growth',
        target: 'Active treasury teams',
        architecture: 'Event indexer + off-chain notification service + simulation preview',
        changes: [
          'Stream Anchor program events to alert owners on Telegram/Slack when proposals need signatures.',
          'Simulate CPI instructions pre-approval so signers inspect decoded balance changes safely.',
          'Close executed/stale proposal PDAs to reclaim SOL rent automatically.',
        ],
      },
      {
        stage: 'Enterprise',
        target: 'Institutional custody',
        architecture: 'Hardware wallet signers + timelocks + spending limits + audits',
        changes: [
          'Add configurable execution timelocks and daily spend caps per role.',
          'Integrate Ledger/hardware signing and multi-RPC submission with finalized confirmation.',
          'Require formal verification and independent audits before securing mainnet treasuries.',
        ],
      },
    ],
    reliability: [
      'Nonce account integration and duplicate-approval guards prevent replay attacks.',
      'Atomic CPI execution ensures partial multi-instruction failures revert cleanly.',
      'Owner validation blocks unauthorized proposals or stale owner sets.',
    ],
    observability: [
      'Proposal-to-execution turnaround time and pending signature aging.',
      'Failed CPI simulation reasons and rent reclaim tracking.',
      'Emitted event indexing lag across RPC providers.',
    ],
  },
  'cross-chain-rebase-token': {
    bottleneck:
      'Chainlink CCIP cross-chain finality latency and keeping each user’s locked interest rate consistent across chains.',
    stages: [
      {
        stage: 'Testnet (Current)',
        target: 'Ethereum Sepolia ↔ zkSync Sepolia',
        architecture: 'Vault + RebaseToken + RebaseTokenPool + Chainlink CCIP routers',
        changes: [
          'Mint rebase tokens dynamically based on linearly accruing individual deposit rates.',
          'Propagate the user’s exact locked interest rate in CCIP pool payloads during bridging.',
          'Keep global interest rate strictly monotonically decreasing to reward early depositors.',
        ],
      },
      {
        stage: 'Growth',
        target: 'Multi-L2 liquidity expansion',
        architecture: 'Rate-limited CCIP pools + subgraph indexer + bridge status UI',
        changes: [
          'Add per-chain mint/burn rate limits and emergency circuit breakers inside token pools.',
          'Index bridge messages via subgraph/Ponder to display live pending/confirmed transfer states.',
          'Add Foundry invariant & fuzz test coverage across edge-case timestamps and multi-hop bridges.',
        ],
      },
      {
        stage: 'Protocol Scale',
        target: 'Audited mainnet omnichain DeFi',
        architecture: 'Timelocked governance + multi-lane liquidity caps + security monitoring',
        changes: [
          'Put pool admin and rate-setter roles behind timelocked multisigs.',
          'Monitor cross-chain supply invariants continuously (sum of minted == vault collateral backing).',
          'Add fallback RPC monitoring and automated pause hooks on anomalous outflow spikes.',
        ],
      },
    ],
    reliability: [
      'Rebase balance calculation runs lazily on balanceOf() / mint / burn / transfer — zero gas-heavy cron loops.',
      'Cross-chain message encoding preserves individual interest rate atomically across chains.',
      'Foundry test suite validates rate monotonicity and cross-chain accounting.',
    ],
    observability: [
      'CCIP message delivery latency and stuck-message alerts.',
      'Total cross-chain supply vs Vault backing collateral ratio.',
      'Per-lane bridge volume vs configured rate-limit caps.',
    ],
  },
  'merkle-airdrop-contract': {
    bottleneck:
      'High L1 gas cost during simultaneous claim spikes and keeping off-chain Merkle tree proofs synchronized.',
    stages: [
      {
        stage: 'Sepolia (Current)',
        target: '100K BagelToken distribution',
        architecture: 'ERC-20 BagelToken + MerkleAirdrop storing single 32-byte root',
        changes: [
          'Store only a single Merkle root on-chain instead of thousands of recipient addresses.',
          'Verify caller eligibility in O(log N) gas using OpenZeppelin-style MerkleProof verification.',
          'Automate deployment and funding via Foundry script (DeployMerkleAirdrop.s.sol).',
        ],
      },
      {
        stage: 'Growth',
        target: '100K+ claimants',
        architecture: 'CDN proof API + gasless EIP-712 relayer + L2 deployment',
        changes: [
          'Serve pre-generated Merkle proofs statically from CDN/edge JSON shards by wallet prefix.',
          'Add EIP-712 signature claims so relayers can sponsor gas for new users safely.',
          'Deploy on L2 (Base/Arbitrum/zkSync) to drop per-claim gas fees by >90%.',
        ],
      },
      {
        stage: 'Protocol Scale',
        target: 'Multi-campaign airdrop platform',
        architecture: 'Bitmap claim tracking + factory pattern + anti-sybil gating',
        changes: [
          'Switch boolean mappings to bitmaps (256 claims per storage slot) to cut SSTORE gas overhead.',
          'Support multi-round claims via a factory contract with expiry sweep back to treasury.',
          'Monitor claim bursts and relayer nonce pools to prevent stuck transactions.',
        ],
      },
    ],
    reliability: [
      'Claimed-state guard written before token transfer (checks-effects-interactions) prevents reentrancy.',
      'Single immutable Merkle root eliminates accidental double-allocation on-chain.',
      'Foundry broadcast artifacts keep deployed Sepolia addresses reproducible.',
    ],
    observability: [
      'Percentage of airdrop claimed, revert reasons (invalid proof / already claimed), and gas per claim.',
      'Proof CDN hit rate and relayer wallet gas balance alerts.',
    ],
  },
  'defi-stablecoin': {
    bottleneck:
      'Oracle staleness/manipulation risk and liquidation throughput during sharp ETH/BTC price drops.',
    stages: [
      {
        stage: 'Foundry Core',
        target: 'Protocol prototype & fuzz testing',
        architecture: 'DSCEngine + $1.00 DSC ERC-20 + Chainlink wETH/wBTC feeds',
        changes: [
          'Back every minted DSC token strictly with over-collateralized exogenous crypto (wETH, wBTC).',
          'Enforce health factor checks on every mint and collateral withdrawal.',
          'Incentivize external liquidators when collateral ratio drops below threshold.',
        ],
      },
      {
        stage: 'Growth',
        target: 'Active testnet / mainnet launch',
        architecture: 'Oracle staleness checks + keeper bots + stateful invariant fuzzing',
        changes: [
          'Enforce Chainlink heartbeat staleness checks and fallback oracle validation (e.g., L2 sequencer uptime feed).',
          'Run open-source liquidation keeper bots monitoring near-threshold positions in real time.',
          'Execute continuous Foundry stateful invariant fuzzing proving solvency (collateral >= DSC supply).',
        ],
      },
      {
        stage: 'Protocol Scale',
        target: 'Deep multi-collateral liquidity',
        architecture: 'Risk-tiered vaults + auction liquidations + formal audits',
        changes: [
          'Isolate risk parameters (LTV, liquidation bonus, debt ceiling) per collateral asset.',
          'Add Dutch-auction or DEX-routed batch liquidations to minimize bad debt during cascades.',
          'Complete formal verification, audits, and bug bounty program before high TVL.',
        ],
      },
    ],
    reliability: [
      'Strict exogenous collateral design avoids endogenous death-spiral feedback loops.',
      'Over-collateralization buffers volatility between oracle heartbeat updates.',
      'Checks-effects-interactions and ReentrancyGuard protect vault withdrawals.',
    ],
    observability: [
      'Protocol-wide collateralization ratio (TVL / DSC supply) and near-liquidation vault counts.',
      'Oracle heartbeat age, price deviation alerts, and liquidation bonus profitability.',
    ],
  },
  'token-launchpad': {
    bottleneck:
      'Sequential 4-wallet-signature UX (risking orphan mints on cancel), JS floating-point precision loss above 2⁵³, and public Devnet RPC rate limits.',
    stages: [
      {
        stage: 'MVP (Live)',
        target: 'Browser Devnet creator',
        architecture: 'React/Vite + Solana Web3.js + Metaplex + Phantom Adapter',
        changes: [
          'Keep signing 100% client-side using partialSign(mintKeypair) + user wallet approval.',
          'Verify rent-exemption lamports, balance, and image MIME type before prompting wallets.',
          'Check getAccountInfo(ata) before ATA creation to stay idempotent.',
        ],
      },
      {
        stage: 'Production v2',
        target: 'Single-click mainnet launches',
        architecture: 'Atomic bundled tx + BigInt math + Arweave/Irys pinning + dedicated RPC',
        changes: [
          'Bundle createAccount + initMint + createATA + mintTo into one atomic transaction (1 signature, zero orphan mints).',
          'Replace Number(supply) * 10**9 with exact BigInt base-unit arithmetic for large token supplies.',
          'Add optional revoke mint/freeze authority toggles and permanent Arweave/IPFS metadata pinning.',
        ],
      },
      {
        stage: 'Platform Scale',
        target: 'High-volume launch suite',
        architecture: 'SPL Token-2022 + Geyser indexer + priority fee estimator + failover RPC',
        changes: [
          'Upgrade to SPL Token-2022 native on-chain metadata and programmable transfer hooks.',
          'Stream confirmed launches via webhooks/Geyser into PostgreSQL for instant token discovery and analytics.',
          'Route transactions across multi-RPC failover pools with dynamic compute-unit priority fees.',
        ],
      },
    ],
    reliability: [
      'Non-custodial partial signing guarantees user funds and private keys stay inside the wallet extension.',
      'Pre-flight transaction simulation catches insufficient SOL, rent, and blockhash expiration before prompting signatures.',
      'Atomic transaction bundling eliminates half-created mints when users reject a mid-flow signature.',
    ],
    observability: [
      'Step-by-step confirmation slot latency, wallet cancellation drop-off rate, and RPC 429 switches.',
      'Metadata upload failure rate and priority-fee landing percentile.',
    ],
  },
};
