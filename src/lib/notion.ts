import { Client } from '@notionhq/client';
import { NotionToMarkdown } from 'notion-to-md';

export interface NoteItem {
  id: string;
  title: string;
  category: 'dsa' | 'dev' | 'fullstack' | 'security';
  readTime: string;
  snippet: string;
  content: string;
}

export const fallbackNotes: NoteItem[] = [
  {
    id: 'dsa-dp',
    title: 'Dynamic Programming Patterns',
    category: 'dsa',
    readTime: '4 min read',
    snippet: 'Recursion, Memoization, and Knapsack tabulation templates.',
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
* **Tabulation**: Iterative approach. Bypasses call stack limits and runs faster on large inputs.`
  },
  {
    id: 'dsa-graphs',
    title: 'BFS & DFS Graph Traversals',
    category: 'dsa',
    readTime: '3 min read',
    snippet: 'Standard queue-based BFS, recursive DFS, and Topological sorting algorithms.',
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
Used to find dependency resolving orders (like compiler task orders or course schedules).`
  },
  {
    id: 'dev-rust',
    title: 'Rust TCP Server Socket Architecture',
    category: 'dev',
    readTime: '5 min read',
    snippet: 'Systems sockets listening, reading client buffers, and concurrency in Rust.',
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
            let response = "HTTP/1.1 200 OK\r\nContent-Length: 13\r\n\r\nHello, World!";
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
Spawning threads directly is expensive. For production servers, we implement or use a **Thread Pool** to recycle threads and queue tasks securely.`
  },
  {
    id: 'dev-solana',
    title: 'Solana SPL Token Minting',
    category: 'dev',
    readTime: '4 min read',
    snippet: 'Anchor frameworks, accounts models, and SPL mint instructions.',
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
For advanced smart contracts, Anchor provides a highly structured Rust library to declare state and secure instruction structures.`
  },
  {
    id: 'fullstack-redis',
    title: 'Caching and Pub/Sub with Redis Streams',
    category: 'fullstack',
    readTime: '4 min read',
    snippet: 'Consumer groups, queue pipelines, and CQRS caching models using Redis.',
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
Clients update states in Redis memory instantly. A background worker periodically aggregates cache changes and batch-updates PostgreSQL, bypassing SQL load limits.`
  },
  {
    id: 'security-dorking',
    title: 'Google Dorking for Hackers',
    category: 'security',
    readTime: '3 min read',
    snippet: 'Advanced search operators, site scanning, and robots.txt defensive rules.',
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
\`\`\`html
<meta name="robots" content="noindex, nofollow" />
\`\`\`
* Encrypt and secure configuration files, moving them outside public web roots.`
  },
  {
    id: 'security-notion',
    title: 'Bugs Detailed Log (Live Notion)',
    category: 'security',
    readTime: '2 min read',
    snippet: 'Link to my live public Notion workspace tracking security vulnerabilities and bugs logs.',
    content: `### Bugs Detailed Log (Live Notion)

I maintain a live, structured tracker of security vulnerabilities, bug bounty write-ups, and penetration testing logs on Notion.

Key areas logged:
* Web Application Vulnerabilities (XSS, CSRF, IDOR)
* Logic Flaws & API Endpoint testing methodologies
* Remediation procedures and defense configurations

#### 🔗 Open Notion Notes
You can browse the full detailed database directly on my public Notion workspace:

[Open Bugs Detailed Log on Notion](https://jeweled-lathe-d5e.notion.site/Bugs-detailed-25ae98f3d3b648bba4e1ab155e6760cb?source=copy_link)`
  }
];

export async function getNotionNotes(): Promise<NoteItem[]> {
  const token = process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_DATABASE_ID;

  if (!token || !databaseId) {
    return fallbackNotes;
  }

  try {
    const notion = new Client({ auth: token });
    const n2m = new NotionToMarkdown({ notionClient: notion });

    const response: any = await notion.request({
      path: `databases/${databaseId}/query`,
      method: 'post',
      body: {
        filter: {
          property: 'Published',
          checkbox: {
            equals: true,
          },
        },
        sorts: [
          {
            timestamp: 'created_time',
            direction: 'descending',
          },
        ],
      },
    });

    const notes = await Promise.all(
      response.results.map(async (page: any) => {
        const mdblocks = await n2m.pageToMarkdown(page.id);
        const mdString = n2m.toMarkdownString(mdblocks);

        const categoryVal = page.properties.Category?.select?.name?.toLowerCase() || 'dev';
        const validCategory = ['dsa', 'dev', 'fullstack', 'security'].includes(categoryVal)
          ? (categoryVal as NoteItem['category'])
          : 'dev';

        return {
          id: page.id,
          title: page.properties.Title?.title[0]?.plain_text || 'Untitled Note',
          category: validCategory,
          readTime: page.properties.ReadTime?.rich_text[0]?.plain_text || '3 min read',
          snippet: page.properties.Snippet?.rich_text[0]?.plain_text || '',
          content: mdString.parent || 'No content found.',
        };
      })
    );

    return notes.length > 0 ? notes : fallbackNotes;
  } catch (error) {
    console.error('Error fetching Notion notes:', error);
    return fallbackNotes;
  }
}
