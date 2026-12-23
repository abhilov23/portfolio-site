import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';
import type { CurrentFocusSection, FieldReport } from '@/data/experience';

interface FieldReportsTimelineProps {
  reports: FieldReport[];
  currentFocus?: CurrentFocusSection;
}

export default function FieldReportsTimeline({ reports, currentFocus }: FieldReportsTimelineProps) {
  return (
    <div className="w-full max-w-4xl">
      {/* Ledger Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-2 border-b border-theme-text/15 font-mono text-[11px] uppercase tracking-widest text-theme-text/55">
        <span>Chronology · 2023 → 2026</span>
        <span>{String(reports.length).padStart(2, '0')} Field Entries</span>
      </div>

      {/* Chronological Entries */}
      <ol className="flex flex-col">
        {reports.map((report, idx) => {
          const isLast = idx === reports.length - 1 && !currentFocus;
          const isTurningPoint = Boolean(report.turningPoint);

          return (
            <li key={report.id}>
              <ScrollReveal delay={Math.min(idx * 0.04, 0.24)}>
                <article className="group relative grid grid-cols-1 md:grid-cols-[184px_1fr] gap-0">
                  {/* Desktop Left Gutter — Date & Phase */}
                  <div className="hidden md:flex flex-col items-end text-right pr-8 pt-8 pb-8">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-theme-brand/85">
                      Log {report.entry}
                    </span>
                    <time className="font-mono text-xs tracking-wide text-theme-text/75 mt-1">
                      {report.period}
                    </time>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-widest mt-2 ${
                        isTurningPoint ? 'text-theme-brand font-medium' : 'text-theme-text/45'
                      }`}
                    >
                      {report.phase}
                    </span>
                  </div>

                  {/* Timeline Spine + Journal Content */}
                  <div
                    className={`relative pl-7 pr-4 md:pl-10 md:pr-6 pt-7 pb-8 md:pt-8 md:pb-10 ${
                      isTurningPoint ? 'bg-theme-brand/[0.03]' : ''
                    } ${isLast ? '' : 'border-b border-theme-text/10'}`}
                  >
                    {/* Vertical Hairline Spine */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 w-px bg-theme-text/18 ${
                        isLast ? 'h-10 md:h-11' : 'bottom-0'
                      }`}
                    />

                    {/* Spine Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute rounded-full transition-colors ${
                        isTurningPoint
                          ? '-left-[6px] top-[34px] md:top-[38px] w-[13px] h-[13px] bg-theme-brand border-2 border-theme-bg ring-4 ring-theme-brand/15'
                          : '-left-[5px] top-[35px] md:top-[39px] w-[11px] h-[11px] bg-theme-bg border-2 border-theme-brand/70 group-hover:bg-theme-brand'
                      }`}
                    />

                    {/* Mobile Metadata Row */}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-2.5 md:hidden font-mono text-[10px] uppercase tracking-widest">
                      <span className="text-theme-brand">Log {report.entry}</span>
                      <span className="text-theme-text/30">·</span>
                      <time className="text-theme-text/70">{report.period}</time>
                      <span className="text-theme-text/30">·</span>
                      <span className={isTurningPoint ? 'text-theme-brand font-medium' : 'text-theme-text/50'}>
                        {report.phase}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-mondwest text-2xl sm:text-3xl md:text-[2.15rem] leading-[1.15] text-theme-text group-hover:text-theme-brand transition-colors">
                      {report.title}
                    </h3>

                    {/* Concise Journal Note */}
                    <p className="font-raleway text-sm sm:text-base md:text-[17px] leading-relaxed text-theme-text/80 mt-3 max-w-2xl">
                      {report.description}
                    </p>

                    {/* Optional Quiet Lesson (AssistBI turning point) */}
                    {report.lesson && (
                      <blockquote className="mt-4 pl-4 border-l-2 border-theme-brand/40 max-w-2xl">
                        <span className="block font-mono text-[10px] uppercase tracking-widest text-theme-brand mb-1">
                          {report.lesson.label}
                        </span>
                        <p className="font-serif italic text-base md:text-lg leading-relaxed text-theme-text/80">
                          {report.lesson.body}
                        </p>
                      </blockquote>
                    )}

                    {/* Optional Verified Link */}
                    {report.link && (
                      <div className="mt-4">
                        {report.link.external ? (
                          <a
                            href={report.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wide text-theme-brand hover:underline underline-offset-4 decoration-theme-brand/50 transition-all"
                          >
                            <span>{report.link.label}</span>
                            <span
                              aria-hidden="true"
                              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            >
                              ↗
                            </span>
                          </a>
                        ) : (
                          <Link
                            href={report.link.href}
                            className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wide text-theme-brand hover:underline underline-offset-4 decoration-theme-brand/50 transition-all"
                          >
                            <span>{report.link.label}</span>
                            <span
                              aria-hidden="true"
                              className="transition-transform group-hover:translate-x-1"
                            >
                              →
                            </span>
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            </li>
          );
        })}

        {/* Active Study Base Row */}
        {currentFocus && (
          <li>
            <ScrollReveal delay={0.2}>
              <article className="group relative grid grid-cols-1 md:grid-cols-[184px_1fr] gap-0">
                {/* Desktop Left Gutter */}
                <div className="hidden md:flex flex-col items-end text-right pr-8 pt-8 pb-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-theme-brand">
                    <span className="w-1.5 h-1.5 rounded-full bg-theme-brand animate-pulse" />
                    {currentFocus.period}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-theme-text/50 mt-1.5">
                    {currentFocus.label}
                  </span>
                </div>

                {/* Spine + Active Study Cards */}
                <div className="relative pl-7 pr-4 md:pl-10 md:pr-6 pt-7 pb-4 md:pt-8 md:pb-6">
                  {/* Spine fades cleanly at the active node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 w-px h-10 md:h-11 bg-gradient-to-b from-theme-text/18 to-theme-brand/50"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -left-[6px] top-[34px] md:top-[38px] w-[13px] h-[13px] rounded-full bg-theme-brand border-2 border-theme-bg ring-4 ring-theme-brand/15 animate-pulse"
                  />

                  {/* Mobile Metadata */}
                  <div className="flex items-center gap-2 mb-2.5 md:hidden font-mono text-[10px] uppercase tracking-widest text-theme-brand">
                    <span className="w-1.5 h-1.5 rounded-full bg-theme-brand animate-pulse" />
                    <span>{currentFocus.period}</span>
                    <span className="text-theme-text/30">·</span>
                    <span className="text-theme-text/55">{currentFocus.label}</span>
                  </div>

                  <h3 className="font-mondwest text-2xl sm:text-3xl md:text-[2.15rem] leading-[1.15] text-theme-text">
                    {currentFocus.title}
                  </h3>

                  <p className="font-raleway text-sm sm:text-base md:text-[17px] leading-relaxed text-theme-text/78 mt-3 max-w-2xl">
                    {currentFocus.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5 max-w-2xl">
                    {currentFocus.items.map((item) => (
                      <div
                        key={item.index}
                        className="rounded-xl border border-theme-brand/18 bg-theme-bg/90 px-4 py-3.5 transition-colors hover:border-theme-brand/40"
                      >
                        <span className="font-mono text-[10px] tracking-widest text-theme-brand/75 block">
                          {item.index}
                        </span>
                        <p className="font-mondwest text-xl text-theme-text mt-1 leading-tight">
                          {item.title}
                        </p>
                        <p className="font-raleway text-xs text-theme-text/65 mt-1 leading-snug">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          </li>
        )}
      </ol>
    </div>
  );
}
