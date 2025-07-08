import { NextRequest, NextResponse } from 'next/server';
import { searchPlaces, geocodeAddress } from '@/lib/places';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q');
    const address = searchParams.get('address');
    
    if (query) {
      // Search for places
      const places = await searchPlaces(query);
      return NextResponse.json({ places }, { status: 200 });
    }
    
    if (address) {
      // Geocode address
      const location = await geocodeAddress(address);
      return NextResponse.json({ location }, { status: 200 });
    }
    
    return NextResponse.json(
      { error: 'Query or address parameter required' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Places API error:', error);
    return NextResponse.json(
      { error: 'Failed to search places' },
      { status: 500 }
    );
  }
}