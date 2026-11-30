"use client";
import React, { useState } from "react";

import { colors } from "../../colors";
import { dmSans } from "../../typography";
import {
  TextField,
  Box,
  Button,
  InputAdornment,
  Typography,
} from "@mui/material";
import Image from "next/image";

import search from "../../assets/images/icon-search.svg";
import type {
  DailyForecastDay,
  GeocodedPlace,
  HourlyForecastHour,
  WeatherSummary,
} from "../../types";

type SearchProps = {
  onWeatherFound: (weather: WeatherSummary) => void;
};

type CurrentWeather = {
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

const Search: React.FC<SearchProps> = ({ onWeatherFound }) => {
  const [searchPais, setSearchPais] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getWeatherForPlace = async (
    place: GeocodedPlace,
  ): Promise<CurrentWeather> => {
    const url = new URL("https://api.open-meteo.com/v1/forecast");
    // Keep API values metric; Meteorological converts them for display.
    url.search = new URLSearchParams({
      latitude: String(place.latitude),
      longitude: String(place.longitude),
      current:
        "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,precipitation",
      timezone: "auto",
      daily: "temperature_2m_max,temperature_2m_min,weather_code",
      forecast_days: "7",
      hourly: "temperature_2m,weather_code",
    }).toString();

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("No se pudo obtener el pronóstico del lugar.");
    }

    const data: {
      timezone?: string;
      current?: {
        time?: string;
        temperature_2m?: number;
        apparent_temperature?: number;
        relative_humidity_2m?: number;
        wind_speed_10m?: number;
        precipitation?: number;
      };
      daily?: {
        time?: string[];
        temperature_2m_max?: number[];
        temperature_2m_min?: number[];
        weather_code?: number[];
      };
      hourly?: {
        time?: string[];
        temperature_2m?: number[];
        weather_code?: number[];
      };
    } = await response.json();

    const current = data.current;
    const daily = data.daily;
    const hourly = data.hourly;
    

    if (
      !current ||
      typeof current.time !== "string" ||
      typeof current.temperature_2m !== "number" ||
      typeof current.apparent_temperature !== "number" ||
      typeof current.relative_humidity_2m !== "number" ||
      typeof current.wind_speed_10m !== "number" ||
      typeof current.precipitation !== "number" ||
      !data.timezone ||
      !daily?.time ||
      !daily.temperature_2m_max ||
      !daily.temperature_2m_min ||
      !daily.weather_code ||
      !hourly?.time ||
      !hourly.temperature_2m ||
      !hourly.weather_code
    ) {
      throw new Error("La respuesta no incluye todos los datos del pronóstico.");
    }

    const dailyForecast: DailyForecastDay[] = daily.time.map((date, index) => {
      const max = daily.temperature_2m_max?.[index];
      const min = daily.temperature_2m_min?.[index];
      const weatherCode = daily.weather_code?.[index];

      if (
        typeof max !== "number" ||
        typeof min !== "number" ||
        typeof weatherCode !== "number"
      ) {
        throw new Error("Faltan datos diarios en la respuesta del pronóstico.");
      }

      return { date, max, min, weatherCode };
    });

    const hourlyForecast: HourlyForecastHour[] = hourly.time.map(
      (time, index) => {
        const temperature = hourly.temperature_2m?.[index];
        const weatherCode = hourly.weather_code?.[index];

        if (
          typeof temperature !== "number" ||
          typeof weatherCode !== "number"
        ) {
          throw new Error("Faltan datos horarios en la respuesta del pronóstico.");
        }

        return { time, temperature, weatherCode };
      },
    );

    return {
      temperature: current.temperature_2m,
      feelsLike: current.apparent_temperature,
      humidity: current.relative_humidity_2m,
      windSpeed: current.wind_speed_10m,
      precipitation: current.precipitation,
      currentTime: current.time,
      timezone: data.timezone,
      daily: dailyForecast,
      hourly: hourlyForecast,
    };
  };

  const handleSearchPais = async () => {
    const query = searchPais.trim();

    if (!query) {
      setError("Escribe una ciudad para buscar.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const geocodingUrl = new URL(
        "https://geocoding-api.open-meteo.com/v1/search",
      );
      geocodingUrl.search = new URLSearchParams({
        name: query,
        count: "5",
        language: "es",
        format: "json",
      }).toString();

      const geocodingResponse = await fetch(geocodingUrl);

      if (!geocodingResponse.ok) {
        throw new Error("No se pudo buscar esa ciudad.");
      }

      const geocodingData: { results?: GeocodedPlace[] } =
        await geocodingResponse.json();
      const place = geocodingData.results?.[0];

      if (!place) {
        setError("No se encontraron lugares. Prueba con otra búsqueda.");
        return;
      }

      const conditions = await getWeatherForPlace(place);

      onWeatherFound({
        name: place.name,
        country: place.country ?? "",
        ...conditions,
      });
    } catch (caughtError) {
      console.error("No se pudo buscar el clima:", caughtError);
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Ocurrió un error inesperado al buscar el clima.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "stretch", md: "center" },
          justifyContent: "center",
          mt: { xs: "3rem", md: "4rem" },
          gap: 2,
          width: "calc(100% - 2rem)",
          maxWidth: "656px",
          mx: "auto",
        }}
      >
        <TextField
          variant="standard"
          type="text"
          placeholder="Search for a place..."
          value={searchPais}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setSearchPais(e.target.value)
          }
          sx={{
            flex: { xs: "0 0 auto", md: 1 },
            width: { xs: "100%", md: "auto" },
            minWidth: 0,
            "& .MuiInputBase-root": {
              backgroundColor: colors.neutral600,
              borderRadius: "10px",
              height: "3rem",
              px: "15px",
            },
            "& .MuiInputBase-input": {
              color: colors.neutral200,
              fontFamily: dmSans.style.fontFamily,
              fontSize: "16px",
            },
            "& .MuiInputBase-input::placeholder": {
              color: colors.neutral200,
              opacity: 1,
            },
            border: " 2px solid",
            borderRadius: "10px",
            borderColor: colors.neutral0,
          }}
          slotProps={{
            input: {
              disableUnderline: true,
              startAdornment: (
                <InputAdornment position="start">
                  <Image src={search} alt="" />
                </InputAdornment>
              ),
              sx: {
                backgroundColor: colors.neutral600,
                borderRadius: "10px",
                height: "3rem",
                px: "15px",
                color: colors.neutral0,
                fontFamily: dmSans.style.fontFamily,
                "& input::placeholder": {
                  color: colors.neutral0,
                  opacity: 1,
                },
              },
            },
          }}
        />
        <Button
          variant="contained"
          onClick={handleSearchPais}
          disabled={isLoading}
          sx={{
            backgroundColor: colors.blue500,
            "&:hover": { backgroundColor: colors.blue700 },
            borderRadius: "10px",
            height: "3rem",
            width: { xs: "100%", md: "7rem" },
            flexShrink: 0,
            textTransform: "none",
            fontFamily: dmSans.style.fontFamily,
            fontWeight: "300",
            fontSize: "16px",
          }}
        >
          {isLoading ? "Searching..." : "Search"}
        </Button>
      </Box>
      {error && (
        <Typography role="alert" sx={{ color: colors.neutral0, mt: 1 }}>
          {error}
        </Typography>
      )}
    </div>
  );
};

export default Search;
