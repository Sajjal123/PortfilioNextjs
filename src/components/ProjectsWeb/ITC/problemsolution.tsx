"use client";
import React from "react";
import { Box, Typography } from "@mui/material";

const ProblemSolution = () => {
  const description1 =
    "A dedicated digital platform designed to simplify access to court services, case management, and investment guidelines empowering businesses, investors, and citizens with clarity and confidence.";

  const description2 =
    "An integrated platform that streamlines legal processes, enhances transparency, and provides a centralized hub for all investment-related court proceedings.";

  return (
    <Box
      sx={{
        width: "100%",
        px: { xs: 2, md: 4 },
        py: { xs: 3, md: 7 },
      }}
    >
      {/* Grid Container */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          gap: 5,
          maxWidth: 1300,
          mx: "auto",
        }}
      >
        {/* Left Box - Problem Statement */}
        <Box
          sx={{
            background: "#012F87",
            borderRadius: 10,
            p: { xs: 4, md: 7 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
          }}
        >
          <Typography
            variant="h2"
            sx={{
              color: "#fff",
              fontSize: { xs: "1.25rem", sm: "2rem", md: "2rem" },
              mb: 2,
              textAlign: "center",
              fontWeight: 700,
            }}
          >
            Problem <br /> Statement
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#fff",
              fontSize: { xs: "0.85rem", sm: "1rem", md: "1.5rem" },
              textAlign: "center",
            }}
          >
            {description1}
          </Typography>
        </Box>

        {/* Right Box - Solution Statement */}
        <Box
          sx={{
            background: "#DBF2FC",
            borderRadius: 10,
            p: { xs: 4, md: 5 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          }}
        >
          <Typography
            variant="h2"
            sx={{
              color: "#4E4E4E",
              fontSize: { xs: "1.25rem", sm: "2rem", md: "2rem" },
              mb: 2,
              textAlign: "center",
              fontWeight: 700,
            }}
          >
            Solution <br /> Statement
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: "0.85rem", sm: "1rem", md: "1.5rem" },
              color: "#4E4E4E",
              textAlign: "center",
            }}
          >
            {description2}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default ProblemSolution;
