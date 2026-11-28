import { NextResponse } from 'next/server';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'https://gradutionapi-production.up.railway.app';

// Meta must always receive the current product and image URLs.
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const res = await fetch(`${API_URL}/meta-feed.xml`, {
      cache: 'no-store',
      headers: {
        Accept: 'application/xml, text/xml, */*',
      },
    });

    if (!res.ok) {
      throw new Error(`Upstream returned ${res.status}`);
    }

    const xml = await res.text();

    return new NextResponse(xml, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'no-store, max-age=0, must-revalidate',
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error fetching feed';
    return new NextResponse(
      `<?xml version="1.0" encoding="UTF-8"?><error><message>${message}</message></error>`,
      {
        status: 502,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      }
    );
  }
}
