import React from "react";
import { Box, Typography } from "@mui/material";
import { colors } from "../../colors";
import { barlow } from "../../typography";

interface Header {
  score: number;
}
const Header = ({ score }: Header) => {
  return (
    <Box
      sx={{
        mt: { md: "3rem" , xs: "2rem"},
        width: "90%",
        maxWidth:  "700px", 
        mx: "auto",
        borderRadius: "10px",
        border: `4px solid ${colors.GrayHeaderOutline}`,
      }}
    >
      <Box
        sx={{
          display: "flex",
          padding: { md: " 1.2rem  1.5rem", xs: ".75rem  1.2rem" } ,
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", color: colors.White }}>
          <Typography
            sx={{
              lineHeight: {md: "0.75", xs: "0.9"},
              fontSize: { md: "36px", xs:"20px" },
              fontFamily: barlow.style.fontFamily,
              fontWeight: "700",
            }}
          >
            ROCK
          </Typography>
          <Typography
            sx={{
              lineHeight: {md: "0.75", xs: "0.9"},
              fontSize: { md: "36px", xs:"20px"  },
              fontFamily: barlow.style.fontFamily,
              fontWeight: "700",
            }}
          >
            PAPER
          </Typography>
          <Typography
            sx={{
              lineHeight: {md: "0.75", xs: "0.9"},
              fontSize: { md: "36px", xs:"20px"  },
              fontFamily: barlow.style.fontFamily,
              fontWeight: "700",
            }}
          >
            SCISSORS
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: colors.White,
            width: { md: "8.5rem" },
            height: "auto",
            padding: "1rem ",
            borderRadius: "8px",
          }}
        >
          <Typography
            sx={{
              fontSize: { md: "15px", xs: "11px" },
              typography: barlow.style.fontFamily,
              fontWeight: "700",
              color: colors.BlueScoreText,
              letterSpacing: { md: "2px", xs: "1px" }, 
            }}
          >
            SCORE
          </Typography>
          <Typography
            sx={{
              fontSize: { md: "40px" , xs: "35px"},
              typography: barlow.style.fontFamily,
              fontWeight: "700",
              color: colors.NavyDarkText,
              lineHeight: "1", // 
            }}
          >
            {score}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Header;
