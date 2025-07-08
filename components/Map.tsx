'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { Court } from '@/types';

interface MapProps {
  courts: Court[];
  center?: { lat: number; lng: number };
  zoom?: number;
  onMarkerClick?: (court: Court) => void;
}

export function Map({ courts, center, zoom = 10, onMarkerClick }: MapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);

  useEffect(() => {
    const initMap = async () => {
      const loader = new Loader({
        apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
        version: 'weekly',
      });

      const { Map } = await loader.importLibrary('maps');
      const { Marker } = await loader.importLibrary('marker');

      if (!mapRef.current) return;

      const mapCenter = center || { lat: 39.8283, lng: -98.5795 };
      
      const mapInstance = new Map(mapRef.current, {
        center: mapCenter,
        zoom,
        mapTypeControl: false,
        fullscreenControl: false,
        streetViewControl: false,
      });

      setMap(mapInstance);

      // Clear existing markers
      markersRef.current.forEach(marker => marker.setMap(null));
      markersRef.current = [];

      // Add markers for courts
      courts.forEach(court => {
        const marker = new Marker({
          position: { lat: court.latitude, lng: court.longitude },
          map: mapInstance,
          title: court.name,
        });

        marker.addListener('click', () => {
          if (onMarkerClick) {
            onMarkerClick(court);
          }
        });

        markersRef.current.push(marker);
      });

      // Adjust bounds to fit all markers
      if (courts.length > 0) {
        const bounds = new google.maps.LatLngBounds();
        courts.forEach(court => {
          bounds.extend({ lat: court.latitude, lng: court.longitude });
        });
        mapInstance.fitBounds(bounds, 50);
      }
    };

    initMap();
  }, [courts, center, zoom, onMarkerClick]);

  return (
    <div 
      ref={mapRef} 
      className="w-full h-full min-h-[400px] rounded-lg"
      style={{ minHeight: '400px' }}
    />
  );
}