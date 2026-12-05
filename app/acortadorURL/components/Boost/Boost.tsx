import React from 'react'
import { Box,Typography,Button } from "@mui/material"
import { colors } from "../../colors";
import { Poppins } from "../../typography";
import boostDesktop from "../../images/bg-boost-desktop.svg";
import boostMobile from "../../images/bg-boost-mobile.svg";

const Boost = () => {
  return (
     <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: "1.5rem",
            width: "100%",
            mt: "6rem",
            py: "3.5rem",
            backgroundColor: colors.Purple,
            backgroundImage: {
              xs: `url(${boostMobile.src})`,
              md: `url(${boostDesktop.src})`,
            },
            backgroundSize: "100% 100%",
            backgroundPosition: "top center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <Typography
            sx={{
              fontFamily: Poppins.style.fontFamily,
              fontWeight: 700,
              fontSize: { xs: "28px", md: "40px" },
              color: "#fff",
            }}
          >
            Boost your links today
          </Typography>

          <Button
            sx={{
              px: "2.5rem",
              height: "3rem",
              borderRadius: "25px",
              fontFamily: Poppins.style.fontFamily,
              fontWeight: 700,
              fontSize: "18px",
              color: "#fff",
              backgroundColor: colors.Blue,
              textTransform: "none",
              "&:hover": { backgroundColor: colors.Blue, opacity: 0.8 },
            }}
          >
            Get Started
          </Button>
        </Box>
  )
}

export default Boost
