import { NextRequest, NextResponse } from 'next/server';
import { getAirQuality } from '@/lib/google-apis';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const lat = searchParams.get('lat');
    const lng = searchParams.get('lng');

    if (!lat || !lng) {
      return NextResponse.json(
        { error: 'Latitude and longitude required' },
        { status: 400 }
      );
    }

    const location = { lat: parseFloat(lat), lng: parseFloat(lng) };
    const airQuality = await getAirQuality(location);

    if (!airQuality) {
      return NextResponse.json(
        { error: 'Could not get air quality data' },
        { status: 500 }
      );
    }

    return NextResponse.json({ airQuality }, { status: 200 });
  } catch (error) {
    console.error('Air Quality API error:', error);
    return NextResponse.json(
      { error: 'Failed to get air quality' },
      { status: 500 }
    );
  }
}