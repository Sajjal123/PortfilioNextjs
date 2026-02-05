"use client";
import Image from "next/image";
import React from "react";
import { Box, Typography, Button } from "@mui/material";
import tryghelafbanner from "@/app/assets/images/tryghelafbanner.webp";
import tryghelafbannerlaptop from "@/app/assets/images/tryghelafbannerlaptop.webp";
import tryghelafbannerlogin from "@/app/assets/images/tryghelafbannerlogin.webp";
import tryghelaflogo from "@/app/assets/images/try-ghelaflogo.svg";
import weblogo from "@/app/assets/images/weblogo.svg";
import vitelogo from "@/app/assets/images/vitelogo.svg";
import dotnetlogo from "@/app/assets/images/dotnetlogo.svg";
import figmalogo from "@/app/assets/images/figmalogo.svg";
import pslogo from "@/app/assets/images/Pslogo.svg";

const logos = [vitelogo, dotnetlogo, figmalogo, pslogo];
const TryghelafBannerSection = () => {
  const description = "Discover your path, consult experts, build skills, and take action-everything you need to grow from student to standout professional.",
  primaryButtonText = "Visit Live Site",
  primaryButtonLink = "/contactUs"

  return (
    <Box
      sx={{
        font: "Baloo Bhai",
        width: "100%",
        // minHeight: { xs: "auto",sm: "30vh", md: "40vh" },
        display: "flex",
        justifyContent: "center", // center content horizontally
        px: { xs: 2, md: 4 },     // side padding
        py: { xs: 1.5, md: 2 },
        background: tryghelafbanner
          ? `url(${tryghelafbanner}) center/cover no-repeat`
          : "#f8fbfd",            // fallback color
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Inner container with maxWidth for sides empty */}
      <Box
        sx={{
          mb:{ xs: 1.5,sm: 3, md: 5 },
          display: "flex",
          flexDirection: { xs: "row", sm:"row", md: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          maxWidth: 1300,  // controls content width
          width: "100%",
          flexWrap: "wrap",
        }}
      >
        {/* Left Side: Logo, Text, Button, Logos */}
        <Box sx={{ maxWidth: { xs: "100%", sm: "48%", md: "50%" }, flex: "1 1 auto", mb: { xs: 2, md: 0 } }}>
          {tryghelaflogo && (
            <Box sx={{ width: 120 }}>
              <Image
                src={tryghelaflogo}
                alt="Tryghelaf Logo"
                style={{ width: "50%", height: "auto", objectFit: "contain" }}
              />
            </Box>
          )}

          <Typography
            variant="h1"
            fontWeight= {800}      // boldness adjust karne ke liye (100-900)
            gutterBottom
            // sx={{letterSpacing: "-1.5px",  fontSize: { xs: "1.5rem", md: "2.5rem", textAlign: "left", lineHeight: 1.2 } }}
            sx={{
              // lineHeight: 1.2,
            fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' },
            textAlign: { xs: "left", sm:"left", md: "left" },
            color: "#005782",
          }}
          >
            Shape Your Career Journey <br /> with Confidence
          </Typography>

          <Typography
            variant="body1"
            lineHeight="1"
            fontWeight={400}
            mb={2}
            pr={3}
            sx={{ fontSize: { xs: '0.70rem', sm: '0.9rem', md: '1rem' }, color: "#DD971B", }}
           
          >
            {description}
          </Typography>

          <Button
            variant="contained"
            href={primaryButtonLink}
             startIcon={
              weblogo && (
                <Box
                  component="img"
                  src={weblogo.src}
                  alt="Web Logo"
                  sx={{
                    maxWidth: "100%",
                    width: 20,
                    height: "auto",
                    objectFit: "contain",
                  }}
                />
              )
            }
            sx={{
              // height:35,
              // width:202,
              borderRadius: 0.5,
              px: 3,
              py: 1,
              mb: 2,
              background: "#36BEC2",
              color: "#fff",
              fontSize: { xs: '0.65rem', sm: '0.70rem' },
              "&:hover": {
                background: "#36BEC2",
                // transform: "scale(1.05)",
              },
            }}
          >
            
          {primaryButtonText}
          </Button>

          {logos.length > 0 && (
            <Box sx={{ display: "flex", gap: 2 }}>
              {logos.length > 0 && (
                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                    {logos.map((logoItem, idx) => (
                    <Box
                        key={idx}
                        sx={{
                        width: 60,
                        height: 60,
                        display: "flex",
                        alignItems: "center",
                        }}
                    >
                        <Box
                        component="img"
                        src={logoItem.src}   // ✅ single image
                        alt={`Logo ${idx + 1}`}
                        sx={{
                            maxWidth: "100%",
                            maxHeight: "100%",
                            objectFit: "contain",
                        }}
                        />
                    </Box>
                    ))}
                </Box>
                )}

            </Box>
          )}
        </Box>

        {/* Right Side: 2 images side by side */}
        {tryghelafbannerlaptop && tryghelafbannerlogin && (
              <Box
                sx={{
                  maxWidth: {  sm: "45%", md: "45%" },
                  // display: "flex",
                  justifyContent: "flex-end",
                  flexDirection: "row",
                  gap: 2,
                 alignItems: "row",
                  display: { xs:"none", sm:"flex", md:"flex"},
                }}
              >
             <Box sx={{ mt: 10, width: "50%" }}>
              <Image
                src={tryghelafbannerlaptop}
                alt="Tryghelaf Hero 1"
                style={{
                  width: "100%",
                  height: "auto",
                  objectFit: "contain",
                }}
              />
            </Box>

            <Box sx={{ width: "50%" }}>
              <Image
                src={tryghelafbannerlogin}
                alt="Tryghelaf Hero 2"
                style={{
                  width: "100%",
                  height: "auto",
                  objectFit: "contain",
                }}
              />
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default TryghelafBannerSection;
