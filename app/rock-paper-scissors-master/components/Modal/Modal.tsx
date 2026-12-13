"use client";
import React, { useState } from "react";
import { Button, Box, Typography } from "@mui/material";
import Image from "next/image";

import { colors } from "../../colors";
import { barlow } from "../../typography";
import close from "../../images/icon-close.svg";
import rules from "../../images/image-rules.svg";

const Modal = () => {
  const [modal, setModal] = useState(false);

  return (
    <>
    <Box
      sx={{
        position: "fixed",
        bottom: "2rem",
        right: { md: "2rem", xs: "auto" },
        left: { md: "auto", xs: "50%" },
        transform: { xs: "translateX(-50%)", md: "none"},
        zIndex: 10,
      }}
    >
      <Button
        variant="outlined"
        onClick={() => setModal(true)}
        sx={{
          color: colors.White,
          borderColor: colors.White,
          px: "2.2rem",
          borderRadius: "10px",
          letterSpacing: "2px",
          fontFamily: barlow.style.fontFamily,
          fontWeight: "600",
        }}
      
      >
        RULES
      </Button>
          </Box>


      {modal && (
        <Box
          sx={{
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          position: "fixed",
          inset: 0,
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1300,

          }}
        >
          {/* Card blanca del modal*/}
          <Box
            sx={{
              backgroundColor: colors.White,
              width: { xs: "100%", md: "420px" },
              height: { xs: "100dvh", md: "auto" },
              p: { xs: "4rem 2rem 4rem 2rem", md: "1.5rem 2rem 1.5rem 2rem" },
              borderRadius: { xs: 0, md: "10px" },
              display: "flex",
              flexDirection: "column",
              justifyContent: { xs: "space-between", md: "flex-start" },
              gap: { md: "1.5rem" },
            }}
          >
            {/*fila superios */}
            <Box
              sx={{
                display: "flex",
                justifyContent: { xs: "center", md: "space-between" },
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 700,
                  //fontSize:{ xs: "11px", md: "18px" },
                  fontSize: "28px",
                  color: colors.NavyDarkText,
                }}
              >
                RULES
              </Typography>

              <Button
                onClick={() => setModal(false)}
                sx={{
                  display: { xs: "none", md: "inline-flex" },
                  minWidth: "auto",
                }}
              >
                <Image src={close} alt="close" />
              </Button>
            </Box>

            {/* Imagen de las reglas */}
            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Image src={rules} alt="rules" />
            </Box>

            <Box
              sx={{
                display: { xs: "flex", md: "none" },
                justifyContent: "center",
              }}
            >
              <Button
                onClick={() => setModal(false)}
                sx={{ minWidth: "auto", p: 1 }}
              >
                <Image src={close} alt="close" />
              </Button>{" "}
            </Box>
          </Box>
        </Box>
      )}
    </>
  );
};

export default Modal;
/*
 <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Image src={rules} alt="rules" />
            </Box>*/
