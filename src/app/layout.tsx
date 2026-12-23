import type { Metadata } from "next";
import { Instrument_Serif, Raleway, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import MusicNav from "@/components/MusicNav";
import CommandPalette from "@/components/CommandPalette";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway-loaded",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Abhilov Gupta – Full Stack Engineer",
    template: "%s | Abhilov Gupta",
  },
  description:
    "Full Stack Engineer building scalable backend systems, Agentic AI tools, decentralized apps, and cybersecurity research.",
  keywords: [
    "Abhilov Gupta",
    "Full Stack Engineer",
    "Backend Developer",
    "Agentic AI",
    "MCP",
    "RAG",
    "Solana",
    "Rust",
    "Golang",
    "TypeScript",
    "Next.js",
    "Cybersecurity",
  ],
  authors: [{ name: "Abhilov Gupta", url: "https://github.com/abhilov23" }],
  openGraph: {
    title: "Abhilov Gupta – Full Stack Engineer",
    description:
      "Full Stack Engineer building scalable backend systems, Agentic AI tools, decentralized apps, and cybersecurity research.",
    url: "/",
    siteName: "Abhilov Gupta",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhilov Gupta – Full Stack Engineer",
    description:
      "Full Stack Engineer building scalable backend systems, Agentic AI tools, decentralized apps, and cybersecurity research.",
    creator: "@abhilov_",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full ${instrumentSerif.variable} ${raleway.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-full flex flex-col antialiased bg-theme-bg text-theme-text">
        {children}
        <CommandPalette />
        <MusicNav />
      </body>
    </html>
  );
}
