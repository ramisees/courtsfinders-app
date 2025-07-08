import { NextRequest, NextResponse } from 'next/server';
import { searchCourts } from '@/lib/supabase';
import { SearchFilters } from '@/types';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    const filters: SearchFilters = {
      query: searchParams.get('q') || undefined,
      type: searchParams.getAll('type') as any,
      surface: searchParams.getAll('surface') as any,
      city: searchParams.get('city') || undefined,
      state: searchParams.get('state') || undefined,
      isPublic: searchParams.get('isPublic') ? searchParams.get('isPublic') === 'true' : undefined,
      requiresReservation: searchParams.get('requiresReservation') ? searchParams.get('requiresReservation') === 'true' : undefined,
      minRating: searchParams.get('minRating') ? parseFloat(searchParams.get('minRating')!) : undefined,
    };

    // Handle location-based search
    const lat = searchParams.get('lat');
    const lng = searchParams.get('lng');
    const radius = searchParams.get('radius');
    
    if (lat && lng) {
      filters.location = {
        lat: parseFloat(lat),
        lng: parseFloat(lng),
        radius: radius ? parseFloat(radius) : 10,
      };
    }

    const courts = await searchCourts(filters);
    
    return NextResponse.json({ courts }, { status: 200 });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { error: 'Failed to search courts' },
      { status: 500 }
    );
  }
}