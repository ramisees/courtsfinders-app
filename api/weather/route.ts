import { NextRequest, NextResponse } from 'next/server';
import { getWeatherForLocation, getWeatherForecast } from '@/lib/weather';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const lat = searchParams.get('lat');
    const lng = searchParams.get('lng');
    const forecast = searchParams.get('forecast') === 'true';
    
    if (!lat || !lng) {
      return NextResponse.json(
        { error: 'Latitude and longitude parameters required' },
        { status: 400 }
      );
    }
    
    const latitude = parseFloat(lat);
    const longitude = parseFloat(lng);
    
    if (forecast) {
      const weatherForecast = await getWeatherForecast(latitude, longitude);
      return NextResponse.json({ forecast: weatherForecast }, { status: 200 });
    } else {
      const weather = await getWeatherForLocation(latitude, longitude);
      return NextResponse.json({ weather }, { status: 200 });
    }
  } catch (error) {
    console.error('Weather API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch weather data' },
      { status: 500 }
    );
  }
}