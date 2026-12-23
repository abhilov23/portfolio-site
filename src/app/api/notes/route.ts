import { NextResponse } from 'next/server';
import { getNotionNotes } from '@/lib/notion';

export async function GET() {
  const notes = await getNotionNotes();
  return NextResponse.json({ notes });
}
