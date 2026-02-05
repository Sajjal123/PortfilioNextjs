"use client";
import Image from "next/image";
import React from "react";
import {Box, Typography } from "@mui/material";
// import { tryghelafproblem, tryghelafproblemlogo } from "@/app/assets/images";
import tryghelafproblem from "@/app/assets/images/tryghelafproblem.webp";
import tryghelafproblemlogo from "@/app/assets/images/tryghelamproblemlogo.svg";

const Tryghelafproblem = () => {
    const title = "Problem Statement";
    const description = "Many students and recent graduates struggle to transition into the workforce due to a lack of practical experience, unclear career direction, and limited access to professional guidance. Traditional education often falls short in preparing individuals for the expectations of modern employers, leaving young professionals overwhelmed and underprepared.";
return(

<Box
      sx={{
        width: "100%",
        // minHeight: { xs: "auto", md: "20vh" },  
        px: { xs: 2, md: 4 },     // side padding
        py: { xs: 3, md: 5 },
        
        position: "relative",
      }}
>
    <Box
        sx={{
            display:"flex",
            maxWidth: 1300,
            mx:"auto",
             alignItems: "flex-start",
            justifyContent:"space-between",
             gap:{sm:5, md:5},
        }}    
    
        >

   
   {/* Inner container with maxWidth for sides empty */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "row", sm:"row", md: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          width: { xs: "100%", sm:"50%", md: "50%" },
          flexWrap: "wrap",
         
        }}
      >
        <Box sx={{
          display: "flex",
          justifyContent: "flex-start",
          width: "100%",
          gap: 2,
          mb: 1,
        }}
        >
           <Image   
                src={tryghelafproblemlogo}
                alt="An arrow"
                style={{
                  paddingTop:4,
                   width: "100%",
                   maxWidth: "6%",
                   height: "auto",
                  objectFit: "contain",
                }}
            ></Image>

          <Typography
            variant="h2"
             pt={0}
             pb={0}
            fontWeight={700}          // boldness adjust karne ke liye (100-900)
            
            sx={{
            // fontSize:{ xs: 24, sm: 34 },
            fontSize: { xs: "1.25rem", sm: "2rem", md: "2rem" },
            textAlign: { xs: "left", sm:"left", md: "left" },
            mb:0,
            
          }}
          >
            {title}
          </Typography>


        </Box>


          <Typography
            variant="body1"
            sx={{ fontSize: { xs: '0.85rem', sm: '1rem', md: '1.5rem' }, color: "#555",mt: 0, mb: 0, textAlign: "justify",}}
          >
            {description}
          </Typography>

          

        </Box>

        {/* Right Side: Problem Image */}
       {tryghelafproblem && (
                 // <Box sx={{ maxWidth: { xs: "100%", md: "45%" }, position: "relative" }}>
                     <Box
                       sx={{
                        alignItems: "flex-start",                        //  maxWidth: {  sm: "45%", md: "45%" },
                         width: "auto%",
                         // position: "relative",
                         mr: { sm: 4, md: 18 },               // mobile me bottom margin
                         display: { xs:"none", sm:"block", md:"block"},
                        //   transform: {
                        //   xs: "none",
                        //   md: "translateX(-200px)", // 👈 LEFT shift
                        // },
                        
                       }}
                     >
                   <Image
                     src={tryghelafproblem}
                     alt="Tryghelaf Problem Image"
                     style={{
                        width: "100%",
                      maxWidth: 348,
                      height: "auto",
                       objectFit: "contain",
                     }}
            />
          </Box>
        )}
         </Box>
      </Box>


);
};


export default Tryghelafproblem;

