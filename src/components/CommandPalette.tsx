'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { projects } from '@/data/projects';
import { notesData } from '@/data/notes';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '@/data/socials';

interface PaletteAction {
  id: string;
  group: 'Pages' | 'Projects' | 'Notes' | 'Actions';
  label: string;
  hint?: string;
  keywords?: string;
  run: () => void;
}

export default function CommandPalette() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery('');
            setSelectedIndex(0);
          }
          return next;
        });
      }
    };

    const onOpenEvent = () => {
      setQuery('');
      setSelectedIndex(0);
      setIsOpen(true);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      cancelAnimationFrame(id);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const actions = useMemo<PaletteAction[]>(() => {
    const close = () => setIsOpen(false);
    const go = (path: string) => () => {
      close();
      router.push(path);
    };
    const openExt = (url: string) => () => {
      close();
      window.open(url, '_blank', 'noopener,noreferrer');
    };

    return [
      { id: 'page-home', group: 'Pages', label: 'The Life (Home)', hint: '/', run: go('/') },
      { id: 'page-projects', group: 'Pages', label: 'The Build (Projects)', hint: '/projects', run: go('/projects') },
      { id: 'page-work', group: 'Pages', label: 'The Work (Experience)', hint: '/work-summary', run: go('/work-summary') },
      { id: 'page-notes', group: 'Pages', label: 'The Notes (Notion & Logs)', hint: '/notes', run: go('/notes') },
      { id: 'page-lab', group: 'Pages', label: 'The Lab (Interactive Terminal)', hint: '/lab', run: go('/lab') },
      { id: 'page-contact', group: 'Pages', label: 'The Info (Contact)', hint: '/contact', run: go('/contact') },
      ...projects.map((p) => ({
        id: `proj-${p.slug}`,
        group: 'Projects' as const,
        label: p.title,
        hint: p.role || 'Case Study',
        keywords: `${p.tags.join(' ')} ${p.techStack.join(' ')}`,
        run: go(`/projects/${p.slug}`),
      })),
      ...notesData.map((n) => ({
        id: `note-${n.id}`,
        group: 'Notes' as const,
        label: n.title,
        hint: n.category.toUpperCase(),
        keywords: n.snippet,
        run: go(`/notes?note=${encodeURIComponent(n.id)}`),
      })),
      {
        id: 'act-email',
        group: 'Actions',
        label: `Copy Email (${CONTACT_EMAIL})`,
        hint: 'Clipboard',
        run: () => {
          close();
          navigator.clipboard
            ?.writeText(CONTACT_EMAIL)
            .then(() => showToast('Email copied to clipboard!'))
            .catch(() => {
              window.location.href = `mailto:${CONTACT_EMAIL}`;
            });
        },
      },
      { id: 'act-gh', group: 'Actions', label: 'Open GitHub (@abhilov23)', hint: 'External', run: openExt(SOCIAL_LINKS.github) },
      { id: 'act-li', group: 'Actions', label: 'Open LinkedIn', hint: 'External', run: openExt(SOCIAL_LINKS.linkedin) },
      { id: 'act-lc', group: 'Actions', label: 'Open LeetCode (@Abhilov23)', hint: 'External', run: openExt(SOCIAL_LINKS.leetcode) },
      { id: 'act-thm', group: 'Actions', label: 'Open TryHackMe (@adam45)', hint: 'External', run: openExt(SOCIAL_LINKS.tryhackme) },
      { id: 'act-med', group: 'Actions', label: 'Open Medium (@abhilov)', hint: 'External', run: openExt(SOCIAL_LINKS.medium) },
    ];
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint?.toLowerCase().includes(q) ?? false) ||
        (a.keywords?.toLowerCase().includes(q) ?? false)
    );
  }, [actions, query]);

  const activeIdx = Math.min(selectedIndex, Math.max(filtered.length - 1, 0));

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      e.preventDefault();
      filtered[activeIdx].run();
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-[120] bg-black/50 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4 animate-fade-in"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-theme-bg border border-theme-brand/30 shadow-2xl overflow-hidden animate-scale-up text-theme-text"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-theme-brand/15">
              <svg
                stroke="currentColor"
                fill="none"
                strokeWidth="2"
                viewBox="0 0 24 24"
                className="w-4 h-4 text-theme-brand shrink-0"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to page, project, note, or action..."
                className="flex-1 bg-transparent outline-none font-raleway text-sm text-theme-text placeholder:text-theme-text/45"
                aria-label="Search commands"
              />
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-theme-text/20 text-theme-text/55">
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2 scrollbar-minimal">
              {filtered.length === 0 ? (
                <p className="py-10 text-center font-serif italic text-theme-text/55">
                  No matches for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    type="button"
                    key={item.id}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={item.run}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                      idx === activeIdx
                        ? 'bg-theme-brand text-theme-bg'
                        : 'hover:bg-theme-brand/8 text-theme-text'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`font-pixel text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded shrink-0 ${
                          idx === activeIdx
                            ? 'bg-white/20 text-white'
                            : 'bg-theme-brand/10 text-theme-brand'
                        }`}
                      >
                        {item.group}
                      </span>
                      <span className="font-raleway text-sm truncate">{item.label}</span>
                    </div>
                    {item.hint && (
                      <span
                        className={`font-mono text-[10px] shrink-0 ${
                          idx === activeIdx ? 'text-white/75' : 'text-theme-text/45'
                        }`}
                      >
                        {item.hint}
                      </span>
                    )}
                  </button>
                ))
              )}
            </div>

            <div className="px-4 py-2 border-t border-theme-brand/10 bg-theme-text/3 flex items-center justify-between text-[10px] font-mono text-theme-text/55">
              <span>↑↓ navigate · ↵ select</span>
              <span>Ctrl+K / ⌘K</span>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[130] px-4 py-2 rounded-full bg-theme-text text-theme-bg font-pixel text-[11px] shadow-lg">
          {toast}
        </div>
      )}
    </>,
    document.body
  );
}
