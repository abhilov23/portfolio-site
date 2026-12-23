export interface ExperienceHighlight {
  before?: string;
  strong?: string;
  after?: string;
  text?: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  subtitleHref?: string;
  dateLocation: string;
  summary?: string;
  techs: string[];
  featured: boolean;
  defaultExpanded?: boolean;
  highlights: ExperienceHighlight[];
  reflection?: {
    title: string;
    body: string;
  };
}

export const experiences: ExperienceItem[] = [
  {
    id: 'assistbi',
    title: 'Co-Founder & Software Engineer',
    subtitle: '@ AssistBI',
    subtitleHref: 'https://assistbi.com',
    dateLocation: 'Jul 2026 – Nov 2026 · Startup',
    summary:
      'An AI-powered customer communication platform focused on bringing multi-channel conversations into a unified workspace with AI-assisted workflows.',
    techs: ['0→1 Product', 'Backend Architecture', 'AI Workflows', 'Integrations', 'TypeScript / Go'],
    featured: true,
    defaultExpanded: true,
    highlights: [
      {
        before: 'Helped build the product from ',
        strong: '0 → 1',
        after: ' as a technical co-founder, taking core systems from early concept to working software.',
      },
      {
        text: 'Led core product and backend engineering, designing APIs, data models, and multi-channel messaging pipelines.',
      },
      {
        text: 'Built AI-powered workflows and third-party integrations to streamline customer communication inside one unified workspace.',
      },
      {
        text: 'Owned technical architecture and key engineering decisions across the product.',
      },
    ],
    reflection: {
      title: 'What I learned',
      body: "AssistBI didn't work out — and that's part of the story. I learned that good engineering can't compensate for an unclear product vision or a team that isn't aligned. Building the right thing matters just as much as building it well.",
    },
  },
  {
    id: 'the-earth-ace',
    title: 'Software Engineering Intern',
    subtitle: '@ The Earth Ace',
    dateLocation: 'Jan 2024 – Mar 2024 · Remote',
    techs: ['TypeScript', 'Node.js', 'React / Next.js', 'REST APIs', 'Linux', 'Docker'],
    featured: true,
    defaultExpanded: false,
    highlights: [
      {
        before: 'Contributed to ',
        strong: 'web and backend features',
        after: ' across client-facing hosting and IT infrastructure tooling, improving reliability and usability.',
      },
      {
        text: 'Built and integrated RESTful API endpoints, handling input validation, error responses, and database interactions cleanly.',
      },
      {
        text: 'Assisted with Linux server configuration, containerised deployments, and routine debugging to keep environments stable.',
      },
    ],
  },
  {
    id: 'phemesoft-ibm',
    title: 'Project Intern',
    subtitle: '@ Phemesoft (IBM)',
    dateLocation: 'May 2023 – Jul 2023 · Virtual',
    techs: ['Cloud Computing', 'Python', 'Web Development', 'Git / GitHub', 'CI/CD Basics'],
    featured: true,
    defaultExpanded: false,
    highlights: [
      {
        before: 'Completed a mentor-guided ',
        strong: 'virtual project internship',
        after: ' partnered with IBM, moving from problem scoping and architecture to a working capstone deliverable.',
      },
      {
        text: 'Worked through hands-on cloud and software engineering labs covering application deployment, version control, and security fundamentals.',
      },
      {
        text: 'Collaborated with teammates using Git workflows, documenting system architecture, testing steps, and final project outcomes.',
      },
    ],
  },
];

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  details: string;
}

export const education: EducationItem[] = [
  {
    id: 'upes-mca',
    degree: 'MCA in Artificial Intelligence & Machine Learning',
    institution: 'UPES Dehradun',
    period: 'Currently Pursuing',
    location: 'Dehradun, India',
    details:
      'Focused on Agentic AI systems, Machine Learning, Deep Learning, scalable backend architecture, and application security.',
  },
];

export interface FieldReport {
  id: string;
  entry: string;
  period: string;
  phase: string;
  title: string;
  description: string;
  lesson?: {
    label: string;
    body: string;
  };
  link?: {
    label: string;
    href: string;
    external?: boolean;
  };
  turningPoint?: boolean;
}

export const fieldReports: FieldReport[] = [
  {
    id: 'foundations-security',
    entry: '01',
    period: '2023 – 2024',
    phase: 'Foundations',
    title: 'Learning to Think Like an Attacker',
    description:
      'Alongside web fundamentals and coursework, I spent time on TryHackMe, kept a live Notion log of bug patterns, and wrote technical explainers on Medium. Studying how software breaks first changed how I build — auth boundaries, input validation, and failure modes stopped being afterthoughts.',
    link: {
      label: 'Live security notes',
      href: '/notes?note=security-notion',
    },
  },
  {
    id: 'below-abstractions',
    entry: '02',
    period: 'Dec 2024 – Jan 2025',
    phase: 'Low-Level',
    title: 'Dropping Below the Frameworks',
    description:
      'I wrote a CLI shell and a custom malloc/free allocator in C, then built a multi-threaded HTTP/1.1 server in Rust with zero external crates. Stepping away from frameworks turned memory, TCP sockets, thread pools, and wire protocols into mechanics I could reason about directly.',
    link: {
      label: 'rust-http-server',
      href: '/projects/rust-http-server',
    },
  },
  {
    id: 'stateful-onchain',
    entry: '03',
    period: '2025',
    phase: 'Shipping',
    title: 'From Local Demos to Real State',
    description:
      'Work shifted toward software built for real users and zero-trust state — deployed full-stack apps, Solidity contracts on Ethereum Sepolia, and Anchor programs on Solana Devnet. Alongside 6+ hackathons (including Solana hackathons), GitHub output grew from 236 contributions in 2024 to 615 in 2025, plus my first merged open-source PR.',
    link: {
      label: 'StrellerMinds PR #68',
      href: 'https://github.com/StarkMindsHQ/StrellerMinds-Frontend/pull/68',
      external: true,
    },
  },
  {
    id: 'agentic-systems',
    entry: '04',
    period: 'May 2026',
    phase: 'AI Tooling',
    title: 'Treating AI Agents as Engineering Systems',
    description:
      'Moving into Agentic AI made it clear the interesting problem is not prompts — it is letting models act without breaking real machines. My focus shifted to confirmation gates for destructive commands, sandboxed VM execution, and strict tool boundaries rather than thin chat wrappers.',
    link: {
      label: 'KairoCLI case study',
      href: '/projects/kairocli',
    },
  },
  {
    id: 'assistbi',
    entry: '05',
    period: 'Jul – Nov 2026',
    phase: 'Startup · 0 → 1',
    title: 'Co-Founding AssistBI',
    description:
      "I co-founded an AI customer communication startup and owned the technical side from zero — backend architecture, multi-channel pipelines, and AI workflows. AssistBI ultimately didn't work out, and it left me with a lesson no side project could teach.",
    lesson: {
      label: 'What stayed with me',
      body: "Strong engineering isn't enough on its own. Clear product vision, honest communication, and alignment between the people building matter just as much as the code.",
    },
    link: {
      label: 'assistbi.com',
      href: 'https://assistbi.com',
      external: true,
    },
    turningPoint: true,
  },
  {
    id: 'open-source-npm',
    entry: '06',
    period: 'Oct 2026',
    phase: 'Open Source',
    title: 'Publishing Tooling for Other Developers',
    description:
      "I published agentium-mcp on npm — a local-first Chrome automation bridge over the Model Context Protocol built with explicit origin permissions and loopback-only transport. Shipping software for other people's machines pushed me past hobby defaults into strict schemas and least-privilege design, reaching 758 downloads in its first two months.",
    link: {
      label: 'agentium-mcp on npm',
      href: 'https://www.npmjs.com/package/agentium-mcp',
      external: true,
    },
  },
  {
    id: 'deeper-systems',
    entry: '07',
    period: 'Late 2026',
    phase: 'Deeper Systems',
    title: 'Building Measurable, Resilient Systems',
    description:
      'The work since has gravitated toward problems where guessing falls apart — benchmarking AST-aware hybrid retrieval instead of eyeballing outputs, isolating multi-region queues, and adding rate-limit, CSRF, and idempotency guards by default. Carrying the startup lesson forward meant trading volume for rigor.',
    link: {
      label: 'System scaling playbook',
      href: '/lab',
    },
  },
];

export interface CurrentFocusItem {
  index: string;
  title: string;
  note: string;
}

export interface CurrentFocusSection {
  period: string;
  label: string;
  title: string;
  description: string;
  items: CurrentFocusItem[];
}

export const currentFocus: CurrentFocusSection = {
  period: 'Now',
  label: 'Active Study',
  title: 'Going Deeper on First Principles',
  description:
    'Alongside building, I am spending most of my study time beneath everyday frameworks — sharpening how I reason about system design, deep learning, and mathematics.',
  items: [
    {
      index: '01',
      title: 'System Design',
      note: 'Trade-offs, reliability & scale',
    },
    {
      index: '02',
      title: 'Deep Learning',
      note: 'Model internals & foundations',
    },
    {
      index: '03',
      title: 'Mathematics',
      note: 'The theory beneath ML & CS',
    },
  ],
};

export const skillCategories = [
  {
    title: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'Rust', 'Golang', 'Solidity', 'Bash Script'],
  },
  {
    title: 'AI & Agents',
    items: ['MCP (Model Context Protocol)', 'RAG & Hybrid Search', 'Tree-sitter AST', 'BullMQ Agent Workers', 'E2B Sandboxes', 'Multi-LLM Routing'],
  },
  {
    title: 'Backend & Cloud',
    items: ['Next.js', 'Node.js', 'Hono', 'FastAPI', 'PostgreSQL / Prisma', 'Redis', 'Docker', 'AWS', 'Azure', 'GCP'],
  },
  {
    title: 'Search & Data',
    items: ['Qdrant', 'Elasticsearch', 'Neo4j', 'MongoDB', 'MySQL', 'Redis Streams'],
  },
  {
    title: 'Security & Web3',
    items: ['Red Teaming', 'TryHackMe Pentesting', 'Google Dorking', 'OWASP / CSRF / SSRF', 'Solana Web3.js', 'SPL Tokens', 'Smart Contracts'],
  },
  {
    title: 'Frontend & Tooling',
    items: ['Code Review', 'React', 'Tailwind CSS', 'React Flow', 'GitHub Actions', 'GitLab CI', 'Turborepo'],
  },
] as const;
