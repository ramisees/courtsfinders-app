'use client';

import { useState } from 'react';
import { CourtType, SurfaceType, SearchFilters } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Filter, X } from 'lucide-react';

interface FilterPanelProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
}

const courtTypes: { value: CourtType; label: string }[] = [
  { value: 'tennis', label: 'Tennis' },
  { value: 'pickleball', label: 'Pickleball' },
  { value: 'basketball', label: 'Basketball' },
  { value: 'volleyball', label: 'Volleyball' },
  { value: 'handball', label: 'Handball' },
];

const surfaceTypes: { value: SurfaceType; label: string }[] = [
  { value: 'hardcourt', label: 'Hard Court' },
  { value: 'clay', label: 'Clay' },
  { value: 'grass', label: 'Grass' },
  { value: 'sand', label: 'Sand' },
  { value: 'indoor', label: 'Indoor' },
  { value: 'outdoor', label: 'Outdoor' },
];

export function FilterPanel({ filters, onFiltersChange }: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState<SearchFilters>(filters);

  const handleTypeChange = (type: CourtType, checked: boolean) => {
    const currentTypes = localFilters.type || [];
    const newTypes = checked
      ? [...currentTypes, type]
      : currentTypes.filter(t => t !== type);
    
    setLocalFilters({ ...localFilters, type: newTypes });
  };

  const handleSurfaceChange = (surface: SurfaceType, checked: boolean) => {
    const currentSurfaces = localFilters.surface || [];
    const newSurfaces = checked
      ? [...currentSurfaces, surface]
      : currentSurfaces.filter(s => s !== surface);
    
    setLocalFilters({ ...localFilters, surface: newSurfaces });
  };

  const handleRatingChange = (value: number[]) => {
    setLocalFilters({ ...localFilters, minRating: value[0] });
  };

  const applyFilters = () => {
    onFiltersChange(localFilters);
    setIsOpen(false);
  };

  const resetFilters = () => {
    const emptyFilters: SearchFilters = {};
    setLocalFilters(emptyFilters);
    onFiltersChange(emptyFilters);
  };

  const activeFilterCount = 
    (localFilters.type?.length || 0) + 
    (localFilters.surface?.length || 0) + 
    (localFilters.minRating ? 1 : 0) +
    (localFilters.isPublic !== undefined ? 1 : 0) +
    (localFilters.requiresReservation !== undefined ? 1 : 0);

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="relative"
      >
        <Filter className="h-4 w-4 mr-2" />
        Filters
        {activeFilterCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {activeFilterCount}
          </span>
        )}
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
          <div className="fixed right-0 top-0 h-full w-full max-w-sm bg-background border-l shadow-lg overflow-y-auto">
            <div className="sticky top-0 bg-background border-b p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Filters</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="p-4 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Court Type</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {courtTypes.map(({ value, label }) => (
                    <div key={value} className="flex items-center space-x-2">
                      <Checkbox
                        id={value}
                        checked={localFilters.type?.includes(value) || false}
                        onCheckedChange={(checked) => handleTypeChange(value, checked as boolean)}
                      />
                      <Label htmlFor={value} className="cursor-pointer">
                        {label}
                      </Label>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Surface Type</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {surfaceTypes.map(({ value, label }) => (
                    <div key={value} className="flex items-center space-x-2">
                      <Checkbox
                        id={value}
                        checked={localFilters.surface?.includes(value) || false}
                        onCheckedChange={(checked) => handleSurfaceChange(value, checked as boolean)}
                      />
                      <Label htmlFor={value} className="cursor-pointer">
                        {label}
                      </Label>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Minimum Rating</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Slider
                      value={[localFilters.minRating || 0]}
                      onValueChange={handleRatingChange}
                      min={0}
                      max={5}
                      step={0.5}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Any</span>
                      <span>{localFilters.minRating || 0} stars</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Access Type</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="public"
                      checked={localFilters.isPublic === true}
                      onCheckedChange={(checked) => 
                        setLocalFilters({ ...localFilters, isPublic: checked ? true : undefined })
                      }
                    />
                    <Label htmlFor="public" className="cursor-pointer">
                      Public Courts Only
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="reservation"
                      checked={localFilters.requiresReservation === false}
                      onCheckedChange={(checked) => 
                        setLocalFilters({ ...localFilters, requiresReservation: checked ? false : undefined })
                      }
                    />
                    <Label htmlFor="reservation" className="cursor-pointer">
                      No Reservation Required
                    </Label>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="sticky bottom-0 bg-background border-t p-4 space-y-2">
              <Button onClick={applyFilters} className="w-full">
                Apply Filters
              </Button>
              <Button onClick={resetFilters} variant="outline" className="w-full">
                Reset All
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}