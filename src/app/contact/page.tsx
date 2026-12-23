import Link from 'next/link';
import type { Metadata } from 'next';
import ScrollReveal from '@/components/ScrollReveal';
import QuickContact from '@/components/QuickContact';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Connect with Abhilov Gupta across GitHub, LinkedIn, X, Medium, TryHackMe, LeetCode, or email.',
};

export default function Contact() {
  return (
    <main className="min-h-screen bg-theme-bg text-theme-brand px-6 py-24 pb-32 md:p-12 md:pb-32 lg:p-24 lg:pb-32 flex flex-col items-center justify-start md:justify-center relative bg-grid-blue selection:bg-theme-text selection:text-theme-bg">
      {/* Back to Home */}
      <Link
        href="/"
        className="absolute top-6 left-6 md:top-12 md:left-12 flex items-center gap-2 font-serif italic text-xl opacity-65 hover:opacity-100 transition-opacity z-10"
      >
        <svg
          stroke="currentColor"
          fill="none"
          strokeWidth="2"
          viewBox="0 0 24 24"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
        >
          <path d="m12 19-7-7 7-7" />
          <path d="M19 12H5" />
        </svg>
        Back Home
      </Link>

      <div className="max-w-2xl w-full space-y-12 mt-8 md:mt-0">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center space-y-4">
            <h1 className="font-mondwest text-6xl md:text-8xl tracking-tight leading-none text-theme-text">
              Get in <span className="text-theme-brand">Touch</span>
            </h1>
            <p className="font-serif italic text-xl md:text-2xl opacity-70 max-w-lg mx-auto">
              Available for freelance projects, collaborations, and full-time opportunities.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <QuickContact showExtended={true} />
        </ScrollReveal>
      </div>
    </main>
  );
}
