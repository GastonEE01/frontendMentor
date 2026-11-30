export type GeocodedPlace = {
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
};

export type DailyForecastDay = {
  date: string;
  max: number;
  min: number;
  weatherCode: number;
};

export type HourlyForecastHour = {
  time: string;
  temperature: number;
  weatherCode: number;
};

export type WeatherUnits = {
  temperature: "celsius" | "fahrenheit";
  windSpeed: "kmh" | "mph";
  precipitation: "mm" | "inch";
};

export type WeatherSummary = {
  name: string;
  country: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  currentTime: string;
  timezone: string;
  daily: DailyForecastDay[];
  hourly: HourlyForecastHour[];
};