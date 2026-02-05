// import Link from "next/link";
// import ProblemSolution from "./ProjectsWeb/ITC/problemsolution";

// export default function HeroSection() {
//   return (
//     <section className="relative overflow-hidden bg-white dark:bg-black pt-20 pb-16 md:pt-32 md:pb-24 text-left">
//       {/* Background patterns/glows */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
//         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full"></div>
//         <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full"></div>
//       </div>

//       <div className="max-w-7xl mx-auto px-6 relative z-10 text-left">
//         <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 bg-linear-to-r from-gray-900 via-gray-700 to-gray-900 dark:from-white dark:via-gray-400 dark:to-white bg-clip-text text-transparent">
//           Our Portfolio
//         </h1>
        
//         <p className="text-lg md:text-left text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
//           At FIDSOR, we are a passionate and forward-thinking team of software engineers, designers, and project managers. We pride ourselves on staying ahead of the curve when it comes to emerging technologies, ensuring that our clients receive the most advanced and efficient solutions for their specific needs
//         </p>
//         <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
//           <Link
//             href="/portfolio"
//             className="w-full sm:w-auto px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-2xl font-bold hover:scale-105 transition-all text-center"
//           >
//             Showcase Work
//           </Link>
//           <Link
//             href="/contact"
//             className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-2xl font-bold hover:bg-gray-50 dark:hover:bg-gray-900 transition-all text-center"
//           >
//             Start a Project
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }


import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-50 to-white dark:from-gray-900 dark:to-black pt-20 pb-16 md:pt-32 md:pb-24 text-left">
      {/* Background glows */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-left text-gray-900 dark:text-white">
          Our Portfolio
        </h1>

        {/* Paragraph */}
        <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-2xl text-left mb-12 leading-relaxed">
          At FIDSOR, we are a passionate and forward-thinking team of software engineers, designers, and project managers. We pride ourselves on staying ahead of the curve when it comes to emerging technologies, ensuring that our clients receive the most advanced and efficient solutions for their specific needs.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-start justify-start gap-4">
          <Link
            href="/portfolio"
            className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:scale-105 transition-all text-center"
          >
            Showcase Work
          </Link>
          <Link
            href="/contact"
            className="px-8 py-4 bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700 text-gray-900 dark:text-white rounded-2xl font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-all text-center"
          >
            Start a Project
          </Link>
        </div>
      </div>
    </section>
  );
}
