"use client";
import React, { useState, useEffect } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import fondoDesktop from "../../images/bg-shorten-desktop.svg";
import fondoMobile from "../../images/bg-shorten-mobile.svg";
import { colors } from "../../colors";
import { Poppins } from "../../typography";

interface UrlItem {
  original: string;
  corta: string;
}

const Search = () => {
  const [urlEmpty, setUrlEmpty] = useState<boolean>(false);
  const [url, setUrl] = useState<string>("");
  const [listaUrl, setListaUrl] = useState<UrlItem[]>([]);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  useEffect(() => {
    const urlsGuardadas = localStorage.getItem("listaUrl");
    if (urlsGuardadas) {
      setListaUrl(JSON.parse(urlsGuardadas));
    }
  }, []);

  const handleAcortar = async () => {
    if (!url.trim()) {
      setUrlEmpty(true);
      return;
    }

    const res = await fetch("/acortadorURL/api/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    const data = await res.json();

    const nuevaLista = [...listaUrl, { original: url, corta: data.shortUrl}];
    setListaUrl(nuevaLista);

    localStorage.setItem("listaUrl", JSON.stringify(nuevaLista));
    setUrl("");
  };

  const handleCopyUrl = async (shortUrl: string) => {
    // 1. Copia al portapapeles del usuario
    await navigator.clipboard.writeText(shortUrl);
    // 2. Guarda cual fue la URL copiada
    setCopiedUrl(shortUrl);
    // 3. (Opcional) Vuelve a "Copy" después de 2 segundos
    setTimeout(() => {
      setCopiedUrl(null);
    }, 2000);
  };

  return (
    <Box>
      <Box
        sx={{
          position: "relative",
          width: "100%",
          borderRadius: "10px",
          backgroundColor: colors.Purple,
          backgroundImage: {
            xs: `url(${fondoMobile.src})`,
            md: `url(${fondoDesktop.src})`,
          },
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          // Layout responsivo
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "stretch", md: "flex-start" }, // flex-start evita que el botón baje si aparece el helperText
          gap: { xs: "1rem", md: "1.5rem" },
          p: { xs: "1.5rem", md: "3rem 4rem" }, // Espaciado interno del contenedor morado
        }}
      >
        <TextField
          placeholder="Shorten a link here..."
          // Muestra el error solo cuando corresponda (ej: error={hasError})
          // helperText="Please add a lin
          type="text"
          fullWidth
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            if (urlEmpty) setUrlEmpty(false);
          }}
          error={urlEmpty}
          helperText={urlEmpty && "Please add a link"}
          sx={{
            // Estilizamos la caja blanca del input directamente
            "& .MuiOutlinedInput-root": {
              backgroundColor: colors.White,
              borderRadius: "10px",
              fontFamily: Poppins.style.fontFamily,
              color: colors.Gray_950,
              height: { xs: "3rem", md: "3.8rem" },
              "& fieldset": {
                border: "none", // Quita el borde gris por defecto de MUI
              },
              // Si luego agregas error={true}, esto pone el borde rojo del reto:
              "&.Mui-error fieldset": {
                border: `3px solid ${colors.Red}`,
              },
            },
            "& .MuiInputBase-input::placeholder": {
              color: colors.Gray_500,
              opacity: 1,
            },
            // Estilo del mensaje de error abajo ("Please add a link")
            "& .MuiFormHelperText-root": {
              fontFamily: Poppins.style.fontFamily,
              fontStyle: "italic",
              fontSize: "14px",
              ml: 0,
            },
          }}
        />
        <Button
          sx={{
            width: { xs: "100%", md: "12rem" },
            height: { xs: "3rem", md: "3.8rem" }, // Misma altura exacta que el TextField
            flexShrink: 0, // Evita que el botón se encoja en pantallas medianas
            borderRadius: "10px",
            fontFamily: Poppins.style.fontFamily,
            fontWeight: 700,
            fontSize: "18px",
            color: "#fff",
            backgroundColor: colors.Blue,
            textTransform: "none",
            "&:hover": {
              // "hsl(180, 55%, 75%)",
              backgroundColor: "hsl(180, 55%, 75%)",
            },
          }}
          onClick={handleAcortar}
        >
          Shorten It!
        </Button>
      </Box>

      {listaUrl.map((urls) => {
        const isCopied = copiedUrl === urls.corta;

        return (
          <Box
            key={urls.corta}
            sx={{
              backgroundColor: colors.White,
              borderRadius: "5px",
              height: "auto",
              mt: "1rem",
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: "space-between",
              alignItems: { md: "center", xs: "stretch" },
              p: { xs: 0, md: "1rem 1.5rem" },
              gap: { xs: 0, md: "1rem" },
            }}
          >
            <Typography
              sx={{
                color: colors.Gray_950,
                fontFamily: Poppins.style.fontFamily,
                fontWeight: "700",
                p: { xs: "1rem", md: 0 },
                borderBottom: { xs: "1px solid #e5e5e5", md: "none" },
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {urls.original}
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                alignItems: { xs: "stretch", md: "center" },
                gap: { xs: "0.75rem", md: "1.5rem" },
                p: { xs: "1rem", md: 0 },
              }}
            >
              <Typography
                sx={{
                  color: colors.Blue,
                  fontFamily: Poppins.style.fontFamily,
                  fontWeight: "700",
                }}
              >
                {urls.corta}
              </Typography>
              <Button
                variant="contained"
                onClick={() => handleCopyUrl(urls.corta)}
                sx={{
                  backgroundColor: isCopied ? colors.Purple : colors.Blue,
                  width: { md: "6.5rem", xs: "100%" },
                  "&:hover": {
                    backgroundColor: isCopied
                      ? colors.Purple
                      : "hsl(180, 55%, 75%)",
                  },
                  fontFamily: Poppins.style.fontFamily,
                  fontWeight: "500",
                  textTransform: "none",
                  boxShadow: "none",
                }}
              >
                {isCopied ? "Copied!" : "Copy"}
              </Button>
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};

export default Search;
