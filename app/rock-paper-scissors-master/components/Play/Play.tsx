"use client";
import React from "react";
import { Box, Typography } from "@mui/material";
import { colors } from "../../colors";
import { barlow } from "../../typography";
import Image from "next/image";

import paper from "../../images/icon-paper.svg";
import scissors from "../../images/icon-scissors.svg";
import rock from "../../images/icon-rock.svg";
import triangle from "../../images/bg-triangle.svg";

interface PlayI {
  onSelect: (choice: "rock" | "paper" | "scissors") => void;
}
console.log();

const Play: React.FC<PlayI> = ({ onSelect }) => {
  const circleStyle = {
    position: "absolute",
    width: { md: "155px", xs: "116px" },
    height: { md: "155px", xs: "116px" },
    borderRadius: "50%",
    borderBox: "blue",
    backgroundColor: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
  };

  return (
    /* 1. Marco de referencia (Padre con position: relative) */
    <Box
      sx={{
        position: "relative",
        width: { md: "288px", xs: "245px" },
        height: { md: "280px", xs: "200px" },
        mx: "auto",
        mt: { md: "6rem", xs: "10rem" },
      }}
    >
      <Image
        src={triangle}
        alt="triangle"
        style={{ width: "100%", height: "100%" }}
      />

      {/* superior izq PAPER */}
      <Box
        onClick={() => onSelect("paper")}
        defaultValue="paper"
        sx={{
          ...circleStyle,
          border: `15px solid ${colors.Blue500}`,
          top: "-40px",
          left: "-40px",
          boxShadow: `0px 7px 0px ${colors.Blue700}`,
        }}
      >
        <Image width={55} height={55} src={paper} alt="paper" />
      </Box>

      <Box
        onClick={() => onSelect("scissors")}
        defaultValue="scissors"
        sx={{
          ...circleStyle,
          border: `15px solid ${colors.Gold500}`,
          top: "-40px",
          right: "-40px",
          boxShadow: `0px 7px 0px ${colors.Gold600}`,
        }}
      >
        <Image width={55} height={55} src={scissors} alt="scissors" />
      </Box>

      <Box
        onClick={() => onSelect("rock")}
        defaultValue="rock"
        sx={{
          ...circleStyle,
          border: `15px solid ${colors.Red600}`,
          bottom: "-40px",
          left: "50%",
          transform: "translateX(-50%)", // Truco clásico para centrar un elemento absolut
          boxShadow: `0px 7px 0px ${colors.Red800}`,
        }}
      >
        <Image width={55} height={55} src={rock} alt="rock" />
      </Box>
    </Box>
  );
};

export default Play;
//
