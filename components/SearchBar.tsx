'use client';

import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchBarProps {
  onSearch: (query: string, location?: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, location);
  };

  const handleLocationSearch = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          onSearch(query, `${latitude},${longitude}`);
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  const handleLocationChange = async (locationInput: string) => {
    setLocation(locationInput);
    
    // If user typed something, try to geocode it
    if (locationInput.length > 3) {
      try {
        const response = await fetch(`/api/places?address=${encodeURIComponent(locationInput)}`);
        const data = await response.json();
        
        if (data.location) {
          // Auto-search with the geocoded location
          onSearch(query, `${data.location.lat},${data.location.lng}`);
        }
      } catch (error) {
        console.error('Error geocoding location:', error);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            type="text"
            placeholder="Search for courts, sports, or facilities..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="relative flex-1 sm:max-w-xs">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            type="text"
            placeholder="City, state, or zip code"
            value={location}
            onChange={(e) => handleLocationChange(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button type="submit">Search</Button>
          <Button
            type="button"
            variant="outline"
            onClick={handleLocationSearch}
            className="flex items-center gap-2"
          >
            <MapPin className="h-4 w-4" />
            <span className="hidden sm:inline">Use My Location</span>
            <span className="sm:hidden">Near Me</span>
          </Button>
        </div>
      </div>
    </form>
  );
}