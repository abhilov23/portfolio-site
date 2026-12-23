import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import Accordion from '@/components/Accordion';
import ScrollReveal from '@/components/ScrollReveal';
import Footer from '@/components/Footer';
import ProjectCard from '@/components/ProjectCard';
import FieldReportsTimeline from '@/components/FieldReportsTimeline';
import { projects } from '@/data/projects';
import { currentFocus, education, experiences, fieldReports } from '@/data/experience';

export const metadata: Metadata = {
  title: 'The Work',
  description: 'Full log of engineering experience, open-source contributions, and shipped projects.',
};

export default function WorkSummary() {
  return (
    <main className="min-h-screen bg-theme-bg text-theme-brand pt-24 md:pt-28 selection:bg-theme-text selection:text-theme-bg">
      {/* Page Header */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24 mb-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-serif italic text-lg opacity-65 hover:opacity-100 transition-opacity mb-8"
        >
          <svg
            stroke="currentColor"
            fill="none"
            strokeWidth="2"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          Back Home
        </Link>

        <ScrollReveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h1 className="text-5xl md:text-7xl mb-4 font-mondwest text-theme-text">
              The <span className="text-theme-brand">Work</span>
            </h1>
            <p className="font-serif italic text-xl md:text-2xl opacity-70">
              Experience, engineering progression, and shipped work.
            </p>
          </div>
          <div className="relative w-28 h-28 md:w-44 md:h-44 animate-float shrink-0">
            <Image
              src="/cosmos/Quest.png"
              alt="Quest log icon"
              fill
              sizes="(max-width: 768px) 112px, 176px"
              className="object-contain"
            />
          </div>
        </ScrollReveal>
      </div>

      {/* Quest Log Timeline */}
      <section className="py-20 md:py-24 px-6 md:px-12 lg:px-24 bg-theme-text/5 relative overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <div className="w-full max-w-4xl flex flex-col gap-10 md:gap-16">
            {experiences.map((exp) => (
              <ScrollReveal key={exp.id}>
                <Accordion
                  title={exp.title}
                  subtitle={exp.subtitle}
                  subtitleHref={exp.subtitleHref}
                  dateLocation={exp.dateLocation}
                  summary={exp.summary}
                  techs={exp.techs}
                  reflection={exp.reflection}
                  defaultExpanded={true}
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
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-16 md:py-20 px-6 md:px-12 lg:px-24 bg-theme-bg border-t border-theme-text/8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="space-y-1">
            <span className="font-pixel text-[10px] uppercase tracking-widest text-theme-brand">
              Academic Background
            </span>
            <h2 className="font-mondwest text-4xl md:text-5xl text-theme-text">
              Education
            </h2>
          </div>
          <div className="space-y-4">
            {education.map((edu) => (
              <ScrollReveal key={edu.id}>
                <div className="rounded-2xl border border-theme-text/12 bg-theme-text/3 p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-mondwest text-2xl sm:text-3xl text-theme-text">
                      {edu.degree}
                    </h3>
                    <p className="font-serif italic text-lg text-theme-brand">
                      {edu.institution} · {edu.location}
                    </p>
                    <p className="font-raleway text-sm md:text-base text-theme-text/80 pt-1 max-w-2xl">
                      {edu.details}
                    </p>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-theme-brand/8 border border-theme-brand/20 text-theme-brand self-start shrink-0">
                    {edu.period}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Field Reports — Chronological Engineering Journal */}
      <section
        id="field-reports"
        className="py-20 md:py-28 px-6 md:px-12 lg:px-24 bg-theme-text/[0.03] relative overflow-hidden border-t border-theme-text/8"
      >
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <ScrollReveal className="w-full max-w-4xl mb-12 md:mb-14">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 text-left">
              <div className="flex-1 order-2 md:order-1">
                <span className="font-pixel text-[10px] uppercase tracking-widest text-theme-brand block mb-2">
                  Engineering Journal
                </span>
                <h2 className="font-mondwest text-5xl md:text-7xl mb-4 tracking-tight drop-shadow-sm text-theme-brand">
                  Field <span className="text-theme-text">Reports</span>
                </h2>
                <p className="font-serif text-xl md:text-2xl italic opacity-80 max-w-xl leading-relaxed">
                  How the work evolved — from breaking systems and building from scratch to attempting a startup and shipping deeper tooling.
                </p>
              </div>
              <div className="relative w-24 h-24 md:w-36 md:h-36 animate-float order-1 md:order-2 shrink-0">
                <Image
                  src="/cosmos/Diamond.png"
                  alt="Diamond"
                  fill
                  sizes="(max-width: 768px) 96px, 144px"
                  className="object-contain"
                />
              </div>
            </div>
          </ScrollReveal>

          <FieldReportsTimeline reports={fieldReports} currentFocus={currentFocus} />
        </div>
      </section>

      {/* Projects Build Log */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-theme-bg relative overflow-hidden border-t border-theme-text/8">
        <div className="max-w-6xl mx-auto flex flex-col gap-12">
          <div className="text-center space-y-3">
            <h2 className="font-mondwest text-5xl md:text-7xl tracking-tight drop-shadow-sm text-theme-brand">
              Projects Build Log
            </h2>
            <p className="font-serif italic text-xl text-theme-text/65 max-w-2xl mx-auto">
              The concrete builds behind the timeline above — click any card for architecture diagrams, demos, and scaling notes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <ScrollReveal key={project.slug}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
