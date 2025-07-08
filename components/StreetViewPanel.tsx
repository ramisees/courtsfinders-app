'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, RotateCw, ZoomIn, ZoomOut } from 'lucide-react';
import { getStreetViewUrl } from '@/lib/google-apis';

interface StreetViewPanelProps {
  location: { lat: number; lng: number };
  courtName: string;
}

export function StreetViewPanel({ location, courtName }: StreetViewPanelProps) {
  const [heading, setHeading] = useState(0);
  const [pitch, setPitch] = useState(0);
  const [fov, setFov] = useState(90);
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    updateStreetView();
  }, [location, heading, pitch, fov]);

  const updateStreetView = () => {
    setLoading(true);
    const url = getStreetViewUrl(location, {
      size: '600x400',
      heading,
      pitch,
      fov
    });
    setImageUrl(url);
    setLoading(false);
  };

  const rotateView = (degrees: number) => {
    setHeading((prev) => (prev + degrees) % 360);
  };

  const adjustPitch = (adjustment: number) => {
    setPitch((prev) => Math.max(-90, Math.min(90, prev + adjustment)));
  };

  const adjustZoom = (adjustment: number) => {
    setFov((prev) => Math.max(10, Math.min(120, prev + adjustment)));
  };

  const openInGoogleMaps = () => {
    const url = `https://www.google.com/maps/@${location.lat},${location.lng},3a,75y,${heading}h,${pitch}t`;
    window.open(url, '_blank');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Eye className="h-5 w-5" />
          Street View - {courtName}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Street View Image */}
        <div className="relative">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-muted rounded-lg">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          )}
          <img
            src={imageUrl}
            alt={`Street view of ${courtName}`}
            className="w-full h-64 object-cover rounded-lg"
            onLoad={() => setLoading(false)}
            onError={() => setLoading(false)}
          />
        </div>

        {/* Controls */}
        <div className="space-y-3">
          {/* Rotation Controls */}
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => rotateView(-45)}
            >
              <RotateCw className="h-4 w-4 rotate-180" />
            </Button>
            <span className="text-sm text-muted-foreground px-2">
              Rotate View
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => rotateView(45)}
            >
              <RotateCw className="h-4 w-4" />
            </Button>
          </div>

          {/* Pitch Controls */}
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => adjustPitch(-10)}
            >
              ↓
            </Button>
            <span className="text-sm text-muted-foreground px-2">
              Tilt: {pitch}°
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => adjustPitch(10)}
            >
              ↑
            </Button>
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => adjustZoom(-10)}
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-sm text-muted-foreground px-2">
              FOV: {fov}°
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => adjustZoom(10)}
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
          </div>

          {/* Open in Google Maps */}
          <Button onClick={openInGoogleMaps} className="w-full">
            <Eye className="h-4 w-4 mr-2" />
            Open in Google Street View
          </Button>
        </div>

        {/* Current Settings */}
        <div className="text-xs text-muted-foreground text-center">
          Heading: {heading}° | Pitch: {pitch}° | FOV: {fov}°
        </div>
      </CardContent>
    </Card>
  );
}