"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";

import { process1, process2, process3, process4, process5 } from "@/app/assets/images/index";

const steps = [
  { text: "Requirement Gathering", icon: process1, bg: "#fff", num: "#0FB0ED", color: "#fff" },
  { text: "Wireframing & Design", icon: process2, bg: "#012F87", num: "#fff", color: "#000" },
  { text: "Website Development", icon: process3, bg: "#fff", num: "#0FB0ED", color: "#fff" },
  { text: "QA & Testing", icon: process4, bg: "#012F87", num: "#fff", color: "#000" },
  { text: "Launch & Feedback", icon: process5, bg: "#fff", num: "#0FB0ED", color: "#fff" },
];

const ProcessFlow = () => {
  return (
    <Box sx={{ px: { xs: 2, md: 4 }, py: { xs: 5, md: 10 }, background: "#DBF2FC" }}>
      {/* Heading with blue pill under text */}
      <Box sx={{ textAlign: "center", mb: 10 }}>
        <Box sx={{ position: "relative", display: "inline-block" }}>
          {/* Blue pill */}
          <Box
            sx={{
              position: "absolute",
              left: "50%",
              bottom: 0,
              transform: "translateX(-50%)",
              width: { xs: 160, sm: 320, md: 320 },
              height: 30,
              background: "#0FB0ED4D",
              borderRadius: "999px",
              zIndex: 0,
            }}
          />

          <Typography
          variant="h2"
            sx={{
              position: "relative",
              zIndex: 1,
              fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
              fontWeight: "bold",
            }}
          >
            Process Flow
          </Typography>
        </Box>
      </Box>

      {/* Steps */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2,1fr)", md: "repeat(5,1fr)" },
          gap: { xs: 6, sm: 8, md: 10 },
          maxWidth: 1300,
          mx: "auto",
          position: "relative",
        }}
      >
        {/* Horizontal line behind circles (desktop only) */}
        <Box
          component="svg"
          sx={{
            width: "100%",
            height: 4,
            display: { xs: "none", md: "block" },
            position: "absolute",
            top: "40%",
            left: "5%",
            zIndex: 0,
          }}
        >
          <line x1="0" y1="2" x2="92%" y2="2" stroke="#0FB0ED" strokeWidth="4" />
        </Box>

        {steps.map((s, i) => (
          <Box key={i} sx={{ position: "relative", zIndex: 1, textAlign: "center" }}>
            {/* Circle */}
            <Box
              sx={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                backgroundColor: s.bg,
                mx: "auto",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
              }}
            >
              {/* Number badge */}
              <Box
                sx={{
                  position: "absolute",
                  top: -15,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  backgroundColor: s.num,
                  color: s.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                }}
              >
                {i + 1}
              </Box>

              {/* Icon */}
              <Image src={s.icon} alt="" width={60} height={60} />
            </Box>

            {/* Step Text */}
            <Typography variant="h3" sx={{ mt: 2, fontSize: { xs: 14, sm: 16, md: 18 }, fontWeight: 500 }}>
              {s.text}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default ProcessFlow;
