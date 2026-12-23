import Link from 'next/link';
import Image from 'next/image';
import Accordion from '@/components/Accordion';
import ScrollReveal from '@/components/ScrollReveal';
import StatsDashboard from '@/components/StatsDashboard';
import GithubRealm from '@/components/GithubRealm';
import Footer from '@/components/Footer';
import ProjectCard from '@/components/ProjectCard';
import QuickContact from '@/components/QuickContact';
import MediumWriting from '@/components/MediumWriting';
import HeroQuickActions from '@/components/HeroQuickActions';
import { featuredProjects, projects } from '@/data/projects';
import { education, experiences, skillCategories } from '@/data/experience';
import { SOCIAL_LINKS } from '@/data/socials';

export default function Home() {
  const featuredExperience = experiences.filter((exp) => exp.featured);

  return (
    <main className="min-h-screen bg-theme-bg text-theme-brand selection:bg-theme-text selection:text-theme-bg">
      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden">
        <video
          src="/cosmos/hero_video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center z-0"
        />
        <div className="absolute inset-0 bg-black/45 z-10" />

        <div className="relative flex flex-col justify-center items-center text-white px-4 py-24 text-center z-20">
          <ScrollReveal delay={0} className="space-y-6 mb-8 md:mb-16">
            <h1 className="font-mondwest text-5xl md:text-8xl lg:text-9xl tracking-tight leading-none drop-shadow-lg">
              Hi! I am Abhilov
            </h1>
            <p className="font-serif text-2xl md:text-4xl italic tracking-wide opacity-90 max-w-3xl mx-auto">
              A{' '}
              <span className="squiggly-underline underline-white font-semibold text-white">
                Full Stack Engineer
              </span>{' '}
              focused on backend systems, Agentic AI, and security.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="w-full max-w-5xl space-y-8">
            <div className="flex items-center gap-4 justify-center opacity-70">
              <div className="h-px w-12 bg-white" />
              <p className="font-mondwest text-md md:text-2xl tracking-wider">CHOOSE YOUR PATH</p>
              <div className="h-px w-12 bg-white" />
            </div>

            <div className="flex flex-col md:flex-row gap-4 justify-center items-stretch w-full px-2 sm:px-4 mb-4 md:mb-8">
              <Link
                href="#featured-builds"
                className="flex-1 py-4 md:py-10 px-6 border border-white/20 hover:border-white/45 rounded-3xl transition-all duration-300 flex flex-col justify-between min-h-[96px] md:min-h-[190px] group relative overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 gap-2 md:gap-4 text-left"
              >
                <div className="absolute inset-0 bg-black/35 backdrop-blur-md -z-10 group-hover:bg-black/45 transition-all duration-300" />
                <div className="flex items-center justify-between w-full">
                  <span className="font-serif italic text-lg md:text-2xl opacity-75 group-hover:opacity-100 transition-opacity">
                    01
                  </span>
                  <svg
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 md:w-6 md:h-6 opacity-50 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </div>
                <span className="font-mondwest text-2xl md:text-5xl tracking-tight group-hover:italic transition-all block text-right self-end mt-auto">
                  The Life
                </span>
              </Link>

              <Link
                href="/work-summary"
                className="flex-1 py-4 md:py-10 px-6 border border-white/20 hover:border-white/45 rounded-3xl transition-all duration-300 flex flex-col justify-between min-h-[96px] md:min-h-[190px] group relative overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 gap-2 md:gap-4 text-left"
              >
                <div className="absolute inset-0 bg-black/35 backdrop-blur-md -z-10 group-hover:bg-black/45 transition-all duration-300" />
                <div className="flex items-center justify-between w-full">
                  <span className="font-serif italic text-lg md:text-2xl opacity-75 group-hover:opacity-100 transition-opacity">
                    02
                  </span>
                  <svg
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 md:w-6 md:h-6 opacity-50 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </div>
                <span className="font-mondwest text-2xl md:text-5xl tracking-tight group-hover:italic transition-all block text-right self-end mt-auto">
                  The Work
                </span>
              </Link>

              <Link
                href="/notes"
                className="flex-1 py-4 md:py-10 px-6 border border-white/20 hover:border-white/45 rounded-3xl transition-all duration-300 flex flex-col justify-between min-h-[96px] md:min-h-[190px] group relative overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 gap-2 md:gap-4 text-left"
              >
                <div className="absolute inset-0 bg-black/35 backdrop-blur-md -z-10 group-hover:bg-black/45 transition-all duration-300" />
                <div className="flex items-center justify-between w-full relative">
                  <span className="font-serif italic text-lg md:text-2xl opacity-75 group-hover:opacity-100 transition-opacity">
                    03
                  </span>
                  <svg
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 md:w-6 md:h-6 opacity-50 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                  <div className="absolute top-0 right-8 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <span className="font-serif italic text-xs md:text-sm text-theme-brand bg-white px-2.5 py-1 rounded-full border border-theme-brand/20 shadow-sm whitespace-nowrap leading-none">
                      Read Notion Notes
                    </span>
                  </div>
                </div>
                <span className="font-mondwest text-2xl md:text-5xl tracking-tight group-hover:italic transition-all block text-right self-end mt-auto">
                  The Notes
                </span>
              </Link>
            </div>

            <HeroQuickActions />
          </ScrollReveal>
        </div>
      </section>

      {/* Build Log (Featured Projects) */}
      <section
        id="featured-builds"
        className="py-24 px-6 md:px-12 lg:px-24 bg-theme-bg relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto flex flex-col gap-12">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 text-left">
              <div className="flex-1 order-2 md:order-1">
                <h2 className="font-mondwest text-5xl md:text-7xl mb-6 tracking-tight drop-shadow-sm text-theme-brand">
                  Build <span className="text-theme-text">Log</span>
                </h2>
                <p className="font-serif text-xl md:text-2xl italic opacity-80 max-w-xl">
                  Selected Agentic AI tools, RAG systems, decentralized applications, and systems engineering builds.
                </p>
              </div>
              <div className="relative w-40 h-40 md:w-52 md:h-52 order-1 md:order-2 shrink-0 animate-float">
                <Image
                  src="/cosmos/Book.png"
                  alt="Book asset"
                  fill
                  sizes="(max-width: 768px) 160px, 208px"
                  className="object-contain"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Featured Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <ScrollReveal key={project.slug}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="flex justify-center pt-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-theme-brand/30 bg-theme-brand/5 text-theme-brand hover:bg-theme-brand hover:text-theme-bg transition-all font-pixel text-xs uppercase tracking-widest"
            >
              Explore All Builds ({projects.length}) →
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Experience Quest Log */}
      <section className="py-28 px-6 md:px-12 lg:px-24 bg-theme-text/5 relative overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <ScrollReveal className="w-full mb-16">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 text-left">
              <div className="relative w-32 h-32 md:w-48 md:h-48 animate-float order-1 shrink-0">
                <Image
                  src="/cosmos/Quest.png"
                  alt="Quest Log"
                  fill
                  sizes="(max-width: 768px) 128px, 192px"
                  className="object-contain"
                />
              </div>
              <div className="flex-1 order-2 text-center md:text-right">
                <h2 className="font-mondwest text-5xl md:text-7xl mb-6 tracking-tight drop-shadow-sm text-theme-text">
                  Quest <span className="text-theme-brand">Log</span>
                </h2>
                <p className="font-serif text-xl md:text-2xl italic opacity-80 max-w-xl mx-auto md:mx-0 md:ml-auto">
                  Early-stage startup engineering, internships, and lessons carried forward.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="w-full max-w-4xl flex flex-col gap-10 md:gap-14">
            {featuredExperience.map((exp) => (
              <ScrollReveal key={exp.id}>
                <Accordion
                  title={exp.title}
                  subtitle={exp.subtitle}
                  subtitleHref={exp.subtitleHref}
                  dateLocation={exp.dateLocation}
                  summary={exp.summary}
                  techs={exp.techs}
                  reflection={exp.reflection}
                  defaultExpanded={exp.defaultExpanded}
                >
                  {exp.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex gap-4 items-start font-raleway text-sm md:text-lg leading-relaxed text-theme-text/80"
                    >
                      <span className="text-theme-brand/60 font-sans mt-1.5 text-sm shrink-0">
                        ❖
                      </span>
                      <span>
                        {item.text ? (
                          item.text
                        ) : (
                          <>
                            {item.before}
                            <strong>{item.strong}</strong>
                            {item.after}
                          </>
                        )}
                      </span>
                    </li>
                  ))}
                </Accordion>
              </ScrollReveal>
            ))}

            <ScrollReveal className="pt-4 border-t border-theme-text/10">
              <span className="font-pixel text-[10px] uppercase tracking-widest text-theme-brand block mb-4">
                Education
              </span>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-2xl border border-theme-text/12 bg-theme-bg/80 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <h3 className="font-mondwest text-2xl sm:text-3xl text-theme-text">
                        {edu.degree}
                      </h3>
                      <p className="font-serif italic text-lg text-theme-brand">
                        {edu.institution} · {edu.location}
                      </p>
                      <p className="font-raleway text-sm text-theme-text/75 pt-1 max-w-2xl">
                        {edu.details}
                      </p>
                    </div>
                    <span className="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-theme-brand/8 border border-theme-brand/20 text-theme-brand self-start shrink-0">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal className="pt-2">
              <Link
                href="/work-summary"
                className="inline-flex items-center gap-2 font-serif italic text-lg text-theme-brand hover:underline underline-offset-4"
              >
                Read full experience log &amp; field reports →
              </Link>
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
                  Languages, Agentic AI tooling, databases, and cloud infrastructure I ship with.
                </p>
              </div>
              <div className="relative w-40 h-40 md:w-60 md:h-60 animate-float order-1 md:order-2 shrink-0">
                <Image
                  src="/cosmos/bagpack.png"
                  alt="Backpack"
                  fill
                  sizes="(max-width: 768px) 160px, 240px"
                  className="object-contain"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Dynamic Stats Tracker Dashboard */}
          <ScrollReveal delay={0.15}>
            <StatsDashboard />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full text-left pt-4">
            {skillCategories.map((cat) => (
              <ScrollReveal key={cat.title}>
                <div className="flex flex-col">
                  <h3 className="font-mondwest text-3xl mb-5 text-theme-text border-b border-theme-text/15 pb-3">
                    {cat.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-3.5 py-1.5 rounded-full border border-theme-text/20 text-theme-text hover:bg-theme-brand hover:text-theme-bg hover:border-theme-brand transition-colors font-serif text-base sm:text-lg cursor-default"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* GitHub Realm */}
      <GithubRealm />

      {/* Side Quests: Writing & Interactive Lab */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-theme-bg border-t border-theme-text/5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Technical Writing */}
          <ScrollReveal className="space-y-6">
            <div>
              <span className="font-pixel text-[10px] uppercase tracking-widest text-theme-brand/80">
                Side Quests
              </span>
              <h2 className="font-mondwest text-4xl md:text-5xl text-theme-text mt-2">
                Field <span className="text-theme-brand">Writing</span>
              </h2>
            </div>
            <MediumWriting />
            <div className="flex flex-wrap gap-4 pt-1">
              <a
                href={SOCIAL_LINKS.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif italic text-theme-brand hover:underline underline-offset-4"
              >
                All posts on Medium ↗
              </a>
              <Link
                href="/notes"
                className="font-serif italic text-theme-text/75 hover:text-theme-brand hover:underline underline-offset-4"
              >
                Open Live Notes Workspace →
              </Link>
            </div>
          </ScrollReveal>

          {/* Interactive Terminal Lab CTA */}
          <ScrollReveal delay={0.1} className="space-y-6">
            <div>
              <span className="font-pixel text-[10px] uppercase tracking-widest text-theme-brand/80">
                Easter Egg
              </span>
              <h2 className="font-mondwest text-4xl md:text-5xl text-theme-text mt-2">
                Terminal <span className="text-theme-brand">Lab</span>
              </h2>
            </div>
            <Link
              href="/lab"
              className="block rounded-2xl bg-[#18221c] border border-theme-brand/30 p-6 sm:p-8 text-[#a7f3d0] hover:-translate-y-1 hover:shadow-xl transition-all group"
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                <span className="ml-2 font-pixel text-[10px] uppercase tracking-widest text-[#a7f3d0]/60">
                  interactive_shell
                </span>
              </div>
              <p className="font-mono text-sm text-[#f5f3eb] mb-2">
                <span className="text-[#34d399]">abhilov@terminal:~$</span> whoami
              </p>
              <p className="font-mono text-xs sm:text-sm text-[#a7f3d0]/80 leading-relaxed mb-6">
                Query live LeetCode &amp; GitHub stats, inspect skills, jump across builds, and explore the sandbox terminal.
              </p>
              <span className="inline-flex items-center gap-2 font-pixel text-xs uppercase tracking-widest text-emerald-300 group-hover:translate-x-1 transition-transform">
                Enter The Lab →
              </span>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Rest at the Camp (Quick Contact inspired by hrsht.me) */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-theme-text/5 border-t border-theme-text/5">
        <div className="max-w-2xl mx-auto space-y-10">
          <ScrollReveal className="text-center space-y-3">
            <span className="font-pixel text-[10px] uppercase tracking-widest text-theme-brand/80">
              Rest at the Camp
            </span>
            <h2 className="font-mondwest text-5xl md:text-6xl text-theme-text tracking-tight">
              Get in <span className="text-theme-brand">Touch</span>
            </h2>
            <p className="font-serif italic text-xl text-theme-text/65">
              Open for interesting builds, collaborations, and engineering roles.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <QuickContact />
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
