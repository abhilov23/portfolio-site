import Accordion from '@/components/Accordion';
import ScrollReveal from '@/components/ScrollReveal';
import Footer from '@/components/Footer';
import ProjectCard from '@/components/ProjectCard';
import { ProjectData } from '@/components/ProjectModal';

const featuredProjects: ProjectData[] = [
  {
    title: 'TradeHorizon – Solana DEX',
    subtitle: 'Decentralized exchange swap platform built on the Solana blockchain',
    videoSrc: '/cosmos/cosmos_5.mp4',
    tags: ['Solana', 'Web3', 'DeFi', 'SPL Token', 'Phantom Wallet', 'Next.js'],
    overview: 'Decentralized exchange built on the Solana blockchain enabling Phantom wallet integration, Devnet SOL airdrops, and SPL token transactions. The app interacts directly with on-chain programs — no centralised intermediary — giving users full custody of their assets at all times.',
    inspiration: `I got frustrated watching people pay outrageous gas fees on Ethereum for simple swaps. Solana promised sub-cent fees and sub-second finality, so I decided to see if a solo developer could actually build a functioning DEX on top of it.\n\nThe deeper motivation was to understand how decentralised finance actually works at the protocol level — not through an SDK abstraction but through raw Solana Web3.js calls, understanding account models, rent-exemption, and the SPL token program from the ground up.`,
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
    title: 'rust-http-server – Systems Core',
    subtitle: 'High-performance, zero-dependency multi-threaded HTTP server in Rust',
    videoSrc: '/cosmos/cosmos_6.mp4',
    tags: ['Rust', 'Systems Programming', 'HTTP', 'TCP', 'Multithreading', 'Zero Dependencies'],
    overview: 'High-performance, zero-dependency HTTP server written in Rust from scratch to manage sockets, routing tables, and thread-pooled tasks. Every component — from TCP accept loop to HTTP response serialisation — is hand-rolled without any external crate, demonstrating deep understanding of OS-level networking.',
    inspiration: `Most Rust tutorials stop at "Hello World" or hand you Actix-Web without explaining what is happening underneath. I wanted to experience the raw pain — and raw beauty — of systems programming: handling OS signals, managing socket lifetimes, and making the borrow checker happy across thread boundaries.\n\nBuilding this taught me more about HTTP/1.1 than reading the RFC ever could. Seeing my own server respond to a real browser request for the first time was one of the most satisfying moments I have had as an engineer.`,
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


export default function WorkSummary() {
  return (
    <main className="min-h-screen bg-theme-bg text-theme-brand pt-32 selection:bg-theme-text selection:text-theme-bg">
      
      {/* Page Header */}
      <div className="container mx-auto px-6 md:px-12 lg:px-24 mb-12">
        <ScrollReveal className="flex items-center justify-between">
          <div>
            <h1 className="text-5xl md:text-7xl mb-4 font-mondwest">The Work</h1>
            <p className="font-serif italic text-xl md:text-2xl opacity-60">Full log of experience and builds.</p>
          </div>
          <div className="relative w-32 h-32 md:w-48 md:h-48 animate-float shrink-0">
            <img alt="Quest log icon" className="object-contain w-full h-full" src="/cosmos/Quest.png"/>
          </div>
        </ScrollReveal>
      </div>

      {/* Quest Log Timeline */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-theme-text/5 relative overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <div className="w-full max-w-4xl flex flex-col gap-8 md:gap-16">
            
            <ScrollReveal>
              <Accordion 
                title="Director &amp; Founding Engineer" 
                subtitle="@ Assistbi Solutions Private Limited" 
                dateLocation="Aug 2025 – Present · Noida"
                techs={["Go (Golang)", "React / Next.js", "Node.js", "Docker", "GCP", "PostgreSQL"]}
                defaultExpanded={true}
              >
                <li className="flex gap-4 items-start font-raleway text-sm md:text-lg leading-relaxed text-theme-text/80">
                  <span className="text-theme-brand/60 font-sans mt-1.5 text-sm shrink-0">❖</span>
                  <span>Directing systems architecture, technical onboarding, and production deployment of **business intelligence systems**.</span>
                </li>
                <li className="flex gap-4 items-start font-raleway text-sm md:text-lg leading-relaxed text-theme-text/80">
                  <span className="text-theme-brand/60 font-sans mt-1.5 text-sm shrink-0">❖</span>
                  <span>Architecting microservices in Go and Node.js to aggregate client transaction metrics.</span>
                </li>
                <li className="flex gap-4 items-start font-raleway text-sm md:text-lg leading-relaxed text-theme-text/80">
                  <span className="text-theme-brand/60 font-sans mt-1.5 text-sm shrink-0">❖</span>
                  <span>Designed automation workflows with Agentic AI pipelines to optimize SaaS onboarding operations.</span>
                </li>
              </Accordion>
            </ScrollReveal>

            <ScrollReveal>
              <Accordion 
                title="Open Source Contributor" 
                subtitle="@ Grafana Labs" 
                dateLocation="Jan 2025 – Present · Remote"
                techs={["React", "TypeScript", "Go", "Docker"]}
                defaultExpanded={true}
              >
                <li className="flex gap-4 items-start font-raleway text-sm md:text-lg leading-relaxed text-theme-text/80">
                  <span className="text-theme-brand/60 font-sans mt-1.5 text-sm shrink-0">❖</span>
                  <span>Contributing to core visualizations, improving panel rendering states and dashboard state synchronizations.</span>
                </li>
                <li className="flex gap-4 items-start font-raleway text-sm md:text-lg leading-relaxed text-theme-text/80">
                  <span className="text-theme-brand/60 font-sans mt-1.5 text-sm shrink-0">❖</span>
                  <span>Optimizing UI layouts for responsive grid panels in TypeScript/React.</span>
                </li>
              </Accordion>
            </ScrollReveal>

            <ScrollReveal>
              <Accordion 
                title="Smart Contract Developer" 
                subtitle="@ Independent Freelancer" 
                dateLocation="Jun 2024 – Dec 2024 · Remote"
                techs={["Solidity", "Rust", "TypeScript", "Solana CLI"]}
                defaultExpanded={true}
              >
                <li className="flex gap-4 items-start font-raleway text-sm md:text-lg leading-relaxed text-theme-text/80">
                  <span className="text-theme-brand/60 font-sans mt-1.5 text-sm shrink-0">❖</span>
                  <span>Designed, deployed, and audited secure **Solidity smart contracts** on EVM.</span>
                </li>
                <li className="flex gap-4 items-start font-raleway text-sm md:text-lg leading-relaxed text-theme-text/80">
                  <span className="text-theme-brand/60 font-sans mt-1.5 text-sm shrink-0">❖</span>
                  <span>Shipped SPL Token Minting contracts and Solana Devnet faucets.</span>
                </li>
              </Accordion>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* Projects Build Log */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-theme-bg relative overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col gap-12">
          <h2 className="font-mondwest text-5xl md:text-7xl mb-6 tracking-tight drop-shadow-sm text-theme-brand text-center">
            Projects Build Log
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {featuredProjects.map((project) => (
              <ScrollReveal key={project.title}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Field Reports */}
      <section className="py-32 px-6 md:px-12 lg:px-24 bg-theme-bg relative overflow-hidden border-t border-theme-text/5">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          
          <ScrollReveal className="w-full mb-16">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 text-left">
              <div className="flex-1 order-2 md:order-1">
                <h2 className="font-mondwest text-5xl md:text-7xl mb-6 tracking-tight drop-shadow-sm text-theme-brand">
                  Field <span className="text-theme-text">Reports</span>
                </h2>
                <p className="font-serif text-xl md:text-2xl italic opacity-80 max-w-xl">
                  Real milestones across open source, Web3, security research, and systems engineering.
                </p>
              </div>
              <div className="relative w-32 h-32 md:w-48 md:h-48 animate-float order-1 md:order-2 shrink-0">
                <img alt="Diamond" className="object-contain w-full h-full" src="/cosmos/Diamond.png"/>
              </div>
            </div>
          </ScrollReveal>

          <div className="w-full max-w-4xl flex flex-col gap-6 mx-auto md:mx-0">
            {[
              "Solved <strong>149+ algorithmic challenges</strong> on LeetCode (@Abhilov23) — 85 Medium, 57 Easy, 7 Hard — with a sharpened focus on graph algorithms and dynamic programming.",
              "Active pentesting practitioner on <strong>TryHackMe</strong> (adam45) — completed rooms in web exploitation, privilege escalation, and network reconnaissance; documenting findings in a live Notion security knowledge base.",
              "Contributed to <strong>Grafana Labs open source</strong> — improved core panel rendering states, fixed dashboard state sync bugs, and optimized TypeScript/React grid layouts across responsive breakpoints.",
              "Built and deployed <strong>TradeHorizon</strong>, a full Solana DEX — SPL token swaps, Phantom wallet integration, and live Devnet transactions, entirely from scratch using Solana Web3.js.",
              "Engineered a <strong>zero-dependency HTTP server in Rust</strong> — raw TCP sockets, custom request parser, URL routing table, and 16-thread connection pooling. No frameworks. No crutches.",
              "Researching and actively documenting <strong>web vulnerabilities</strong> including IDOR, SSRF, API parameter fuzzing, and Google Dorking techniques — published as a live bug bounty research log.",
              "Co-founded and directing engineering at <strong>Assistbi Solutions</strong> — shipping Go microservices, Agentic AI automation pipelines, and B2B SaaS tooling for real clients in production."
            ].map((reward, i) => (
              <ScrollReveal key={i}>
                <div className="flex gap-4 items-start bg-theme-text/3 border border-theme-text/5 rounded-2xl p-6 md:p-8 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                  <span className="text-theme-brand/60 font-sans mt-1 text-xl shrink-0">❖</span>
                  <p className="font-serif text-lg md:text-xl leading-relaxed tracking-wide text-theme-text/90" dangerouslySetInnerHTML={{ __html: reward }} />
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* Footer */}
      <Footer />

    </main>
  );
}
