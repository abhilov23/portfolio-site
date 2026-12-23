import { NextResponse } from 'next/server';
import { MEDIUM_ARTICLES } from '@/data/socials';

export const dynamic = 'force-dynamic';

export interface MediumPost {
  title: string;
  url: string;
  topic: string;
  pubDate?: string;
}

function decodeXmlEntities(text: string): string {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&rsquo;/g, "'")
    .replace(/&lsquo;/g, "'")
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .trim();
}

function parseRssItems(xml: string): MediumPost[] {
  const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
  const posts: MediumPost[] = [];

  for (const itemXml of itemMatches.slice(0, 4)) {
    const titleMatch = itemXml.match(/<title>([\s\S]*?)<\/title>/);
    const linkMatch = itemXml.match(/<link>([\s\S]*?)<\/link>/);
    const catMatch = itemXml.match(/<category>([\s\S]*?)<\/category>/);
    const dateMatch = itemXml.match(/<pubDate>([\s\S]*?)<\/pubDate>/);

    const rawTitle = titleMatch ? decodeXmlEntities(titleMatch[1]) : '';
    const rawLink = linkMatch ? decodeXmlEntities(linkMatch[1]) : '';
    const cleanUrl = rawLink.split('?')[0];
    const topic = catMatch
      ? decodeXmlEntities(catMatch[1]).replace(/-/g, ' ')
      : 'Article';

    if (rawTitle && cleanUrl.startsWith('https://')) {
      const formattedDate = dateMatch
        ? new Date(dateMatch[1]).toLocaleDateString('en-US', {
            month: 'short',
            year: 'numeric',
          })
        : undefined;

      posts.push({
        title: rawTitle,
        url: cleanUrl,
        topic,
        pubDate: formattedDate && formattedDate !== 'Invalid Date' ? formattedDate : undefined,
      });
    }
  }

  return posts;
}

export async function GET() {
  try {
    const res = await fetch('https://medium.com/feed/@abhilov', {
      signal: AbortSignal.timeout(6000),
      next: { revalidate: 3600 },
    });

    if (res.ok) {
      const xml = await res.text();
      const parsed = parseRssItems(xml);
      if (parsed.length > 0) {
        return NextResponse.json(
          { posts: parsed, live: true },
          {
            headers: {
              'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
            },
          }
        );
      }
    }
  } catch (error) {
    console.error('Error fetching Medium RSS:', error);
  }

  return NextResponse.json({
    posts: MEDIUM_ARTICLES.map((a) => ({
      title: a.title,
      url: a.url,
      topic: a.topic,
    })),
    live: false,
  });
}
