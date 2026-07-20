import { NextResponse } from 'next/server';
import { notesData } from '@/data/notes';

export async function GET() {
  return NextResponse.json({ notes: notesData });
}
