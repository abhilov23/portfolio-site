import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const COUNTER_KEY = 'abhilov-portfolio-visitors';

export async function GET(request: NextRequest) {
  const mode = request.nextUrl.searchParams.get('mode') === 'hit' ? 'hit' : 'get';

  try {
    const res = await fetch(
      `https://countapi.mileshilliard.com/api/v1/${mode}/${COUNTER_KEY}`,
      {
        signal: AbortSignal.timeout(5000),
        cache: 'no-store',
      }
    );

    if (res.ok) {
      const data = (await res.json()) as { value?: number };
      if (typeof data.value === 'number' && Number.isFinite(data.value)) {
        return NextResponse.json({ count: data.value, live: true });
      }
    }
  } catch (error) {
    console.error('Visitor counter error:', error);
  }

  return NextResponse.json({ count: null, live: false });
}
