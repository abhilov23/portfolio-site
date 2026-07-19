'use client';

import { useState } from 'react';
import ScrollReveal from '@/components/ScrollReveal';

interface NoteItem {
  id: string;
  title: string;
  category: 'dsa' | 'dev' | 'fullstack' | 'security';
  content: string;
  snippet?: string;
}

export default function NotesPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'dsa' | 'dev' | 'fullstack' | 'security'>('all');
  const [selectedNote, setSelectedNote] = useState<string>('dsa-dp');

  const notesList: NoteItem[] = [
    {
      id: 'dsa-dp',
      title: 'Dynamic Programming Patterns',
      category: 'dsa',
      content: `### Dynamic Programming (DP) Core Patterns

DP is essentially **recursion + memoization/tabulation**. We identify DP problems by looking for:
1. Optimal Substructure
2. Overlapping Subproblems

#### 1. 0/1 Knapsack Pattern
You have elements with weights and values. Decide whether to include an element to maximize value under weight limits.

\`\`\`typescript
// Tabulation Template
function knapsack(w: number, weights: number[], values: number[], n: number): number {
  const dp = Array(n + 1).fill(0).map(() => Array(w + 1).fill(0));
  
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= w; j++) {
      if (weights[i - 1] <= j) {
        dp[i][j] = Math.max(
          values[i - 1] + dp[i - 1][j - weights[i - 1]],
          dp[i - 1][j]
        );
      } else {
        dp[i][j] = dp[i - 1][j];
      }
    }
  }
  return dp[n][w];
}
\`\`\`

#### 2. Memoization (Top-Down) vs Tabulation (Bottom-Up)
* **Memoization**: Easier to write since it mirrors natural recursion. Saves states in a hash map or array.
* **Tabulation**: Iterative approach. Bypasses call stack limits and runs faster on large inputs.`,
      snippet: 'Recursion, Memoization, and Knapsack tabulation templates.'
    },
    {
      id: 'dsa-graphs',
      title: 'BFS & DFS Graph Traversals',
      category: 'dsa',
      content: `### Graph Traversals: BFS vs DFS

Graphs can represent networks, routes, or dependencies.

#### 1. Breadth-First Search (BFS)
Uses a **Queue** (FIFO). Ideal for finding the **shortest path** on unweighted graphs.

\`\`\`typescript
function bfs(start: number, adjList: Map<number, number[]>) {
  const visited = new Set<number>();
  const queue = [start];
  visited.add(start);

  while (queue.length > 0) {
    const node = queue.shift()!;
    console.log("Visited:", node);

    const neighbors = adjList.get(node) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
}
\`\`\`

#### 2. Depth-First Search (DFS)
Uses **Recursion** (LIFO stack). Ideal for topological sorting, finding cycles, and checking connectivity.

\`\`\`typescript
function dfs(node: number, visited: Set<number>, adjList: Map<number, number[]>) {
  visited.add(node);
  console.log("Visited node:", node);

  const neighbors = adjList.get(node) || [];
  for (const neighbor of neighbors) {
    if (!visited.has(neighbor)) {
      dfs(neighbor, visited, adjList);
    }
  }
}
\`\`\`

#### 3. Topological Sort (Kahn's Algorithm)
Used to find dependency resolving orders (like compiler task orders or course schedules).`,
      snippet: 'Standard queue-based BFS, recursive DFS, and Topological sorting algorithms.'
    },
    {
      id: 'dev-rust',
      title: 'Rust TCP Server Socket Architecture',
      category: 'dev',
      content: `### Building a TCP Socket Server in Rust

Rust provides clean, safe, and lightning-fast low-level networking primitives under \`std::net\`.

#### 1. Listening to TCP Connections
We bind a socket to a local port and handle incoming TCP streams in a loop.

\`\`\`rust
use std::net::{TcpListener, TcpStream};
use std::io::{Read, Write};
use std::thread;

fn handle_client(mut stream: TcpStream) {
    let mut buffer = [0; 1024];
    // Read bytes from the stream buffer
    match stream.read(&mut buffer) {
        Ok(_) => {
            let response = "HTTP/1.1 200 OK\\r\\nContent-Length: 13\\r\\n\\r\\nHello, World!";
            stream.write_all(response.as_bytes()).unwrap();
        }
        Err(e) => println!("Error: {}", e),
    }
}

fn main() {
    let listener = TcpListener::bind("127.0.0.1:8080").unwrap();
    println!("Server listening on port 8080");

    for stream in listener.incoming() {
        match stream {
            Ok(stream) => {
                // Threading to handle multiple clients concurrently
                thread::spawn(|| handle_client(stream));
            }
            Err(e) => println!("Connection failed: {}", e),
        }
    }
}
\`\`\`

#### 2. Thread Pool Optimization
Spawning threads directly is expensive. For production servers, we implement or use a **Thread Pool** to recycle threads and queue tasks securely.`,
      snippet: 'Systems sockets listening, reading client buffers, and concurrency in Rust.'
    },
    {
      id: 'dev-solana',
      title: 'Solana SPL Token Minting',
      category: 'dev',
      content: `### Solana Smart Contracts & SPL Tokens

Solana operates on an Event-driven Account Model, completely separate from EVM.

#### 1. SPL Token Program
To create a token on Solana, we deploy accounts following the Token Program standards.

* **Mint Account**: Defines token rules (supply, decimals, authority).
* **Token Account**: Holds tokens for a specific wallet address.

#### 2. Creating a Custom Mint with Web3.js
\`\`\`typescript
import { 
  Connection, 
  Keypair, 
  PublicKey, 
  clusterApiUrl 
} from '@solana/web3.js';
import { 
  createMint, 
  getOrCreateAssociatedTokenAccount, 
  mintTo 
} from '@solana/spl-token';

async function mintNewTokens() {
  const connection = new Connection(clusterApiUrl('devnet'), 'confirmed');
  const payer = Keypair.generate(); // Payer wallet

  // 1. Create Mint authority account
  const mint = await createMint(
    connection,
    payer,
    payer.publicKey, // Mint authority
    payer.publicKey, // Freeze authority
    9 // 9 decimals (standard)
  );

  // 2. Get Associated Token Account (ATA) for recipient
  const tokenAccount = await getOrCreateAssociatedTokenAccount(
    connection,
    payer,
    mint,
    payer.publicKey
  );

  // 3. Mint tokens to recipient account
  await mintTo(
    connection,
    payer,
    mint,
    tokenAccount.address,
    payer,
    1000000000 // Minting 1 token (1 * 10^9 lamports)
  );
}
\`\`\`

#### 3. Anchor Framework
For advanced smart contracts, Anchor provides a highly structured Rust library to declare state and secure instruction structures.`,
      snippet: 'Anchor frameworks, accounts models, and SPL mint instructions.'
    },
    {
      id: 'fullstack-redis',
      title: 'Caching and Pub/Sub with Redis Streams',
      category: 'fullstack',
      content: `### Redis Streams for Event-Driven Full Stack

Redis is widely known as a key-value memory cache. However, **Redis Streams** enables robust log management resembling Apache Kafka.

#### 1. Adding Events to a Stream
Use the \`XADD\` command to push events into a queue.

\`\`\`typescript
import { createClient } from 'redis';

const client = createClient();

async function pushOrderEvent(orderId: string, total: number) {
  await client.xAdd('orders_stream', '*', {
    'id': orderId,
    'total': total.toString(),
    'timestamp': Date.now().toString()
  });
}
\`\`\`

#### 2. Reading Streams with Consumer Groups
Consumer groups allow distributing messages among multiple workers:

\`\`\`typescript
async function processStream() {
  // Read new messages from stream using consumer group
  const results = await client.xReadGroup(
    'workers_group',
    'worker_1',
    { key: 'orders_stream', id: '>' },
    { COUNT: 5, BLOCK: 2000 }
  );
  
  // Handle tasks...
}
\`\`\`

#### 3. Caching Design: Write-Back Caching
Clients update states in Redis memory instantly. A background worker periodically aggregates cache changes and batch-updates PostgreSQL, bypassing SQL load limits.`,
      snippet: 'Consumer groups, queue pipelines, and CQRS caching models using Redis.'
    },
    {
      id: 'security-dorking',
      title: 'Google Dorking for Hackers',
      category: 'security',
      content: `### Google Dorking in Cybersecurity

Google Dorking involves using advanced search operators to query search engines for exposed security vulnerabilities or misconfigured servers.

#### 1. Crucial Search Operators
* \`site:\` - Search specific domains (e.g. \`site:gov\`).
* \`filetype:\` - Filter file extensions (e.g. \`filetype:env\` or \`filetype:log\`).
* \`intitle:\` - Matches text in page titles.
* \`inurl:\` - Looks for directories or endpoints in URL paths.

#### 2. Example Dorking Strings
* **Exposed credentials**: \`filetype:env "DB_PASSWORD"\`
* **Open database panels**: \`inurl:phpmyadmin/index.php\`
* **Apache Log files**: \`filetype:log "error.log"\`
* **Exposed FTP paths**: \`intitle:"index of" "ftp"\`

#### 3. Defense against Dorking
* Configure a robust \`robots.txt\` file.
* Use meta tags on sensitive sections to prevent indexing:
  \`<meta name="robots" content="noindex, nofollow" />\`
* Encrypt and secure configuration files, moving them outside public web roots.`,
      snippet: 'Advanced search operators, site scanning, and robots.txt defensive rules.'
    },
    {
      id: 'security-notion',
      title: 'Bugs Detailed Log (Live Notion)',
      category: 'security',
      content: `### Bugs Detailed Log (Live Notion)

I maintain a live, structured tracker of security vulnerabilities, bug bounty write-ups, and penetration testing logs on Notion.

Key areas logged:
* Web Application Vulnerabilities (XSS, CSRF, IDOR)
* Logic Flaws & API Endpoint testing methodologies
* Remediation procedures and defense configurations

#### 🔗 Open Notion Notes
You can browse the full detailed database directly on my public Notion workspace:

[Open Bugs Detailed Log on Notion](https://jeweled-lathe-d5e.notion.site/Bugs-detailed-25ae98f3d3b648bba4e1ab155e6760cb?source=copy_link)`,
      snippet: 'Link to my live public Notion workspace tracking security vulnerabilities and bugs logs.'
    }
  ];

  const filteredNotes = notesList.filter(
    (note) => activeTab === 'all' || note.category === activeTab
  );

  const selectedNoteContent = notesList.find((note) => note.id === selectedNote);

  return (
    <main className="min-h-screen bg-theme-bg text-theme-brand pt-32 p-6 md:p-12 lg:p-24 selection:bg-theme-text selection:text-theme-bg">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        
        {/* Header */}
        <ScrollReveal>
          <div className="flex items-center justify-between border-b border-theme-brand/10 pb-6">
            <div>
              <h1 className="font-mondwest text-5xl md:text-7xl tracking-tight mb-2">The Notes</h1>
              <p className="font-serif italic text-xl md:text-2xl opacity-60">
                My personal technical logs – Dev, DSA, and Fullstack systems notes. Also check out my <a href="https://medium.com/@abhilov" target="_blank" rel="noopener noreferrer" className="underline decoration-1 hover:opacity-85 font-semibold text-theme-brand">Medium Blog</a>.
              </p>
            </div>
            <div className="relative w-24 h-24 md:w-36 md:h-36 animate-float shrink-0">
              <img alt="Notes asset" className="object-contain w-full h-full" src="/cosmos/Book.png"/>
            </div>
          </div>
        </ScrollReveal>

        {/* Tab Filters */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap gap-2 pb-4 border-b border-theme-brand/10 select-none">
            {['all', 'dsa', 'dev', 'fullstack', 'security'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-4 py-2 font-pixel text-xs rounded-full border transition-all cursor-pointer capitalize ${
                  activeTab === tab
                    ? 'bg-theme-brand text-theme-bg border-theme-brand'
                    : 'border-theme-brand/20 text-theme-brand hover:border-theme-brand'
                }`}
              >
                {tab === 'dev' ? 'Development' : tab}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Notes Grid Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Sidebar List */}
          <div className="lg:col-span-4 space-y-3 max-h-[500px] overflow-y-auto pr-2 scrollbar-minimal">
            {filteredNotes.map((note) => (
              <ScrollReveal key={note.id} className="w-full">
                <button
                  onClick={() => setSelectedNote(note.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col gap-2 ${
                    selectedNote === note.id
                      ? 'bg-theme-brand/5 border-theme-brand shadow-sm'
                      : 'border-theme-brand/15 hover:border-theme-brand/40 bg-white/20'
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="font-pixel text-[10px] tracking-wider uppercase text-theme-brand opacity-60">
                      {note.category}
                    </span>
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: selectedNote === note.id ? 'var(--theme-brand)' : 'transparent' }}></div>
                  </div>
                  <h3 className="font-mondwest text-xl md:text-2xl text-theme-text leading-snug">
                    {note.title}
                  </h3>
                  <p className="font-serif text-sm opacity-60 line-clamp-2 leading-relaxed">
                    {note.snippet}
                  </p>
                </button>
              </ScrollReveal>
            ))}
            {filteredNotes.length === 0 && (
              <div className="text-center p-8 font-serif italic opacity-40">
                No notes found in this directory.
              </div>
            )}
          </div>

          {/* Right Reader Pane */}
          <div className="lg:col-span-8 flex flex-col bg-white/40 border border-theme-brand/15 rounded-2xl p-6 md:p-8 shadow-sm">
            {selectedNoteContent ? (
              <article className="prose max-w-none text-theme-text font-serif">
                <div className="flex items-center gap-3 mb-6 select-none">
                  <span className="px-2.5 py-1 text-xs font-mono tracking-wider rounded-full bg-theme-brand text-theme-bg uppercase">
                    {selectedNoteContent.category}
                  </span>
                  <span className="text-sm opacity-40 font-mono">notion://notes/{selectedNoteContent.id}</span>
                </div>
                
                <h2 className="font-mondwest text-3xl md:text-5xl text-theme-text border-b border-theme-brand/10 pb-4 mb-6 leading-tight">
                  {selectedNoteContent.title}
                </h2>

                <div 
                  className="space-y-6 text-lg leading-relaxed font-raleway select-text pr-2 max-h-[420px] overflow-y-auto scrollbar-minimal"
                  style={{ whiteSpace: 'pre-line' }}
                >
                  {/* Process simple markdown blocks for formatting */}
                  {selectedNoteContent.content.split('\n\n').map((block, bIdx) => {
                    if (block.startsWith('### ')) {
                      return <h3 key={bIdx} className="font-mondwest text-3xl text-theme-brand pt-2">{block.replace('### ', '')}</h3>;
                    }
                    if (block.startsWith('#### ')) {
                      return <h4 key={bIdx} className="font-mondwest text-2xl text-theme-text pt-2">{block.replace('#### ', '')}</h4>;
                    }
                    if (block.startsWith('1. ') || block.startsWith('* ')) {
                      return (
                        <ul key={bIdx} className="list-disc pl-5 space-y-2">
                          {block.split('\n').map((li, lIdx) => (
                            <li key={lIdx} className="text-theme-text/85" dangerouslySetInnerHTML={{ __html: li.replace(/^(\*|(\d+\.))\s+/, '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}></li>
                          ))}
                        </ul>
                      );
                    }
                    if (block.startsWith('\`\`\`')) {
                      const code = block.replace(/\`\`\`(typescript|rust)?\n/, '').replace(/\`\`\`/g, '');
                      return (
                        <pre key={bIdx} className="w-full p-4 bg-black text-[#86EFAC] rounded-xl font-mono text-sm leading-relaxed overflow-x-auto shadow-inner select-text scrollbar-minimal border border-white/5 my-4">
                          <code>{code}</code>
                        </pre>
                      );
                    }
                    // Standard paragraph
                    return (
                      <p 
                        key={bIdx} 
                        className="text-theme-text/80 leading-relaxed text-md sm:text-lg"
                        dangerouslySetInnerHTML={{ __html: block.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\`(.*?)\`/g, '<code class="font-mono bg-theme-brand/5 px-1.5 py-0.5 rounded text-sm text-theme-brand">$1</code>').replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 mt-2 bg-theme-brand text-theme-bg rounded-lg hover:opacity-90 transition-opacity font-mono text-sm leading-none decoration-none">$1 ↗</a>') }}
                      />
                    );
                  })}
                </div>
              </article>
            ) : (
              <div className="flex-1 flex items-center justify-center font-serif italic opacity-40">
                Select a log file from the directory to start reading.
              </div>
            )}
          </div>

        </div>

      </div>
    </main>
  );
}
