"use client";
import Image from "next/image";
import React from "react";
import { Box, Typography } from "@mui/material";
// import { handslogo, process1, process2, process3, process4, process5 } from "@/app/assets/images";
import handslogo from '@/app/assets/images/handslogo.png';
import process1 from '@/app/assets/images/1.svg';
import process2 from '@/app/assets/images/2.svg';
import process3 from '@/app/assets/images/3.svg';
import process4 from '@/app/assets/images/4.svg';
import process5 from '@/app/assets/images/5.svg';

// Feature data with bgColor and numberColor
const features = [
  {
    description:
      "Requirement Gathering",
    icon: process1,
    bgColor: "#fff",
    numbercolor: "#DD971B",
    textcolor: "#fff"
  },
  {
    description:
      "Wireframing & Visual Design",
    icon: process2,
    bgColor: "#07436C",
    numbercolor: "#fff",
    textcolor: "#DD971B"
  },
  {
    description:
      "Website Development",
    icon: process3,
    bgColor: "#fff",
    numbercolor: "#DD971B",
    textcolor: "#fff"
  },
  {
    description:
      "QA and Testing",
    icon: process4,
    bgColor: "#07436C",
    numbercolor: "#fff",
    textcolor: "#DD971B"
  },
  {
    description: "Launch and Feedback",
    icon: process5,
    bgColor: "#fff",
    numbercolor: "#DD971B",
    textcolor: "#fff"
  },
];

const Tryghelafprocessflow = () => {
  return (
    <Box
      sx={{
        width: "100%",
        // minHeight: { xs: "auto", md: "40vh" },
        px: { xs: 2, md: 4 },
        py: { xs: 5, md: 10 },
        background: "linear-gradient(180deg, #F6F6F6, #DBEFF0)",
      }}
    >
      {/* Heading */}
      <Box sx={{ maxWidth: 1300, mx: "auto", textAlign: "center", mb: 6 }}>
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: '1.5rem', sm: '2rem', md: '2rem' },
            fontWeight: "bold",
            mb: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
          }}
        >
          <Image
            src={handslogo}
            alt="Hands logo"
            style={{ width: 30, height: 30, objectFit: "contain" }}
          />
          Process Flow
        </Typography>
      </Box>

      {/* Feature Cards Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(5, 1fr)",
          },
          gap: 8,
          maxWidth: 1300,
          mx: "auto",
        }}
      >
        {features.map((feature, index) => (
          <Box key={index} sx={{ textAlign: "center" }}>
            {/* Circle with Icon */}
            <Box
              sx={{
                maxWidth: 208,
                width: "100%",
                height: 208,
                borderRadius: "50%",
                backgroundColor: feature.bgColor,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                mx: "auto",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                transition: "all 0.2s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                },
              }}
            >
              {/* Number Circle */}
              <Box
                sx={{
                  position: "absolute",
                  top: -18,
                  left: 5,
                  width: 50,
                  height: 50,
                  borderRadius: "50%",
                  backgroundColor: feature.numbercolor, // ✅ dynamic
                  color: feature.textcolor,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                  fontSize: 24,
                  boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
                }}
              >
                {index + 1}
              </Box>

              {/* Icon */}
              <Box
                component="img"
                src={feature.icon.src}
                alt={feature.description}
                sx={{ width: 80, height: 80, objectFit: "contain",  }}
              />
            </Box>

            {/* Text outside circle */}
            <Typography variant="h3" 
            sx={{
            fontSize:{ xs: 21, sm: 24, md:24 } ,
            color:"#000" ,
            margin:2,
            }}
            >
              {feature.description}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Tryghelafprocessflow;
