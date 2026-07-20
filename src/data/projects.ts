import { ProjectData } from '@/components/ProjectModal';

export interface ProjectEntry extends ProjectData {
  slug: string;
}

export const projects: ProjectEntry[] = [
  {
    slug: 'tradehorizon-solana-dex',
    title: 'TradeHorizon – Solana DEX',
    subtitle: 'Decentralized exchange swap platform built on the Solana blockchain',
    videoSrc: '/cosmos/cosmos_5.mp4',
    tags: ['Solana', 'Web3', 'DeFi', 'SPL Token', 'Phantom Wallet', 'Next.js'],
    overview: 'Decentralized exchange built on the Solana blockchain enabling Phantom wallet integration, Devnet SOL airdrops, and SPL token transactions. The app interacts directly with on-chain programs — no centralised intermediary — giving users full custody of their assets at all times.',
    inspiration: `I got frustrated watching people pay outrageous gas fees on Ethereum for simple swaps. Solana promised sub-cent fees and sub-second finality, so I decided to see if a solo developer could actually build a functioning DEX on top of it.

The deeper motivation was to understand how decentralised finance actually works at the protocol level — not through an SDK abstraction but through raw Solana Web3.js calls, understanding account models, rent-exemption, and the SPL token program from the ground up.`,
    systemDesign: {
      description: 'TradeHorizon follows a client-side-heavy architecture. There is no backend server; all state lives on the Solana blockchain and is read via JSON-RPC calls.',
      components: [
        { label: 'Wallet Adapter', description: 'Phantom wallet connection via @solana/wallet-adapter-react. Signs transactions client-side; private keys never leave the browser.' },
        { label: 'RPC Layer', description: 'Solana Devnet JSON-RPC endpoint for reading balances, sending transactions, and subscribing to account changes.' },
        { label: 'SPL Token Program', description: 'Standard on-chain program used for minting, burning, and transferring SPL tokens without custom smart contracts.' },
        { label: 'Airdrop Service', description: 'Direct call to requestAirdrop() API on Devnet to fund test wallets. Rate-limited to 2 SOL per request.' },
        { label: 'Transaction Builder', description: 'Custom helper that builds, signs, and retries failed transactions with exponential back-off to handle network congestion.' },
        { label: 'UI Layer', description: 'Next.js 16 app router with Tailwind CSS v4. Real-time balance polling every 5 seconds via useEffect + interval pattern.' },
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
    techStack: ['Solana Web3.js', 'SPL Token API', 'React 19', 'Next.js 16', 'TypeScript', 'Tailwind CSS v4', '@solana/wallet-adapter'],
    githubUrl: 'https://github.com/abhilov23/TradeHorizon-decentralized-exchange',
    liveUrl: 'https://github.com/abhilov23/TradeHorizon-decentralized-exchange',
  },
  {
    slug: 'rust-http-server',
    title: 'rust-http-server – Systems Core',
    subtitle: 'High-performance, zero-dependency multi-threaded HTTP server in Rust',
    videoSrc: '/cosmos/cosmos_6.mp4',
    tags: ['Rust', 'Systems Programming', 'HTTP', 'TCP', 'Multithreading', 'Zero Dependencies'],
    overview: 'High-performance, zero-dependency HTTP server written in Rust from scratch to manage sockets, routing tables, and thread-pooled tasks. Every component — from TCP accept loop to HTTP response serialisation — is hand-rolled without any external crate, demonstrating deep understanding of OS-level networking.',
    inspiration: `Most Rust tutorials stop at "Hello World" or hand you Actix-Web without explaining what is happening underneath. I wanted to experience the raw pain — and raw beauty — of systems programming: handling OS signals, managing socket lifetimes, and making the borrow checker happy across thread boundaries.

Building this taught me more about HTTP/1.1 than reading the RFC ever could. Seeing my own server respond to a real browser request for the first time was one of the most satisfying moments I have had as an engineer.`,
    systemDesign: {
      description: 'A classic thread-pool server model. A single listener thread accepts incoming TCP connections and dispatches them to a fixed pool of worker threads via a channel.',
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
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return projects.find((p) => p.slug === slug);
}
