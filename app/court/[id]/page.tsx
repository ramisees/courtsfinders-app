'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Court } from '@/types';
import { getCourtById } from '@/lib/supabase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Map } from '@/components/Map';
import { WeatherCard } from '@/components/WeatherCard';
import { DirectionsPanel } from '@/components/DirectionsPanel';
import { StreetViewPanel } from '@/components/StreetViewPanel';
import { AirQualityCard } from '@/components/AirQualityCard';
import { 
  MapPin, 
  Phone, 
  Globe, 
  Clock, 
  DollarSign, 
  Users, 
  Calendar,
  Star,
  Navigation,
  Eye,
  ArrowLeft
} from 'lucide-react';
import Link from 'next/link';

export default function CourtDetailPage() {
  const params = useParams();
  const courtId = params.id as string;
  
  const [court, setCourt] = useState<Court | null>(null);
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [activeTab, setActiveTab] = useState<'info' | 'directions' | 'streetview' | 'conditions'>('info');

  useEffect(() => {
    fetchCourt();
    getUserLocation();
  }, [courtId]);

  const fetchCourt = async () => {
    try {
      const courtData = await getCourtById(courtId);
      setCourt(courtData);
    } catch (error) {
      console.error('Error fetching court:', error);
    } finally {
      setLoading(false);
    }
  };

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting user location:', error);
        }
      );
    }
  };

  const formatHours = (hours: any) => {
    if (!hours) return 'Hours not available';
    
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
    const todayHours = hours[today];
    
    if (todayHours) {
      return `Today: ${todayHours.open} - ${todayHours.close}`;
    }
    
    return 'Hours not available';
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (!court) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">Court Not Found</h1>
          <p className="text-muted-foreground mb-6">The court you're looking for doesn't exist.</p>
          <Link href="/">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Search
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Search
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold mb-2">{court.name}</h1>
            <div className="flex items-center gap-2 text-muted-foreground mb-4">
              <MapPin className="h-4 w-4" />
              <span>{court.address}, {court.city}, {court.state}</span>
            </div>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                {court.rating && (
                  <>
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{court.rating.toFixed(1)}</span>
                    <span className="text-sm text-muted-foreground">({court.reviewCount} reviews)</span>
                  </>
                )}
              </div>
              <div className="flex gap-2">
                {court.type.map((type) => (
                  <Badge key={type} variant="secondary">{type}</Badge>
                ))}
                <Badge variant="outline">{court.surface}</Badge>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-2 border-b">
            {[
              { id: 'info', label: 'Info', icon: Users },
              { id: 'directions', label: 'Directions', icon: Navigation },
              { id: 'streetview', label: 'Street View', icon: Eye },
              { id: 'conditions', label: 'Conditions', icon: Clock },
            ].map(({ id, label, icon: Icon }) => (
              <Button
                key={id}
                variant={activeTab === id ? 'default' : 'ghost'}
                onClick={() => setActiveTab(id as any)}
                className="flex items-center gap-2"
              >
                <Icon className="h-4 w-4" />
                {label}
              </Button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === 'info' && (
              <>
                {/* Description */}
                {court.description && (
                  <Card>
                    <CardHeader>
                      <CardTitle>About this Court</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{court.description}</p>
                    </CardContent>
                  </Card>
                )}

                {/* Details */}
                <Card>
                  <CardHeader>
                    <CardTitle>Court Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{formatHours(court.hours)}</span>
                      </div>
                      
                      {court.phoneNumber && (
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{court.phoneNumber}</span>
                        </div>
                      )}
                      
                      {court.website && (
                        <div className="flex items-center gap-2">
                          <Globe className="h-4 w-4 text-muted-foreground" />
                          <a href={court.website} target="_blank" rel="noopener noreferrer" 
                             className="text-sm text-primary hover:underline">
                            Visit Website
                          </a>
                        </div>
                      )}
                      
                      {court.priceRange && (
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{court.priceRange}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Badge variant={court.isPublic ? 'default' : 'secondary'}>
                        {court.isPublic ? 'Public' : 'Private'}
                      </Badge>
                      <Badge variant={court.requiresReservation ? 'destructive' : 'default'}>
                        {court.requiresReservation ? 'Reservation Required' : 'Walk-in Welcome'}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Amenities */}
                {court.amenities && court.amenities.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Amenities</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {court.amenities.map((amenity, index) => (
                          <Badge key={index} variant="outline">
                            {amenity.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            )}

            {activeTab === 'directions' && userLocation && (
              <DirectionsPanel 
                origin={userLocation}
                destination={{ lat: court.latitude, lng: court.longitude }}
                courtName={court.name}
              />
            )}

            {activeTab === 'streetview' && (
              <StreetViewPanel 
                location={{ lat: court.latitude, lng: court.longitude }}
                courtName={court.name}
              />
            )}

            {activeTab === 'conditions' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <WeatherCard 
                  lat={court.latitude}
                  lng={court.longitude}
                  courtName={court.name}
                />
                <AirQualityCard 
                  location={{ lat: court.latitude, lng: court.longitude }}
                  courtName={court.name}
                />
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Map */}
          <Card>
            <CardHeader>
              <CardTitle>Location</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 rounded-lg overflow-hidden">
                <Map 
                  courts={[court]}
                  center={{ lat: court.latitude, lng: court.longitude }}
                  zoom={15}
                />
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                className="w-full"
                onClick={() => {
                  const url = `https://www.google.com/maps/search/?api=1&query=${court.latitude},${court.longitude}`;
                  window.open(url, '_blank');
                }}
              >
                <MapPin className="h-4 w-4 mr-2" />
                View on Google Maps
              </Button>
              
              {court.phoneNumber && (
                <Button variant="outline" className="w-full">
                  <Phone className="h-4 w-4 mr-2" />
                  Call {court.phoneNumber}
                </Button>
              )}
              
              {court.website && (
                <Button variant="outline" className="w-full" asChild>
                  <a href={court.website} target="_blank" rel="noopener noreferrer">
                    <Globe className="h-4 w-4 mr-2" />
                    Visit Website
                  </a>
                </Button>
              )}
              
              <Button variant="outline" className="w-full">
                <Calendar className="h-4 w-4 mr-2" />
                Book Court
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}