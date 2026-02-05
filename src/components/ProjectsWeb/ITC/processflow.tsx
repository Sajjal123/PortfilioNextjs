
"use client";
import React from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { process1, process2, process3, process4, process5 } from "@/app/assets/images";
// import {
//   process1,
//   process2,
//   process3,
//   process4,
//   process5,
// } from "@/app/assets/images";


const steps = [
  { text: "Requirement Gathering", icon: process1, bg: "#fff", num: "#0FB0ED" },
  { text: "Wireframing & Design", icon: process2, bg: "#012F87", num: "#fff" },
  { text: "Website Development", icon: process3, bg: "#fff", num: "#0FB0ED" },
  { text: "QA & Testing", icon: process4, bg: "#012F87", num: "#fff" },
  { text: "Launch & Feedback", icon: process5, bg: "#fff", num: "#0FB0ED" },
];

const ProcessFlow = () => {
  return (
    <Box sx={{ px: { xs: 2, md: 4 }, py: { xs: 5, md: 10 }, background: "#DBF2FC" }}>
      <Box sx={{ textAlign: "center", mb: 10 }}>
        <Typography sx={{ fontSize: { xs: "1.5rem", md: "2.5rem" }, fontWeight: "bold" }}>
          Process Flow
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(5,1fr)" },
          gap: 8,
          maxWidth: 1300,
          mx: "auto",
        }}
      >
        {steps.map((s, i) => (
          <Box key={i} textAlign="center">
            <Box
              sx={{
                width: 208,
                height: 208,
                borderRadius: "50%",
                backgroundColor: s.bg,
                mx: "auto",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  top: -18,
                  left: 5,
                  width: 50,
                  height: 50,
                  borderRadius: "50%",
                  backgroundColor: s.num,
                  color: s.bg === "#fff" ? "#000" : "#000",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                }}
              >
                {i + 1}
              </Box>

              <Image src={s.icon} alt="" width={80} height={80} />
            </Box>

            <Typography sx={{ mt: 2, fontSize: 24 }}>
              {s.text}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default ProcessFlow;
