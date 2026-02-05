"use client";
import Image from "next/image";
import React from "react";
import { Box, Typography } from "@mui/material";
import kdline from "@/app/assets/images/Line.svg";
import tryghelafaboutus from "@/app/assets/images/tryghelafaboutus.webp";


const TryghelafAboutUs = () => {
  const title = "Empowering Ambitious Students and Graduates to Thrive in the Professional World";
  const description = " Tryghelaf provides a structured and supportive pathway from education to employment through expert-led bootcamps, personalized career services, and hands-on consulting. Our platform empowers users to discover their strengths, build standout professional profiles, and enter the job market with clarity, confidence, and competence.";
  return (
    <Box
      sx={{
        width: "100%",
        py: { xs: 6, md: 10 },
        px: { xs: 2, md: 4 },
        backgroundColor: "#fff",
      }}
    >
      <Box
        sx={{
          maxWidth: 1500,
          mx: "auto",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
            alignItems: "flex-start",
            justifyContent:"space-between",
          gap: { xs: 4, md: 8 },
        }}
      >
        {/* IMAGE */}
        {tryghelafaboutus && (
          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
            }}
          >
            {/* <Box  
              sx=
              {{ 
                width: 80, 
                height: 40 
              }}>
                  <Image
                    src={tryghelafaboutus}
                    alt="About Tryghelaf"
                    style={{ 
                    width: "100%",
                    maxWidth: 520,
                    height: "auto", 
                    objectFit: "contain" }}
                    />
                </Box> */}
            <Box
              component="img"
              src={tryghelafaboutus.src}
              alt="About Tryghelaf"
              sx={{
                width: "100%",
                maxWidth: 520,
                height: "auto",
                objectFit: "contain",
              }}
            />
          </Box>
        )}

        {/* CONTENT */}
        <Box
          sx={{
            flex: 1.2,
          }}
        >
          {/* ABOUT LABEL */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <Typography
              sx={{
                fontSize: { xs: 14, sm: 16 },
                fontWeight: 700,
                color: "#DD971B",
                textTransform: "uppercase",
                letterSpacing: 1,
                textAlign: "justify",
              }}
            >
              About Us
            </Typography>

            <Box
              component="img"
              src={kdline.src}
              alt=""
              sx={{
                maxWidth: 60,
                width: "100%",
                height: "auto",
              }}
            />
          </Box>

          {/* TITLE */}
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: 22, sm: 30, md: 36 },
              fontWeight: 700,
              lineHeight: 1.25,
              mb: 2,
            }}
          >
            {title}
          </Typography>

          {/* DESCRIPTION */}
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: "0.85rem", sm: "1rem", md: "1.5rem" },
              color: "#555",
              lineHeight: 1.7,
              maxWidth: 620,
            }}
          >
            {description}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default TryghelafAboutUs;
