'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cloud, Sun, CloudRain, Snowflake, Zap, Wind, Droplets } from 'lucide-react';

interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
}

interface WeatherCardProps {
  lat: number;
  lng: number;
  courtName: string;
}

export function WeatherCard({ lat, lng, courtName }: WeatherCardProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWeather();
  }, [lat, lng]);

  const fetchWeather = async () => {
    try {
      const response = await fetch(`/api/weather?lat=${lat}&lng=${lng}`);
      const data = await response.json();
      setWeather(data.weather);
    } catch (error) {
      console.error('Error fetching weather:', error);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'clear':
        return <Sun className="h-6 w-6 text-yellow-500" />;
      case 'clouds':
        return <Cloud className="h-6 w-6 text-gray-500" />;
      case 'rain':
      case 'drizzle':
        return <CloudRain className="h-6 w-6 text-blue-500" />;
      case 'snow':
        return <Snowflake className="h-6 w-6 text-blue-200" />;
      case 'thunderstorm':
        return <Zap className="h-6 w-6 text-purple-500" />;
      default:
        return <Sun className="h-6 w-6 text-yellow-500" />;
    }
  };

  const getWeatherCondition = (weather: WeatherData) => {
    const { condition, temperature, windSpeed } = weather;
    
    if (['Rain', 'Snow', 'Thunderstorm', 'Drizzle'].includes(condition)) {
      return { status: 'poor', color: 'text-red-600', message: 'Not ideal for outdoor play' };
    }
    
    if (temperature < 5 || temperature > 35) {
      return { status: 'fair', color: 'text-yellow-600', message: 'Extreme temperature' };
    }
    
    if (windSpeed > 10) {
      return { status: 'fair', color: 'text-yellow-600', message: 'Windy conditions' };
    }
    
    return { status: 'good', color: 'text-green-600', message: 'Great weather for sports!' };
  };

  if (loading) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-sm">Weather at {courtName}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!weather) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-sm">Weather Information</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Weather data unavailable</p>
        </CardContent>
      </Card>
    );
  }

  const condition = getWeatherCondition(weather);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-sm flex items-center gap-2">
          {getWeatherIcon(weather.condition)}
          Current Weather
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold">{weather.temperature}°C</span>
          <span className="text-sm text-muted-foreground capitalize">
            {weather.description}
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-1">
            <Droplets className="h-4 w-4 text-blue-500" />
            <span>{weather.humidity}% humidity</span>
          </div>
          <div className="flex items-center gap-1">
            <Wind className="h-4 w-4 text-gray-500" />
            <span>{weather.windSpeed} m/s wind</span>
          </div>
        </div>
        
        <div className={`text-sm font-medium ${condition.color}`}>
          {condition.message}
        </div>
      </CardContent>
    </Card>
  );
}