"use client";
// import { tryghelafsolution, tryghelafsolutionlogo } from "@/app/assets/images";
import tryghelafsolution from "@/app/assets/images/tryghelafsolution.webp";
import tryghelafsolutionlogo from "@/app/assets/images/tryghelamsolutionlogo.svg";
import React from "react";
import {Box, Typography } from "@mui/material";
import Image from "next/image";

const TryghelafSolution = () => {
const title = "Solution Statement";
const description = "Tryghelaf provides a structured and supportive pathway from education to employment through expert-led bootcamps, personalized career services, and hands-on consulting. Our platform empowers users to discover their strengths, build standout professional profiles, and enter the job market with clarity, confidence, and competence.";

return(

<Box
      sx={{
        width: "100%",
        // minHeight: { xs: "auto", md: "20vh" },
        px: { xs: 2, md: 4 },     // side padding
        py: { xs: 3, md: 5 },
        background: "#fff",            // fallback color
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
                gap:{sm:5, md:0},
        }}>

{/* Right Side: Problem Image */}
       {tryghelafsolution && (
                     <Box
                       sx={{
                        // maxWidth: { xs: "100%", md: "45%" },
                         width: "auto%",
                         display: { xs:"none", sm:"block", md:"block"},
                       }}
                     >
                   <Image
                     src={tryghelafsolution}
                     alt="Tryghelaf Problem Image"
                     style={{
                      maxWidth: "399",
                            width: "100%",
                            height: "25%",
                       objectFit: "contain",
                     }}
            />
          </Box>
        )}
   
   {/* Inner container with maxWidth for sides empty */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "row", sm:"row", md: "row" },
          alignItems: "flex-start",
          justifyContent: "space-between",
          width: { xs: "100%", sm:"50%", md: "50%" },
          flexWrap: "wrap",
        }}
      >
          <Box sx={{
                    display: "flex",
                    justifyContent: "flex-start",
                    width: "100%",
                    gap: 1,
                  }}
                  >
                     <Image
                          src={tryghelafsolutionlogo}
                          alt="Hash-tag logo"
                          style={{
                            paddingTop:4,
                            maxWidth: "6%",
                            width: "100%",
                            height: "25%",
                            objectFit: "contain",
                          }}
                      ></Image>
            
          <Typography
            variant="h2"
             pt={0}
            fontWeight={700}  
            gutterBottom
            sx={{
              lineHeight: 1.2,
            // fontSize: { xs: "1rem", sm: "1.5rem", md: "2.5rem" },
            fontSize:{ xs: '1.25rem' , sm: '2rem', md: '2rem' },
            textAlign: { xs: "left", sm:"left", md: "left" },
          }}
          >
            {title}
          </Typography>
          </Box>

          <Typography
            variant="body1"
            // fontWeight={550}
            mb={2}
            sx={{ fontSize: { xs: '0.85rem', sm: '1rem', md: '1.5rem' }, color: "#555",textAlign: "justify", }}
          >
            {description}
          </Typography>

        </Box>
         </Box>
      </Box>


);
};


export default TryghelafSolution;

