"use client";

import React from "react";
import { Box, Button, Typography } from "@mui/material";
// import { ConatctUs, design, desktopicon, homerepair, kdmodeling, kitchen, verticalline } from "@/app/assets/images";
import verticalline from "@/app/assets/images/verticalline.png";
import desktopicon from "@/app/assets/images/desktopicon.svg";


const TryghelafResponsive = () => {
  const description =
    "Users of Tryghelaf graduate from the platform with improved confidence, a clear career direction, and a professionally developed portfolio leading to better job opportunities and a smoother transition into the workforce."
  return (
    <Box
      sx={{
        color: "#fff",
        width: "100%",
        // minHeight: { xs: "auto", md: "20vh" },
        px: { xs: 2, md: 4 },
        py: { xs: 5, md: 4 },
        background: "#fff",
      }}
    >
        {/* Heading */}
<Box sx={{ maxWidth: 1300, mx: "auto", mb: 6 }}>
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 3, // 👈 yahin se 3 cheezon ka gap control hota hai
      minHeight: "270px",
      width: "100%",
      background: "#DD971B",
      borderRadius: 1,
      py: 0,
      px: 5,
    }}
  >
    <Box
      component="img"
      src={desktopicon.src}
      alt="Desktop Icon"
      sx={{
        width: 66,
        height: 66,
        objectFit: "contain",
      }}
    />
    <Box
      component="img"
      src={verticalline.src}
      alt="Vertical Line"
      sx={{
        width: 10,
        height: 80,
        objectFit: "contain",
      }}
    />
    <Typography
      variant="h2"
      sx={{
        fontSize: { xs: 21, sm: 34, md:34 },
        fontWeight: "bold",
        color: "#fff",
        textAlign: "left",
      }}
    >
      Fully Functional & Responsive Website
    </Typography>
  </Box>
</Box>

       <Typography
          variant="body1"
          sx={{
            textAlign: "center",
            fontSize: { xs: "0.85rem", sm: "1rem", md: "1.5rem" },
            color: "#000",
            maxWidth: 1150,
            mx: "auto",
            
          }}
        >
          {description}
        </Typography>
    </Box>
  );
};

export default TryghelafResponsive;
