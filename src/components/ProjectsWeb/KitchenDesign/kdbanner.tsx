"use client";

import React from "react";
import Image from "next/image";
import { Box, Typography, Button } from "@mui/material";
//import kdbancornerimage from "@/app/assets/images/kdbancornerimage.webp";
import {
  kdbancornerimage,
  kdbannerlaptop,
  kdlogo,
  kdmysqllogo,
  kdphplogo,
  kdwikilogo,
  kitchendesignwebbanner,
} from "@/app/assets/images/index";

const KdBanner = () => {
  const description = "Custom-made kitchens, wardrobes and more";
  const primaryButtonText = "Visit Live Site";
  const primaryButtonLink = "/contactUs";
  const logos = [kdwikilogo, kdphplogo, kdmysqllogo];

  return (
    <Box
      sx={{
        width: "100%",
        // minHeight: { xs: "auto", md: "40vh" },
        px: { xs: 2, md: 4 },
        py: { xs: 3, md: 5 },
        background: `url(${kitchendesignwebbanner.src}) center/cover no-repeat`,
        position: "relative",
        overflow: "hidden",
      }}
    >
    
    
      <Box
        sx={{
          position: "absolute",
          top: { xs: -50, md: -180 },
          left: { xs: -25, md: -40 },
          width: { xs: 100, md: 300 },
        //   maxWidth: 300,
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        <Image
          src={kdbancornerimage}
          alt="Union Decorative Shape"
          style={{ width: "100%", height: "auto" }}
        />
      </Box>
     
 
      {/* INNER CONTAINER */}
      <Box
        sx={{
          maxWidth: 1300,
          mx: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          position: "relative",
          zIndex: 2,
        }}
      >
    
        <Box
          sx={{
            maxWidth: { xs: "100%", sm: "50%" },
            flex: "1 1 auto",
            mb: { xs: 3, md: 0 },
          }}
        >
          {/* LOGO */}
          <Box sx={{ width: 120, mb: 1 }}>
            <Image
              src={kdlogo}
              alt="Kitchen Logo"
              style={{ width: "100%", height: "auto", objectFit: "contain" }}
            />
          </Box>

          {/* HEADING */}
          <Typography
            fontWeight={700}
            gutterBottom
            sx={{
              lineHeight: 1.2,
               fontSize: { xs: "2rem", sm: "2.2rem", md: "2.5rem" },
              textAlign: "left",
            }}
          >
            Craft your personal <br /> Luxuries
          </Typography>

          {/* DESCRIPTION */}
          <Typography
            mb={2}
            sx={{
              fontSize: { xs: "0.8rem", sm: "1rem" },
              color: "#555",
            }}
          >
            {description}
          </Typography>

          {/* BUTTON */}
          <Button
            variant="contained"
            href={primaryButtonLink}
            sx={{
              borderRadius: 1,
              px: 3,
              py: 1,
              mb: 2,
              background: "#EDA735",
              color: "#000",
              fontSize: { xs: "0.75rem", sm: "0.85rem" },
              "&:hover": {
                background: "#EDA735",
                transform: "scale(1.05)",
              },
            }}
          >
            {primaryButtonText}
          </Button>

          {/* TECHNOLOGY LOGOS */}
          <Box sx={{ display: "flex", gap: 2 }}>
            {logos.map((logo, idx) => (
              <Box key={idx} sx={{ width: 40, height: 40 }}>
                <Image
                  src={logo}
                  alt={`Tech Logo ${idx + 1}`}
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </Box>
            ))}
          </Box>
        </Box>

        
        <Box
          sx={{
            maxWidth: { sm: "45%" },
            flex: "1 1 auto",
            display: { xs: "none", sm: "block" },
          }}
        >
          <Image
            src={kdbannerlaptop}
            alt="Kitchen Hero"
            style={{
              width: "100%",
              height: "auto",
              objectFit: "contain",
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default KdBanner;
