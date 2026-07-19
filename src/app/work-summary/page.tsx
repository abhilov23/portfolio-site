import Accordion from '@/components/Accordion';
import ScrollReveal from '@/components/ScrollReveal';
import Footer from '@/components/Footer';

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
            {/* Solana DEX */}
            <ScrollReveal>
              <article className="group flex flex-col h-full rounded-2xl border border-theme-text/12 bg-theme-text/3 hover:bg-theme-text/6 transition-all duration-300 overflow-hidden hover:-translate-y-1 hover:shadow-lg">
                <div className="relative w-full bg-black overflow-hidden aspect-16/10 flex flex-col justify-start select-none">
                  <video 
                    src="/cosmos/cosmos_5.mp4" 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col flex-1 gap-3 p-4 md:p-5">
                  <h3 className="font-mondwest text-lg md:text-2xl text-theme-text group-hover:text-theme-brand transition-colors">TradeHorizon – Solana DEX</h3>
                  <p className="font-raleway text-sm text-theme-text/60 flex-1">Decentralized exchange built on the Solana blockchain enabling wallet integration, Devnet SOL airdrops, and SPL token transactions.</p>
                  <div className="flex gap-2 mt-auto">
                    <a href="https://github.com/abhilov23/TradeHorizon-decentralized-exchange" className="flex-1 flex items-center justify-center text-xs font-pixel font-semibold py-2 rounded-lg bg-theme-brand text-theme-bg hover:bg-theme-brand/80 transition-colors" target="_blank">View Project</a>
                    <a href="https://github.com/abhilov23/TradeHorizon-decentralized-exchange" className="flex-1 flex items-center justify-center text-xs font-pixel font-semibold py-2 rounded-lg border border-theme-text/20 text-theme-text hover:bg-theme-text/8 transition-colors" target="_blank">View Code</a>
                  </div>
                </div>
              </article>
            </ScrollReveal>

            {/* Rust Server */}
            <ScrollReveal>
              <article className="group flex flex-col h-full rounded-2xl border border-theme-text/12 bg-theme-text/3 hover:bg-theme-text/6 transition-all duration-300 overflow-hidden hover:-translate-y-1 hover:shadow-lg">
                <div className="relative w-full bg-black overflow-hidden aspect-16/10 flex flex-col justify-start select-none">
                  <video 
                    src="/cosmos/cosmos_6.mp4" 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col flex-1 gap-3 p-4 md:p-5">
                  <h3 className="font-mondwest text-lg md:text-2xl text-theme-text group-hover:text-theme-brand transition-colors">rust-http-server – Systems Core</h3>
                  <p className="font-raleway text-sm text-theme-text/60 flex-1">High-performance, zero-dependency HTTP server written in Rust from scratch to manage sockets, routing tables, and thread-pooled tasks.</p>
                  <div className="flex gap-2 mt-auto">
                    <a href="https://github.com/abhilov23/rust-http-server" className="flex-1 flex items-center justify-center text-xs font-pixel font-semibold py-2 rounded-lg bg-theme-brand text-theme-bg hover:bg-theme-brand/80 transition-colors" target="_blank">View Project</a>
                    <a href="https://github.com/abhilov23/rust-http-server" className="flex-1 flex items-center justify-center text-xs font-pixel font-semibold py-2 rounded-lg border border-theme-text/20 text-theme-text hover:bg-theme-text/8 transition-colors" target="_blank">View Code</a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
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
