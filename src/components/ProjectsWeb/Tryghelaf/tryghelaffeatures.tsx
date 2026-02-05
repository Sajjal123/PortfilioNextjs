"use client";
import Image from "next/image";
import React from "react";
import { Box, Button, Typography } from "@mui/material";
// import { current, design, homerepair, kdmodeling, kitchen, weoffercardimage1, weoffercardimage2 } from "@/app/assets/images";
import current from "@/app/assets/images/current.svg";
import weoffercardimage1 from "@/app/assets/images/weoffercard1.png";
import weoffercardimage2 from "@/app/assets/images/weoffercard2.png";
  

// Feature data
const features = [
  {
    title: "Career Cover Bootcamp",
    description:
      "An interactive bootcamp designed to prepare students and graduates for the job market through consulting sessions and professional career workshops.",
    icon: weoffercardimage1,
    buttontext: "Subscribe Now",
  },
  {
    title: "Services",
    description:
      "We help you access job opportunities that match your interests and reflect your abilities and skills in a distinguished way.",
    icon: weoffercardimage2,
    buttontext: "Request Now",
  },
];

const TryghelafFeatures = () => {
  const description =
    "A modern, user-focused website designed for a Dubai-based kitchen design company with their premium services with an emphasis on customization, visual experience, and streamlined user interaction.";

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
      {/* Heading */}
      <Box sx={{ maxWidth: 1300, mx: "auto", textAlign: "center", mb: 4 }}>
        <Box sx={{
                  
            display: "flex",
            justifyContent: "center",
            width: "100%",
            gap: 1,
                }}
                >
                   <Image
                        src={current}
                        alt="Current"
                        style={{
                          paddingTop:4,
                          width: "2%",
                          height: "5%",
                          objectFit: "contain",
                        }}
                    ></Image>
        <Typography
          variant="h2"
          sx={{
            color: "#005782",
            fontSize: { xs: '1.25rem', sm: '2rem', md: '2rem' },
            fontWeight: "bold",
            mb: 2,
          }}
        >
          What we offer at Tryghelaf
        </Typography>
         </Box>
      </Box>

      {/* Feature Cards Grid */}
      <Box
        sx={{
          display: "flex",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: 4,
          maxWidth:600,
          mx: "auto",
        }}
      >
        {features.map((feature, index) => (
          <Box
            key={index}
            sx={{
              // pt:6,
              position: "relative",
              pr:4,
              pl:4,
              pb:3,
              borderRadius: 3,
              backgroundColor: "#e9fcff",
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
                position: "absolute",
                top: "-50px",

                width: "100%",
                height: 200,
                flexShrink: 0,
                mb: { xs: 2, md: 0 },
                mr: { xs: 2, md: 3 },
                pr: { md: 9 }
                // position:"absolute",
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
            <Typography variant="h3" fontWeight={600} mb={1} color= "#DD971B" pt={20}
            sx={{
              fontSize:{ xs: '1rem' , sm: '1.5rem', md: '1.5rem' }
            }}
            >
              {feature.title}
            </Typography>

            {/* Description */}
            <Typography variant="body2" color= "#005782">
              {feature.description}
            </Typography>
            <Button
            variant="contained"
            sx={{
              borderRadius: 5,
              mt:2,
              px: 3,
              py: 1,
              background: "#DD971B",
              color: "#fff",
              fontSize: { xs: '0.65rem', sm: '0.70rem' },
              fontWeight: "bold",
              "&:hover": {
                background: "#DD971B",
                // transform: "scale(1.05)",
              },
            }}
          >
            {feature.buttontext}
            </Button>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default TryghelafFeatures;
