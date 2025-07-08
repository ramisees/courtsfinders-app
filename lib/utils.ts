import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDistance(distance: number): string {
  if (distance < 1) {
    return `${Math.round(distance * 1000)}m`;
  }
  return `${distance.toFixed(1)}km`;
}

export function formatPriceRange(priceRange?: string): string {
  if (!priceRange) return 'Free';
  const levels = priceRange.length;
  return '$'.repeat(levels);
}

export function getMapCenter(courts: { latitude: number; longitude: number }[]): { lat: number; lng: number } {
  if (courts.length === 0) {
    // Default to USA center
    return { lat: 39.8283, lng: -98.5795 };
  }
  
  const sumLat = courts.reduce((sum, court) => sum + court.latitude, 0);
  const sumLng = courts.reduce((sum, court) => sum + court.longitude, 0);
  
  return {
    lat: sumLat / courts.length,
    lng: sumLng / courts.length,
  };
}