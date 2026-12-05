import React from "react";
import { Box, Typography } from "@mui/material";
import { colors } from "../../colors";
import { Poppins } from "../../typography";
import Image from "next/image";
import recognition from "../../images/icon-brand-recognition.svg";
import detailed from "../../images/icon-detailed-records.svg";
import fully from "../../images/icon-fully-customizable.svg";

const Stadistics = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        textAlign: "center",
        gap: "1rem",
        mt: { xs: "2rem", md: "5rem" },
        px: 0,
      }}
    >
      <Box
        sx={{
          maxWidth: "540px", 
          mx: "auto", 
          mt: { xs: "5rem", md: "6rem" },
          px: { xs: "1rem", md: "0" },
          textAlign: "center",
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: "25px", md: "40px" },
            color: colors.Gray_950,
            fontFamily: Poppins.style.fontFamily,
            fontWeight: 700, 
            mb: "1rem",
          }}
        >
          Advanced Statistics
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: "15px", md: "18px" },
            color: colors.Gray_500, 
            fontFamily: Poppins.style.fontFamily,
            fontWeight: 700,
            lineHeight: 1.6,
          }}
        >
          Track how your links are performing across the web with our advanced
          statistics dashboard.
        </Typography>
      </Box>

      {/* especificacion */}
      <Box
        sx={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
          alignItems: "start",
          gap: { xs: "5rem", md: "2rem" },
          mt: { xs: "5rem", md: "5rem" },
          px: 0,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            backgroundColor: colors.Gray_500, 
            zIndex: 0,
            width: { xs: "8px", md: "100%" },
            height: { xs: "100%", md: "8px" },
            left: { xs: "50%", md: "0" },
            top: { xs: "0", md: "45%" },
            transform: { xs: "translateX(-50%)", md: "translateY(-50%)" },
          }}
        />

        {/* TARJETA 1 */}
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            backgroundColor: "white",
            borderRadius: "10px",
            pb: "2rem",
            minHeight: { md: "265px" },
          }}
        >
          <Box
            sx={{
              width: "85px",
              height: "85px",
              borderRadius: "50%",
              backgroundColor: colors.Purple,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              ml: { xs: "auto", md: "1.5rem" },
              mr: { xs: "auto", md: "0" },
              transform: "translateY(-50%)",
              mb: "-1.5rem",
            }}
          >
            <Image
              src={recognition}
              alt="Brand Recognition"
              width={40}
              height={40}
            />
          </Box>

          <Typography
            variant="h1"
            sx={{
              mx: "1.5rem",
              mb: "1rem",
              textAlign: { sx: "center", md: "start" },
              fontSize: "20px",
              color: colors.Gray_950,
              fontFamily: Poppins.style.fontFamily,
              fontWeight: 500,
            }}
          >
            Brand Recognition
          </Typography>
          <Typography
            variant="h2"
            sx={{
              mx: { xs: "2rem", md: "1.75rem" },
              textAlign: { sx: "center", md: "start" },
              fontSize: { xs: "15px", md: "18px" },
              color: colors.Gray_500,
              lineHeight: 1.7,
              fontFamily: Poppins.style.fontFamily,
              fontWeight: 700,
            }}
          >
            Boost your brand recognition with each click. Generic links don't
            mean a thing. Branded links help instill confidence in your content.
          </Typography>
        </Box>

        {/* TARJETA 2 (con mt para el efecto escalonado en escritorio) */}
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            backgroundColor: "white",
            borderRadius: "10px",
            pb: "2rem",
            minHeight: { md: "265px" },
            mt: { md: "2.5rem" },
          }}
        >
          <Box
            sx={{
              width: "85px",
              height: "85px",
              borderRadius: "50%",
              backgroundColor: colors.Purple,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              ml: { xs: "auto", md: "1.5rem" },
              mr: { xs: "auto", md: "0" },
              transform: "translateY(-50%)",
              mb: "-1.5rem",
            }}
          >
            <Image src={detailed} alt="Detailed " width={40} height={40} />
          </Box>

          <Typography
            variant="h1"
            sx={{
              mx: "1.5rem",
              mb: "1rem",
              textAlign: { sx: "center", md: "start" },
              fontSize: "20px",
              color: colors.Gray_950,
              fontFamily: Poppins.style.fontFamily,
              fontWeight: 500,
            }}
          >
            Detailed Analytics
          </Typography>
          <Typography
            variant="h2"
            sx={{
              mx: { xs: "2rem", md: "1.75rem" },
              textAlign: { sx: "center", md: "start" },
              fontSize: { xs: "15px", md: "18px" },
              color: colors.Gray_500,
              lineHeight: 1.7,
              fontFamily: Poppins.style.fontFamily,
              fontWeight: 700,
            }}
          >
            Gain insights into who is clicking your links. Knowing when and whre
            people engage with your content helps inform better decisions.
          </Typography>
        </Box>

        {/* TARJETA 3 (con mt doble para el efecto escalonado en escritorio) */}
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            backgroundColor: "white",
            borderRadius: "10px",
            pb: "2rem",
            minHeight: { md: "265px" },
            mt: { md: "5rem" },
          }}
        >
          <Box
            sx={{
              width: "85px",
              height: "85px",
              borderRadius: "50%",
              backgroundColor: colors.Purple,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              ml: { xs: "auto", md: "1.5rem" },
              mr: { xs: "auto", md: "0" },
              transform: "translateY(-50%)",
              mb: "-1.5rem",
            }}
          >
            <Image src={fully} alt="fully " width={40} height={40} />
          </Box>
          <Typography
            variant="h1"
            sx={{
              mx: "1.5rem",
              mb: "1rem",
              textAlign: { sx: "center", md: "start" },
              fontSize: "20px",
              color: colors.Gray_950,
              fontFamily: Poppins.style.fontFamily,
              fontWeight: 500,
            }}
          >
            Fully Customizable
          </Typography>
          <Typography
            variant="h2"
            sx={{
              mx: { xs: "2rem", md: "1.75rem" },
              textAlign: { sx: "center", md: "start" },
              fontSize: { xs: "15px", md: "18px" },
              color: colors.Gray_500,
              lineHeight: 1.7,
              fontFamily: Poppins.style.fontFamily,
              fontWeight: 700,
            }}
          >
            Improve brand awareness and content discoverability through
            customizable links, supercharging audience engagement.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Stadistics;
