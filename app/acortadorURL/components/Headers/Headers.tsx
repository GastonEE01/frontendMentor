"use client";
import { useState } from "react";
import { Box, Button, IconButton, Divider } from "@mui/material";
import Image from "next/image";
import logo from "../../images/logo.svg";
import Link from "next/link";
import { colors } from "../../colors";
import { Poppins } from "../../typography";
import "../../style.css";
import { AiOutlineMenu } from "react-icons/ai";

const navItems = [
  { label: "Features", href: "/" },
  { label: "Pricing", href: "/" },
  { label: "Resources", href: "/" },
];

function HeaderLinks({
  // js
  mobile = false,
  onNavigate,
}: {
  // type 
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: mobile ? "column" : "row",
        alignItems: "center",
        gap: mobile ? "1.5rem" : "2rem",
        color: mobile ? "#fff" : colors.Gray_500,
        fontWeight: 700,
        "& a": {
          color: "inherit",
          textDecoration: "none",
        },
      }}
    >
      {navItems.map((item) => (
        <Link key={item.label} href={item.href} onClick={onNavigate}>
          {item.label}
        </Link>
      ))}
    </Box>
  );
}

function HeaderActions({ mobile = false }: { mobile?: boolean }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: mobile ? "column" : "row",
        alignItems: "center",
        gap: mobile ? "1rem" : "1rem",
        width: mobile ? "100%" : "auto",
      }}
    >
      <Button
        sx={{
          minWidth: "auto",
          px: mobile ? 0 : 1,
          fontFamily: Poppins.style.fontFamily,
          fontWeight: 700,
          color: mobile ? "#fff" : colors.Gray_500,
          textTransform: "none",
        }}
      >
        Login
      </Button>

      <Button
        sx={{
          width: mobile ? "100%" : "6rem",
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
        Sign Up
      </Button>
    </Box>
  );
}

const Headers = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Box
      sx={{
        fontFamily: Poppins.style.fontFamily,
        fontWeight: 500,
        fontStyle: "normal",
        color: colors.Gray_500,
        width: "100%",
        display: "flex",
        alignItems: "center",
        p: { md: "1rem 2rem" },
        mb: { md: "2rem" },
        mt: { xs: "1.5rem", md: "2rem" },
        flexWrap: { xs: "wrap", md: "nowrap" },
        px: { xs: "1rem", md: "2rem" },
      }}
    >
      <Box sx={{ xs: { mt: "2rem" } }}>
        <Image src={logo} alt="Logo" />
      </Box>

      <Box sx={{ display: { xs: "none", md: "flex" }, ml: "2rem" }}>
        <HeaderLinks />
      </Box>

      <Box sx={{ display: { xs: "none", md: "flex" }, ml: "auto" }}>
        <HeaderActions />
      </Box>

      <IconButton
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        onClick={() => setMenuOpen((open) => !open)}
        sx={{
          display: { xs: "inline-flex", md: "none" },
          ml: "auto",
          color: colors.Gray_500,
        }}
      >
        <AiOutlineMenu />
      </IconButton>

      {menuOpen && (
        <Box
          id="mobile-menu"
          sx={{
            display: { xs: "flex", md: "none" },
            flexDirection: "column",
            alignItems: "center",
            gap: "1.5rem",
            flexBasis: "100%",
            mt: "1.5rem",
            p: "2rem 1.5rem",
            borderRadius: "10px",
            backgroundColor: colors.Purple,
            color: "#fff",
          }}
        >
          <HeaderLinks mobile onNavigate={() => setMenuOpen(false)} />
          <Divider
            sx={{
              width: "100%",
              borderColor: "rgba(255, 255, 255, 0.25)",
            }}
          />
          <HeaderActions mobile />
        </Box>
      )}
    </Box>
  );
};

export default Headers;

