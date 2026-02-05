"use client";

import React from "react";
import { Box, Typography } from "@mui/material";

const AboutItc = () => {
  const description =
    "The Investment & Trade Court (ITC) is a specialized judicial platform established to streamline trade and investment-related cases in Qatar. Developed with a modern, user-friendly UI/UX, the ITC website ensures easy access to essential legal information, guidelines, and services.";

  return (
    <Box
      sx={{
        width: "100%",
        // minHeight: { xs: "auto", md: "20vh" },
        px: { xs: 2, md: 4 },
        py: { xs: 5, md: 10 },
        background: "#fff",
      }}
    >
      {/* ================= HEADING ================= */}
      <Box
        sx={{
          maxWidth: 1300,
          mx: "auto",
          textAlign: "center",
          mb: 6,
        }}
      >
        {/* Inline wrapper (VERY IMPORTANT) */}
        <Box
          sx={{
            position: "relative",
            display: "inline-block", // 🔑 keeps pill width tight
          }}
        >
          {/* Background pill */}
          <Box
            sx={{
              position: "absolute",
              left: "50%",
              bottom: "-10px",
              transform: "translateX(-50%)",
              width: { xs: 160, sm: 360, md: 370 },
              height: 33,
              background: "#0CABED4D",
              borderRadius: "999px",
              zIndex: 0,
            }}
          />

          {/* Heading text */}
          <Typography
            sx={{
              position: "relative",
              zIndex: 1,
              fontSize: { xs: "1.5rem", sm: "2.5rem", md: "2.5rem" },
              fontWeight: "bold",
            }}
          >
            About ITC
          </Typography>
        </Box>
      </Box>

      {/* ================= DESCRIPTION ================= */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          maxWidth: 1300,
          mx: "auto",
        }}
      >
        <Typography
          sx={{
            textAlign: "center",
            fontSize: { xs: "0.85rem", sm: "1rem", md: "1.5rem" },
            color: "#000",
            maxWidth: 1150,
          }}
        >
          {description}
        </Typography>
      </Box>
    </Box>
  );
};

export default AboutItc;
