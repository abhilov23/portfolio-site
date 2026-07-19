import type { Metadata } from "next";
import "./globals.css";
import MusicNav from "@/components/MusicNav";

export const metadata: Metadata = {
  title: "Abhilov Gupta – Full Stack Engineer",
  description: "Full Stack Engineer building scalable products, decentralized systems, and Agentic AI solutions.",
  keywords: ["Abhilov Gupta", "Full Stack Engineer", "Backend Developer", "Solana", "Rust", "Golang", "TypeScript", "Agentic AI", "Cybersecurity"],
  authors: [{ name: "Abhilov Gupta", url: "https://github.com/abhilov23" }],
  openGraph: {
    title: "Abhilov Gupta – Full Stack Engineer",
    description: "Full Stack Engineer building scalable products, decentralized systems, and Agentic AI solutions.",
    url: "https://github.com/abhilov23",
    siteName: "Abhilov Gupta",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        {children}
        <MusicNav />
      </body>
    </html>
  );
}
