export const SITE_OWNER = 'Abhilov Gupta';
export const CONTACT_EMAIL = 'abhilov.dev@gmail.com';
export const GITHUB_USERNAME = 'abhilov23';
export const LEETCODE_USERNAME = 'Abhilov23';
export const TRYHACKME_USERNAME = 'adam45';

/**
 * Set to '/resume.pdf' once you drop your resume file into public/resume.pdf.
 * Keeping it null avoids broken 404 links and switches CTAs to a mailto request.
 */
export const RESUME_URL: string | null = null;

export const SOCIAL_LINKS = {
  github: `https://github.com/${GITHUB_USERNAME}`,
  linkedin: 'https://www.linkedin.com/in/abhilov-gupta-2852191b9',
  twitter: 'https://twitter.com/abhilov_',
  twitterHandle: '@abhilov_',
  medium: 'https://medium.com/@abhilov',
  leetcode: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
  tryhackme: `https://tryhackme.com/p/${TRYHACKME_USERNAME}`,
} as const;

export const RESUME_REQUEST_MAILTO =
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Resume Request – Abhilov Gupta')}`;

export const HIRE_MAILTO =
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Opportunity – Full Stack / AI / Backend Engineer')}`;

export const DEFAULT_STATS = {
  leetcode: {
    totalSolved: 269,
    easySolved: 92,
    mediumSolved: 158,
    hardSolved: 19,
    easyTotal: 982,
    mediumTotal: 2166,
    hardTotal: 1004,
  },
  github: {
    public_repos: 133,
    followers: 94,
    public_gists: 0,
  },
};

export const MEDIUM_ARTICLES = [
  {
    title: "What's in a URL? A Fun Guide to URLs!",
    url: 'https://medium.com/@abhilov/whats-in-a-url-a-fun-guide-to-urls-6090fede848b',
    topic: 'Web Fundamentals',
  },
  {
    title: 'Exposing Vulnerabilities: The Power of Google Dorking (Part 1–3)',
    url: 'https://medium.com/@abhilov/exposing-vulnerabilities-the-power-of-google-dorking-in-cybersecurity-pt-1-5dbf37552123',
    topic: 'Cybersecurity',
  },
  {
    title: 'The ABCs of Blockchain: Understanding the Basics',
    url: 'https://medium.com/@abhilov/the-abcs-of-blockchain-understanding-the-basics-0c044a5ba22a',
    topic: 'Web3',
  },
] as const;
