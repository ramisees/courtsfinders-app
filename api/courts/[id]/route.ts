import { NextRequest, NextResponse } from 'next/server';
import { getCourtById } from '@/lib/supabase';

export const runtime = 'edge';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const court = await getCourtById(params.id);
    
    if (!court) {
      return NextResponse.json(
        { error: 'Court not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ court }, { status: 200 });
  } catch (error) {
    console.error('Get court error:', error);
    return NextResponse.json(
      { error: 'Failed to get court' },
      { status: 500 }
    );
  }
}