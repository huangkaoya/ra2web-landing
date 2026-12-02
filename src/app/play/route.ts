import { NextRequest, NextResponse } from 'next/server';
import { resolveGameEntry, targetFromSearchParams } from '@/lib/game-entry';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

async function redirectToGame(request: NextRequest) {
  const destination = await resolveGameEntry(targetFromSearchParams(request.nextUrl.searchParams));
  const response = NextResponse.redirect(destination, 307);
  response.headers.set('Cache-Control', 'no-store, private');
  response.headers.set('X-Robots-Tag', 'noindex');
  return response;
}

export function GET(request: NextRequest) {
  return redirectToGame(request);
}

export function HEAD(request: NextRequest) {
  return redirectToGame(request);
}
