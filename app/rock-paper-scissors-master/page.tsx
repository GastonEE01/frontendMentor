"use client";
import { useEffect, useState } from "react";
import { barlow } from "./typography";
import { Box, Typography } from "@mui/material";
import { colors } from "./colors";

import Modal from "./components/Modal/Modal";
import Header from "./components/Header/Header";
import Play from "./components/Play/Play";
import PlayActions from "./components/PlayActions/PlayActions";

const Page = () => {
  const [userPick, setUserPick] = useState<
    "rock" | "paper" | "scissors" | null
  >(null);

  const [score, setScore] = useState<number>(0);
  const [loaded, setLoaded] = useState<boolean>(false);

  useEffect(() => {
  const saved = localStorage.getItem("scoreUser");
  if (saved) {
    setScore(Number(saved));
  }
  setLoaded(true);
}, []);

// 2. Guarda cada cambio solo después de haber leído el valor inicial
useEffect(() => {
  if (!loaded) return;
  localStorage.setItem("scoreUser", String(score));
}, [score, loaded]);

  return (
    <Box sx={{ width: "100%", height: "100vh", background: colors.Background }}>
      <Box>
        <Header score={score} />

        {!userPick ? (
          <Play onSelect={(choice) => setUserPick(choice)} />
        ) : (
          <PlayActions
            userPick={userPick}
            onPlayAgain={() => setUserPick(null)}
            setScore={setScore}
          />
        )}
        <Modal />
      </Box>
    </Box>
  );
};

export default Page;
