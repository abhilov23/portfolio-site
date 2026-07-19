'use client';

import { useState, useEffect, useRef } from 'react';

interface LogLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success';
}

export default function HackerTerminal() {
  const [history, setHistory] = useState<LogLine[]>([
    { text: 'Abhilov Interactive Console [Version 1.0.4]', type: 'output' },
    { text: 'Type "help" to see available terminal commands.', type: 'output' },
    { text: '', type: 'output' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleCommand = async (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    const newLines: LogLine[] = [
      { text: `abhilov@terminal:~$ ${cmd}`, type: 'input' }
    ];

    switch (trimmed) {
      case 'clear':
        setHistory([]);
        return;
      case 'help':
        newLines.push(
          { text: 'Available commands:', type: 'output' },
          { text: '  help       - Display this assistance list.', type: 'output' },
          { text: '  skills     - Render the technical skills ascii folder tree.', type: 'output' },
          { text: '  projects   - Show details and links for featured repositories.', type: 'output' },
          { text: '  cybersec   - Trigger a simulated local port vulnerability scan.', type: 'output' },
          { text: '  leetcode   - Fetch live statistics from LeetCode solver profile.', type: 'output' },
          { text: '  github     - Fetch repositories and metrics from GitHub API.', type: 'output' },
          { text: '  clear      - Wipe command log history from screen.', type: 'output' }
        );
        break;
      case 'skills':
        newLines.push(
          { text: '📁 abhilov-skills-backpack', type: 'success' },
          { text: '├── 📁 Languages', type: 'output' },
          { text: '│   ├── ⚡ Rust (Systems & HTTP Sockets)', type: 'output' },
          { text: '│   ├── ⚡ Go (Microservices & APIs)', type: 'output' },
          { text: '│   ├── ⚡ TypeScript / JavaScript', type: 'output' },
          { text: '│   └── ⚡ Solidity (Web3 Smart Contracts)', type: 'output' },
          { text: '├── 📁 Infrastructure & Cloud', type: 'output' },
          { text: '│   ├── ⚡ Google Cloud Platform (GCP)', type: 'output' },
          { text: '│   ├── ⚡ Amazon Web Services (AWS)', type: 'output' },
          { text: '│   └── ⚡ Docker & CI/CD Pipelines', type: 'output' },
          { text: '└── 📁 Security & Blockchain', type: 'output' },
          { text: '    ├── ⚡ TryHackMe Pentesting', type: 'output' },
          { text: '    └── ⚡ Solana Web3 / SPL Token Minting', type: 'output' }
        );
        break;
      case 'projects':
        newLines.push(
          { text: '🚀 Featured Repository Builds:', type: 'success' },
          { text: '1. TradeHorizon (Solana DEX swap platform) - Code: github.com/abhilov23/TradeHorizon-decentralized-exchange', type: 'output' },
          { text: '2. rust-http-server (TCP multi-threaded server in Rust) - Code: github.com/abhilov23/rust-http-server', type: 'output' }
        );
        break;
      case 'cybersec':
        newLines.push(
          { text: '[+] Starting vulnerability scan simulation ...', type: 'output' },
          { text: '[+] Probing active sockets on localhost subnet ...', type: 'output' },
          { text: '[✓] OPEN PORT: 22   -> Service: SSH', type: 'success' },
          { text: '[✓] OPEN PORT: 8080 -> Service: Rust Custom HTTP Webserver', type: 'success' },
          { text: '[+] Checking Google Dorking search keywords database ...', type: 'output' },
          { text: '[!] Google Dork Scan: 0 vulnerabilities found. Secured.', type: 'success' },
          { text: '[✓] TryHackMe profile connected (username: adam45).', type: 'success' }
        );
        break;
      case 'leetcode':
      case 'github':
        newLines.push({ text: 'Querying metrics API route handler /api/stats ...', type: 'output' });
        try {
          const res = await fetch('/api/stats');
          const data = await res.json();
          if (trimmed === 'leetcode') {
            newLines.push(
              { text: `LeetCode Profile Stats (@Abhilov23):`, type: 'success' },
              { text: `  - Total Solved:  ${data.leetcode.totalSolved}`, type: 'output' },
              { text: `  - Easy Solved:   ${data.leetcode.easySolved}`, type: 'output' },
              { text: `  - Medium Solved: ${data.leetcode.mediumSolved}`, type: 'output' },
              { text: `  - Hard Solved:   ${data.leetcode.hardSolved}`, type: 'output' }
            );
          } else {
            newLines.push(
              { text: `GitHub Profile Stats (@abhilov23):`, type: 'success' },
              { text: `  - Public Repos:  ${data.github.public_repos}`, type: 'output' },
              { text: `  - Followers:     ${data.github.followers}`, type: 'output' },
              { text: `  - Public Gists:  ${data.github.public_gists}`, type: 'output' }
            );
          }
        } catch (e) {
          newLines.push({ text: 'Error querying stats API. Using local backup database.', type: 'error' });
          if (trimmed === 'leetcode') {
            newLines.push({ text: 'LeetCode Solved: 204 (Easy: 80, Medium: 110, Hard: 14)', type: 'output' });
          } else {
            newLines.push({ text: 'GitHub Repos: 12, Followers: 15', type: 'output' });
          }
        }
        break;
      default:
        newLines.push({ text: `shell: command not found: "${cmd}". Type "help" for a list of available command strings.`, type: 'error' });
    }

    setHistory((prev) => [...prev, ...newLines, { text: '', type: 'output' }]);
  };

  const onKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
      setInputVal('');
    }
  };

  return (
    <div className="w-full bg-[#18221c] text-[#a7f3d0] p-6 rounded-2xl border border-[#4a5d23]/30 font-mono text-sm leading-relaxed shadow-2xl relative overflow-hidden select-text shadow-[0_0_20px_rgba(74,93,35,0.15)]">
      
      {/* Top Bar Decoration */}
      <div className="flex items-center gap-2 mb-4 border-b border-[#4a5d23]/20 pb-3 select-none">
        <div className="w-3.5 h-3.5 rounded-full bg-[#EF4444] opacity-80"></div>
        <div className="w-3.5 h-3.5 rounded-full bg-[#F59E0B] opacity-80"></div>
        <div className="w-3.5 h-3.5 rounded-full bg-[#10B981] opacity-80"></div>
        <div className="text-[#a7f3d0]/70 ml-4 text-xs font-pixel tracking-wide uppercase">hacker_terminal_sandbox</div>
      </div>
      
      {/* Terminal History Logs */}
      <div className="h-[280px] overflow-y-auto space-y-1 scrollbar-terminal pr-2">
        {history.map((line, idx) => {
          let color = 'text-[#a7f3d0]/80';
          if (line.type === 'input') color = 'text-[#f5f3eb] font-bold';
          if (line.type === 'error') color = 'text-rose-300 font-semibold';
          if (line.type === 'success') color = 'text-emerald-300 font-bold';
          return (
            <div key={idx} className={color}>
              {line.text}
            </div>
          );
        })}
        <div ref={terminalEndRef}></div>
      </div>
      
      {/* Terminal Input Box */}
      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-[#4a5d23]/10 select-none">
        <span className="text-[#34d399] font-bold">abhilov@terminal:~$</span>
        <input 
          type="text" 
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={onKeyPress}
          className="flex-1 bg-transparent border-none outline-hidden text-[#f5f3eb] font-mono placeholder:opacity-20"
          placeholder="type help..."
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      </div>
      
    </div>
  );
}
