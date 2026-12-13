import { useEffect, useState } from "react";
import { colors } from "../../colors";
import { Box, Typography, Button } from "@mui/material";

import Image from "next/image";
import { motion } from "motion/react";

import paper from "../../images/icon-paper.svg";
import scissors from "../../images/icon-scissors.svg";
import rock from "../../images/icon-rock.svg";

interface PlayActionsI {
  userPick: keyof typeof tokenConfig;
  onPlayAgain: () => void;
  setScore: React.Dispatch<React.SetStateAction<number>>;
}

const tokenConfig = {
  paper: {
    icon: paper,
    border: colors.Blue500,
    shadow: colors.Blue700,
  },

  scissors: {
    icon: scissors,
    border: colors.Gold500,
    shadow: colors.Gold600,
  },

  rock: {
    icon: rock,
    border: colors.Red600,
    shadow: colors.Red800,
  },
};

const winnerRingsDesktop = `
  0 0 0 4rem rgba(255, 255, 255, 0.04),
  0 0 0 8rem rgba(255, 255, 255, 0.03),
  0 0 0 12rem rgba(255, 255, 255, 0.02)
`;

const winnerRingsMobile = `
  0 0 0 1.5rem rgba(255, 255, 255, 0.04),
  0 0 0 3rem rgba(255, 255, 255, 0.03),
  0 0 0 4.5rem rgba(255, 255, 255, 0.02)
`;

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

type Choice = "rock" | "paper" | "scissors";

function getWinner(
  user: Choice,
  house: Choice,
): "YOU WIN" | "YOU LOSE" | "DRAW" {
  if (user === house) return "DRAW";

  if (
    (user === "rock" && house === "scissors") ||
    (user === "paper" && house === "rock") ||
    (user === "scissors" && house === "paper")
  ) {
    return "YOU WIN";
  }
  return "YOU LOSE";
}

const PlayActions: React.FC<PlayActionsI> = ({
  userPick,
  onPlayAgain,
  setScore,
}) => {
  const userToken = tokenConfig[userPick];
  const [pickIa, setPickIa] = useState<Choice | null>(null);
  const [result, setResult] = useState<"YOU WIN" | "YOU LOSE" | "DRAW" | null>(
    null,
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      const choices: Choice[] = ["rock", "paper", "scissors"];
      const houseChoice = choices[Math.floor(Math.random() * 3)];
      setPickIa(houseChoice);

      const gameResult = getWinner(userPick, houseChoice);
      setResult(gameResult);

      if (gameResult === "YOU WIN") {
        setScore((prev) => prev + 1);
      } else if (gameResult === "YOU LOSE") {
        setScore((prev) => (prev > 0 ? prev - 1 : 0));
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [userPick, setScore]);

  const iaToken = pickIa ? tokenConfig[pickIa] : null;

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: { xs: "wrap", md: "nowrap" },
        justifyContent: "space-between",
        alignItems: "center",
        maxWidth: "850px",
        mx: "auto",
        mt: { xs: "4rem", md: "7rem" },
        width: "90%",
        rowGap: { xs: "3.5rem", md: 0 },
      }}
    >
      <Box
        sx={{
          order: 1,
          display: "flex",
          flexDirection: { xs: "column-reverse", md: "column" },
          alignItems: "center",
          gap: { xs: 2, md: 4 },
          width: { xs: "140px", md: "220px" },
        }}
      >
        <Typography
          sx={{ color: "white", fontWeight: 700, letterSpacing: "2px" }}
        >
          YOU PICKED
        </Typography>

        {/* Eleccion del jugador */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
        >
          <Box
            sx={{
              ...circleStyle,
              position: "static", // Sobrescribe el "absolute" si lo traías de Play
              border: `18px solid ${userToken.border}`,
              boxShadow:
                result === "YOU WIN"
                  ? {
                      xs: `0px 7px 0px ${userToken.shadow}, inset 0px 7px 0px #d3d6e4, ${winnerRingsMobile}`,
                      md: `0px 7px 0px ${userToken.shadow}, inset 0px 7px 0px #d3d6e4, ${winnerRingsDesktop}`,
                    }
                  : `0px 7px 0px ${userToken.shadow}, inset 0px 7px 0px #d3d6e4`,
            }}
          >
            <Image width={65} height={65} src={userToken.icon} alt={userPick} />
          </Box>
        </motion.div>
      </Box>

      {/* 2. Bloque central del resultado (aparece cuando result deja de ser null) */}
      {result && (
        <Box
          sx={{
            order: { xs: 3, md: 2 },
            width: { xs: "100%", md: "auto" },
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography
            sx={{ color: "white", fontSize: "40px", fontWeight: 700 }}
          >
            {result}
          </Typography>
          <Button
            onClick={onPlayAgain}
            sx={{
              backgroundColor: colors.White,
              color: colors.NavyDarkText,
              px: 5,
              py: 1.2,
              letterSpacing: "2px",
              "&:hover": {
                backgroundColor: colors.White,
                color: colors.Red600,
              },
              fontWeight: 700,
            }}
          >
            PLAY AGAIN
          </Button>
        </Box>
      )}

      {/* Eleccion de la ia */}
      <Box
        sx={{
          order: { xs: 2, md: 3 },
          display: "flex",
          flexDirection: { xs: "column-reverse", md: "column" },
          alignItems: "center",
          gap: { xs: 2, md: 4 },
          width: { xs: "140px", md: "220px" },
        }}
      >
        <Typography
          sx={{
            color: colors.White,
            fontWeight: 700,
            letterSpacing: { xs: "1px", md: "2px" },
            whiteSpace: "nowrap",
            textAlign: "center",
            fontSize: { xs: "11px", md: "18px" },
          }}
        >
          THE HOUSE PICKED
        </Typography>

        {/* Eleccion de la IA */}
        {iaToken && pickIa ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <Box
              sx={{
                ...circleStyle,
                position: "static", // Sobrescribe el "absolute" si lo traías de Play
                border: `18px solid ${iaToken.border}`,
                boxShadow:
                  result === "YOU LOSE"
                    ? {
                        xs: `0px 7px 0px ${iaToken.shadow}, inset 0px 7px 0px #d3d6e4, ${winnerRingsMobile}`,
                        md: `0px 7px 0px ${iaToken.shadow}, inset 0px 7px 0px #d3d6e4, ${winnerRingsDesktop}`,
                      }
                    : `0px 7px 0px ${iaToken.shadow}, inset 0px 7px 0px #d3d6e4`,
              }}
            >
              <Image
                width={65}
                height={65}
                src={iaToken.icon}
                alt={pickIa}
                style={{}}
              />
            </Box>
          </motion.div>
        ) : (
          <Box
            sx={{
              width: { xs: "110px", md: "150px" }, // Un poquito más chico que la ficha real, como en el diseño
              height: { xs: "110px", md: "150px" },
              borderRadius: "50%",
              backgroundColor: "rgba(0, 0, 0, 0.2)",
            }}
          />
        )}
      </Box>
    </Box>
  );
};

export default PlayActions;
