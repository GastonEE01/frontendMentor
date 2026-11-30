"use client";

import { useState } from "react";
import Image from "next/image";
import logo from "../../assets/images/logo.svg";
import check from "../../assets/images/icon-checkmark.svg";
import configuration from "../../assets/images/icon-units.svg";
import dropdown from "../../assets/images/icon-dropdown.svg";

import { colors } from "../../colors";
import { bricolage,dmSans } from "../../typography"

import {
  Box,
  ListSubheader,
  MenuItem,
  Button,
  Typography,
  Menu,
  Divider
} from "@mui/material";

import type { WeatherUnits } from "../../types";

type HeadersProps = {
  units: WeatherUnits;
  onUnitsChange: (units: WeatherUnits) => void;
};

const Headers = ({ units, onUnitsChange }: HeadersProps) => {
  const optionsTemperature = [
    { label: "Celsius (°C)", value: "celsius" },
    { label: "Fahrenheit (°F)", value: "fahrenheit" },
  ] as const;
  const optionsWindSpeed = [
    { label: "km/h", value: "kmh" },
    { label: "mph", value: "mph" },
  ] as const;
  const optionsPrecipitation = [
    { label: "Millimeters (mm)", value: "mm" },
    { label: "Inches (in)", value: "inch" },
  ] as const;

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  return (
    <div>
      <Box  
      sx={{
    mx: { xs: 2, lg: "8rem" },
    mt: { xs: 2, lg: "2.5rem" },
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 1,
  }} >

   

        <Image src={logo} alt="logo" />
        <Button onClick={(event) => setAnchorEl(event.currentTarget)}
          startIcon={ 
                <Image src={configuration} alt="" width={16} height={16} />
          }
          endIcon={
          <Image src={dropdown} alt="" width={16} height={16} />
          }
          variant="contained" 
          sx={{backgroundColor: colors.neutral700, borderRadius:"5px ", border:"2px solid", borderColor: colors.neutral0, textTransform: "none",
           
          }}
          
          >  
          Units
        </Button>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}  
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          slotProps={{
            paper: {
              sx: { mt: 2,width:"250px", backgroundColor: colors.neutral700 },
            },
          }}
        > 
          <ListSubheader disableSticky>
            <Typography sx={{ px:"10px",  fontSize: " 18px", color: colors.neutral0,borderRadius:"5px ", border:"2px solid", borderColor: colors.neutral0, height:"2.75rem",display:"flex",alignItems:"center"  }}>
              Choose units{" "}
            </Typography>
            <Typography sx={{ fontSize: " 16px", color: colors.neutral300 }}>
              Temperature{" "}
            </Typography>
          </ListSubheader>

          {optionsTemperature.map((option) => (
            <MenuItem
              key={option.value}
              value={option.value}
              onClick={() =>
                onUnitsChange({ ...units, temperature: option.value })
              }
              sx={{ color: colors.neutral0, "&:hover": { backgroundColor:colors.neutral600, mr:"0.5rem", ml:"0.5rem"} }}
            > 
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  width: "100%",
                }}
              >             
                {option.label}
                {units.temperature === option.value && (
                  <Image src={check} alt="check" width={16} height={16} />
                )}
              </Box>
            </MenuItem>
          ))}
          <Divider sx={{ ml:"0.75rem",mr:"0.75rem", borderColor: colors.neutral600, my: 2,  }} />

          <ListSubheader disableSticky>
            <Typography sx={{ fontSize: " 16px", color: colors.neutral300 }}>
              Wind Speed{" "}
            </Typography>
          </ListSubheader>

          {optionsWindSpeed.map((option) => (
            <MenuItem
              key={option.value}
              value={option.value}
              onClick={() =>
                onUnitsChange({ ...units, windSpeed: option.value })
              }
             sx={{ color: colors.neutral0, "&:hover": { backgroundColor:colors.neutral600, mr:"0.5rem", ml:"0.5rem"} }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  width: "100%",
                }}
              >
                {option.label}
                {units.windSpeed === option.value && (
                  <Image src={check} alt="check" width={16} height={16} />
                )}
              </Box>
            </MenuItem>
          ))}
          <Divider sx={{ ml:"0.75rem",mr:"0.75rem", borderColor: colors.neutral600, my: 2,  }} />

          <ListSubheader disableSticky>
            <Typography sx={{ fontSize: " 16px", color: colors.neutral300 }}>
              Precipitation
            </Typography>
          </ListSubheader>

          {optionsPrecipitation.map((option) => (
            <MenuItem
              key={option.value}
              value={option.value}
              onClick={() =>
                onUnitsChange({ ...units, precipitation: option.value })
              }
              sx={{ color: colors.neutral0, "&:hover": { backgroundColor:colors.neutral600, mr:"0.5rem", ml:"0.5rem"} }}

            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  width: "100%",
                }}
              >
                {option.label}
                {units.precipitation === option.value && (
                  <Image src={check} alt="check" width={16} height={16} />
                )}
              </Box>
            </MenuItem>
          ))}
        </Menu>
      </Box>
      <Typography
  variant="h1"
  sx={{
    textAlign: "center",
    mt: { xs: 3, lg: 6 },
    mx: 2,
    fontSize: { xs: "2.5rem", lg: "3.125rem" },
    lineHeight: 1.1,
    fontFamily: bricolage.style.fontFamily,
    fontWeight: 700,
  }}
>
  <Box component="span" sx={{ display: { xs: "block", lg: "inline" } }}>
    How's the
  </Box>{" "}
  <Box component="span" sx={{ display: { xs: "block", lg: "inline" } }}>
    sky looking
  </Box>{" "}
  <Box component="span" sx={{ display: { xs: "block", lg: "inline" } }}>
    today?
  </Box>
</Typography>

    </div>
  );
};

export default Headers;

/*
 <TextField variant="filled" select>
          {options.map((option) => (
            <MenuItem key={option} value={option}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
              >
                <Typography sx={{ fontSize: "18px", mt: "0.5rem" }}>
                  Switch to Imperial
                </Typography>
                <Typography sx={{ fontSize: "16px" }}>Temperature</Typography>
                <Typography>{option}</Typography>
              </Box>
            </MenuItem>
          ))}
        </TextField>
        */
