'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Fragment, Suspense, useMemo, useState, type ReactNode } from 'react';
import { useSearchParams } from 'next/navigation';
import ScrollReveal from '@/components/ScrollReveal';
import { notesData, type NoteItem } from '@/data/notes';

type CategoryFilter = 'all' | NoteItem['category'];

const CATEGORY_TABS: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'dsa', label: 'DSA' },
  { id: 'dev', label: 'Development' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'security', label: 'Security' },
];

type MarkdownBlock =
  | { type: 'h3'; text: string }
  | { type: 'h4'; text: string }
  | { type: 'code'; lang: string; code: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'paragraph'; text: string };

/** Parses markdown line-by-line so fenced code blocks containing blank lines stay intact. */
function parseMarkdownBlocks(content: string): MarkdownBlock[] {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: MarkdownBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim() || 'code';
      i++;
      const codeLines: string[] = [];
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++; // skip closing ```
      blocks.push({ type: 'code', lang, code: codeLines.join('\n') });
      continue;
    }

    // Headings
    if (trimmed.startsWith('### ')) {
      blocks.push({ type: 'h3', text: trimmed.slice(4) });
      i++;
      continue;
    }
    if (trimmed.startsWith('#### ')) {
      blocks.push({ type: 'h4', text: trimmed.slice(5) });
      i++;
      continue;
    }

    // Lists
    if (trimmed.startsWith('* ') || trimmed.startsWith('- ') || /^\d+\.\s/.test(trimmed)) {
      const ordered = /^\d+\.\s/.test(trimmed);
      const items: string[] = [];
      while (i < lines.length) {
        const line = lines[i].trim();
        if (line.startsWith('* ') || line.startsWith('- ')) {
          items.push(line.slice(2));
          i++;
        } else if (/^\d+\.\s/.test(line)) {
          items.push(line.replace(/^\d+\.\s+/, ''));
          i++;
        } else {
          break;
        }
      }
      blocks.push({ type: 'list', ordered, items });
      continue;
    }

    // Paragraph (join consecutive non-special lines)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const line = lines[i].trim();
      if (
        !line ||
        line.startsWith('```') ||
        line.startsWith('### ') ||
        line.startsWith('#### ') ||
        line.startsWith('* ') ||
        line.startsWith('- ') ||
        /^\d+\.\s/.test(line)
      ) {
        break;
      }
      paraLines.push(line);
      i++;
    }
    blocks.push({ type: 'paragraph', text: paraLines.join(' ') });
  }

  return blocks;
}

function isSafeHref(url: string): boolean {
  return url.startsWith('https://') || url.startsWith('http://') || url.startsWith('/');
}

/** Renders inline bold, inline code, italic, and safe markdown links directly as React JSX. */
function renderInlineMarkdown(text: string): ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx} className="font-semibold text-theme-text">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="font-mono bg-theme-brand/10 border border-theme-brand/20 px-1.5 py-0.5 rounded text-xs text-theme-brand font-semibold"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
      const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (match && isSafeHref(match[2])) {
        return (
          <a
            key={idx}
            href={match[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-theme-brand hover:underline font-semibold italic"
          >
            {match[1]} ↗
          </a>
        );
      }
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }

    return <Fragment key={idx}>{part}</Fragment>;
  });
}

export default function NotesPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-theme-bg text-theme-brand pt-28 pb-28 p-6 flex items-center justify-center font-serif italic text-xl">
          Loading notes workspace...
        </main>
      }
    >
      <NotesWorkspace />
    </Suspense>
  );
}

function NotesWorkspace() {
  const searchParams = useSearchParams();
  const noteParam = searchParams.get('note');
  return <NotesWorkspaceInner key={noteParam ?? 'default'} noteParam={noteParam} />;
}

function NotesWorkspaceInner({ noteParam }: { noteParam: string | null }) {
  const initialNote =
    notesData.find((n) => n.id === noteParam) ?? notesData[0];

  const [activeTab, setActiveTab] = useState<CategoryFilter>('all');
  const [selectedNoteId, setSelectedNoteId] = useState<string>(initialNote.id);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCodeIdx, setCopiedCodeIdx] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'iframe' | 'markdown'>(
    initialNote.iframeUrl ? 'iframe' : 'markdown'
  );

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notesData.filter((note) => {
      const matchesTab = activeTab === 'all' || note.category === activeTab;
      const matchesSearch =
        !q ||
        note.title.toLowerCase().includes(q) ||
        note.snippet.toLowerCase().includes(q) ||
        note.content.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  const activeNote = useMemo(() => {
    const found = filteredNotes.find((n) => n.id === selectedNoteId);
    return found || filteredNotes[0] || null;
  }, [filteredNotes, selectedNoteId]);

  const blocks = useMemo(
    () => (activeNote ? parseMarkdownBlocks(activeNote.content) : []),
    [activeNote]
  );

  const handleCopyCode = async (codeText: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopiedCodeIdx(idx);
      setTimeout(() => setCopiedCodeIdx(null), 2000);
    } catch {
      console.warn('Clipboard copy failed');
    }
  };

  return (
    <main className="min-h-screen bg-theme-bg text-theme-brand pt-20 md:pt-24 pb-28 p-4 sm:p-6 md:p-10 selection:bg-theme-text selection:text-theme-bg">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-serif italic text-lg opacity-65 hover:opacity-100 transition-opacity self-start"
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

        {/* Header Banner */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-theme-brand/15 pb-5 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5 select-none">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
                <span className="font-pixel text-[10px] uppercase tracking-widest text-theme-brand/75">
                  SYSTEM FIELD LOGS &amp; NOTION WORKSPACE
                </span>
              </div>
              <h1 className="font-mondwest text-4xl md:text-6xl lg:text-7xl tracking-tight mb-2 text-theme-text">
                The Notes
              </h1>
              <p className="font-serif italic text-lg md:text-2xl text-theme-text/75 leading-relaxed max-w-3xl">
                Personal technical notes spanning security vulnerability logs, DSA algorithms, low-level Rust sockets, and Solana smart contracts. Select any note from the side panel to view live Notion pages or formatted site notes.
              </p>
            </div>
            <div className="relative w-20 h-20 md:w-28 md:h-28 animate-float shrink-0 self-start md:self-center">
              <Image
                src="/cosmos/Book.png"
                alt="Notes asset"
                fill
                sizes="(max-width: 768px) 80px, 112px"
                className="object-contain"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Search & Filter Toolbar */}
        <ScrollReveal delay={0.08}>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-2 border-b border-theme-brand/10 select-none">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORY_TABS.map((tab) => (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 font-pixel text-[11px] tracking-wider rounded-xl border transition-all cursor-pointer uppercase ${
                    activeTab === tab.id
                      ? 'bg-theme-brand text-theme-bg border-theme-brand shadow-sm font-semibold'
                      : 'border-theme-brand/20 text-theme-brand/75 hover:border-theme-brand hover:text-theme-brand bg-theme-text/2'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes..."
                className="w-full pl-9 pr-3 py-1.5 font-mono text-xs rounded-xl bg-theme-text/4 border border-theme-brand/20 text-theme-text placeholder:text-theme-text/45 focus:outline-none focus:border-theme-brand transition-colors"
                aria-label="Search notes"
              />
              <svg
                stroke="currentColor"
                fill="none"
                strokeWidth="2"
                viewBox="0 0 24 24"
                className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-theme-text/45 pointer-events-none"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
          </div>
        </ScrollReveal>

        {/* Master-Detail Split Pane */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Sidebar List */}
          <div className="lg:col-span-4 flex flex-col gap-2.5 max-h-[340px] lg:max-h-none lg:h-[750px] overflow-y-auto pr-1 scrollbar-minimal">
            {filteredNotes.map((note) => {
              const isSelected = activeNote?.id === note.id;
              return (
                <button
                  type="button"
                  key={note.id}
                  onClick={() => {
                    setSelectedNoteId(note.id);
                    setViewMode(note.iframeUrl ? 'iframe' : 'markdown');
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col gap-1.5 group select-none shrink-0 ${
                    isSelected
                      ? 'bg-theme-brand/10 border-theme-brand shadow-sm text-theme-text'
                      : 'border-theme-brand/15 hover:border-theme-brand/35 bg-theme-text/2 text-theme-text/75 hover:bg-theme-text/5'
                  }`}
                >
                  <div className="flex justify-between items-center w-full gap-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`font-pixel text-[9px] tracking-widest uppercase px-2 py-0.5 rounded-full border ${
                          isSelected
                            ? 'bg-theme-brand text-theme-bg border-theme-brand'
                            : 'bg-theme-brand/10 border-theme-brand/20 text-theme-brand'
                        }`}
                      >
                        {note.category}
                      </span>
                      {note.iframeUrl && (
                        <span className="font-pixel text-[8px] tracking-wider uppercase px-1.5 py-0.5 rounded bg-emerald-700/10 border border-emerald-700/30 text-emerald-800 font-bold">
                          Live Notion
                        </span>
                      )}
                    </div>
                    <span className="font-serif italic text-xs opacity-60">{note.readTime}</span>
                  </div>
                  <h3
                    className={`font-mondwest text-xl md:text-2xl leading-snug ${
                      isSelected ? 'text-theme-brand' : 'group-hover:text-theme-brand'
                    }`}
                  >
                    {note.title}
                  </h3>
                  <p className="font-serif text-xs opacity-70 line-clamp-2 leading-relaxed italic">
                    {note.snippet}
                  </p>
                </button>
              );
            })}

            {filteredNotes.length === 0 && (
              <div className="text-center py-12 px-4 border border-dashed border-theme-brand/20 rounded-2xl font-serif italic text-sm text-theme-text/55">
                No matching notes found for &ldquo;{searchQuery}&rdquo;.
              </div>
            )}
          </div>

          {/* Right Main Reader Pane */}
          <div className="lg:col-span-8 flex flex-col bg-theme-text/2 border border-theme-brand/20 rounded-2xl p-4 md:p-6 shadow-sm min-h-[560px] lg:h-[750px]">
            {activeNote ? (
              <article className="text-theme-text flex flex-col h-full min-h-0">
                {/* Note Meta Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-theme-brand/15 select-none shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 font-pixel text-[10px] uppercase tracking-widest rounded-full bg-theme-brand text-theme-bg">
                      {activeNote.category}
                    </span>
                    <span className="font-mono text-xs opacity-55">note://{activeNote.id}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {activeNote.iframeUrl && (
                      <div className="flex border border-theme-brand/20 rounded-lg overflow-hidden font-pixel text-[10px] uppercase">
                        <button
                          type="button"
                          onClick={() => setViewMode('iframe')}
                          className={`px-2.5 py-1 transition-colors cursor-pointer ${
                            viewMode === 'iframe'
                              ? 'bg-theme-brand text-theme-bg font-bold'
                              : 'text-theme-brand hover:bg-theme-brand/10'
                          }`}
                        >
                          Iframe
                        </button>
                        <button
                          type="button"
                          onClick={() => setViewMode('markdown')}
                          className={`px-2.5 py-1 transition-colors cursor-pointer ${
                            viewMode === 'markdown'
                              ? 'bg-theme-brand text-theme-bg font-bold'
                              : 'text-theme-brand hover:bg-theme-brand/10'
                          }`}
                        >
                          Summary
                        </button>
                      </div>
                    )}
                    {activeNote.notionUrl && (
                      <a
                        href={activeNote.notionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-pixel text-[10px] uppercase tracking-wider px-3 py-1 rounded-lg border border-theme-brand/30 bg-theme-brand/10 text-theme-brand hover:bg-theme-brand/20 transition-all flex items-center gap-1"
                      >
                        Open Notion ↗
                      </a>
                    )}
                  </div>
                </div>

                {/* Note Title */}
                <h2 className="font-mondwest text-2xl md:text-4xl text-theme-text mb-3 leading-tight shrink-0">
                  {activeNote.title}
                </h2>

                {activeNote.iframeUrl && viewMode === 'iframe' ? (
                  <div className="flex flex-col flex-1 min-h-[480px] gap-2">
                    <div className="w-full flex-1 rounded-xl overflow-hidden border border-theme-brand/15 bg-white shadow-inner">
                      <iframe
                        src={activeNote.iframeUrl}
                        title={activeNote.title}
                        className="w-full h-full border-0 min-h-[460px]"
                        allow="fullscreen"
                      />
                    </div>
                    <p className="text-xs font-serif italic text-theme-text/60 text-right shrink-0">
                      Blank embed? Some browsers restrict Notion frames —{' '}
                      <a
                        href={activeNote.notionUrl || activeNote.iframeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-theme-brand underline underline-offset-2"
                      >
                        open directly on Notion ↗
                      </a>
                    </p>
                  </div>
                ) : (
                  <div className="space-y-5 text-theme-text/90 font-serif text-base md:text-lg leading-relaxed flex-1 overflow-y-auto scrollbar-minimal pr-2">
                    {blocks.map((block, bIdx) => {
                      if (block.type === 'h3') {
                        return (
                          <h3
                            key={bIdx}
                            className="font-mondwest text-2xl md:text-3xl text-theme-brand pt-3 pb-1 border-b border-theme-brand/10"
                          >
                            {block.text}
                          </h3>
                        );
                      }

                      if (block.type === 'h4') {
                        return (
                          <h4 key={bIdx} className="font-mondwest text-xl md:text-2xl text-theme-text pt-2">
                            {block.text}
                          </h4>
                        );
                      }

                      if (block.type === 'code') {
                        return (
                          <div
                            key={bIdx}
                            className="my-4 rounded-xl border border-theme-brand/20 bg-[#18221c] text-[#a7f3d0] overflow-hidden shadow-inner select-text"
                          >
                            <div className="flex items-center justify-between px-4 py-2 bg-[#121915] border-b border-white/10 font-pixel text-xs text-white/70 select-none">
                              <span className="uppercase text-[10px] tracking-widest">{block.lang}</span>
                              <button
                                type="button"
                                onClick={() => void handleCopyCode(block.code, bIdx)}
                                className="hover:text-white transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-pixel"
                              >
                                {copiedCodeIdx === bIdx ? (
                                  <span className="text-emerald-400">✓ Copied</span>
                                ) : (
                                  <span>Copy Code</span>
                                )}
                              </button>
                            </div>
                            <pre className="p-4 overflow-x-auto text-xs md:text-sm font-mono leading-relaxed scrollbar-terminal">
                              <code>{block.code}</code>
                            </pre>
                          </div>
                        );
                      }

                      if (block.type === 'list') {
                        const ListTag = block.ordered ? 'ol' : 'ul';
                        return (
                          <ListTag key={bIdx} className="space-y-2 pl-1">
                            {block.items.map((item, lIdx) => (
                              <li
                                key={lIdx}
                                className="flex items-start gap-2.5 text-theme-text/85 font-serif text-base md:text-lg"
                              >
                                <span className="text-theme-brand/70 shrink-0 mt-1 text-xs font-mono">
                                  {block.ordered ? `${lIdx + 1}.` : '✦'}
                                </span>
                                <span>{renderInlineMarkdown(item)}</span>
                              </li>
                            ))}
                          </ListTag>
                        );
                      }

                      return (
                        <p key={bIdx} className="text-theme-text/85 font-serif text-base md:text-lg leading-relaxed">
                          {renderInlineMarkdown(block.text)}
                        </p>
                      );
                    })}
                  </div>
                )}
              </article>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center py-20 font-serif italic text-theme-text/50">
                Select a log file from the directory to start reading.
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
