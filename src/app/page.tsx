import Link from 'next/link';
import Accordion from '@/components/Accordion';
import ScrollReveal from '@/components/ScrollReveal';
import StatsDashboard from '@/components/StatsDashboard';
import GithubRealm from '@/components/GithubRealm';
import Footer from '@/components/Footer';
import ProjectCard from '@/components/ProjectCard';
import { ProjectData } from '@/components/ProjectModal';

const featuredProjects: ProjectData[] = [
  {
    title: 'TradeHorizon – Solana DEX',
    subtitle: 'Decentralized exchange swap platform built on the Solana blockchain',
    videoSrc: '/cosmos/cosmos_5.mp4',
    // youtubeId: 'YOUR_YT_ID_HERE',  // uncomment and fill in to show a YouTube demo instead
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
    title: 'rust-http-server – Systems Core',
    subtitle: 'High-performance, zero-dependency multi-threaded HTTP server in Rust',
    videoSrc: '/cosmos/cosmos_6.mp4',
    // youtubeId: 'YOUR_YT_ID_HERE',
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


export default function Home() {
  return (
    <main className="min-h-screen bg-theme-bg text-theme-brand selection:bg-theme-text selection:text-theme-bg">
      
      {/* Hero Section */}
      <section className="relative w-full h-screen overflow-hidden">
        <video 
          src="/cosmos/hero_video.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover object-center z-0"
        />
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-4 text-center z-20">
          
          <ScrollReveal delay={0} className="space-y-6 mb-8 md:mb-16">
            <h1 className="font-mondwest text-5xl md:text-8xl lg:text-9xl tracking-tight leading-none drop-shadow-lg">
              Hi! I am Abhilov
            </h1>
            <p className="font-serif text-2xl md:text-4xl italic tracking-wide opacity-90">
              A <span className="squiggly-underline underline-white font-semibold text-white">Full Stack Engineer</span> focused on backend systems and security.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2} className="w-full max-w-5xl space-y-8">
            <div className="flex items-center gap-4 justify-center opacity-60">
              <div className="h-px w-12 bg-white"></div>
              <p className="font-mondwest text-md md:text-2xl tracking-wider">CHOOSE YOUR PATH</p>
              <div className="h-px w-12 bg-white"></div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-4 justify-center items-stretch w-full px-4 mb-4 md:mb-8">
              
              <Link 
                href="#featured-builds" 
                className="flex-1 py-4 md:py-10 px-6 border border-white/20 hover:border-white/40 rounded-3xl transition-all duration-300 flex flex-col justify-between min-h-[90px] md:min-h-[190px] group relative overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 gap-2 md:gap-4 text-left"
              >
                <div className="absolute inset-0 bg-white/5 backdrop-blur-sm -z-10 group-hover:bg-white/15 transition-all duration-300"></div>
                <div className="flex items-center justify-between w-full">
                  <span className="font-serif italic text-lg md:text-2xl opacity-70 group-hover:opacity-100 transition-opacity">01</span>
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" stroke-linejoin="round" className="w-5 h-5 md:w-6 md:h-6 opacity-40 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </div>
                <span className="font-mondwest text-2xl md:text-5xl tracking-tight group-hover:italic transition-all block text-right self-end mt-auto">The Life</span>
              </Link>
              
              <Link 
                href="/work-summary" 
                className="flex-1 py-4 md:py-10 px-6 border border-white/20 hover:border-white/40 rounded-3xl transition-all duration-300 flex flex-col justify-between min-h-[90px] md:min-h-[190px] group relative overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 gap-2 md:gap-4 text-left"
              >
                <div className="absolute inset-0 bg-white/5 backdrop-blur-sm -z-10 group-hover:bg-white/15 transition-all duration-300"></div>
                <div className="flex items-center justify-between w-full">
                  <span className="font-serif italic text-lg md:text-2xl opacity-70 group-hover:opacity-100 transition-opacity">02</span>
                  <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" className="w-5 h-5 md:w-6 md:h-6 opacity-40 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </div>
                <span className="font-mondwest text-2xl md:text-5xl tracking-tight group-hover:italic transition-all block text-right self-end mt-auto">The Work</span>
              </Link>
              
              <Link 
                href="/notes" 
                className="flex-1 py-4 md:py-10 px-6 border border-white/20 hover:border-white/40 rounded-3xl transition-all duration-300 flex flex-col justify-between min-h-[90px] md:min-h-[190px] group relative overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 gap-2 md:gap-4 text-left"
              >
                <div className="absolute inset-0 bg-white/5 backdrop-blur-sm -z-10 group-hover:bg-white/15 transition-all duration-300"></div>
                <div className="flex items-center justify-between w-full relative">
                  <span className="font-serif italic text-lg md:text-2xl opacity-70 group-hover:opacity-100 transition-opacity">03</span>
                  <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" className="w-5 h-5 md:w-6 md:h-6 opacity-40 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                  <div className="absolute top-0 right-8 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <span className="font-serif italic text-xs md:text-sm text-theme-brand bg-white px-2.5 py-1 rounded-full border border-theme-brand/20 shadow-sm whitespace-nowrap leading-none">
                      Read Notion Notes
                    </span>
                  </div>
                </div>
                <span className="font-mondwest text-2xl md:text-5xl tracking-tight group-hover:italic transition-all block text-right self-end mt-auto">The Notes</span>
              </Link>
              
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Build Log (Projects) */}
      <section id="featured-builds" className="py-24 px-6 md:px-12 lg:px-24 bg-theme-bg relative overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col gap-12">
          
          <ScrollReveal>
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 text-left">
              <div className="flex-1 order-2 md:order-1">
                <h2 className="font-mondwest text-5xl md:text-7xl mb-6 tracking-tight drop-shadow-sm text-theme-brand">
                  Build <span className="text-theme-text">Log</span>
                </h2>
                <p className="font-serif text-xl md:text-2xl italic opacity-80 max-w-xl">
                  A selection of my decentralized applications and systems programming projects.
                </p>
              </div>
              <div className="relative w-48 h-48 md:w-52 md:h-52 order-1 md:order-2 shrink-0 animate-float">
                <img alt="Book asset" className="object-contain w-full h-full" src="/cosmos/Book.png"/>
              </div>
            </div>
          </ScrollReveal>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {featuredProjects.map((project) => (
              <ScrollReveal key={project.title}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Quest Log */}
      <section className="py-32 px-6 md:px-12 lg:px-24 bg-theme-text/5 relative overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          
          <ScrollReveal className="w-full mb-16">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 text-left">
              <div className="relative w-32 h-32 md:w-48 md:h-48 animate-float order-1 md:order-1 shrink-0">
                <img alt="Quest Log" className="object-contain w-full h-full" src="/cosmos/Quest.png"/>
              </div>
              <div className="flex-1 order-2 md:order-2 text-center md:text-right">
                <h2 className="font-mondwest text-5xl md:text-7xl mb-6 tracking-tight drop-shadow-sm text-theme-text">
                  Quest <span className="text-theme-brand">Log</span>
                </h2>
                <p className="font-serif text-xl md:text-2xl italic opacity-80 max-w-xl mx-auto md:mx-0 md:ml-auto">
                  My work history, leadership positions, and previous guild affiliations.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="w-full max-w-4xl flex flex-col gap-8 md:gap-16">
            
            <ScrollReveal>
              <Accordion 
                title="Director &amp; Founding Engineer" 
                subtitle="@ Assistbi Solutions Private Limited" 
                dateLocation="Aug 2025 – Present · Noida"
                techs={["Go (Golang)", "React / Next.js", "Node.js", "Docker", "GCP"]}
                defaultExpanded={true}
              >
                <li className="flex gap-4 items-start font-raleway text-sm md:text-lg leading-relaxed text-theme-text/80">
                  <span className="text-theme-brand/60 font-sans mt-1.5 text-sm shrink-0">❖</span>
                  <span>Directing systems architecture and technical deployment of <strong>business intelligence systems</strong>.</span>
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

          </div>
        </div>
      </section>

      {/* Skills Backpack */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-grid-cream relative overflow-hidden bg-theme-bg text-theme-text border-t border-theme-text/5">
        <div className="max-w-6xl mx-auto flex flex-col gap-12">
          
          <ScrollReveal>
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 text-left">
              <div className="flex-1 order-2 md:order-1">
                <h2 className="font-mondwest text-5xl md:text-7xl mb-6 tracking-tight drop-shadow-sm text-theme-brand">
                  From the <span className="text-theme-text">Backpack</span>
                </h2>
                <p className="font-serif text-xl md:text-2xl italic opacity-80 max-w-xl">
                  A collection of languages, frameworks, and deployment technologies.
                </p>
              </div>
              <div className="relative w-48 h-48 md:w-64 md:h-64 animate-float order-1 md:order-2 shrink-0">
                <img alt="Backpack" className="object-contain w-full h-full" src="/cosmos/bagpack.png"/>
              </div>
            </div>
          </ScrollReveal>

          {/* Dynamic Stats Tracker Dashboard */}
          <ScrollReveal delay={0.2}>
            <div className="mb-12">
              <StatsDashboard />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 w-full text-left">
            <div className="flex flex-col">
              <h3 className="font-mondwest text-3xl mb-6 text-theme-text border-b border-theme-text/10 pb-4">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {["Rust", "Golang", "TypeScript", "JavaScript", "Python", "Solidity", "Bash Script"].map((t) => (
                  <span key={t} className="px-4 py-1.5 rounded-full border border-theme-text/20 text-theme-text hover:bg-theme-brand hover:text-theme-bg hover:border-theme-brand transition-colors font-serif text-lg cursor-default">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col">
              <h3 className="font-mondwest text-3xl mb-6 text-theme-text border-b border-theme-text/10 pb-4">Backend &amp; Cloud</h3>
              <div className="flex flex-wrap gap-2">
                {["Next.js", "Node.js", "Express", "MERN Stack", "AWS", "Azure", "Google Cloud", "DevOps / Docker"].map((t) => (
                  <span key={t} className="px-4 py-1.5 rounded-full border border-theme-text/20 text-theme-text hover:bg-theme-brand hover:text-theme-bg hover:border-theme-brand transition-colors font-serif text-lg cursor-default">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col">
              <h3 className="font-mondwest text-3xl mb-6 text-theme-text border-b border-theme-text/10 pb-4">Security &amp; Web3</h3>
              <div className="flex flex-wrap gap-2">
                {["Solana Web3", "SPL Minting", "Smart Contracts", "TryHackMe Pentesting", "Google Dorking"].map((t) => (
                  <span key={t} className="px-4 py-1.5 rounded-full border border-theme-text/20 text-theme-text hover:bg-theme-brand hover:text-theme-bg hover:border-theme-brand transition-colors font-serif text-lg cursor-default">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* GitHub Realm */}
      <GithubRealm />

      {/* Footer */}
      <Footer />

    </main>
  );
}
