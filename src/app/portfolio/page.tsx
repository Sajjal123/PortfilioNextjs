// import PortfolioCard from "@/components/Portfolio/PortfolioCard";
// import { portfolioItems } from "@/data/portfolio";

// export default function PortfolioPage() {
//   return (
//     <section className="px-6 py-20 max-w-7xl mx-auto">
//       <div className="mb-16">
//         <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Selected Works</h1>
//         <p className="text-gray-600 dark:text-gray-400 max-w-2xl text-lg leading-relaxed">
//           A collection of projects where we&apos;ve helped our clients transform their vision into reality. Each project represents a unique challenge and a tailored solution.
//         </p>
//       </div>

//       <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
//         {portfolioItems.map(item => (
//           <PortfolioCard key={item.id} {...item} />
//         ))}
//       </div>

//       <div className="mt-24 p-12 bg-gray-50 dark:bg-gray-900 rounded-3xl text-center">
//         <h2 className="text-3xl font-bold mb-4">Have a project in mind?</h2>
//         <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-xl mx-auto">
//           We&apos;re always looking for new challenges and exciting projects to work on. Let&apos;s build something great together.
//         </p>
//         <a
//           href="/contact"
//           className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105"
//         >
//           Start a Conversation
//         </a>
//       </div>
//     </section>
//   );
// }

import PortfolioSection from "@/components/Portfolio/PortfolioSection";

export default function PortfolioPage() {
  return <PortfolioSection />;
}
