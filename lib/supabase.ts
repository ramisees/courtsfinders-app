import { createClient } from '@supabase/supabase-js';
import type { Court, SearchFilters } from '@/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export async function searchCourts(filters: SearchFilters): Promise<Court[]> {
  if (!supabase) {
    console.warn('Supabase client not initialized');
    return [];
  }
  
  let query = supabase
    .from('courts')
    .select('*');

  // Text search
  if (filters.query) {
    query = query.textSearch('name', filters.query, {
      config: 'english',
      type: 'websearch'
    });
  }

  // Type filter
  if (filters.type && filters.type.length > 0) {
    query = query.contains('type', filters.type);
  }

  // Surface filter
  if (filters.surface && filters.surface.length > 0) {
    query = query.in('surface', filters.surface);
  }

  // Location-based search
  if (filters.location) {
    const { lat, lng, radius } = filters.location;
    // Using PostGIS for geospatial queries
    // This would be handled by a separate RPC call
    const { data: nearbyData, error: nearbyError } = await supabase
      .rpc('nearby_courts', {
        lat,
        lng,
        radius_km: radius
      });
    
    if (nearbyError) {
      console.error('Error with nearby search:', nearbyError);
      return [];
    }
    
    return nearbyData || [];
  }

  // City filter
  if (filters.city) {
    query = query.ilike('city', `%${filters.city}%`);
  }

  // State filter
  if (filters.state) {
    query = query.eq('state', filters.state);
  }

  // Public/Private filter
  if (filters.isPublic !== undefined) {
    query = query.eq('isPublic', filters.isPublic);
  }

  // Reservation filter
  if (filters.requiresReservation !== undefined) {
    query = query.eq('requiresReservation', filters.requiresReservation);
  }

  // Rating filter
  if (filters.minRating) {
    query = query.gte('rating', filters.minRating);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error searching courts:', error);
    return [];
  }

  return data || [];
}

export async function getCourtById(id: string): Promise<Court | null> {
  if (!supabase) {
    console.warn('Supabase client not initialized');
    return null;
  }
  
  const { data, error } = await supabase
    .from('courts')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching court:', error);
    return null;
  }

  return data;
}

export async function getRecentCourts(limit: number = 10): Promise<Court[]> {
  if (!supabase) {
    console.warn('Supabase client not initialized');
    return [];
  }
  
  const { data, error } = await supabase
    .from('courts')
    .select('*')
    .order('createdAt', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching recent courts:', error);
    return [];
  }

  return data || [];
}