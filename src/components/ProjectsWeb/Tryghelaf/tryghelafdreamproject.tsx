"use client";
import Image from "next/image";
import React from "react";
import { Box, Button, Typography } from "@mui/material";
import kdline from "@/app/assets/images/kdline.png";
import Link from "next/link";
import { design, homerepair, kdmodeling, kitchen } from "@/app/assets/images/index";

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

const TryghelafDreamProject = () => {
  const description =
    "Got a great idea? We’ve got the tools to bring it to life. From first sketch to final launch, we work side by side with you to design and build a product that truly reflects your vision and values.";

  return (
    <Box
      sx={{
        color: "#fff",
        width: "100%",
        // minHeight: { xs: "auto", md: "20vh" },
        px: { xs: 2, md: 4 },
        py: { xs: 5, md: 4 },
        background: "#fff",
        m:0,
      }}
    >
        {/* <Box sx={{ maxWidth: 1300,   background: "#ed6935",}}> */}
      {/* Heading */}
      <Box sx={{ maxWidth: 1300, mx: "auto", textAlign: "center", mb: 4 }}>
         <Box sx={{ p: 5,  minHeight:"291px", width: "100%", mx: "auto",   background: "#005782", mb: 6, borderRadius: 1,}}>
        <Typography
          variant="h2"
          sx={{
            
            fontSize: { xs: 24, sm: 34, md: 34 },
            fontWeight: "bold",
            mb: 2,
          }}
        >Ready to Build your Dream Project?
        </Typography>
        <Typography
          variant="body1"
          sx={{
            fontSize: { xs: "0.8rem", sm: "1rem", md: '1rem' },
            color: "#fff",
            maxWidth: 850,
            mx: "auto",
            textAlign: "justify",
          }}
        >
          {description}
        </Typography>

          <Button
           component={Link}
            href="/contactUs"
            variant="contained"
            sx={{
             
              borderRadius: 1,
              width: 153,
              height: 47.91,
              fontWeight: "bold",
              px: 3,
              py: 1,
              mt: 3,
              mb: 0,
              background: "#fff",
              color: "#000",
              fontSize: { xs: '0.75rem', sm: '0.85rem' },
              "&:hover": {
                background: "#fff",
                transform: "scale(1.05)",
              },
            }}
          >
            Contact Now
          </Button>
      </Box>
      </Box>
    </Box>
  );
};

export default TryghelafDreamProject;
