export interface DailyForecast {
  date: string;
  tempHigh: number;
  tempLow: number;
  condition: string;
  chanceOfRain?: string;
}

export interface WeatherData {
  cityName: string;
  currentTemp: number;
  humidity: number;
  windSpeed: string;
  condition: string;
  description: string;
  forecast: DailyForecast[];
  sources?: { uri: string; title: string }[];
}

export interface SearchHistoryItem {
  id: string;
  query: string;
  timestamp: number;
}