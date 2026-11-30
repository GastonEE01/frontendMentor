"use client";
import React, { useState } from "react";
import { colors } from "../../colors";
import { bricolage, dmSans } from "../../typography";
import rain from "../../assets/images/icon-rain.webp";
import sunny from "../../assets/images/icon-sunny.webp";
import storm from "../../assets/images/icon-storm.webp";
import snow from "../../assets/images/icon-snow.webp";
import fog from "../../assets/images/icon-fog.webp";
import drizzle from "../../assets/images/icon-drizzle.webp";
import overcast from "../../assets/images/icon-overcast.webp";
import partlyCloudy from "../../assets/images/icon-partly-cloudy.webp";
import "../../global.css";

import { TextField, Box, Typography, MenuItem } from "@mui/material";
import Image from "next/image";
import bodyDesktop from "../../assets/images/bg-today-large.svg";
import bodyMobile from "../../assets/images/bg-today-small.svg";
import type { WeatherSummary, WeatherUnits } from "../../types";

type MeteorologicalProps = {
  weather: WeatherSummary | null;
  units: WeatherUnits;
};

// API values stay metric; convert only for display so changing the menu is immediate.
const formatTemperature = (
  celsius: number,
  unit: WeatherUnits["temperature"],
) => {
  const value = unit === "fahrenheit" ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value)}°${unit === "fahrenheit" ? "F" : "C"}`;
};

const formatWindSpeed = (kilometersPerHour: number, unit: WeatherUnits["windSpeed"]) => {
  const value = unit === "mph" ? kilometersPerHour * 0.621371 : kilometersPerHour;
  return `${Math.round(value)} ${unit === "mph" ? "mph" : "km/h"}`;
};

const formatPrecipitation = (
  millimeters: number,
  unit: WeatherUnits["precipitation"],
) => {
  const value = unit === "inch" ? millimeters / 25.4 : millimeters;
  return `${value.toFixed(unit === "inch" ? 2 : 1)} ${unit === "inch" ? "in" : "mm"}`;
};

const getWeatherIcon = (code: number) => {
  if ([95, 96, 99].includes(code)) return storm;
  if ([71, 73, 75, 77, 85, 86].includes(code)) return snow;
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return rain;
  if ([51, 53, 55, 56, 57].includes(code)) return drizzle;
  if ([45, 48].includes(code)) return fog;
  if ([1, 2].includes(code)) return partlyCloudy;
  if (code === 3) return overcast;
  return sunny;
};

const formatForecastDay = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

const Meteorological: React.FC<MeteorologicalProps> = ({ weather, units }) => {
  const days =
    weather?.daily.map((forecastDay) => ({
      date: forecastDay.date,
      label: formatForecastDay(forecastDay.date),
    })) ?? [];
  const [day, setDay] = useState("");
  const selectedDate = days.some((dayOption) => dayOption.date === day)
    ? day
    : (days[0]?.date ?? "");
  const hourlyForSelectedDay =
    weather?.hourly.filter((hour) => hour.time.slice(0, 10) === selectedDate) ??
    [];
  const formattedCurrentDate = weather
    ? new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: weather.timezone,
      }).format(new Date(weather.currentTime))
    : "Search for a place to see the date";
  const formatForecastHour = (time: string) => {
    const hour = Number(time.slice(11, 13));
    const minute = time.slice(14, 16);
    const hour12 = hour % 12 || 12;

    return `${hour12}${minute === "00" ? "" : `:${minute}`} ${hour < 12 ? "AM" : "PM"}`;
  };
  return (
    <Box
      sx={{
        mx: { xs: 2, lg: "8rem" },
        mt: { xs: 3, lg: "2.5rem" },
        display: "grid",
        gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 2fr) minmax(0, 1fr)" },
        gap: { xs: 2, lg: 3 },
      }}
    >
      {/* Columna izquierda */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
        <Box
          sx={{
            width: "100%",
            aspectRatio: { xs: "343 / 286", md: "800 / 286" },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr auto" },
            alignItems: "center",
            px: { xs: 2, md: "1.5rem" },
            backgroundImage: {
              xs: `url(${bodyMobile.src})`,
              md: `url(${bodyDesktop.src})`,
            },
            backgroundSize: "100% 100%",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Ciudad, fecha, icono y temperatura */}
          <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
            <Typography
              sx={{
                fontSize: { xs: "24px", lg: "30px" },
                typography: bricolage.style,
                fontWeight: "700",
                color: colors.neutral0,
              }}
            >
              {weather
                ? `${weather.name}${weather.country ? `, ${weather.country}` : ""}`
                : "Search for a place"}
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: "16px", lg: "18px" },
                typography: dmSans.style,
                fontWeight: "600",
                color: colors.neutral700,
              }}
            >
              {formattedCurrentDate}
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: { xs: "center", md: "flex-end" },
              gap: { xs: 1, md: 2 },
            }}
          >
            <Image src={sunny} width={80} height={80} alt="Sunny" />
            <Typography
              sx={{
                fontSize: { xs: "48px", lg: "50px" },
                typography: dmSans.style,
                fontWeight: "500",
                color: colors.neutral0,
                fontStyle: "oblique 10deg",
              }}
            >
              {weather ? formatTemperature(weather.temperature, units.temperature) : "--"}
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              lg: "repeat(4, minmax(0, 1fr))",
            },
            gap: 2,
            minHeight: "100px",
          }}
        >
          {/* Aquí van los 4 contenedores: Feels Like, Humidity, Wind, Precipitation */}
          <Box
            sx={{ backgroundColor: colors.neutral700, borderRadius: "10px" }}
          >
            <Typography
              sx={{
                margin: "1rem",
                typography: bricolage.style,
                fontWeight: "700",
                color: colors.neutral300,
              }}
            >
              Feels Like
            </Typography>
            <Typography
              sx={{
                margin: "1rem",
                typography: dmSans.style,
                fontWeight: "500",
                color: colors.neutral200,
                fontSize: "25px",
              }}
            >
              {weather ? formatTemperature(weather.feelsLike, units.temperature) : "--"}
            </Typography>
          </Box>

          <Box
            sx={{ backgroundColor: colors.neutral700, borderRadius: "10px" }}
          >
            <Typography
              sx={{
                margin: "1rem",
                typography: bricolage.style,
                fontWeight: "700",
                color: colors.neutral300,
              }}
            >
              Humidity
            </Typography>
            <Typography
              sx={{
                margin: "1rem",
                typography: dmSans.style,
                fontWeight: "500",
                color: colors.neutral200,
                fontSize: "25px",
              }}
            >
              {weather ? `${Math.round(weather.humidity)}%` : "--"}
            </Typography>
          </Box>

          <Box
            sx={{ backgroundColor: colors.neutral700, borderRadius: "10px" }}
          >
            <Typography
              sx={{
                margin: "1rem",
                typography: bricolage.style,
                fontWeight: "700",
                color: colors.neutral300,
              }}
            >
              Wind
            </Typography>
            <Typography
              sx={{
                margin: "1rem",
                typography: dmSans.style,
                fontWeight: "500",
                color: colors.neutral200,
                fontSize: "25px",
              }}
            >
              {weather ? formatWindSpeed(weather.windSpeed, units.windSpeed) : "--"}
            </Typography>
          </Box>

          <Box
            sx={{ backgroundColor: colors.neutral700, borderRadius: "10px" }}
          >
            <Typography
              sx={{
                margin: "1rem",
                typography: bricolage.style,
                fontWeight: "700",
                color: colors.neutral300,
              }}
            >
              Precipitation 
            </Typography>
            <Typography
              sx={{
                margin: "1rem",
                typography: dmSans.style,
                fontWeight: "500",
                color: colors.neutral200,
                fontSize: "25px",
              }}
            >
              {weather ? formatPrecipitation(weather.precipitation, units.precipitation) : "--"}
            </Typography>
          </Box>
        </Box>

        <Typography
          sx={{
            mt: "2rem",
            typography: bricolage.style,
            fontWeight: "700",
            fontSize: "18px",
          }}
        >
          Daily forecast
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(3, minmax(0, 1fr))",
              lg: "repeat(7, minmax(0, 1fr))",
            },
            gap: 1,
          }}
        >
          {weather?.daily.map((forecastDay) => (
            <Box
              key={forecastDay.date}
              sx={{
                backgroundColor: colors.neutral700,
                borderRadius: "10px",
                minWidth: 0,
                px: 0.5,
              }}
            >
              <Typography
                sx={{
                  margin: "1rem",
                  typography: bricolage.style,
                  fontWeight: "700",
                  color: colors.neutral300,
                  textAlign: "center",
                }}
              >
                {formatForecastDay(forecastDay.date)}
              </Typography>
              <Image
                src={getWeatherIcon(forecastDay.weatherCode)}
                width={48}
                height={48}
                className="img"
                alt="Weather condition"
              />
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  width: "100%",
                }}
              >
                <Typography
                  sx={{
                    margin: 0,
                    typography: dmSans.style,
                    fontWeight: "500",
                    color: colors.neutral200,
                    fontSize: "16px",
                  }}
                >
                  {formatTemperature(forecastDay.max, units.temperature)}
                </Typography>
                <Typography
                  sx={{
                    margin: 0,
                    typography: dmSans.style,
                    fontWeight: "500",
                    color: colors.neutral200,
                    fontSize: "16px",
                  }}
                >
                  {formatTemperature(forecastDay.min, units.temperature)}
                </Typography>
              </Box>
            </Box>
          ))}
          {!weather && (
            <>
          <Box
            sx={{
              backgroundColor: colors.neutral700,
              borderRadius: "10px",
              minWidth: 0,
              px: 0.5,
            }}
          >
            <Typography
              sx={{
                margin: "1rem",
                typography: bricolage.style,
                fontWeight: "700",
                color: colors.neutral300,
                textAlign: "center",
              }}
            >
              Tue
            </Typography>
            <Image src={rain} width={48} height={48} className="img" alt="imgTime" />
            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
              <Typography
                sx={{
                  margin: 0,
                  typography: dmSans.style,
                  fontWeight: "500",
                  color: colors.neutral200,
                  fontSize: "16px",
                }}
              >
                18°
              </Typography>
              <Typography
                sx={{
                  margin: 0,
                  typography: dmSans.style,
                  fontWeight: "500",
                  color: colors.neutral200,
                  fontSize: "16px",
                }}
              >
                18°
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              backgroundColor: colors.neutral700,
              borderRadius: "10px",
              minWidth: 0,
              px: 0.5,
            }}
          >
            <Typography
              sx={{
                margin: "1rem",
                typography: bricolage.style,
                fontWeight: "700",
                color: colors.neutral300,
                textAlign: "center",
              }}
            >
              Tue
            </Typography>
            <Image src={rain} width={48} height={48} className="img" alt="imgTime" />
            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
              <Typography
                sx={{
                  margin: 0,
                  typography: dmSans.style,
                  fontWeight: "500",
                  color: colors.neutral200,
                  fontSize: "16px",
                }}
              >
                18°
              </Typography>
              <Typography
                sx={{
                  margin: 0,
                  typography: dmSans.style,
                  fontWeight: "500",
                  color: colors.neutral200,
                  fontSize: "16px",
                }}
              >
                18°
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              backgroundColor: colors.neutral700,
              borderRadius: "10px",
              minWidth: 0,
              px: 0.5,
            }}
          >
            <Typography
              sx={{
                margin: "1rem",
                typography: bricolage.style,
                fontWeight: "700",
                color: colors.neutral300,
                textAlign: "center",
              }}
            >
              Tue
            </Typography>
            <Image src={rain} width={48} height={48} className="img" alt="imgTime" />
            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
              <Typography
                sx={{
                  margin: 0,
                  typography: dmSans.style,
                  fontWeight: "500",
                  color: colors.neutral200,
                  fontSize: "16px",
                }}
              >
                18°
              </Typography>
              <Typography
                sx={{
                  margin: 0,
                  typography: dmSans.style,
                  fontWeight: "500",
                  color: colors.neutral200,
                  fontSize: "16px",
                }}
              >
                18°
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              backgroundColor: colors.neutral700,
              borderRadius: "10px",
              minWidth: 0,
              px: 0.5,
            }}
          >
            <Typography
              sx={{
                margin: "1rem",
                typography: bricolage.style,
                fontWeight: "700",
                color: colors.neutral300,
                textAlign: "center",
              }}
            >
              Tue
            </Typography>
            <Image src={rain} width={48} height={48} className="img" alt="imgTime" />
            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
              <Typography
                sx={{
                  margin: 0,
                  typography: dmSans.style,
                  fontWeight: "500",
                  color: colors.neutral200,
                  fontSize: "16px",
                }}
              >
                18°
              </Typography>
              <Typography
                sx={{
                  margin: 0,
                  typography: dmSans.style,
                  fontWeight: "500",
                  color: colors.neutral200,
                  fontSize: "16px",
                }}
              >
                18°
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              backgroundColor: colors.neutral700,
              borderRadius: "10px",
              minWidth: 0,
              px: 0.5,
            }}
          >
            <Typography
              sx={{
                margin: "1rem",
                typography: bricolage.style,
                fontWeight: "700",
                color: colors.neutral300,
                textAlign: "center",
              }}
            >
              Tue
            </Typography>
            <Image src={rain} width={48} height={48} className="img" alt="imgTime" />
            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
              <Typography
                sx={{
                  margin: 0,
                  typography: dmSans.style,
                  fontWeight: "500",
                  color: colors.neutral200,
                  fontSize: "16px",
                }}
              >
                18°
              </Typography>
              <Typography
                sx={{
                  margin: 0,
                  typography: dmSans.style,
                  fontWeight: "500",
                  color: colors.neutral200,
                  fontSize: "16px",
                }}
              >
                18°
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              backgroundColor: colors.neutral700,
              borderRadius: "10px",
              minWidth: 0,
              px: 0.5,
            }}
          >
            <Typography
              sx={{
                margin: "1rem",
                typography: bricolage.style,
                fontWeight: "700",
                color: colors.neutral300,
                textAlign: "center",
              }}
            >
              Tue
            </Typography>
            <Image src={rain} width={48} height={48} className="img" alt="imgTime" />
            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
              <Typography
                sx={{
                  margin: 0,
                  typography: dmSans.style,
                  fontWeight: "500",
                  color: colors.neutral200,
                  fontSize: "16px",
                }}
              >
                18°
              </Typography>
              <Typography
                sx={{
                  margin: 0,
                  typography: dmSans.style,
                  fontWeight: "500",
                  color: colors.neutral200,
                  fontSize: "16px",
                }}
              >
                18°
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              backgroundColor: colors.neutral700,
              borderRadius: "10px",
              minWidth: 0,
              px: 0.5,
            }}
          >
            <Typography
              sx={{
                margin: "1rem",
                typography: bricolage.style,
                fontWeight: "700",
                color: colors.neutral300,
                textAlign: "center",
              }}
            >
              Tue
            </Typography>
            <Image src={rain} width={48} height={48} className="img" alt="imgTime" />
            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
              <Typography
                sx={{
                  margin: 0,
                  typography: dmSans.style,
                  fontWeight: "500",
                  color: colors.neutral200,
                  fontSize: "16px",
                }}
              >
                18°
              </Typography>
              <Typography
                sx={{
                  margin: 0,
                  typography: dmSans.style,
                  fontWeight: "500",
                  color: colors.neutral200,
                  fontSize: "16px",
                }}
              >
                18°
              </Typography>
            </Box>
          </Box>
            </>
          )}
        </Box>
      </Box>

      {/* Columna derecha */}
      <Box sx={{ backgroundColor: colors.neutral800, borderRadius: "10px", minWidth: 0 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
            px: "1.5rem",
            pt: "1.5rem",
          }}
        >
          <Typography
            sx={{
              typography: bricolage.style,
              fontWeight: "700",
              fontSize: "18px",
              whiteSpace: "nowrap",
            }}
          >
            Hourly forecast
          </Typography>

          <TextField
            select
            size="small"
            value={selectedDate}
            onChange={(event) => setDay(event.target.value)}
            sx={{
              minWidth: "120px",
              flexShrink: 0,
              "& .MuiOutlinedInput-root": {
                backgroundColor: colors.neutral700,
                borderRadius: "8px",
                color: colors.neutral0,
              },
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
              "& .MuiSelect-select": {
                color: colors.neutral0,
                py: 1,
              },
              "& .MuiSelect-icon": {
                color: colors.neutral0,
              },
            }}
            slotProps={{
              select: {
                displayEmpty: true,
                renderValue: (selected) =>
                  days.find((dayOption) => dayOption.date === String(selected))
                    ?.label ?? "-",
                MenuProps: {
                  slotProps: {
                    paper: {
                      sx: { backgroundColor: colors.neutral700 },
                    },
                  },
                },
              },
            }}
          >
            {days.map((dayOption) => (
              <MenuItem
                key={dayOption.date}
                value={dayOption.date}
                sx={{
                  color: colors.neutral0,
                  "&:hover": { backgroundColor: colors.neutral600 },
                }}
              >
                {dayOption.label}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        {weather ? (
          <Box sx={{ maxHeight: { xs: "560px", lg: "700px" }, overflowY: "auto" }}>
            {hourlyForSelectedDay.map((hour) => (
              <Box
                key={hour.time}
                sx={{
                  mt: "0.75rem",
                  ml: "1.5rem",
                  mr: "1.5rem",
                  height: "64px",
                  borderRadius: "10px",
                  backgroundColor: colors.neutral700,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Image
                  src={getWeatherIcon(hour.weatherCode)}
                  width={40}
                  height={40}
                  alt="Weather condition"
                />
                <Box
                  sx={{
                    justifyContent: "space-between",
                    display: "flex",
                    width: "100%",
                    alignItems: "center",
                  }}
                >
                  <Typography sx={{ px: "0px" }}>
                    {formatForecastHour(hour.time)}
                  </Typography>
                  <Typography sx={{ px: "20px" }}>
                    {formatTemperature(hour.temperature, units.temperature)}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        ) : (
          <>
        <Box
          sx={{
            mt: "0.75rem",
            ml: "1.5rem",
            mr: "1.5rem",
            height: "64px",
            borderRadius: "10px",
            backgroundColor: colors.neutral700,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Image src={storm} width={40} alt="imgTime" />
          <Box
            sx={{
              justifyContent: "space-between",
              display: "flex",
              width: "100%",
              alignItems: "center",
            }}
          >
            <Typography sx={{ px: "0px" }}>7 PM</Typography>
            <Typography sx={{ px: "20px" }}>18°</Typography>
          </Box>
        </Box>

        <Box
          sx={{
            mt: "0.75rem",
            ml: "1.5rem",
            mr: "1.5rem",
            height: "64px",
            borderRadius: "10px",
            backgroundColor: colors.neutral700,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Image src={storm} width={40} alt="imgTime" />
          <Box
            sx={{
              justifyContent: "space-between",
              display: "flex",
              width: "100%",
              alignItems: "center",
            }}
          >
            <Typography sx={{ px: "0px" }}>7 PM</Typography>
            <Typography sx={{ px: "20px" }}>18°</Typography>
          </Box>
        </Box>

        <Box
          sx={{
            mt: "0.75rem",
            ml: "1.5rem",
            mr: "1.5rem",
            height: "64px",
            borderRadius: "10px",
            backgroundColor: colors.neutral700,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Image src={storm} width={40} alt="imgTime" />
          <Box
            sx={{
              justifyContent: "space-between",
              display: "flex",
              width: "100%",
              alignItems: "center",
            }}
          >
            <Typography sx={{ px: "0px" }}>7 PM</Typography>
            <Typography sx={{ px: "20px" }}>18°</Typography>
          </Box>
        </Box>

        <Box
          sx={{
            mt: "0.75rem",
            ml: "1.5rem",
            mr: "1.5rem",
            height: "64px",
            borderRadius: "10px",
            backgroundColor: colors.neutral700,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Image src={storm} width={40} alt="imgTime" />
          <Box
            sx={{
              justifyContent: "space-between",
              display: "flex",
              width: "100%",
              alignItems: "center",
            }}
          >
            <Typography sx={{ px: "0px" }}>7 PM</Typography>
            <Typography sx={{ px: "20px" }}>18°</Typography>
          </Box>
        </Box>

        <Box
          sx={{
            mt: "0.75rem",
            ml: "1.5rem",
            mr: "1.5rem",
            height: "64px",
            borderRadius: "10px",
            backgroundColor: colors.neutral700,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Image src={storm} width={40} alt="imgTime" />
          <Box
            sx={{
              justifyContent: "space-between",
              display: "flex",
              width: "100%",
              alignItems: "center",
            }}
          >
            <Typography sx={{ px: "0px" }}>7 PM</Typography>
            <Typography sx={{ px: "20px" }}>18°</Typography>
          </Box>
        </Box>

        <Box
          sx={{
            mt: "0.75rem",
            ml: "1.5rem",
            mr: "1.5rem",
            height: "64px",
            borderRadius: "10px",
            backgroundColor: colors.neutral700,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Image src={storm} width={40} alt="imgTime" />
          <Box
            sx={{
              justifyContent: "space-between",
              display: "flex",
              width: "100%",
              alignItems: "center",
            }}
          >
            <Typography sx={{ px: "0px" }}>7 PM</Typography>
            <Typography sx={{ px: "20px" }}>18°</Typography>
          </Box>
        </Box>

        <Box
          sx={{
            mt: "0.75rem",
            ml: "1.5rem",
            mr: "1.5rem",
            height: "64px",
            borderRadius: "10px",
            backgroundColor: colors.neutral700,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Image src={storm} width={40} alt="imgTime" />
          <Box
            sx={{
              justifyContent: "space-between",
              display: "flex",
              width: "100%",
              alignItems: "center",
            }}
          >
            <Typography sx={{ px: "0px" }}>7 PM</Typography>
            <Typography sx={{ px: "20px" }}>18°</Typography>
          </Box>
        </Box>

        <Box
          sx={{
            mt: "0.75rem",
            ml: "1.5rem",
            mr: "1.5rem",
            height: "64px",
            borderRadius: "10px",
            backgroundColor: colors.neutral700,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Image src={storm} width={40} alt="imgTime" />
          <Box
            sx={{
              justifyContent: "space-between",
              display: "flex",
              width: "100%",
              alignItems: "center",
            }}
          >
            <Typography sx={{ px: "0px" }}>7 PM</Typography>
            <Typography sx={{ px: "20px" }}>18°</Typography>
          </Box>
        </Box>

        <Box
          sx={{
            mt: "0.75rem",
            ml: "1.5rem",
            mr: "1.5rem",
            height: "64px",
            borderRadius: "10px",
            backgroundColor: colors.neutral700,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Image src={storm} width={40} alt="imgTime" />
          <Box
            sx={{
              justifyContent: "space-between",
              display: "flex",
              width: "100%",
              alignItems: "center",
            }}
          >
            <Typography sx={{ px: "0px" }}>7 PM</Typography>
            <Typography sx={{ px: "20px" }}>18°</Typography>
          </Box>
        </Box>
          </>
        )}
      </Box>
    </Box>
  );
};

export default Meteorological;
//backgroundPosition: "center", backgroundSize:"cover"

/*

 <Box
      sx={{
        backgroundColor: colors.neutral800,
        ml: "8rem",
        mt: "2.5rem",
        mr: "8rem",
        display: "flex",
        flexDirection: "row",
        gap: "15px",
      }}
    >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>

      <Box
        sx={{
          width: "100%",
          aspectRatio: "800 / 286",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          alignItems: "center",
          px: "1.5rem",
          backgroundImage: `url(${bodyDesktop.src})`,
          backgroundSize: "100% 100%",
          backgroundRepeat: "no-repeat",
        }}
      >
        <Box
          sx={{
            ml: "2rem",
            display: "grid",
            gridTemplateColumns: "1fr auto",
            alignItems: "center",
            height: "50%",
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: "30px",
                typography: bricolage.style,
                fontWeight: "700",
                color: colors.neutral0,
              }}
            >
              Berlin, Gemany
            </Typography>
            <Typography
              sx={{
                fontSize: "18px",
                typography: dmSans.style,
                fontWeight: "600",
                color: colors.neutral700,
              }}
            >
              Tuesday, Aug 5, 2025
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Image src={sunny} width={100} height={20} />
            <Typography
              sx={{
                fontSize: "50px",
                typography: dmSans.style,
                fontWeight: "500",
                color: colors.neutral0,
                fontStyle: "oblique 10deg"
              }}
            >
              20°
            </Typography>
          </Box>
          </Box>
          
        </Box>
      </Box>

      <Box sx={{ backgroundColor: colors.neutral700, width: "30%" }}></Box>
      */
