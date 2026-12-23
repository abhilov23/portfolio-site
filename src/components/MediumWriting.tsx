'use client';

import { useEffect, useState } from 'react';
import { MEDIUM_ARTICLES } from '@/data/socials';

interface MediumPost {
  title: string;
  url: string;
  topic: string;
  pubDate?: string;
}

const INITIAL_POSTS: MediumPost[] = MEDIUM_ARTICLES.map((a) => ({
  title: a.title,
  url: a.url,
  topic: a.topic,
}));

export default function MediumWriting() {
  const [posts, setPosts] = useState<MediumPost[]>(INITIAL_POSTS);

  useEffect(() => {
    let active = true;
    fetch('/api/medium')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { posts?: MediumPost[] } | null) => {
        if (!active || !data?.posts?.length) return;
        setPosts(data.posts.slice(0, 4));
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-3">
      {posts.map((article) => (
        <a
          key={article.url}
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start justify-between gap-4 p-4 rounded-2xl border border-theme-text/10 bg-theme-text/3 hover:bg-theme-brand/6 hover:border-theme-brand/25 transition-all group"
        >
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-pixel text-[10px] uppercase tracking-wider text-theme-brand/85">
                {article.topic}
              </span>
              {article.pubDate && (
                <span className="font-mono text-[10px] text-theme-text/50">
                  {article.pubDate}
                </span>
              )}
            </div>
            <p className="font-serif text-lg md:text-xl text-theme-text group-hover:text-theme-brand transition-colors leading-snug">
              {article.title}
            </p>
          </div>
          <span className="text-theme-brand/60 group-hover:translate-x-0.5 transition-transform shrink-0 mt-1">
            ↗
          </span>
        </a>
      ))}
    </div>
  );
}
