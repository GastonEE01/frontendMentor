"use client";
import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { colors } from "../../colors";
import { Poppins } from "../../typography";
import Image from "next/image";
import ilustration from "../../images/illustration-working.svg";

const Body = () => {
  return (
    <Box
      sx={{
        px: { md: "2rem" },
        display: "flex",
        flexDirection: { xs: "column-reverse", md: "row" },
        alignItems: "center",
        width: { xs: "calc(100% + 1rem)", md: "calc(100% + 7rem)" },
        mr: { xs: "-1rem", md: "-7rem" },
        overflowX: "clip",
      }}
    >
      {/* colum izq*/}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: { xs: "center", md: "flex-start" },
          textAlign: { xs: "center", md: "left" },
          gap: "1rem",
          width: { xs: "100%", md: "50%" },
          maxWidth: { md: "25rem" },
        }}
      >
        <Typography
          variant="h1"
          sx={{
            width: "100%",
            fontSize: { xs: "2.5rem", md: "3.5rem" },
            lineHeight: 1.1,
            color: colors.Gray_950,
            fontFamily: Poppins.style.fontFamily,
            fontWeight: 700,
            mt: { xs: "2rem", md: "0" },
          }}
        >
          More than just shorter links
        </Typography>
        <Typography
          sx={{
            width: { xs: "80%", md: "100%" },
            fontSize: "1.125rem",
            lineHeight: 1.6,
            color: colors.Gray_500,
          }}
        >
          Build your brand's recognition and get detailed insights on how your
          links are performing.
        </Typography>
        <Button
          sx={{
            width: /*mobile ? "100%" :*/ "8rem",
            height: "2.5rem",
            borderRadius: "25px",
            fontFamily: Poppins.style.fontFamily,
            fontWeight: 700,
            color: "#fff",
            backgroundColor: colors.Blue,
            textTransform: "none",
            "&:hover": { backgroundColor: colors.Blue },
          }}
        >
          Get Started
        </Button>
      </Box>

      {/* Columna derecha en desktop; aparece arriba del texto en mobile */}
      <Box
        sx={{
          width: { xs: "100%", md: "50%" },
          flexShrink: 0,
          display: "flex",
          justifyContent: "flex-start",
          overflow: "visible",
          transform: { xs: "none", md: "translateX(13rem)" },
        }}
      >
        <Image
          src={ilustration}
          alt="Person working at a desk"
          width={733}
          height={482}
          style={{
            width: "min(120vw, 700px)",
            height: "auto",
            maxWidth: "none",
            display: "block",
          }}
        />
      </Box>
    </Box>
  );
};

export default Body;

