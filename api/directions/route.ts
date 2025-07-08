import { NextRequest, NextResponse } from 'next/server';
import { getDirections, getOptimizedRoute } from '@/lib/google-apis';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const originLat = searchParams.get('origin_lat');
    const originLng = searchParams.get('origin_lng');
    const destLat = searchParams.get('dest_lat');
    const destLng = searchParams.get('dest_lng');
    const mode = searchParams.get('mode') as 'driving' | 'walking' | 'bicycling' | 'transit' || 'driving';
    const useAdvanced = searchParams.get('advanced') === 'true';

    if (!originLat || !originLng || !destLat || !destLng) {
      return NextResponse.json(
        { error: 'Origin and destination coordinates required' },
        { status: 400 }
      );
    }

    const origin = { lat: parseFloat(originLat), lng: parseFloat(originLng) };
    const destination = { lat: parseFloat(destLat), lng: parseFloat(destLng) };

    let directions;
    if (useAdvanced) {
      // Use advanced Routes API for better traffic-aware routing
      const routeMode = mode === 'driving' ? 'DRIVE' : 
                       mode === 'walking' ? 'WALK' : 
                       mode === 'bicycling' ? 'BICYCLE' : 'TRANSIT';
      directions = await getOptimizedRoute(origin, destination, routeMode);
    } else {
      // Use standard Directions API
      directions = await getDirections(origin, destination, mode);
    }

    if (!directions) {
      return NextResponse.json(
        { error: 'Could not get directions' },
        { status: 500 }
      );
    }

    return NextResponse.json({ directions }, { status: 200 });
  } catch (error) {
    console.error('Directions API error:', error);
    return NextResponse.json(
      { error: 'Failed to get directions' },
      { status: 500 }
    );
  }
}