import { NextRequest, NextResponse } from 'next/server';
import { getDistanceMatrix } from '@/lib/google-apis';

export const runtime = 'edge';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { origins, destinations, mode = 'driving' } = body;

    if (!origins || !destinations || !Array.isArray(origins) || !Array.isArray(destinations)) {
      return NextResponse.json(
        { error: 'Origins and destinations arrays required' },
        { status: 400 }
      );
    }

    const matrix = await getDistanceMatrix(origins, destinations, mode);

    if (!matrix) {
      return NextResponse.json(
        { error: 'Could not get distance matrix' },
        { status: 500 }
      );
    }

    return NextResponse.json({ matrix }, { status: 200 });
  } catch (error) {
    console.error('Distance Matrix API error:', error);
    return NextResponse.json(
      { error: 'Failed to get distance matrix' },
      { status: 500 }
    );
  }
}