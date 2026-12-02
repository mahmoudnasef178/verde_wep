import { NextRequest, NextResponse } from 'next/server';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'https://gradutionapi-production.up.railway.app';

// This endpoint records client-side blocks without ever turning them into Meta
// events. It lets the operations team see exactly why an event was prevented.
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    await fetch(`${API_URL}/api/meta/diagnostic`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true,
    });
  } catch {
    // Tracking diagnostics are deliberately non-blocking.
  }
  return new NextResponse(null, { status: 204 });
}
