"use client";
import {useState} from 'react'
import { colors } from "./colors"
import { Box } from '@mui/material';

import Headers from "./components/Headers/Headers";
import Search from "./components/Search/Search";
import Meteorological from "./components/Meteorological/Meteorological";
import type { WeatherSummary, WeatherUnits } from "./types";




const Page = () => {

const [weather, setWeather] = useState<WeatherSummary | null>(null);
// This shared preference keeps the menu and every forecast value in sync.
const [units, setUnits] = useState<WeatherUnits>({
  temperature: "celsius",
  windSpeed: "kmh",
  precipitation: "mm",
});


  return (
    <Box sx={{backgroundColor: colors.neutral900}}>
      <Headers units={units} onUnitsChange={setUnits} />
      <Search  onWeatherFound={setWeather}/>
      <Meteorological weather={weather} units={units}/>
    </Box>
  )
}             

export default Page
