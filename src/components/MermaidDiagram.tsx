'use client';

import { useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';

interface MermaidDiagramProps {
  chart: string;
  title?: string;
}

let mermaidInitialized = false;

export default function MermaidDiagram({ chart, title = 'Architecture Diagram' }: MermaidDiagramProps) {
  const reactId = useId();
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<'diagram' | 'source'>('diagram');
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [zoom, setZoom] = useState<number>(100);

  useEffect(() => {
    let active = true;

    async function renderChart() {
      try {
        const mermaidModule = await import('mermaid');
        const mermaid = mermaidModule.default;

        if (!mermaidInitialized) {
          mermaid.initialize({
            startOnLoad: false,
            securityLevel: 'strict',
            theme: 'base',
            flowchart: {
              curve: 'basis',
              padding: 14,
              nodeSpacing: 34,
              rankSpacing: 46,
              useMaxWidth: true,
            },
            themeVariables: {
              background: '#ffffff',
              primaryColor: '#eef0e4',
              primaryTextColor: '#2c3e35',
              primaryBorderColor: '#4a5d23',
              secondaryColor: '#e4ead8',
              secondaryTextColor: '#2c3e35',
              secondaryBorderColor: '#4a5d23',
              tertiaryColor: '#f5f3eb',
              tertiaryTextColor: '#2c3e35',
              tertiaryBorderColor: '#8d9b72',
              lineColor: '#4a5d23',
              edgeLabelBackground: '#f5f3eb',
              clusterBkg: '#f7f5ee',
              clusterBorder: 'rgba(74, 93, 35, 0.45)',
              fontFamily: 'ui-sans-serif, system-ui, sans-serif',
              fontSize: '13px',
            },
          });
          mermaidInitialized = true;
        }

        const safeId = `mmd-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}-${Math.floor(Math.random() * 100000)}`;
        const { svg: renderedSvg } = await mermaid.render(safeId, chart);

        if (active) {
          setSvg(renderedSvg);
          setError(null);
        }
      } catch (err) {
        console.error('Mermaid render error:', err);
        if (active) {
          setError('Could not render interactive diagram.');
        }
      }
    }

    void renderChart();
    return () => {
      active = false;
    };
  }, [chart, reactId]);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setExpanded(false);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [expanded]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(chart);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      console.warn('Clipboard copy failed');
    }
  };

  return (
    <>
      <div className="rounded-2xl border border-theme-brand/25 bg-white overflow-hidden shadow-sm">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#f5f3eb] border-b border-theme-brand/15 select-none">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span className="font-pixel text-[10px] uppercase tracking-widest text-theme-brand">
              {title}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div className="flex rounded-lg border border-theme-brand/20 overflow-hidden font-pixel text-[9px] uppercase">
              <button
                type="button"
                onClick={() => setView('diagram')}
                className={`px-2.5 py-1 cursor-pointer transition-colors ${
                  view === 'diagram'
                    ? 'bg-theme-brand text-theme-bg'
                    : 'text-theme-brand hover:bg-theme-brand/10'
                }`}
              >
                Diagram
              </button>
              <button
                type="button"
                onClick={() => setView('source')}
                className={`px-2.5 py-1 cursor-pointer transition-colors ${
                  view === 'source'
                    ? 'bg-theme-brand text-theme-bg'
                    : 'text-theme-brand hover:bg-theme-brand/10'
                }`}
              >
                Mermaid
              </button>
            </div>

            <button
              type="button"
              onClick={() => void handleCopy()}
              className="px-2.5 py-1 rounded-lg border border-theme-brand/20 text-theme-brand hover:bg-theme-brand/10 font-pixel text-[9px] uppercase cursor-pointer transition-colors"
            >
              {copied ? '✓ Copied' : 'Copy'}
            </button>

            {view === 'diagram' && svg && (
              <button
                type="button"
                onClick={() => {
                  setZoom(100);
                  setExpanded(true);
                }}
                className="px-2.5 py-1 rounded-lg bg-theme-brand text-theme-bg hover:bg-theme-brand/85 font-pixel text-[9px] uppercase cursor-pointer transition-colors"
              >
                Expand ⤢
              </button>
            )}
          </div>
        </div>

        {/* Body */}
        {view === 'source' || error ? (
          <pre className="p-4 bg-[#18221c] text-[#a7f3d0] text-xs font-mono leading-relaxed overflow-x-auto max-h-[460px] scrollbar-terminal">
            <code>{chart}</code>
          </pre>
        ) : svg ? (
          <div
            className="p-4 sm:p-6 overflow-x-auto scrollbar-minimal bg-white flex justify-center cursor-zoom-in [&_svg]:max-w-full [&_svg]:h-auto"
            onClick={() => {
              setZoom(100);
              setExpanded(true);
            }}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <div className="py-16 text-center font-serif italic text-theme-text/55 animate-pulse">
            Rendering architecture diagram...
          </div>
        )}
      </div>

      {/* Fullscreen Zoom Modal */}
      {expanded &&
        svg &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[130] bg-black/80 backdrop-blur-sm flex flex-col p-3 sm:p-6"
            onClick={() => setExpanded(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${title} fullscreen view`}
          >
            <div
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-t-2xl bg-[#f5f3eb] border-b border-theme-brand/20"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-pixel text-[11px] uppercase tracking-widest text-theme-brand">
                {title} — Full View
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(60, z - 20))}
                  className="px-2.5 py-1 rounded-lg border border-theme-brand/25 text-theme-brand hover:bg-theme-brand/10 font-mono text-xs cursor-pointer"
                >
                  −
                </button>
                <span className="font-mono text-xs text-theme-text/80 w-12 text-center tabular-nums">
                  {zoom}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(200, z + 20))}
                  className="px-2.5 py-1 rounded-lg border border-theme-brand/25 text-theme-brand hover:bg-theme-brand/10 font-mono text-xs cursor-pointer"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(100)}
                  className="px-2.5 py-1 rounded-lg border border-theme-brand/25 text-theme-brand hover:bg-theme-brand/10 font-pixel text-[9px] uppercase cursor-pointer"
                >
                  Fit
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="ml-2 w-8 h-8 rounded-full bg-theme-text/10 hover:bg-rose-500/20 text-theme-text hover:text-rose-700 font-bold cursor-pointer"
                  aria-label="Close diagram"
                >
                  ✕
                </button>
              </div>
            </div>

            <div
              className="flex-1 bg-white rounded-b-2xl overflow-auto p-6 scrollbar-minimal flex items-start justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{ width: `${zoom}%`, minWidth: zoom > 100 ? `${zoom}%` : undefined }}
                className="transition-all duration-200 flex justify-center [&_svg]:max-w-full [&_svg]:h-auto"
                dangerouslySetInnerHTML={{ __html: svg }}
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
