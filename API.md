# CourtsFinders API Documentation

## Overview

CourtsFinders uses Vercel Edge Functions to provide fast, scalable API endpoints for court search, weather data, and location services.

## Base URL

```
https://your-domain.vercel.app/api
```

## Endpoints

### 1. Court Search

**GET** `/api/search`

Search for sports courts with various filters.

**Query Parameters:**
- `q` (string, optional): Search query for court names
- `type` (array, optional): Court types (`tennis`, `pickleball`, `basketball`, `volleyball`, `handball`)
- `surface` (array, optional): Surface types (`hardcourt`, `clay`, `grass`, `sand`, `indoor`, `outdoor`)
- `lat` (number, optional): Latitude for location-based search
- `lng` (number, optional): Longitude for location-based search
- `radius` (number, optional): Search radius in kilometers (default: 10)
- `city` (string, optional): City name filter
- `state` (string, optional): State filter
- `isPublic` (boolean, optional): Filter by public/private courts
- `requiresReservation` (boolean, optional): Filter by reservation requirement
- `minRating` (number, optional): Minimum rating filter (0-5)

**Example:**
```bash
GET /api/search?q=tennis&lat=40.7128&lng=-74.0060&radius=5&minRating=4
```

**Response:**
```json
{
  "courts": [
    {
      "id": "uuid",
      "name": "Central Park Tennis Center",
      "type": ["tennis"],
      "surface": "hardcourt",
      "address": "830 5th Ave",
      "city": "New York",
      "state": "NY",
      "latitude": 40.7829,
      "longitude": -73.9654,
      "description": "Professional tennis courts...",
      "rating": 4.5,
      "priceRange": "$$$",
      "isPublic": false,
      "requiresReservation": true
    }
  ]
}
```

### 2. Court Details

**GET** `/api/courts/[id]`

Get detailed information about a specific court.

**Path Parameters:**
- `id` (string): Court UUID

**Example:**
```bash
GET /api/courts/123e4567-e89b-12d3-a456-426614174000
```

**Response:**
```json
{
  "court": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "name": "Central Park Tennis Center",
    "type": ["tennis"],
    "surface": "hardcourt",
    "address": "830 5th Ave",
    "city": "New York",
    "state": "NY",
    "zipCode": "10065",
    "latitude": 40.7829,
    "longitude": -73.9654,
    "description": "Professional tennis courts in Manhattan",
    "amenities": ["restrooms", "pro_shop", "lessons"],
    "hours": {
      "monday": {"open": "06:00", "close": "22:00"},
      "tuesday": {"open": "06:00", "close": "22:00"}
    },
    "phoneNumber": "+1-212-360-8131",
    "website": "https://www.centralparktennis.com",
    "rating": 4.5,
    "reviewCount": 127,
    "priceRange": "$$$",
    "isPublic": false,
    "requiresReservation": true,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 3. Weather Information

**GET** `/api/weather`

Get current weather conditions for a specific location.

**Query Parameters:**
- `lat` (number, required): Latitude
- `lng` (number, required): Longitude
- `forecast` (boolean, optional): Get 5-day forecast instead of current weather

**Example:**
```bash
GET /api/weather?lat=40.7128&lng=-74.0060
```

**Response:**
```json
{
  "weather": {
    "temperature": 22,
    "condition": "Clear",
    "humidity": 65,
    "windSpeed": 3.5,
    "description": "clear sky",
    "icon": "01d"
  }
}
```

**Forecast Response:**
```json
{
  "forecast": [
    {
      "temperature": 22,
      "condition": "Clear",
      "humidity": 65,
      "windSpeed": 3.5,
      "description": "clear sky",
      "icon": "01d"
    }
  ]
}
```

### 4. Places Search

**GET** `/api/places`

Search for places using Google Places API or geocode addresses.

**Query Parameters:**
- `q` (string, optional): Search query for places
- `address` (string, optional): Address to geocode

**Example:**
```bash
GET /api/places?q=tennis+courts+near+central+park
```

**Response:**
```json
{
  "places": [
    {
      "place_id": "ChIJGVtI4by3t4kRr51d_Qm_x58",
      "name": "Central Park Tennis Center",
      "formatted_address": "830 5th Ave, New York, NY 10065",
      "geometry": {
        "location": {
          "lat": 40.7829,
          "lng": -73.9654
        }
      },
      "types": ["establishment", "point_of_interest"]
    }
  ]
}
```

**Geocode Response:**
```json
{
  "location": {
    "lat": 40.7829,
    "lng": -73.9654
  }
}
```

## Error Responses

All endpoints return consistent error responses:

```json
{
  "error": "Error message description"
}
```

**Common HTTP Status Codes:**
- `200`: Success
- `400`: Bad Request (missing required parameters)
- `404`: Not Found (court not found)
- `500`: Internal Server Error

## Rate Limiting

All API endpoints are deployed as Vercel Edge Functions and include automatic rate limiting. For production use, consider implementing additional rate limiting based on your needs.

## Authentication

Currently, the API endpoints are publicly accessible. For production deployment, consider implementing authentication for write operations or sensitive data.

## Data Types

### Court Object
```typescript
interface Court {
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
  hours: { [key: string]: { open: string; close: string } };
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
```

### Enums
```typescript
type CourtType = 'tennis' | 'pickleball' | 'basketball' | 'volleyball' | 'handball';
type SurfaceType = 'hardcourt' | 'clay' | 'grass' | 'sand' | 'indoor' | 'outdoor';
```

## SDK Usage

You can use the Supabase client directly in your application:

```typescript
import { searchCourts, getCourtById } from '@/lib/supabase';

// Search courts
const courts = await searchCourts({
  query: 'tennis',
  location: { lat: 40.7128, lng: -74.0060, radius: 5 }
});

// Get court details
const court = await getCourtById('court-uuid');
```

## Environment Variables

Required environment variables for API functionality:

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
GOOGLE_PLACES_API_KEY=your_key_here
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
SUPABASE_SERVICE_ROLE_KEY=your_service_key
WEATHER_API_KEY=your_weather_key
```