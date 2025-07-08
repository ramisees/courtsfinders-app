'use client';

import { useState, useEffect } from 'react';
import { SearchBar } from '@/components/SearchBar';
import { FilterPanel } from '@/components/FilterPanel';
import { CourtCard } from '@/components/CourtCard';
import { Map } from '@/components/Map';
import { Court, SearchFilters } from '@/types';
import { searchCourts, getRecentCourts } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { MapIcon, ListIcon } from 'lucide-react';

export default function Home() {
  const [courts, setCourts] = useState<Court[]>([]);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);

  useEffect(() => {
    loadRecentCourts();
  }, []);

  const loadRecentCourts = async () => {
    setLoading(true);
    try {
      const recentCourts = await getRecentCourts(20);
      setCourts(recentCourts);
    } catch (error) {
      console.error('Error loading courts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string, location?: string) => {
    setLoading(true);
    try {
      const searchFilters: SearchFilters = {
        ...filters,
        query,
      };

      // Parse location if it's coordinates
      if (location && location.includes(',')) {
        const [lat, lng] = location.split(',').map(Number);
        searchFilters.location = { lat, lng, radius: 10 };
      } else if (location) {
        // It's a city/state/zip
        searchFilters.city = location;
      }

      const results = await searchCourts(searchFilters);
      setCourts(results);
    } catch (error) {
      console.error('Error searching courts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFiltersChange = async (newFilters: SearchFilters) => {
    setFilters(newFilters);
    setLoading(true);
    try {
      const results = await searchCourts(newFilters);
      setCourts(results);
    } catch (error) {
      console.error('Error applying filters:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">Find Sports Courts Near You</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Discover tennis, pickleball, basketball, volleyball, and handball courts in your area
        </p>
        <SearchBar onSearch={handleSearch} />
      </div>

      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <FilterPanel filters={filters} onFiltersChange={handleFiltersChange} />
          <p className="text-sm text-muted-foreground">
            {loading ? 'Searching...' : `${courts.length} courts found`}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
          >
            <ListIcon className="h-4 w-4 mr-2" />
            List
          </Button>
          <Button
            variant={viewMode === 'map' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('map')}
          >
            <MapIcon className="h-4 w-4 mr-2" />
            Map
          </Button>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">Loading courts...</p>
            </div>
          ) : courts.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">No courts found. Try adjusting your search or filters.</p>
            </div>
          ) : (
            courts.map((court) => (
              <CourtCard key={court.id} court={court} />
            ))
          )}
        </div>
      ) : (
        <div className="h-[600px] rounded-lg overflow-hidden border">
          <Map
            courts={courts}
            onMarkerClick={(court) => setSelectedCourt(court)}
          />
        </div>
      )}

      {selectedCourt && viewMode === 'map' && (
        <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-10">
          <CourtCard court={selectedCourt} />
        </div>
      )}
    </div>
  );
}