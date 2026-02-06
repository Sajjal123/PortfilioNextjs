"use client";
import Image from "next/image";
import React from "react";
import { Box, Typography } from "@mui/material";
import { design, homerepair, kdline, kdmodeling, kitchen } from "@/app/assets/images/index";

// Feature data
const features = [
  {
    title: "Custom Designs",
    description:
      "Personalized kitchen styles tailored to client needs and space..",
    icon: design,
  },
  {
    title: "Modular Setup",
    description:
      "High-quality modular fittings with smart storage solutions.",
    icon: kitchen,
  },
  {
    title: "3D Previews",
    description:
      "Interactive 3D visuals to preview designs before execution.",
    icon: kdmodeling,
  },
  {
    title: "Full Renovation ",
    description:
      "End-to-end kitchen remodeling from concept to completion.",
    icon: homerepair,
  },
];

const kdProcessFlow = () => {
  const description =
    "A modern, user-focused website designed for a Dubai-based kitchen design company with their premium services with an emphasis on customization, visual experience, and streamlined user interaction.";

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: { xs: "auto", md: "20vh" },
        px: { xs: 2, md: 4 },
        py: { xs: 5, md: 10 },
        background: "#fff",
      }}
    >
      {/* Heading */}
      <Box sx={{ maxWidth: 1300, mx: "auto", textAlign: "center", mb: 6 }}>
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: 24, sm: 34 },
            fontWeight: "bold",
            mb: 2,
            // position: "relative",
          }}
        >
            {/* <Image
            
                src={kdline}
                alt="A line"
                style={{
                   
                    top: "50%",
                    left: 0,
                    width: "10%",
                    height: "25%",
                    objectFit: "contain",
                }}
            ></Image>
           */}
          {" "}Process Flow{" "}

          {/* <Image
                src={kdline}
                alt="A line"
                style={{
                  width: "10%",
                  height: "25%",
                  objectFit: "contain",
                }}
            ></Image> */}
          
        </Typography>
        <Typography
          variant="body1"
          sx={{
            fontSize: { xs: "0.8rem", sm: "1rem" },
            color: "#555",
            maxWidth: 800,
            mx: "auto",
          }}
        >
          {description}
        </Typography>
      </Box>

      {/* Feature Cards Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: 4,
         
          maxWidth: 1300,
          mx: "auto",
        }}
      >
        {features.map((feature, index) => (
          <Box
            key={index}
            sx={{
              pt:6,
              pr:4,
              pl:4,
              pb:7,
              borderRadius: "50%",
              backgroundColor: "#fff7e9",
              textAlign: "center",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              transition: "all 0.2s ease",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
              },
            }}
          >
            {/* Icon */}
            <Box
           sx={{
                width: 50,
                height: 50,
                flexShrink: 0,
                mb: { xs: 2, md: 2 },
                mr: { xs: 0, md: 3 },
              }}
            >
              <Image
                src={feature.icon}
                alt={feature.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            </Box>

            {/* Title */}
            <Typography variant="h3" fontSize={{ xs: "0.9rem", md: "1rem" }} fontWeight={600} mb={1}>
              {feature.title}
            </Typography>

            {/* Description */}
            <Typography variant="body2" color="text.secondary">
              {feature.description}
            </Typography>
          </Box>
        ))}
      </Box>

      
    </Box>
  );
};

export default kdProcessFlow;
