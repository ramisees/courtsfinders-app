'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wind, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

interface AirQualityData {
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

interface AirQualityCardProps {
  location: { lat: number; lng: number };
  courtName: string;
}

export function AirQualityCard({ location, courtName }: AirQualityCardProps) {
  const [airQuality, setAirQuality] = useState<AirQualityData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAirQuality();
  }, [location]);

  const fetchAirQuality = async () => {
    try {
      const response = await fetch(`/api/air-quality?lat=${location.lat}&lng=${location.lng}`);
      const data = await response.json();
      setAirQuality(data.airQuality);
    } catch (error) {
      console.error('Error fetching air quality:', error);
    } finally {
      setLoading(false);
    }
  };

  const getAQIStatus = (aqi: number) => {
    if (aqi <= 50) return { status: 'Good', color: 'text-green-600', icon: CheckCircle };
    if (aqi <= 100) return { status: 'Moderate', color: 'text-yellow-600', icon: AlertTriangle };
    if (aqi <= 150) return { status: 'Unhealthy for Sensitive Groups', color: 'text-orange-600', icon: AlertTriangle };
    if (aqi <= 200) return { status: 'Unhealthy', color: 'text-red-600', icon: XCircle };
    if (aqi <= 300) return { status: 'Very Unhealthy', color: 'text-purple-600', icon: XCircle };
    return { status: 'Hazardous', color: 'text-red-800', icon: XCircle };
  };

  const getActivityRecommendation = (aqi: number) => {
    if (aqi <= 50) return 'Excellent conditions for outdoor sports!';
    if (aqi <= 100) return 'Good conditions for outdoor activities.';
    if (aqi <= 150) return 'Sensitive individuals should consider indoor activities.';
    if (aqi <= 200) return 'Consider indoor activities or shorter outdoor sessions.';
    if (aqi <= 300) return 'Avoid outdoor activities.';
    return 'Outdoor activities not recommended.';
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wind className="h-5 w-5" />
            Air Quality at {courtName}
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

  if (!airQuality || !airQuality.indexes.length) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wind className="h-5 w-5" />
            Air Quality
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Air quality data unavailable</p>
        </CardContent>
      </Card>
    );
  }

  const primaryIndex = airQuality.indexes[0];
  const status = getAQIStatus(primaryIndex.aqi);
  const StatusIcon = status.icon;
  const rgbColor = `rgb(${primaryIndex.color.red}, ${primaryIndex.color.green}, ${primaryIndex.color.blue})`;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wind className="h-5 w-5" />
          Air Quality
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* AQI Display */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <StatusIcon className={`h-5 w-5 ${status.color}`} />
            <span className="text-2xl font-bold">{primaryIndex.aqi}</span>
          </div>
          <div className="text-right">
            <div className={`text-sm font-medium ${status.color}`}>
              {status.status}
            </div>
            <div className="text-xs text-muted-foreground">
              {primaryIndex.category}
            </div>
          </div>
        </div>

        {/* AQI Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="h-2 rounded-full"
            style={{ 
              width: `${Math.min(primaryIndex.aqi / 3, 100)}%`,
              backgroundColor: rgbColor
            }}
          />
        </div>

        {/* Dominant Pollutant */}
        <div className="text-sm">
          <span className="text-muted-foreground">Dominant pollutant: </span>
          <span className="font-medium">{primaryIndex.dominantPollutant}</span>
        </div>

        {/* Activity Recommendation */}
        <div className={`text-sm p-3 rounded-lg bg-muted/50 ${status.color}`}>
          <div className="font-medium mb-1">Outdoor Activity Recommendation:</div>
          <div>{getActivityRecommendation(primaryIndex.aqi)}</div>
        </div>

        {/* Health Recommendations */}
        {airQuality.healthRecommendations && (
          <div className="space-y-2">
            <div className="text-sm font-medium">Health Recommendations:</div>
            <div className="space-y-1 text-xs">
              <div>
                <span className="font-medium">Athletes: </span>
                {airQuality.healthRecommendations.athletes}
              </div>
              <div>
                <span className="font-medium">General: </span>
                {airQuality.healthRecommendations.generalPopulation}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}