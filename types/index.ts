export type CourtType = 'tennis' | 'pickleball' | 'basketball' | 'volleyball' | 'handball';
export type SurfaceType = 'hardcourt' | 'clay' | 'grass' | 'sand' | 'indoor' | 'outdoor';

export interface Court {
  id: string;
  name: string;
  type: CourtType[];
  surface: SurfaceType;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  latitude: number;
  longitude: number;
  description?: string;
  amenities: string[];
  hours: {
    [key: string]: {
      open: string;
      close: string;
    };
  };
  phoneNumber?: string;
  website?: string;
  priceRange?: string;
  rating?: number;
  reviewCount?: number;
  images: string[];
  isPublic: boolean;
  requiresReservation: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SearchFilters {
  query?: string;
  type?: CourtType[];
  surface?: SurfaceType[];
  location?: {
    lat: number;
    lng: number;
    radius: number; // in kilometers
  };
  city?: string;
  state?: string;
  isPublic?: boolean;
  requiresReservation?: boolean;
  minRating?: number;
}

export interface Review {
  id: string;
  courtId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: Date;
  userName: string;
  userAvatar?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  favoriteCourts: string[];
  createdAt: Date;
}