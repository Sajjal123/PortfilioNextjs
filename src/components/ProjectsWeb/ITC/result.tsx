"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { resultmidimage1 } from "@/app/assets/images/index";

const TheResult = () => {
  return (
    <Box
      sx={{
        width: "100%",
        px: { xs: 2, md: 4 },
        py: { xs: 5, md: 10 },
        background: "#fff",
      }}
    >
      {/* Heading */}
      <Box
        sx={{
          maxWidth: 1300,
          mx: "auto",
          textAlign: "center",
          mb: 6,
        }}
      >
        <Box
          sx={{
            position: "relative",
            display: "inline-block",
          }}
        >
          {/* Background pill */}
          <Box
            sx={{
              position: "absolute",
              left: "50%",
              bottom: 0,
              transform: "translateX(-50%)",
              width: { xs: 160, sm: 320, md: 320 },
              height: 30,
              background: "#0CABED4D",
              borderRadius: "999px",
              zIndex: 0,
            }}
          />
          <Typography
            variant="h2"
            sx={{
              position: "relative",
              zIndex: 1,
              fontSize: { xs: "1.5rem", sm: "2.5rem", md: "2.5rem" },
              fontWeight: "bold",
              mb: 0,
            }}
          >
            The Result
          </Typography>
        </Box>
      </Box>

      {/* Image Section */}
      <Box
        sx={{
          display: "flex",
          maxWidth: 1300,
          mx: "auto",
          justifyContent: "center",
          alignItems: "center",
          minHeight: { xs: "300px", sm: "400px", md: "450px" }, // responsive minHeight
        }}
      >
        {resultmidimage1 && (
          <Box
            sx={{
              width: "100%",
              maxWidth: 409,
              position: "relative",
              overflow: "hidden",
              mx: "auto",
            }}
          >
            <Image
              src={resultmidimage1}
              alt="Result Image"
              width={409}
              height={409}
              style={{ width: "100%", height: "auto", objectFit: "contain" }}
            />
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default TheResult;
