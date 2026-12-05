import React from "react";
import { Box, Typography } from "@mui/material";
import { colors } from "../../colors";
import { Poppins } from "../../typography";
import Image from "next/image";
import logo from "../../images/logo.svg";
import facebook from "../../images/icon-facebook.svg";
import twitter from "../../images/icon-twitter.svg";
import instagram from "../../images/icon-instagram.svg";
import pinterest from "../../images/icon-pinterest.svg";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: colors.Gray_950,
        py: "4rem",
      }}
    >
      <Box
        sx={{
          maxWidth: "1110px",
          mx: "auto",
          px: { xs: "1.5rem", md: "2rem" },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr 1fr 1fr 1.5fr" },
          gap: { xs: "2.5rem", md: "2rem" },
          textAlign: { xs: "center", md: "left" },
          alignItems: "start",
        }}
      >
        <Box
          sx={{
            mt: 0,
            pt: 0,
            display: "flex",
            justifyContent: { xs: "center", md: "flex-start" },
          }}
        >
          <Image
            alt="Shortly logo"
            src={logo}
            style={{
              filter: "brightness(0) invert(1)",
              marginTop: 0,
            }}
          />
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <Typography
            sx={{
              ontFamily: Poppins.style.fontFamily,
              fontWeight: 700,
              color: "#fff",
              mb: "0.5rem",
            }}
          >
            Feactures
          </Typography>

          {["Link Shortening", "Branded Links", "Analytics"].map((item) => (
            <Typography
              key={item}
              sx={{
                fontFamily: Poppins.style.fontFamily,
                fontWeight: 500,
                fontSize: "15px",
                color: colors.Gray_400,
                cursor: "pointer",
                "&:hover": { color: colors.Blue }, 
              }}
            >
              {item}
            </Typography>
          ))}
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <Typography
            sx={{
              fontFamily: Poppins.style.fontFamily,
              fontWeight: 700,
              color: "#fff",
              mb: "0.5rem",
            }}
          >
            Resources
          </Typography>
          {["Blog", "Developers", "Support"].map((item) => (
            <Typography
              key={item}
              sx={{
                fontFamily: Poppins.style.fontFamily,
                fontWeight: 700,
                fontSize: "15px",
                color: colors.Gray_400,
                cursor: "pointer",
                "&:hover": { color: colors.Blue },
              }}
            >
              {item}
            </Typography>
          ))}
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <Typography
            sx={{
              fontFamily: Poppins.style.fontFamily,
              fontWeight: 700,
              color: "#fff",
              mb: "0.5rem",
            }}
          >
            Company
          </Typography>

          {["About", "Our Team", "Careers", "Contact"].map((item) => (
            <Typography
              key={item}
              sx={{
                fontFamily: Poppins.style.fontFamily,
                fontWeight: 500,
                fontSize: "15px",
                color: colors.Gray_400,
                cursor: "pointer",
                "&:hover": { color: colors.Blue },
              }}
            >
              {item}
            </Typography>
          ))}
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: "1.25rem",
            justifyContent: { xs: "center", md: "flex-end" },
          }}
        >
          <Image
            src={facebook}
            alt="facebook"
            style={{ width: "25px", height: "25px" }}
          />
          <Image
            src={twitter}
            alt="twitter"
            style={{ width: "25px", height: "25px" }}
          />
          <Image
            src={pinterest}
            alt="pinterest"
            style={{ width: "25px", height: "25px" }}
          />
          <Image
            src={instagram}
            alt="instagram"
            style={{ width: "25px", height: "25px" }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
