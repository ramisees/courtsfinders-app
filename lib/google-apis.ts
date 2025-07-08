// Enhanced Google APIs integration for CourtsFinders
const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_PLACES_API_KEY;

// Directions API - Get navigation directions to courts
export interface DirectionsResult {
  routes: {
    legs: {
      duration: { text: string; value: number };
      distance: { text: string; value: number };
      steps: Array<{
        instructions: string;
        duration: { text: string };
        distance: { text: string };
      }>;
    }[];
    overview_polyline: { points: string };
  }[];
}

export async function getDirections(
  origin: { lat: number; lng: number },
  destination: { lat: number; lng: number },
  travelMode: 'driving' | 'walking' | 'bicycling' | 'transit' = 'driving'
): Promise<DirectionsResult | null> {
  if (!API_KEY) return null;

  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/directions/json?` +
      `origin=${origin.lat},${origin.lng}&` +
      `destination=${destination.lat},${destination.lng}&` +
      `mode=${travelMode}&` +
      `key=${API_KEY}`
    );

    const data = await response.json();
    return data.status === 'OK' ? data : null;
  } catch (error) {
    console.error('Directions API error:', error);
    return null;
  }
}

// Distance Matrix API - Calculate travel times to multiple courts
export interface DistanceMatrixResult {
  rows: {
    elements: {
      distance: { text: string; value: number };
      duration: { text: string; value: number };
      status: string;
    }[];
  }[];
}

export async function getDistanceMatrix(
  origins: { lat: number; lng: number }[],
  destinations: { lat: number; lng: number }[],
  travelMode: 'driving' | 'walking' | 'bicycling' | 'transit' = 'driving'
): Promise<DistanceMatrixResult | null> {
  if (!API_KEY) return null;

  try {
    const originsStr = origins.map(o => `${o.lat},${o.lng}`).join('|');
    const destinationsStr = destinations.map(d => `${d.lat},${d.lng}`).join('|');

    const response = await fetch(
      `https://maps.googleapis.com/maps/api/distancematrix/json?` +
      `origins=${originsStr}&` +
      `destinations=${destinationsStr}&` +
      `mode=${travelMode}&` +
      `key=${API_KEY}`
    );

    const data = await response.json();
    return data.status === 'OK' ? data : null;
  } catch (error) {
    console.error('Distance Matrix API error:', error);
    return null;
  }
}

// Address Validation API - Validate court addresses
export interface AddressValidationResult {
  result: {
    verdict: {
      inputGranularity: string;
      validationGranularity: string;
      geocodeGranularity: string;
    };
    address: {
      formattedAddress: string;
      postalAddress: {
        addressLines: string[];
        locality: string;
        administrativeArea: string;
        postalCode: string;
        countryCode: string;
      };
    };
    geocode: {
      location: { latitude: number; longitude: number };
      placeId: string;
    };
  };
}

export async function validateAddress(address: string): Promise<AddressValidationResult | null> {
  if (!API_KEY) return null;

  try {
    const response = await fetch(
      `https://addressvalidation.googleapis.com/v1:validateAddress?key=${API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          address: { addressLines: [address] }
        })
      }
    );

    const data = await response.json();
    return data.result ? data : null;
  } catch (error) {
    console.error('Address Validation API error:', error);
    return null;
  }
}

// Air Quality API - Get air quality for outdoor courts
export interface AirQualityResult {
  indexes: {
    aqi: number;
    aqiDisplay: string;
    color: { red: number; green: number; blue: number };
    category: string;
    dominantPollutant: string;
  }[];
  healthRecommendations: {
    generalPopulation: string;
    elderly: string;
    lungDiseasePopulation: string;
    heartDiseasePopulation: string;
    athletes: string;
    pregnantWomen: string;
    children: string;
  };
}

export async function getAirQuality(
  location: { lat: number; lng: number }
): Promise<AirQualityResult | null> {
  if (!API_KEY) return null;

  try {
    const response = await fetch(
      `https://airquality.googleapis.com/v1/currentConditions:lookup?key=${API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: {
            latitude: location.lat,
            longitude: location.lng
          }
        })
      }
    );

    const data = await response.json();
    return data.indexes ? data : null;
  } catch (error) {
    console.error('Air Quality API error:', error);
    return null;
  }
}

// Solar API - Get solar information for outdoor courts
export interface SolarResult {
  solarPotential: {
    maxSunshineHoursPerYear: number;
    carbonOffsetFactorKgPerMwh: number;
    wholeRoofStats: {
      areaMeters2: number;
      sunshineQuantiles: number[];
      groundAreaMeters2: number;
    };
  };
  imageryDate: { year: number; month: number; day: number };
  imageryProcessedDate: { year: number; month: number; day: number };
}

export async function getSolarInfo(
  location: { lat: number; lng: number }
): Promise<SolarResult | null> {
  if (!API_KEY) return null;

  try {
    const response = await fetch(
      `https://solar.googleapis.com/v1/buildingInsights:findClosest?` +
      `location.latitude=${location.lat}&` +
      `location.longitude=${location.lng}&` +
      `key=${API_KEY}`
    );

    const data = await response.json();
    return data.solarPotential ? data : null;
  } catch (error) {
    console.error('Solar API error:', error);
    return null;
  }
}

// Street View Static API - Get street view images
export function getStreetViewUrl(
  location: { lat: number; lng: number },
  options: {
    size?: string;
    heading?: number;
    pitch?: number;
    fov?: number;
  } = {}
): string {
  if (!API_KEY) return '';

  const {
    size = '600x400',
    heading = 0,
    pitch = 0,
    fov = 90
  } = options;

  return `https://maps.googleapis.com/maps/api/streetview?` +
    `size=${size}&` +
    `location=${location.lat},${location.lng}&` +
    `heading=${heading}&` +
    `pitch=${pitch}&` +
    `fov=${fov}&` +
    `key=${API_KEY}`;
}

// Time Zone API - Get time zone for court hours
export interface TimeZoneResult {
  dstOffset: number;
  rawOffset: number;
  status: string;
  timeZoneId: string;
  timeZoneName: string;
}

export async function getTimeZone(
  location: { lat: number; lng: number },
  timestamp: number = Math.floor(Date.now() / 1000)
): Promise<TimeZoneResult | null> {
  if (!API_KEY) return null;

  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/timezone/json?` +
      `location=${location.lat},${location.lng}&` +
      `timestamp=${timestamp}&` +
      `key=${API_KEY}`
    );

    const data = await response.json();
    return data.status === 'OK' ? data : null;
  } catch (error) {
    console.error('Time Zone API error:', error);
    return null;
  }
}

// Elevation API - Get elevation data for courts
export interface ElevationResult {
  results: {
    elevation: number;
    location: { lat: number; lng: number };
    resolution: number;
  }[];
}

export async function getElevation(
  locations: { lat: number; lng: number }[]
): Promise<ElevationResult | null> {
  if (!API_KEY) return null;

  try {
    const locationsStr = locations.map(l => `${l.lat},${l.lng}`).join('|');
    
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/elevation/json?` +
      `locations=${locationsStr}&` +
      `key=${API_KEY}`
    );

    const data = await response.json();
    return data.status === 'OK' ? data : null;
  } catch (error) {
    console.error('Elevation API error:', error);
    return null;
  }
}

// Routes API - Advanced routing with real-time traffic
export interface RoutesResult {
  routes: {
    duration: string;
    distanceMeters: number;
    polyline: { encodedPolyline: string };
    legs: {
      startLocation: { latLng: { latitude: number; longitude: number } };
      endLocation: { latLng: { latitude: number; longitude: number } };
    }[];
  }[];
}

export async function getOptimizedRoute(
  origin: { lat: number; lng: number },
  destination: { lat: number; lng: number },
  travelMode: 'DRIVE' | 'WALK' | 'BICYCLE' | 'TRANSIT' = 'DRIVE'
): Promise<RoutesResult | null> {
  if (!API_KEY) return null;

  try {
    const response = await fetch(
      `https://routes.googleapis.com/directions/v2:computeRoutes`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': API_KEY,
          'X-Goog-FieldMask': 'routes.duration,routes.distanceMeters,routes.polyline,routes.legs'
        },
        body: JSON.stringify({
          origin: { location: { latLng: { latitude: origin.lat, longitude: origin.lng } } },
          destination: { location: { latLng: { latitude: destination.lat, longitude: destination.lng } } },
          travelMode,
          routingPreference: 'TRAFFIC_AWARE'
        })
      }
    );

    const data = await response.json();
    return data.routes ? data : null;
  } catch (error) {
    console.error('Routes API error:', error);
    return null;
  }
}