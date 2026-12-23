/**
 * Official multi-tier Mermaid architecture blueprints for all 8 projects.
 * Revorbit, NexusRAG, Agentium, WebCraft, and ScrapeFlow come directly from
 * Abhilov's GitHub README diagrams; KairoCLI, TradeHorizon, and rust-http-server
 * are structured strictly from each project's real repository architecture.
 */
export const diagramsBySlug: Record<string, string> = {
  revorbit: `flowchart TB
  subgraph External["External Services"]
    User["Developer Browser"]
    GH["GitHub Platform (Webhooks, OAuth, REST)"]
    LLM["OpenAI-Compatible AI Provider"]
    Resend["Resend Email Service"]
  end

  subgraph Apps["Applications (apps/)"]
    Web["apps/web - Next.js Dashboard (:3001)"]
    Api["apps/api - Hono REST & Webhook API (:3000)"]
    Worker["apps/worker - BullMQ Background Workers"]
  end

  subgraph Data["State & Messaging"]
    Postgres[("PostgreSQL (Prisma ORM)")]
    Redis[("Redis (Sessions, Rate Limits, BullMQ)")]
  end

  subgraph Packages["Shared Packages (packages/)"]
    PkgGithub["@revorbit/github (App Auth, HMAC, Diff Mapper)"]
    PkgAi["@revorbit/ai (Chunker, Prompts, Path Guard)"]
    PkgQueue["@revorbit/queue (BullMQ Queues & Workers)"]
    PkgShared["@revorbit/shared (Autonomy Ladder, Roles)"]
    PkgDb["@revorbit/database (Prisma Client & Schema)"]
  end

  User -->|HTTPS / Session Cookie| Web
  User -->|GitHub OAuth / REST + Idempotency-Key| Api
  Web -->|REST API Calls| Api

  GH -->|Signed Webhooks HMAC-SHA256| Api
  Api -->|OAuth & Installation Lookup| GH
  Api -->|Password Reset Emails| Resend

  Api -->|Verify & Parse Webhooks| PkgGithub
  Api -->|Enqueue Identifiers Only| PkgQueue
  Api -->|Read / Write Domain Data| PkgDb

  Worker -->|Consume Jobs| PkgQueue
  Worker -->|Fetch Diffs & Post Reviews| PkgGithub
  Worker -->|Chunk, Triage & Fix Gen| PkgAi
  Worker -->|Gate GitHub Writes| PkgShared
  Worker -->|Persist Findings & Status| PkgDb

  PkgQueue <-->|reviews & issues queues| Redis
  Api <-->|Sessions, OAuth State, Rate Limits| Redis
  PkgDb <--> Postgres
  PkgGithub <-->|Installation-Scoped Octokit| GH
  PkgAi <-->|Structured JSON Completions| LLM`,

  nexusrag: `flowchart TB
  subgraph Client["Web Client (Next.js App Router)"]
    UI["Workspace / Chat / Graph / Evaluations UI"]
  end

  subgraph Edge["Next.js Application & Edge API"]
    API["Route Handlers (/api/repositories, /api/ask, /api/graph, /api/evaluations)"]
    PG[("PostgreSQL + Prisma")]
    Redis[("Redis (Sessions, Rate Limits, BullMQ)")]
  end

  subgraph Ingestion["Stage 1: TypeScript Ingestion Worker"]
    W1["BullMQ Worker (apps/worker)"]
    GH["GitHub Archive Stream"]
    S3[("Cloudflare R2 / MinIO S3")]
  end

  subgraph Intelligence["Stage 2: Python AI Service (apps/ai-service)"]
    PyW["Python BullMQ Consumer"]
    TS["Tree-sitter AST Chunker + Graph Builder"]
    FastAPI["FastAPI (/ask, /judge, /health, /ready)"]
    Qdrant[("Qdrant (Vectors)")]
    ES[("Elasticsearch (BM25 + code_shingles)")]
    Neo4j[("Neo4j (Symbol Graph)")]
    LLM["OpenAI-Compatible Chat & Embeddings"]
  end

  UI -->|"Authenticated + CSRF-checked"| API
  API --> PG
  API --> Redis
  API -->|"1. Enqueue ingest job"| Redis
  Redis -->|"2. Consume ingest"| W1
  W1 -->|"Stream tar.gz (512 MB cap)"| GH
  W1 -->|"Upload snapshot"| S3
  W1 -->|"3. Enqueue indexing job"| Redis
  Redis -->|"4. Consume indexing"| PyW
  PyW -->|"Stream tar.gz"| S3
  PyW --> TS
  TS --> Qdrant
  TS --> ES
  TS --> Neo4j
  PyW -->|"5. Bearer-signed callback"| API
  API -->|"POST /ask & /judge"| FastAPI
  FastAPI --> Qdrant
  FastAPI --> ES
  FastAPI --> Neo4j
  FastAPI --> LLM`,

  agentium: `flowchart TB
  Client["MCP Client (AI Assistant)"]

  subgraph Machine["Local Machine (Loopback Trust Boundary)"]
    Server["MCP Server (apps/mcp)<br/>30 Zod-Validated Tools"]
    Bridge["ExtensionBridge<br/>ws://127.0.0.1:3777"]
    Worker["Service Worker<br/>apps/extension"]
    Popup["Popup UI<br/>(Origin Approvals)"]
    Content["Content Script<br/>(ElementRegistry Refs)"]
    Page["Authorized http(s) Page"]
    Tabs["Tabs, Downloads, Cookies, CDP"]
  end

  Client <-->|"MCP over stdio"| Server
  Server <-->|"Typed JSON Requests"| Bridge
  Bridge <-->|"Loopback WebSocket"| Worker
  Popup <-->|"chrome.runtime messages"| Worker
  Worker <-->|"chrome.* & Debugger API"| Tabs
  Worker <-->|"chrome.tabs.sendMessage"| Content
  Content <-->|"Ephemeral DOM Refs"| Page`,

  webcraft: `flowchart TB
  subgraph Client["User Workspace"]
    User["User Browser"]
    UI["Split-Pane UI (Demo + Code)"]
    Explorer["File Explorer (Prism.js)"]
  end

  subgraph Control["Next.js App & Billing"]
    API["App Router + Auth (Clerk)"]
    Credits["Credit Rate Limiter"]
    DB[("PostgreSQL (Prisma)")]
  end

  subgraph Execution["Async AI & Sandbox Runtime"]
    Inngest["Inngest Agent-Kit Job"]
    Agent["Code / Title / Response Agents"]
    Sandbox["Isolated E2B Sandbox<br/>Next.js Dev Server (:3000)"]
  end

  User -->|"Prompt"| API
  API -->|"Check 5 free / 100 pro"| Credits
  Credits --> DB
  API -->|"Enqueue Event"| Inngest
  Inngest --> Agent
  Agent -->|"Create / Edit / Run"| Sandbox
  Sandbox -->|"Live Preview iframe URL"| UI
  Agent -->|"Save Fragment + Files JSON"| DB
  DB --> Explorer
  UI -->|"Iterative Refinements"| User`,

  scrapeflow: `flowchart TB
  User["User (Browser)"] --> MW["Clerk Middleware (Auth Guard)"]
  Cron["External Cron Scheduler"] --> CronAPI["GET /api/workflows/cron"]

  subgraph NextApp["Next.js 14 App Router (Vercel)"]
    MW --> Landing["Landing Page (/)"]
    MW --> Dashboard["Dashboard (/home, /workflows, /credentials, /billing)"]
    MW --> Editor["React Flow Editor (/workflow/editor)"]
    MW --> Runs["Execution Viewer (/workflow/runs)"]
    CronAPI -->|"Bearer API_SECRET"| ExecAPI["GET /api/workflows/execute"]
    Dashboard --> Actions["Server Actions (actions/*)"]
    Editor --> Actions
    Actions --> Engine["Workflow Execution Engine"]
    ExecAPI --> Engine
  end

  subgraph Runtime["Execution Runtime"]
    Engine --> Puppeteer["Puppeteer (Headless Browser)"]
    Engine --> Cheerio["Cheerio (HTML Parsing)"]
    Engine --> Crypto["AES-256-CBC Credential Decrypt"]
    Crypto --> OpenAI["OpenAI API (gpt-4o-mini)"]
    Engine --> Webhook["External Webhook (HTTP POST)"]
  end

  Actions --> Prisma["Prisma ORM"]
  Engine --> Prisma
  CronAPI --> Prisma
  Prisma --> DB[("Neon PostgreSQL")]`,

  kairocli: `flowchart TB
  subgraph Input["Terminal & Automation"]
    User["Developer Shell (Interactive / --task)"]
    Doctor["kairo doctor (Config & Health Checks)"]
  end

  subgraph Runtime["KairoCLI Runtime (Node.js / TypeScript)"]
    Session["Session Persistence<br/>(History Trimming, up to 200 msgs)"]
    Loop["Streaming Agent Loop<br/>(Markdown Token Renderer)"]
    Router["Multi-Provider Adapter"]
    Safety["Safety Guard Gate<br/>(Destructive Cmds & Protected Files)"]
    Tools["13 Tool Registry<br/>(FS, Shell, Search, Git Status/Diff)"]
  end

  subgraph Providers["LLM Backends"]
    Cloud["OpenAI / Anthropic / Groq / NVIDIA"]
    Local["Ollama / Custom OpenAI-Compatible"]
  end

  subgraph Workspace["Local Repository / Docker Sandbox"]
    FS["Source Files (.env, package.json protected)"]
    Git["Git Working Tree"]
  end

  User --> Loop
  Doctor -.->|"Validate Keys & Endpoints"| Router
  Loop <--> Session
  Loop <--> Router
  Router --> Cloud
  Router --> Local
  Loop -->|"Tool Call"| Safety
  Safety -->|"Approved"| Tools
  Tools --> FS
  Tools --> Git`,

  'tradehorizon-solana-dex': `flowchart TB
  subgraph Browser["Client Browser (Non-Custodial)"]
    UI["Next.js Swap & Airdrop UI"]
    Wallet["Phantom Wallet Adapter<br/>(Client-Side Signing)"]
    Builder["Tx Builder + Back-off Retry"]
    Poll["5s Balance Poller"]
  end

  subgraph Chain["Solana Devnet"]
    RPC["JSON-RPC Endpoint"]
    Airdrop["requestAirdrop() (2 SOL cap)"]
    SPL["SPL Token Program<br/>(Mint / Burn / Transfer)"]
    Explorer["Solana Explorer"]
  end

  UI --> Wallet
  Wallet -->|"Signed Tx"| Builder
  Builder -->|"Submit & Retry"| RPC
  UI -->|"Devnet Faucet"| Airdrop
  RPC --> SPL
  Poll -->|"Account Balance"| RPC
  RPC -->|"Confirmed Signature"| Explorer`,

  'rust-http-server': `flowchart TB
  subgraph Clients["Concurrent TCP Clients"]
    C1["Browser / curl #1"]
    C2["Browser / curl #2"]
    CN["Browser / curl #N"]
  end

  subgraph Server["rust-http-server (Zero Dependencies)"]
    Listener["std::net::TcpListener<br/>(Main Accept Loop)"]
    Channel["mpsc Job Queue<br/>Mutex&lt;Receiver&lt;Job&gt;&gt;"]

    subgraph Pool["Fixed Thread Pool (up to 16 workers)"]
      W1["Worker Thread 1"]
      W2["Worker Thread 2"]
      W16["Worker Thread 16"]
    end

    Parser["Manual HTTP/1.1 Byte Parser<br/>(Request Line, Headers, Body)"]
    Router["Arc&lt;Mutex&lt;HashMap&gt;&gt;<br/>(Method, Path) Router"]
    Serializer["HTTP/1.1 Response Serializer<br/>(Status, Content-Length, Body)"]
  end

  C1 & C2 & CN -->|"Raw TCP Stream"| Listener
  Listener -->|"Push TcpStream Job"| Channel
  Channel --> W1 & W2 & W16
  W1 & W2 & W16 --> Parser
  Parser --> Router
  Router --> Serializer
  Serializer -->|"Raw Response Bytes"| C1 & C2 & CN`,

  sketchflow: `flowchart TB
  Browser["Browser Client<br/>Next.js 15 · React 19 · Tailwind v4"]

  subgraph Node["Realtime & API Processes (Turborepo)"]
    Frontend["sketchflow-frontend<br/>(:3000 · App Router)"]
    Api["http-backend<br/>(:3005 · Express 4 REST)"]
    Ws["ws-backend<br/>(:8089 · WebSocket Server)"]
  end

  subgraph Serverless["All-in-One Vercel Edition"]
    NextEdge["apps/sketchflow-nextjs<br/>HS256 JWT + BroadcastChannel + Poll Sync"]
  end

  DB[("PostgreSQL<br/>Prisma 6.5 · Neon")]

  Browser -->|"HTTPS · Bearer JWT"| Api
  Browser <-->|"WSS · ?token=..."| Ws
  Browser -->|"UI Routes"| Frontend
  Api -->|"Prisma"| DB
  Ws -->|"Persist Shapes"| DB
  NextEdge -.->|"Zero-WS Deployment Option"| DB`,

  watchtower: `flowchart TB
  subgraph ClientTier["Client Tier"]
    Browser["User Browser / Dashboard"]
  end

  subgraph ControlPlane["Control Plane"]
    Web["Next.js 15 Web Frontend<br/>(apps/web :3002)"]
    API["Express 5 REST API<br/>(apps/backend :3000)"]
  end

  subgraph SecurityGateway["Security & Middleware Gateway"]
    RateLimiter["Dual-Tier Rate Limiter<br/>(Atomic Redis Sliding Window)"]
    CSRF["CSRF Protection<br/>(Double-Submit + Timing-Safe)"]
    Idempotency["Idempotency Engine<br/>(Redis Lock + 24h Replay Cache)"]
  end

  subgraph DataMessaging["Data & Messaging Tier"]
    Postgres[("Neon PostgreSQL<br/>(PrismaPg)")]
    RedisDB[("Upstash Redis")]
    Queues["BullMQ Region Queues<br/>(monitoring_regionId)"]
  end

  subgraph WorkerFleet["Edge Worker Fleet (Dockerized)"]
    WorkerMumbai["Worker Mumbai (ap-south-1)"]
    WorkerVirginia["Worker Virginia (us-east-1)"]
    WorkerFrankfurt["Worker Frankfurt (eu-central-1)"]
  end

  subgraph TargetServices["Monitored Targets"]
    WebsiteA["Target API / Website A"]
    WebsiteB["Target Webhook / Website B"]
  end

  Browser <-->|"HTTPS / Session Cookie"| Web
  Web <-->|"Internal HTTP Proxy"| API
  API --> RateLimiter --> CSRF --> Idempotency
  API <--> Postgres
  API <--> RedisDB
  API -->|"Enqueue On-Demand Checks"| Queues
  Queues --> WorkerMumbai & WorkerVirginia & WorkerFrankfurt
  WorkerMumbai -->|"HTTP Ping + Latency"| WebsiteA
  WorkerVirginia -->|"HTTP Ping + Latency"| WebsiteA
  WorkerFrankfurt -->|"HTTP Ping + Latency"| WebsiteB
  WorkerMumbai & WorkerVirginia & WorkerFrankfurt -->|"Persist WebsiteTick"| Postgres`,

  tokenvesting: `flowchart TB
  subgraph Client["Next.js + Wallet Adapter UI"]
    Owner["Company / Admin Wallet"]
    Beneficiary["Employee / Beneficiary Wallet"]
  end

  subgraph Solana["Solana Devnet (Anchor Program)"]
    Program["Vesting Program<br/>6Q5NBNN...1jMW"]
    VestAcct["Vesting Schedule PDA<br/>(Mint, Treasury, Start, Cliff, End)"]
    EmpAcct["Employee Account PDA<br/>(Total, Withdrawn, Cliff, Revocable)"]
    Treasury["SPL Token Treasury ATA"]
    EmpATA["Beneficiary Token ATA"]
  end

  Owner -->|"1. Create Vesting & Fund"| Program
  Owner -.->|"Optional Revoke"| Program
  Program --> VestAcct
  Program -->|"Lock Tokens"| Treasury
  Owner -->|"2. Add Beneficiary Schedule"| EmpAcct
  Beneficiary -->|"3. Claim Vested Tokens (post-cliff)"| Program
  Program -->|"Linear Unlock Math"| EmpAcct
  Program -->|"SPL CPI Transfer"| Treasury
  Treasury --> EmpATA`,

  'multisig-wallet': `flowchart TB
  subgraph Signers["Authorized Owners (M-of-N Threshold)"]
    O1["Owner 1 Wallet"]
    O2["Owner 2 Wallet"]
    ON["Owner N Wallet"]
  end

  subgraph Anchor["Solana Anchor Multisig Program"]
    MS["Multisig Account<br/>(Owners, Threshold, Nonce)"]
    TX["Transaction Proposal PDA<br/>(Target Program, Accounts, Approvals[])"]
    Guard["Threshold & Replay Guard<br/>(Owner Check + Nonce Tracking)"]
    CPI["Cross-Program Invocation (CPI)"]
  end

  Target["Any Target Solana Program"]

  O1 -->|"1. Propose Transaction"| TX
  O2 & ON -->|"2. Approve Proposal"| TX
  TX --> Guard
  MS --> Guard
  Guard -->|"Approvals >= M"| CPI
  CPI -->|"Signed PDA Authority"| Target`,

  'cross-chain-rebase-token': `flowchart TB
  subgraph EthSepolia["Ethereum Sepolia"]
    User["User Wallet"]
    Vault["Vault Contract<br/>(ETH Deposits & Redemptions)"]
    TokenA["RebaseToken (ERC-20)<br/>Linear Interest Accrual"]
    PoolA["RebaseTokenPool<br/>(Burn / Lock)"]
    CCIPA["Chainlink CCIP Router"]
  end

  subgraph Bridge["Chainlink Cross-Chain Network"]
    DON["CCIP Decentralized Oracle Network<br/>(Verify & Relay Message + User Rate)"]
  end

  subgraph ZkSepolia["zkSync Sepolia"]
    CCIPB["Chainlink CCIP Router"]
    PoolB["RebaseTokenPool<br/>(Mint / Release)"]
    TokenB["RebaseToken (ERC-20)<br/>Preserves Individual Rate"]
  end

  User -->|"Deposit ETH"| Vault
  Vault -->|"Mint + Lock Rate"| TokenA
  User -->|"Bridge Cross-Chain"| CCIPA
  CCIPA --> PoolA
  PoolA --> DON
  DON --> PoolB
  PoolB --> CCIPB
  PoolB -->|"Mint with Original Rate"| TokenB`,

  'merkle-airdrop-contract': `flowchart TB
  subgraph Offchain["Off-Chain Prep (Foundry Script)"]
    List["Eligible Addresses & Amounts"]
    Tree["Merkle Tree Generator"]
    Root["Merkle Root + User Proofs"]
  end

  subgraph Sepolia["Ethereum Sepolia"]
    Deploy["DeployMerkleAirdrop.s.sol"]
    Token["BagelToken (ERC-20)<br/>0xCdf7...9881 (100,000 Tokens)"]
    Airdrop["MerkleAirdrop Contract<br/>0x32E9...0A15"]
    Claimant["Eligible User Wallet"]
  end

  List --> Tree --> Root
  Deploy -->|"Mint & Fund"| Token --> Airdrop
  Root -->|"Store Root Only"| Airdrop
  Claimant -->|"claim(account, amount, proof)"| Airdrop
  Airdrop -->|"Verify MerkleProof + Claimed Map"| Token
  Token -->|"Transfer ERC-20"| Claimant`,

  'defi-stablecoin': `flowchart TB
  subgraph Users["Protocol Users"]
    User["Borrower / Liquidator"]
  end

  subgraph Collateral["Exogenous Collateral"]
    WETH["wETH"]
    WBTC["wBTC"]
  end

  subgraph Core["Foundry DeFi Stablecoin Protocol"]
    Engine["DSCEngine<br/>(Health Factor & Liquidations)"]
    DSC["Decentralized Stablecoin<br/>(ERC-20 Pegged to $1.00)"]
    Oracle["Chainlink Price Feeds<br/>(USD Valuation + Staleness Guard)"]
  end

  User -->|"Deposit Collateral"| Engine
  WETH & WBTC --> Engine
  Oracle -->|"ETH/USD & BTC/USD"| Engine
  User -->|"Mint / Burn DSC"| Engine
  Engine -->|"Over-Collateralized Only"| DSC
  User -.->|"Liquidate Under-Collateralized"| Engine`,

  'token-launchpad': `flowchart TB
  subgraph Browser["React + Vite Client (Non-Custodial)"]
    Form["Token Form & Image File<br/>(Name, Symbol, Supply, MIME Check)"]
    Keygen["Keypair.generate()<br/>+ Rent-Exemption Lamport Check"]
    Wallet["Phantom / Wallet Adapter<br/>(wallet.sendTransaction)"]
    Buf["File → ArrayBuffer → Buffer<br/>(toMetaplexFile)"]
  end

  subgraph RPC["Solana Devnet JSON-RPC"]
    Step1["1. createAccount + initMint (9 dec)<br/>partialSign(mintKeypair)"]
    Step2["2. getAccountInfo → Create ATA<br/>(Idempotent Derivation)"]
    Step3["3. createMintToInstruction<br/>(Supply × 10⁹ Base Units)"]
    Step4["4. Metaplex uploadMetadata()<br/>+ On-Chain Metadata Account"]
  end

  subgraph Chain["On-Chain Solana Programs"]
    Sys["System Program"]
    SPL["SPL Token Program"]
    MP["Metaplex Metadata Program"]
  end

  Form --> Keygen --> Step1
  Form --> Buf --> Step4
  Wallet -->|"Sign & Confirm"| Step1 & Step2 & Step3 & Step4
  Step1 --> Sys & SPL
  Step2 & Step3 --> SPL
  Step4 --> MP`,
};
