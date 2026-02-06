"use client";
import Image from "next/image";
import React from "react";
import {Box, Typography } from "@mui/material";
import { kdleftcornerimage, kdproblemimage, kdsolutionimage } from "@/app/assets/images/index";

const kdProblemSolution = () => {
    const title1 = "Problems Statement";
    const description1 = "The client needed a modern, luxurious website that would reflect the premium quality of their custom kitchen design services in Dubai. The main challenges included presenting a diverse range of kitchen styles, explaining complex services clearly, and generating leads through an elegant, user-friendly interface. The site also had to work well on all devices and provide trust to high-end residential clients.";
    const title2 = "Solutions statement";
    const description2 = "We designed a clean, visually rich website that balances aesthetics with clarity. The homepage highlights key services with modular layout sections, while the use of white space, minimal icons, and high-resolution visuals keeps the design sleek. Clear CTAs were added for quick consultation bookings, and the entire structure was optimized to guide visitors smoothly through the design-to-contact journey.";

    return(

<Box
      sx={{
        width: "100%",
        // minHeight: { xs: "auto", md: "20vh" },
        px: { xs: 2, md: 4 },     // side padding
        py: { xs: 3, md: 5 },
        position: "relative",
        overflow: "hidden",
      }}
>
     <Box
              sx={{
                    position: "absolute",
                    top: { xs: -2, md: -5 },
                    left: { xs: 2, md: 2 },
                    width: { xs: 80, md: 900 },
                  //   maxWidth: 300,
                    zIndex: 1,
                    pointerEvents: "none",
                  }}
                >
                <Image
                    src={kdleftcornerimage}
                    alt="Union Decorative Shape"
                    style={{ width: "100%", height: "auto", objectFit: "contain" }}
                />
             </Box>
    <Box
    sx={{
        display:"flex",
        maxWidth: 1300,
        mx:"auto",
         alignItems: "flex-start",
        justifyContent:"space-between",
         gap:{sm:5, md:0},
    }}    

    >


   
   {/* Inner container with maxWidth for sides empty */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm:"row", md: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          width: { xs: "100%", sm:"50%", md: "50%" },
          flexWrap: "wrap",
        }}
      >

          <Typography
            variant="h2"
             pt={0}
             mb={1.5}
            fontWeight={700}      
            sx={{
              lineHeight: 1.2,
            fontSize: { xs: "1.25rem", sm: "2rem", md: "2rem" },
            textAlign: { xs: "center", sm:"left", md: "left" },
          }}>
            {title1}
          </Typography>

          <Typography
            variant="body1"
            mb={2}
            sx={{ fontSize: { xs: '0.85rem', sm: '1rem', md: '1rem' }, color: "#555", textAlign: { xs: "left", sm:"left", md: "left" }, }}
          >
            {description1}
          </Typography> 
        </Box>
                <Box
                       sx={{
                         width: {   xs: "100%", sm: "40%", md: "40%" },
                         display: { xs:"none", sm:"block", md:"block"},
                       }}
                     >
                   <Image
                     src={kdproblemimage}
                     alt="Kitchen Problem Image"
                     style={{
                      width: "100%",
                      maxWidth: 348,
                      height: "auto",
                      objectFit: "contain",
                     }}
            />
          </Box>
         </Box>




        {/* Solution Section */}
        <Box
        sx={{
            display:"flex",
            maxWidth: 1300,
            mt: 5,
            mx:"auto",
             alignItems: "flex-start",
            justifyContent:"space-between",
            gap:{sm:5, md:0},
        }}    >
{/* Right Side: Problem Image */}
   
                            <Box
                              sx={{
                                pl: 7,
                                
                               
                             width: { xs: "100%", sm:"40%", md: "40%" },
                             display: { xs:"none", sm:"block", md:"block"},
                              }}>
                          <Image
                            src={kdsolutionimage}
                            alt="Kitchen Solution Image"
                            style={{
                             maxWidth: 399,
                             width: "100%",
                             height: "auto",
                             objectFit: "contain",
                            }}
                   />
                 </Box>
   {/* Inner container with maxWidth for sides empty */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm:"row", md: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            width: { xs: "100%", sm:"50%", md: "50%" },
            flexWrap: "wrap",
          }}>
            <Typography
              variant="h2"
               pt={0}
               mb={1.5}
              fontWeight={700}      
              sx={{
                lineHeight: 1.2,
              fontSize: { xs: "1.25rem", sm: "2rem", md: "2rem" },
              textAlign: { xs: "center", sm:"left", md: "left" },
            }}
            >
              {title2}
            </Typography>
  
            <Typography
              variant="body1"
              mb={0}
              sx={{ fontSize: { xs: '0.85rem', sm: '1rem', md: '1rem' }, color: "#555", textAlign: { xs: "left", sm:"left", md: "left" }, }}
            >
              {description2}
            </Typography>
  
            
  
          </Box>
  
         </Box>
      </Box>


);
};


export default kdProblemSolution;

