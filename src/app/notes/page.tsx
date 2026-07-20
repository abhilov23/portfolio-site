'use client';

import { useState, useMemo } from 'react';
import ScrollReveal from '@/components/ScrollReveal';
import { notesData, NoteItem } from '@/data/notes';

export default function NotesPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'dsa' | 'dev' | 'fullstack' | 'security'>('all');
  const [selectedNoteId, setSelectedNoteId] = useState<string>('security-notion');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCodeIdx, setCopiedCodeIdx] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'iframe' | 'markdown'>('iframe');

  // Filter notes based on active category tab and search query
  const filteredNotes = useMemo(() => {
    return notesData.filter((note) => {
      const matchesTab = activeTab === 'all' || note.category === activeTab;
      const matchesSearch =
        searchQuery.trim() === '' ||
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.snippet.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  // Keep selected note in sync when tab or search changes
  const activeNote = useMemo(() => {
    const foundInFiltered = filteredNotes.find((n) => n.id === selectedNoteId);
    if (foundInFiltered) return foundInFiltered;
    return filteredNotes[0] || null;
  }, [filteredNotes, selectedNoteId]);

  const handleCopyCode = (codeText: string, idx: number) => {
    navigator.clipboard.writeText(codeText);
    setCopiedCodeIdx(idx);
    setTimeout(() => setCopiedCodeIdx(null), 2000);
  };

  return (
    <main className="min-h-screen bg-theme-bg text-theme-brand pt-28 pb-24 p-4 sm:p-6 md:p-10 selection:bg-theme-text selection:text-theme-bg">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-6">
        
        {/* Header Banner */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-theme-brand/15 pb-5 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5 select-none">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
                <span className="font-pixel text-[10px] uppercase tracking-widest text-theme-brand/75">
                  SYSTEM FIELD LOGS & NOTION WORKSPACE
                </span>
              </div>
              <h1 className="font-mondwest text-4xl md:text-6xl lg:text-7xl tracking-tight mb-2 text-theme-text">
                The Notes
              </h1>
              <p className="font-serif italic text-lg md:text-2xl text-theme-text/75 leading-relaxed max-w-3xl">
                Personal technical notes spanning security vulnerability logs, DSA algorithms, low-level Rust sockets, and Solana smart contracts. Select any note on the left to read live Notion embedded pages or site notes.
              </p>
            </div>
            <div className="relative w-20 h-20 md:w-28 md:h-28 animate-float shrink-0 self-start md:self-center">
              <img alt="Notes asset" className="object-contain w-full h-full" src="/cosmos/Book.png" />
            </div>
          </div>
        </ScrollReveal>

        {/* Search & Filter Toolbar */}
        <ScrollReveal delay={0.08}>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-2 border-b border-theme-brand/10 select-none">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-1.5">
              {['all', 'dsa', 'dev', 'fullstack', 'security'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-3.5 py-1.5 font-pixel text-[11px] tracking-wider rounded-xl border transition-all cursor-pointer uppercase ${
                    activeTab === tab
                      ? 'bg-theme-brand text-theme-bg border-theme-brand shadow-sm font-semibold'
                      : 'border-theme-brand/20 text-theme-brand/70 hover:border-theme-brand hover:text-theme-brand bg-theme-text/2'
                  }`}
                >
                  {tab === 'dev' ? 'Development' : tab}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes..."
                className="w-full pl-9 pr-3 py-1.5 font-mono text-xs rounded-xl bg-theme-text/4 border border-theme-brand/20 text-theme-text placeholder:text-theme-text/40 focus:outline-none focus:border-theme-brand transition-colors"
              />
              <svg
                stroke="currentColor"
                fill="none"
                strokeWidth="2"
                viewBox="0 0 24 24"
                className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-theme-text/40 pointer-events-none"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
          </div>
        </ScrollReveal>

        {/* Master-Detail Split Pane */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Sidebar List */}
          <div className="lg:col-span-4 flex flex-col gap-2.5 h-[750px] overflow-y-auto pr-1 scrollbar-minimal">
            {filteredNotes.map((note) => {
              const isSelected = activeNote?.id === note.id;
              return (
                <button
                  key={note.id}
                  onClick={() => {
                    setSelectedNoteId(note.id);
                    if (note.iframeUrl || note.notionUrl) setViewMode('iframe');
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col gap-1.5 group select-none shrink-0 ${
                    isSelected
                      ? 'bg-theme-brand/10 border-theme-brand shadow-sm text-theme-text'
                      : 'border-theme-brand/15 hover:border-theme-brand/35 bg-theme-text/2 text-theme-text/75 hover:bg-theme-text/5'
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <div className="flex items-center gap-1.5">
                      <span className={`font-pixel text-[9px] tracking-widest uppercase px-2 py-0.5 rounded-full border ${
                        isSelected
                          ? 'bg-theme-brand text-theme-bg border-theme-brand'
                          : 'bg-theme-brand/10 border-theme-brand/20 text-theme-brand'
                      }`}>
                        {note.category}
                      </span>
                      {note.iframeUrl && (
                        <span className="font-pixel text-[8px] tracking-wider uppercase px-1.5 py-0.5 rounded bg-emerald-700/10 border border-emerald-700/30 text-emerald-800 font-bold">
                          Live Notion
                        </span>
                      )}
                    </div>
                    <span className="font-serif italic text-xs opacity-50">{note.readTime}</span>
                  </div>
                  <h3 className={`font-mondwest text-xl md:text-2xl leading-snug ${isSelected ? 'text-theme-brand' : 'group-hover:text-theme-brand'}`}>
                    {note.title}
                  </h3>
                  <p className="font-serif text-xs opacity-70 line-clamp-2 leading-relaxed italic">
                    {note.snippet}
                  </p>
                </button>
              );
            })}

            {filteredNotes.length === 0 && (
              <div className="text-center py-12 px-4 border border-dashed border-theme-brand/20 rounded-2xl font-serif italic text-sm text-theme-text/50">
                No matching notes found for "{searchQuery}".
              </div>
            )}
          </div>

          {/* Right Main Reader Pane */}
          <div className="lg:col-span-8 flex flex-col bg-theme-text/2 border border-theme-brand/20 rounded-2xl p-4 md:p-6 shadow-sm h-[750px]">
            {activeNote ? (
              <article className="prose max-w-none text-theme-text flex flex-col h-full">
                {/* Note Meta Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-theme-brand/15 select-none shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 font-pixel text-[10px] uppercase tracking-widest rounded-full bg-theme-brand text-theme-bg">
                      {activeNote.category}
                    </span>
                    <span className="font-mono text-xs opacity-50">note://{activeNote.id}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {activeNote.iframeUrl && (
                      <div className="flex border border-theme-brand/20 rounded-lg overflow-hidden font-pixel text-[10px] uppercase">
                        <button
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
                          onClick={() => setViewMode('markdown')}
                          className={`px-2.5 py-1 transition-colors cursor-pointer ${
                            viewMode === 'markdown'
                              ? 'bg-theme-brand text-theme-bg font-bold'
                              : 'text-theme-brand hover:bg-theme-brand/10'
                          }`}
                        >
                          Markdown
                        </button>
                      </div>
                    )}
                    {activeNote.notionUrl && (
                      <a
                        href={activeNote.notionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-pixel text-[10px] uppercase tracking-wider px-3 py-1 rounded-lg border border-theme-brand/30 bg-theme-brand/10 text-theme-brand hover:bg-theme-brand/20 transition-all flex items-center gap-1 cursor-pointer"
                      >
                        Notion ↗
                      </a>
                    )}
                  </div>
                </div>

                {/* Note Title */}
                <h2 className="font-mondwest text-2xl md:text-4xl text-theme-text mb-3 leading-tight shrink-0">
                  {activeNote.title}
                </h2>

                {/* If note has iframeUrl & viewMode is iframe -> render Notion embed iframe */}
                {activeNote.iframeUrl && viewMode === 'iframe' ? (
                  <div className="w-full flex-1 rounded-xl overflow-hidden border border-theme-brand/15 bg-white shadow-inner">
                    <iframe
                      src={activeNote.iframeUrl}
                      title={activeNote.title}
                      className="w-full h-full border-0"
                      allow="fullscreen"
                    />
                  </div>
                ) : (
                  /* Standard Site Markdown View */
                  <div className="space-y-5 text-theme-text/90 font-serif text-base md:text-lg leading-relaxed flex-1 overflow-y-auto scrollbar-minimal pr-1">
                    {activeNote.content.split('\n\n').map((block, bIdx) => {
                      const trimmed = block.trim();

                      // Heading 3
                      if (trimmed.startsWith('### ')) {
                        return (
                          <h3 key={bIdx} className="font-mondwest text-2xl md:text-3xl text-theme-brand pt-3 pb-1 border-b border-theme-brand/10">
                            {trimmed.replace('### ', '')}
                          </h3>
                        );
                      }

                      // Heading 4
                      if (trimmed.startsWith('#### ')) {
                        return (
                          <h4 key={bIdx} className="font-mondwest text-xl md:text-2xl text-theme-text pt-2">
                            {trimmed.replace('#### ', '')}
                          </h4>
                        );
                      }

                      // Code block
                      if (trimmed.startsWith('```')) {
                        const lines = trimmed.split('\n');
                        const firstLine = lines[0] || '';
                        const langMatch = firstLine.match(/```(\w+)/);
                        const lang = langMatch ? langMatch[1] : 'code';
                        const codeText = lines.slice(1, -1).join('\n');

                        return (
                          <div key={bIdx} className="my-5 rounded-xl border border-theme-brand/20 bg-[#18221c] text-[#a7f3d0] overflow-hidden shadow-inner select-text">
                            <div className="flex items-center justify-between px-4 py-2 bg-[#121915] border-b border-white/10 font-pixel text-xs text-white/60 select-none">
                              <span className="uppercase text-[9px] tracking-widest">{lang}</span>
                              <button
                                onClick={() => handleCopyCode(codeText, bIdx)}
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
                              <code>{codeText}</code>
                            </pre>
                          </div>
                        );
                      }

                      // Bulleted or Numbered List
                      if (trimmed.startsWith('* ') || trimmed.startsWith('1. ') || trimmed.split('\n').every(l => l.trim().startsWith('* ') || /^\d+\.\s/.test(l.trim()))) {
                        const listItems = trimmed.split('\n').filter(l => l.trim().length > 0);
                        return (
                          <ul key={bIdx} className="space-y-2 pl-2">
                            {listItems.map((li, lIdx) => {
                              const cleanLi = li.replace(/^(\*|(\d+\.))\s+/, '');
                              return (
                                <li key={lIdx} className="flex items-start gap-2.5 text-theme-text/85 font-serif text-base md:text-lg">
                                  <span className="text-theme-brand/60 shrink-0 mt-1 text-xs font-sans">✦</span>
                                  <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(cleanLi) }} />
                                </li>
                              );
                            })}
                          </ul>
                        );
                      }

                      // Regular Paragraph
                      return (
                        <p
                          key={bIdx}
                          className="text-theme-text/85 font-serif text-base md:text-lg leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(trimmed) }}
                        />
                      );
                    })}
                  </div>
                )}
              </article>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center py-20 font-serif italic text-theme-text/40">
                Select a log file from the directory to start reading.
              </div>
            )}
          </div>

        </div>

      </div>
    </main>
  );
}

/** Helper function to format inline bold, inline code, and links */
function formatInlineMarkdown(text: string): string {
  return text
    // Bold
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // Inline code
    .replace(/`([^`]+)`/g, '<code class="font-mono bg-theme-brand/10 border border-theme-brand/20 px-1.5 py-0.5 rounded text-xs text-theme-brand font-semibold">$1</code>')
    // Links
    .replace(
      /\[(.*?)\]\((.*?)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-theme-brand hover:underline font-semibold font-serif text-base italic">$1 ↗</a>'
    );
}
