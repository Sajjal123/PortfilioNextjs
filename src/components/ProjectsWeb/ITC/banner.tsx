"use client";

import React from "react";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

import {
  itcbannerbg,
  itclogo,
  itcbanimage1,
  itcbanimage2,
  vitelogo,
  dotnetlogo,
  weblogo,
} from "@/app/assets/images";
// import itcbannerbg from '@/app/assets/images/itcbannerbg.webp';
// import itclogo from '@/app/assets/images/itclogo.webp';
// import itcbanimage1 from '@/app/assets/images/itcbanimage1.webp';
// import itcbanimage2 from '@/app/assets/images/itcbanimage2.webp';
// import vitelogo from '@/app/assets/images/vitelogo.webp';
// import dotnetlogo from '@/app/assets/images/dotnetlogo.webp';
// import weblogo from '@/app/assets/images/weblogo.webp';

const logos = [vitelogo, dotnetlogo];

const ItcBannerSection = () => {
  const description =
    "A dedicated digital platform designed to simplify access to court services, case management, and investment guidelines empowering businesses, investors, and citizens with clarity and confidence.";

  return (
    
    <Box
      sx={{
        width: "100%",
        // minHeight: { xs: "auto", sm: "30vh", md: "40vh" },
        px: { xs: 2, md: 4 },
        py: { xs: 1, md: 1 },
        background: itcbannerbg
          ? `url(${itcbannerbg.src}) center/cover no-repeat`
          : "#f8fbfd",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* OUTER CONTAINER */}
      <Box
        sx={{
          maxWidth: 1300,
          width: "100%",
          mx: "auto",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* ================= LEFT SIDE ================= */}
        <Box
          sx={{
            maxWidth: { xs: "100%", sm: "50%", md: "50%" },
            mb: { xs: 2, md: 0 },
          }}
        >
          {/* Logo */}
          {itclogo && (
            <Box sx={{ width: 120, mb: 1 }}>
              <Image
                src={itclogo}
                alt="ITC Logo"
                style={{ width: "70%", height: "auto" }}
              />
            </Box>
          )}

          {/* Heading */}
          <Typography
            fontWeight={800}
            sx={{
              fontSize: { xs: "1.5rem", sm: "2rem", md: "2rem" },
              color: "#000",
              mb: 1,
            }}
          >
            Investment & Trade Court — Enhancing <br />
            Transparency and Efficiency in Qatar
          </Typography>

          {/* Description */}
          <Typography
            sx={{
              fontSize: { xs: "0.7rem", sm: "0.9rem", md: "1rem" },
              color: "#000",
              mb: 2,
              pr: 3,
            }}
          >
            {description}
          </Typography>

          {/* Button */}
          <Link
            href="https://itc.sjc.gov.qa/SitePages/en/Home.aspx"
            target="_blank"
            className="inline-flex items-center gap-2 bg-[#002F87] text-white px-5 py-2 rounded-md text-xs sm:text-sm font-semibold"
          >
            {weblogo && (
              <Image src={weblogo} alt="Web" width={16} height={16} />
            )}
            Visit Live Site
          </Link>

          {/* Tech Logos */}
          <Box sx={{ display: "flex", gap: 2, mt: 2, flexWrap: "wrap" }}>
            {logos.map((logo, idx) => (
              <Box key={idx} sx={{ width: 80, height: 40 }}>
                <Image
                  src={logo}
                  alt={`Logo ${idx}`}
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </Box>
            ))}
          </Box>
        </Box>

        {/* ================= RIGHT SIDE ================= */}
        <Box
          sx={{
            maxWidth: { sm: "45%", md: "45%" },
            display: { xs: "none", sm: "flex" },
            alignItems: "flex-end",
            gap: 1,
            mt: 5,
          }}
        >
          {/* Image 1 */}
          <Box sx={{ width: "25%" }}>
            <Image
              src={itcbanimage2}
              alt="Banner Small"
              style={{ width: "100%", height: "auto" }}
            />
          </Box>

          {/* Image 2 */}
          <Box sx={{ width: "25%" }}>
            <Image
              src={itcbanimage2}
              alt="Banner Small"
              style={{ width: "100%", height: "auto" }}
            />
          </Box>

          {/* Main Image */}
          <Box sx={{ width: "50%" }}>
            <Image
              src={itcbanimage1}
              alt="Banner Main"
              style={{ width: "100%", height: "auto", marginBottom: 40 }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ItcBannerSection;


// "use client";

// import React from "react";
// import { Box, Typography, Button } from "@mui/material";
// import Image from "next/image";
// import Link from "next/link";

// import {
//   itcbannerbg,
//   itclogo,
//   itcbanimage1,
//   itcbanimage2,
//   vitelogo,
//   dotnetlogo,
//   weblogo,
// } from "@/app/assets/images";

// const logos = [vitelogo, dotnetlogo];

// const ItcBannerSection = () => {
//   const description =
//     "A dedicated digital platform designed to simplify access to court services, case management, and investment guidelines, empowering businesses, investors, and citizens with clarity and confidence.";

//   return (
//     <Box
//       sx={{
//         width: "100%",
//         background: itcbannerbg ? `url(${itcbannerbg.src}) center/cover no-repeat` : "#f8fbfd",
//         position: "relative",
//         overflow: "hidden",
//         py: { xs: 4, md: 8 }, // responsive padding
//       }}
//     >
//       {/* MAIN FLEX CONTAINER */}
//       <Box
//         sx={{
//           maxWidth: 1300,
//           width: "100%",
//           mx: "auto",
//           display: "flex",
//           flexDirection: { xs: "column", md: "row" },
//           alignItems: "center",
//           justifyContent: "space-between",
//           gap: { xs: 4, md: 2 },
//         }}
//       >
//         {/* LEFT SIDE - TEXT + LOGOS */}
//         <Box
//           sx={{
//             flex: 1,
//             display: "flex",
//             flexDirection: "column",
//             alignItems: { xs: "center", md: "flex-start" },
//             textAlign: { xs: "center", md: "left" },
//             gap: 2,
//           }}
//         >
//           {/* Logo */}
//           {itclogo && (
//             <Box sx={{ width: 120, mb: 2 }}>
//               <Image src={itclogo} alt="ITC Logo" style={{ width: "100%", height: "auto" }} />
//             </Box>
//           )}

//           {/* Heading */}
//           <Typography
//             fontWeight={800}
//             sx={{
//               fontSize: { xs: "1.5rem", sm: "2rem", md: "2.2rem" },
//               color: "#000",
//             }}
//           >
//             Investment & Trade Court — Enhancing <br />
//             Transparency and Efficiency in Qatar
//           </Typography>

//           {/* Description */}
//           <Typography
//             sx={{
//               fontSize: { xs: "0.8rem", sm: "0.9rem", md: "1rem" },
//               color: "#000",
//               maxWidth: { xs: "100%", md: "500px" },
//             }}
//           >
//             {description}
//           </Typography>

//           {/* Button */}
//           <Link
//             href="https://itc.sjc.gov.qa/SitePages/en/Home.aspx"
//             target="_blank"
//             style={{ textDecoration: "none" }}
//           >
//             <Button
//               variant="contained"
//               sx={{
//                 mt: 2,
//                 backgroundColor: "#002F87",
//                 color: "#fff",
//                 borderRadius: 1,
//                 px: 3,
//                 py: 1.2,
//                 fontSize: { xs: "0.75rem", sm: "0.85rem" },
//                 "&:hover": { backgroundColor: "#002F87", transform: "scale(1.05)" },
//               }}
//               startIcon={weblogo && <Image src={weblogo} alt="Web" width={16} height={16} />}
//             >
//               Visit Live Site
//             </Button>
//           </Link>

//           {/* Tech Logos */}
//           <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mt: 2 }}>
//             {logos.map((logo, idx) => (
//               <Box key={idx} sx={{ width: 80, height: 40 }}>
//                 <Image src={logo} alt={`Logo ${idx}`} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
//               </Box>
//             ))}
//           </Box>
//         </Box>

//         {/* RIGHT SIDE - IMAGES */}
//         <Box
//           sx={{
//             flex: 1,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             gap: 1,
//             flexWrap: "wrap",
//           }}
//         >
//           {/* Two small images */}
//           <Box sx={{ width: { xs: "45%", md: "25%" } }}>
//             <Image src={itcbanimage2} alt="Banner Small 1" style={{ width: "100%", height: "auto" }} />
//           </Box>
//           <Box sx={{ width: { xs: "45%", md: "25%" } }}>
//             <Image src={itcbanimage2} alt="Banner Small 2" style={{ width: "100%", height: "auto" }} />
//           </Box>

//           {/* Main Image */}
//           <Box sx={{ width: { xs: "100%", md: "50%" } }}>
//             <Image src={itcbanimage1} alt="Banner Main" style={{ width: "100%", height: "auto" }} />
//           </Box>
//         </Box>
//       </Box>
//     </Box>
//   );
// };

// export default ItcBannerSection;
