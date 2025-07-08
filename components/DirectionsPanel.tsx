'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Navigation, Clock, MapPin, Car, Bike, User, Bus } from 'lucide-react';

interface DirectionsResult {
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
  }[];
}

interface DirectionsPanelProps {
  origin: { lat: number; lng: number };
  destination: { lat: number; lng: number };
  courtName: string;
}

export function DirectionsPanel({ origin, destination, courtName }: DirectionsPanelProps) {
  const [directions, setDirections] = useState<DirectionsResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [travelMode, setTravelMode] = useState<'driving' | 'walking' | 'bicycling' | 'transit'>('driving');
  const [showSteps, setShowSteps] = useState(false);

  useEffect(() => {
    fetchDirections();
  }, [travelMode, origin, destination]);

  const fetchDirections = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `/api/directions?origin_lat=${origin.lat}&origin_lng=${origin.lng}&` +
        `dest_lat=${destination.lat}&dest_lng=${destination.lng}&mode=${travelMode}&advanced=true`
      );
      const data = await response.json();
      setDirections(data.directions);
    } catch (error) {
      console.error('Error fetching directions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTravelModeIcon = (mode: string) => {
    switch (mode) {
      case 'driving': return <Car className="h-4 w-4" />;
      case 'walking': return <User className="h-4 w-4" />;
      case 'bicycling': return <Bike className="h-4 w-4" />;
      case 'transit': return <Bus className="h-4 w-4" />;
      default: return <Car className="h-4 w-4" />;
    }
  };

  const openInGoogleMaps = () => {
    const url = `https://www.google.com/maps/dir/${origin.lat},${origin.lng}/${destination.lat},${destination.lng}`;
    window.open(url, '_blank');
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Navigation className="h-5 w-5" />
            Directions to {courtName}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const route = directions?.routes[0];
  const leg = route?.legs[0];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Navigation className="h-5 w-5" />
          Directions to {courtName}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Travel Mode Selection */}
        <div className="flex gap-2">
          {(['driving', 'walking', 'bicycling', 'transit'] as const).map((mode) => (
            <Button
              key={mode}
              variant={travelMode === mode ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTravelMode(mode)}
              className="flex items-center gap-1"
            >
              {getTravelModeIcon(mode)}
              <span className="sr-only">{mode}</span>
            </Button>
          ))}
        </div>

        {leg && (
          <div className="space-y-3">
            {/* Duration and Distance */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{leg.duration.text}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{leg.distance.text}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button onClick={openInGoogleMaps} className="flex-1">
                <Navigation className="h-4 w-4 mr-2" />
                Open in Google Maps
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowSteps(!showSteps)}
                className="flex-1"
              >
                {showSteps ? 'Hide' : 'Show'} Steps
              </Button>
            </div>

            {/* Turn-by-turn directions */}
            {showSteps && leg.steps && (
              <div className="mt-4 space-y-2">
                <h4 className="font-medium text-sm">Turn-by-turn directions:</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {leg.steps.map((step, index) => (
                    <div key={index} className="flex gap-3 p-2 rounded-lg bg-muted/50">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div 
                          className="text-sm"
                          dangerouslySetInnerHTML={{ __html: step.instructions }}
                        />
                        <div className="text-xs text-muted-foreground mt-1">
                          {step.distance.text} • {step.duration.text}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {!leg && !loading && (
          <div className="text-center text-muted-foreground py-4">
            Unable to get directions. Please try a different travel mode.
          </div>
        )}
      </CardContent>
    </Card>
  );
}