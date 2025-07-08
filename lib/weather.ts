interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
}

export async function getWeatherForLocation(lat: number, lng: number): Promise<WeatherData | null> {
  const apiKey = process.env.WEATHER_API_KEY;
  
  if (!apiKey) {
    console.warn('Weather API key not configured');
    return null;
  }

  try {
    // Using OpenWeatherMap API format
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }

    const data = await response.json();
    
    return {
      temperature: Math.round(data.main.temp),
      condition: data.weather[0].main,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      description: data.weather[0].description,
      icon: data.weather[0].icon
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    return null;
  }
}

export async function getWeatherForecast(lat: number, lng: number): Promise<WeatherData[] | null> {
  const apiKey = process.env.WEATHER_API_KEY;
  
  if (!apiKey) {
    console.warn('Weather API key not configured');
    return null;
  }

  try {
    // Using OpenWeatherMap forecast API
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lng}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Get next 5 forecasts (every 3 hours)
    return data.list.slice(0, 5).map((item: any) => ({
      temperature: Math.round(item.main.temp),
      condition: item.weather[0].main,
      humidity: item.main.humidity,
      windSpeed: item.wind.speed,
      description: item.weather[0].description,
      icon: item.weather[0].icon
    }));
  } catch (error) {
    console.error('Error fetching weather forecast:', error);
    return null;
  }
}

export function isGoodWeatherForSport(weather: WeatherData, sport: string): boolean {
  const { condition, temperature, windSpeed } = weather;
  
  // Bad weather conditions for outdoor sports
  const badConditions = ['Rain', 'Snow', 'Thunderstorm', 'Drizzle'];
  if (badConditions.includes(condition)) {
    return false;
  }
  
  // Temperature considerations
  if (temperature < 5 || temperature > 35) {
    return false;
  }
  
  // Wind considerations for racquet sports
  if (['tennis', 'pickleball'].includes(sport) && windSpeed > 10) {
    return false;
  }
  
  return true;
}

export function getWeatherIcon(iconCode: string): string {
  return `https://openweathermap.org/img/w/${iconCode}.png`;
}