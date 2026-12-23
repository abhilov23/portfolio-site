import type { ProjectScaling } from './ProjectModal';

interface ScalingSectionProps {
  scaling: ProjectScaling;
  compact?: boolean;
}

const STAGE_ACCENTS = [
  'border-t-[#6b7f3e]',
  'border-t-[#4a5d23]',
  'border-t-[#2c3e35]',
];

export default function ScalingSection({ scaling, compact = false }: ScalingSectionProps) {
  return (
    <div className="space-y-6">
      {/* Primary Bottleneck Callout */}
      <div className="rounded-xl bg-amber-50 border border-amber-200 border-l-4 border-l-amber-500 px-5 py-4 shadow-xs">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-800 mb-1">
          Primary Bottleneck
        </p>
        <p className="font-sans text-sm sm:text-[15px] font-medium text-[#1f2937] leading-relaxed">
          {scaling.bottleneck}
        </p>
      </div>

      {/* 3-Stage Scaling Roadmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        {scaling.stages.map((stage, idx) => (
          <div
            key={stage.stage}
            className={`rounded-2xl bg-white border border-[#2c3e35]/12 border-t-4 ${
              STAGE_ACCENTS[idx] ?? 'border-t-[#4a5d23]'
            } p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-3`}
          >
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#2c3e35]/10">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#4a5d23]/12 text-[#4a5d23] font-mono text-[11px] font-bold">
                    0{idx + 1}
                  </span>
                  <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-[#2c3e35]">
                    {stage.stage}
                  </h4>
                </div>
                <p className="font-mono text-xs text-[#2c3e35]/65 mt-1.5">
                  {stage.target}
                </p>
              </div>
              {idx < scaling.stages.length - 1 && (
                <span className="hidden lg:inline-block font-mono text-xs text-[#4a5d23]/50 pt-1">
                  →
                </span>
              )}
            </div>

            <p className="font-sans text-sm font-semibold text-[#1f2937] leading-snug">
              {stage.architecture}
            </p>

            <ul className="space-y-2.5 flex-1">
              {stage.changes.map((change, i) => (
                <li
                  key={i}
                  className={`flex items-start gap-2.5 font-sans ${
                    compact ? 'text-[13px]' : 'text-sm'
                  } text-[#374151] leading-relaxed`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4a5d23] shrink-0 mt-2" />
                  <span>{change}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Reliability & Observability */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-[#2c3e35]/12 p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-2 pb-2.5 border-b border-[#2c3e35]/10">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200">
              ✓
            </span>
            <h4 className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#2c3e35]">
              Reliability &amp; Backpressure
            </h4>
          </div>
          <ul className="space-y-2.5">
            {scaling.reliability.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 font-sans text-sm text-[#374151] leading-relaxed"
              >
                <span className="text-emerald-600 font-bold shrink-0 mt-0.5">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-white border border-[#2c3e35]/12 p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-2 pb-2.5 border-b border-[#2c3e35]/10">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#4a5d23]/10 text-[#4a5d23] font-bold text-xs border border-[#4a5d23]/20">
              ◎
            </span>
            <h4 className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#2c3e35]">
              Key Metrics &amp; Observability
            </h4>
          </div>
          <ul className="space-y-2.5">
            {scaling.observability.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 font-sans text-sm text-[#374151] leading-relaxed"
              >
                <span className="text-[#4a5d23] font-bold shrink-0 mt-0.5">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
