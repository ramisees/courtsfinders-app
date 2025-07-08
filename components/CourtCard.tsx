'use client';

import { Court } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Phone, Globe, Star, Cloud } from 'lucide-react';
import { formatPriceRange } from '@/lib/utils';
import { WeatherCard } from '@/components/WeatherCard';
import Link from 'next/link';

interface CourtCardProps {
  court: Court;
  distance?: number;
  showWeather?: boolean;
}

export function CourtCard({ court, distance, showWeather = false }: CourtCardProps) {
  return (
    <Link href={`/court/${court.id}`}>
      <Card className="hover:shadow-lg transition-shadow cursor-pointer">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl">{court.name}</CardTitle>
            <CardDescription className="flex items-center gap-1 mt-1">
              <MapPin className="h-4 w-4" />
              {court.city}, {court.state}
            </CardDescription>
          </div>
          {court.rating && (
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{court.rating.toFixed(1)}</span>
              <span className="text-xs text-muted-foreground">({court.reviewCount})</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            {court.type.map((type) => (
              <span
                key={type}
                className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
              >
                {type}
              </span>
            ))}
            <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium">
              {court.surface}
            </span>
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-2">
            {court.description || `${court.type.join(', ')} courts with ${court.surface} surface`}
          </p>
          
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              {court.phoneNumber && (
                <div className="flex items-center gap-1">
                  <Phone className="h-3 w-3" />
                  <span className="sr-only">Phone</span>
                </div>
              )}
              {court.website && (
                <div className="flex items-center gap-1">
                  <Globe className="h-3 w-3" />
                  <span className="sr-only">Website</span>
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium">{formatPriceRange(court.priceRange)}</span>
              {distance && (
                <span className="text-muted-foreground">
                  • {distance < 1 ? `${Math.round(distance * 1000)}m` : `${distance.toFixed(1)}km`}
                </span>
              )}
            </div>
          </div>
        </div>
        
        {showWeather && (
          <div className="mt-4">
            <WeatherCard 
              lat={court.latitude} 
              lng={court.longitude} 
              courtName={court.name}
            />
          </div>
        )}
      </CardContent>
    </Card>
    </Link>
  );
}