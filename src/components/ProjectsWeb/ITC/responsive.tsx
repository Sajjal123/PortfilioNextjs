"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { desktopicon, snake, verticalline } from "@/app/assets/images/index";

const Responsive = () => {
  const description =
    "The Investment & Trade Court empowers businesses and investors with transparent legal frameworks, efficient case management, and accessible resources helping to resolve disputes fairly, promote confidence, and strengthen Qatar’s investment landscape.";

  return (
    <Box
      sx={{
        color: "#fff",
        width: "100%",
        // minHeight: { xs: "auto", md: "20vh" },
        px: { xs: 2, md: 4 },
        py: { xs: 5, md: 4 },
        background: "#fff",
         position: "relative",
        overflow: "hidden",
      }}
    >
       <Box
                sx={{
                  // mt: 7,
                      position: "absolute",
                      // top: { xs: -2, md: -5 },
                      // left: { xs: 2, md: 2 },
                      width: "100%",
                    //   maxWidth: 300,
                      zIndex: 1,
                      pointerEvents: "none",
                    }}
                  >
                  <Image
                      src={snake}
                      alt="Union Decorative Shape"
                      style={{ width: "100%", height: "auto", objectFit: "cover" }}
                  />
               </Box>
      {/* Heading Section */}
      <Box sx={{ maxWidth: 1300, mx: "auto", mb: 6 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 3,
            minHeight: "270px",
            width: "100%",
            background: "#012F87",
            borderRadius: 1,
            py: 0,
            px: 5,
            position: "relative",
             overflow: "hidden",
          }}
        >

          {/* Desktop Icon */}
          <Box sx={{ position: "relative", width: 66, height: 66 }}>
            <Image
              src={desktopicon}
              alt="Desktop Icon"
              fill
              style={{ objectFit: "contain" }}
            />
          </Box>
          <Box sx={{ position: "relative", width: 10, height: 80 }}>
            <Image
              src={verticalline}
              alt="Vertical Line"
              fill
              style={{ objectFit: "contain" }}
            />
          </Box> 

          {/* Heading */}
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: 21, sm: 34, md: 34 },
              fontWeight: "bold",
              color: "#fff",
              textAlign: "left",
            }}
          >
            Fully Functional Website
          </Typography>
        </Box>
      </Box>

      {/* Description Text */}
      <Typography
        variant="body1"
        sx={{
          textAlign: "center",
          fontSize: { xs: "0.85rem", sm: "1rem", md: "1.5rem" },
          fontWeight: "bold",
          color: "#000",
          maxWidth: 1050,
          mx: "auto",
        }}
      >
        {description}
      </Typography>
    </Box>
  );
};

export default Responsive;
