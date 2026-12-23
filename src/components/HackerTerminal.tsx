'use client';

import { useState, useEffect, useRef } from 'react';
import { projects } from '@/data/projects';
import {
  CONTACT_EMAIL,
  DEFAULT_STATS,
  GITHUB_USERNAME,
  LEETCODE_USERNAME,
  SOCIAL_LINKS,
  TRYHACKME_USERNAME,
} from '@/data/socials';

interface LogLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success';
}

const QUICK_COMMANDS = ['help', 'whoami', 'projects', 'skills', 'leetcode', 'github', 'socials', 'clear'];

export default function HackerTerminal() {
  const [history, setHistory] = useState<LogLine[]>([
    { text: 'Abhilov Interactive Console [Version 2.0]', type: 'success' },
    { text: 'Type "help" or click a command chip below to explore.', type: 'output' },
    { text: '', type: 'output' },
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [inputVal, setInputVal] = useState('');
  const [running, setRunning] = useState(false);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [history]);

  const handleCommand = async (rawCmd: string) => {
    const trimmed = rawCmd.trim().toLowerCase();
    if (!trimmed) return;

    setCmdHistory((prev) => [rawCmd.trim(), ...prev].slice(0, 30));
    setHistoryIdx(-1);

    const newLines: LogLine[] = [
      { text: `abhilov@terminal:~$ ${rawCmd}`, type: 'input' },
    ];

    switch (trimmed) {
      case 'clear':
        setHistory([]);
        return;
      case 'help':
        newLines.push(
          { text: 'Available commands:', type: 'output' },
          { text: '  whoami     - Quick introduction & focus areas.', type: 'output' },
          { text: '  skills     - Render the technical skills folder tree.', type: 'output' },
          { text: '  projects   - List flagship builds with live links.', type: 'output' },
          { text: '  cybersec   - Run a simulated local recon check.', type: 'output' },
          { text: '  leetcode   - Fetch live LeetCode solver statistics.', type: 'output' },
          { text: '  github     - Fetch live GitHub profile statistics.', type: 'output' },
          { text: '  socials    - Print contact email and social handles.', type: 'output' },
          { text: '  clear      - Clear terminal screen.', type: 'output' }
        );
        break;
      case 'whoami':
        newLines.push(
          { text: 'Abhilov Gupta — Full Stack Engineer & MCA (AI/ML) @ UPES Dehradun', type: 'success' },
          { text: 'Focus: Backend Systems, Agentic AI / MCP / RAG, Red Teaming & Web3', type: 'output' },
          { text: 'Experience: Co-Founder @ AssistBI (2026) · The Earth Ace (2024) · Phemesoft / IBM (2023)', type: 'output' }
        );
        break;
      case 'skills':
        newLines.push(
          { text: 'abhilov-skills-backpack/', type: 'success' },
          { text: '├── Languages/        TypeScript, Python, Rust, Go, Solidity, Bash', type: 'output' },
          { text: '├── AI & Agents/      MCP, Tree-sitter RAG, BullMQ Workers, E2B', type: 'output' },
          { text: '├── Backend & Cloud/  Next.js, Hono, FastAPI, Postgres, Redis, Docker, AWS/GCP', type: 'output' },
          { text: '├── Search & Data/    Qdrant, Elasticsearch, Neo4j, MongoDB, MySQL', type: 'output' },
          { text: '├── Engineering/      Code Review, GitHub Actions, GitLab CI, Turborepo', type: 'output' },
          { text: '└── Security & Web3/  Red Teaming, TryHackMe, Google Dorking, OWASP, Solana Web3.js', type: 'output' }
        );
        break;
      case 'projects':
        newLines.push({ text: `Flagship Builds (${projects.length} total):`, type: 'success' });
        projects.forEach((p, idx) => {
          newLines.push({
            text: `  ${idx + 1}. ${p.title} -> ${p.liveUrl || p.githubUrl}`,
            type: 'output',
          });
        });
        break;
      case 'socials':
      case 'contact':
        newLines.push(
          { text: 'Contact & Profiles:', type: 'success' },
          { text: `  Email:     ${CONTACT_EMAIL}`, type: 'output' },
          { text: `  GitHub:    ${SOCIAL_LINKS.github}`, type: 'output' },
          { text: `  LinkedIn:  ${SOCIAL_LINKS.linkedin}`, type: 'output' },
          { text: `  X:         ${SOCIAL_LINKS.twitter}`, type: 'output' },
          { text: `  Medium:    ${SOCIAL_LINKS.medium}`, type: 'output' },
          { text: `  TryHackMe: ${SOCIAL_LINKS.tryhackme}`, type: 'output' }
        );
        break;
      case 'cybersec':
        newLines.push(
          { text: '[+] Starting simulated local port check (no network probe)...', type: 'output' },
          { text: '[✓] PORT 3000 -> Next.js Portfolio App (local preview)', type: 'success' },
          { text: '[✓] PORT 8080 -> rust-http-server reference binding', type: 'success' },
          { text: `[✓] TryHackMe profile: @${TRYHACKME_USERNAME}`, type: 'success' },
          { text: '[i] Read full security logs on /notes (Bugs Detailed Log).', type: 'output' }
        );
        break;
      case 'leetcode':
      case 'github':
        setRunning(true);
        try {
          const res = await fetch('/api/stats');
          if (!res.ok) throw new Error('Stats API error');
          const data = await res.json();
          if (trimmed === 'leetcode') {
            newLines.push(
              { text: `LeetCode Profile (@${LEETCODE_USERNAME}):`, type: 'success' },
              { text: `  - Total Solved:  ${data.leetcode.totalSolved}`, type: 'output' },
              { text: `  - Easy Solved:   ${data.leetcode.easySolved} / ${data.leetcode.easyTotal}`, type: 'output' },
              { text: `  - Medium Solved: ${data.leetcode.mediumSolved} / ${data.leetcode.mediumTotal}`, type: 'output' },
              { text: `  - Hard Solved:   ${data.leetcode.hardSolved} / ${data.leetcode.hardTotal}`, type: 'output' }
            );
          } else {
            newLines.push(
              { text: `GitHub Profile (@${GITHUB_USERNAME}):`, type: 'success' },
              { text: `  - Public Repos:  ${data.github.public_repos}`, type: 'output' },
              { text: `  - Followers:     ${data.github.followers}`, type: 'output' },
              { text: `  - Public Gists:  ${data.github.public_gists}`, type: 'output' }
            );
          }
        } catch {
          newLines.push({ text: 'Error querying /api/stats. Showing cached snapshot.', type: 'error' });
          if (trimmed === 'leetcode') {
            const lc = DEFAULT_STATS.leetcode;
            newLines.push({
              text: `LeetCode Solved: ${lc.totalSolved} (Easy: ${lc.easySolved}, Medium: ${lc.mediumSolved}, Hard: ${lc.hardSolved})`,
              type: 'output',
            });
          } else {
            const gh = DEFAULT_STATS.github;
            newLines.push({
              text: `GitHub Repos: ${gh.public_repos}, Followers: ${gh.followers}`,
              type: 'output',
            });
          }
        } finally {
          setRunning(false);
        }
        break;
      default:
        newLines.push({
          text: `shell: command not found: "${rawCmd}". Type "help" for available commands.`,
          type: 'error',
        });
    }

    setHistory((prev) => [...prev, ...newLines, { text: '', type: 'output' }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !running) {
      void handleCommand(inputVal);
      setInputVal('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(nextIdx);
      setInputVal(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInputVal('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputVal(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="w-full bg-[#18221c] text-[#a7f3d0] p-5 sm:p-6 rounded-2xl border border-[#4a5d23]/30 font-mono text-xs sm:text-sm leading-relaxed shadow-[0_0_20px_rgba(74,93,35,0.15)] relative overflow-hidden select-text cursor-text"
    >
      {/* Top Bar Decoration */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 border-b border-white/10 pb-3 select-none">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#EF4444] opacity-85" />
          <div className="w-3 h-3 rounded-full bg-[#F59E0B] opacity-85" />
          <div className="w-3 h-3 rounded-full bg-[#10B981] opacity-85" />
          <div className="text-[#a7f3d0]/75 ml-3 text-xs font-pixel tracking-wide uppercase">
            abhilov_terminal_lab
          </div>
        </div>
        <span className="text-[10px] text-white/40 uppercase tracking-widest">
          ↑↓ history
        </span>
      </div>

      {/* Quick Command Chips */}
      <div className="flex flex-wrap gap-1.5 mb-4 select-none">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            type="button"
            key={cmd}
            disabled={running}
            onClick={(e) => {
              e.stopPropagation();
              void handleCommand(cmd);
              inputRef.current?.focus();
            }}
            className="px-2.5 py-1 rounded-md border border-emerald-400/25 bg-emerald-400/5 hover:bg-emerald-400/20 text-[#a7f3d0] text-[11px] font-mono transition-colors cursor-pointer disabled:opacity-50"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal History Logs */}
      <div className="h-[320px] overflow-y-auto space-y-1 scrollbar-terminal pr-2 break-words">
        {history.map((line, idx) => {
          let color = 'text-[#a7f3d0]/85';
          if (line.type === 'input') color = 'text-[#f5f3eb] font-bold';
          if (line.type === 'error') color = 'text-rose-300 font-semibold';
          if (line.type === 'success') color = 'text-emerald-300 font-bold';
          return (
            <div key={idx} className={`${color} whitespace-pre-wrap`}>
              {line.text || '\u00A0'}
            </div>
          );
        })}
        <div ref={terminalEndRef} />
      </div>

      {/* Terminal Input Box */}
      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10 select-none">
        <span className="text-[#34d399] font-bold shrink-0">abhilov@terminal:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={running}
          className="flex-1 min-w-0 bg-transparent border-none outline-none text-[#f5f3eb] font-mono placeholder:text-white/25"
          placeholder={running ? 'querying...' : 'type help...'}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Terminal command input"
        />
      </div>
    </div>
  );
}
