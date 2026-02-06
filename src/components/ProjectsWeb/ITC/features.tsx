

"use client";
import React from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import {
  itcfeaturelogo1,
  itcfeaturelogo2,
  itcfeaturelogo3,
  itcfeaturelogo4,
} from "@/app/assets/images/index";

const features = [
  {
    title: "Court Law & Jurisdiction",
    description:
      "Access clear, comprehensive information on the laws and jurisdictions governing trade and investment cases in Qatar.",
    icon: itcfeaturelogo1,
  },
  {
    title: "Media Center & Updates",
    description:
      "Stay informed with the latest court news, announcements, and legal developments through an integrated media hub.",
    icon: itcfeaturelogo2,
  },
  {
    title: "Investments Guidelines & Resources",
    description:
      "Explore detailed guidelines, policies, and resources designed to support investors and businesses.",
    icon: itcfeaturelogo3,
  },
  {
    title: "Case Management System",
    description:
      "A secure digital system to file, track, and manage cases with ease.",
    icon: itcfeaturelogo4,
  },
];

const FeatureSection = () => {
  return (
    <Box
      sx={{
        width: "100%",
        // minHeight: { xs: "auto", sm: "30vh", md: "30vh" },
        px: { xs: 2, md: 4 },
        py: { xs: 5, md: 10 },
        background: "#155C9C",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          maxWidth: 1300,
          mx: "auto",
          gap: 6,
        }}
      >
        {/* LEFT TEXT */}
        <Box sx={{ maxWidth: { xs: "100%", md: "45%" } }}>
          <Typography
          variant="h2"
            sx={{
              
              fontSize: { xs: "1.5rem", sm: "2.5rem" },
              fontWeight: "bold",
              color: "#fff",
              mb: 2,
              mt: 22,
            }}
          >
            Key Features
          </Typography>

          <Typography
          variant="body1"
            sx={{
              
              fontSize: { xs: "1rem", md: "1.5rem" },
              color: "#fff",
            }}
          >
            Empowering businesses and investors with streamlined digital tools
            and resources.
          </Typography>
        </Box>

        {/* RIGHT GRID */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2,1fr)" },
            gap: 4,
            width: { xs: "100%", md: "50%" },
          }}
        >
          {features.map((f, i) => (
            <Box
              key={i}
              sx={{
                p: 4,
                borderRadius: 3,
                backgroundColor: "#fff",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              }}
            >
              <Box sx={{ mb: 2, width: 60 }}>
                <Image src={f.icon} alt={f.title} width={60} height={60} />
              </Box>

              <Typography variant="h3" fontSize={{ xs: "0.9rem", md: "1rem" }} fontWeight={600} mb={1}>
                {f.title}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {f.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default FeatureSection;
