import { NextResponse } from 'next/server';
import calendar from '@/content/calendar.json';

// This site's calendar as data. The daily calendar email reads it.
export const dynamic = 'force-static';

export function GET() {
  return NextResponse.json({ ok: true, place: calendar.place, entries: calendar.entries });
}
