"use client";
import Image from "next/image";
import React from "react";
import { Box, Typography } from "@mui/material";
// import { design, firelogo, homerepair, kdline, kdmodeling, kdresult1, kdresult2, kitchen } from "@/app/assets/images";
import firelogo from "@/app/assets/images/firelogo.svg";
import kdresult1 from "@/app/assets/images/kdresult1.webp";
import kdresult2 from "@/app/assets/images/kdresult2.webp";

const TryghelafResult = () => {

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
      <Box sx={{ maxWidth: 1300, mx: "auto", textAlign: "center", }}>
       <Typography
        variant="h2"
        sx={{
          fontSize: { xs: '1.5rem', sm: '2rem', md: '2rem' },
          fontWeight: "bold",
          mb: 0,
          color: "#005782",
          display: "flex",         // ✅ flex container
          alignItems: "center",    // ✅ vertical center logo with text
          justifyContent: "center",
          gap: 1,                  // space between logo and text
        }}
      >
        <img
          src={firelogo.src}
          alt="Fire logo"
          style={{
            maxWidth: "30px",     // control logo size
            height: "auto",
            objectFit: "contain",
          }}
        />
        The Result
      </Typography>


         {/* <Box
            sx={{
                display:"flex",
                maxWidth: 1300,
                mx:"auto",
                justifyContent:"center",
                
            }}    
        
            >
        
        
               {kdresult1 && kdresult2 && (
                                       
                                  <Box
                                             sx={{
                                              //  maxWidth: {  sm: "45%", md: "45%" },
                                               width: "100%",
                                               position: "relative",
                                               mx: "auto",
                                               mb: { xs: 4, md: 0 },               // mobile me bottom margin
                                               display: { xs:"column", sm:"block", md:"block"},
                                             }}
                                           >
                                         <Image
                                           src={kdresult1}
                                           alt="Tryghelaf result Image"
                                           style={{
                                            //  width: "1097.42px",
                                            //  height: "700.05px",
                                            width: "100%",
                                            maxWidth: 1097,
                                            height: "auto",
                                             objectFit: "contain",
                                             zIndex:2,
                                           }}
                                  />
                                        <Box sx={{display: { xs:"none", sm:"block", md:"block"}, }}>
                                           <Image
                                              src={kdresult2}
                                              alt="Overlay"
                                              style={{
                                              position: "absolute",
                                              bottom: -100,    // -100px from bottom
                                              left: -50,   // 10px from left
                                            //   width: "372.87px",
                                            //  height: "457.32px",
                                              width: "100%",
                                              maxWidth: 373,
                                              height: "80%",
                                              objectFit: "contain",
                                              }}
                                          />
                                        </Box>
                                </Box>
                              )}
        
      </Box> */}
      <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },  // responsive: stacked on mobile
            maxWidth: 1300,
            mx: "auto",
            justifyContent: "center",
            position: "relative", // so overlay can be positioned absolute
            gap: 2,
            mb: { xs: 4, md: 0 },
          }}
        >
          <Image
            src={kdresult1}
            alt="Tryghelaf result Image"
            style={{
              width: "100%",
              maxWidth: 1097,
              height: "auto",
              objectFit: "contain",
              zIndex: 2,
            }}
          />
          <Box sx={{ display: { xs: "none", sm: "block" }, position: "relative" }}>
            <Image
              src={kdresult2}
              alt="Overlay"
              style={{
                position: "absolute",
                bottom: -100,
                left: -50,
                width: 373,
                height: "auto",
                objectFit: "contain",
              }}
            />
          </Box>
        </Box>


      </Box>
    </Box>
  );
};

export default TryghelafResult;
