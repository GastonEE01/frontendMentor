import React from "react";
import "./style.css";
import { colors } from "./colors";

import { Box } from "@mui/material";

import Headers from "./components/Headers/Headers";
import Search from "./components/Search/Search";
import Stadistics from "./components/Stadistics/Stadistics";
import Footer from "./components/Footer/Footer";
import Body from "./components/Body/Body";
import Boost from "./components/Boost/Boost";

const page = () => {
  return (
    <Box sx={{ backgroundColor: colors.White, minHeight: "100vh" }}>
      <Box
        sx={{
          maxWidth: "1110px",
          mx: "auto",
          px: { xs: "1.5rem", md: "2rem" },
        }}
      >
        <Headers />

        <Body />
      </Box>

      <Box
        sx={{
          backgroundColor: colors.Light_Bg,
          mt: "8rem",
          pt: "1px",
        }}
      >
        <Box
          sx={{
            maxWidth: "1110px",
            mx: "auto",
            px: { xs: "1.5rem", md: "2rem" },
          }}
        >
          <Box sx={{ mt: "-4.5rem" }}>
            <Search />
          </Box>
          <Stadistics />
        </Box> 

      <Boost />
       
      </Box>
      <Footer />
    </Box>
  );
};

export default page;
