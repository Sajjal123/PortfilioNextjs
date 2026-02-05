

// import { portfolioItems } from "@/data/portfolio";
// import PortfolioCard from "@/components/Portfolio/PortfolioCard";

// interface Props {
//   params: { categorySlug: string };
// }

// export default function CategoryPage({ params }: Props) {
//   const projects = portfolioItems.filter(
//     p => p.categorySlug === params.categorySlug
//   );

//   return (
//     <section className="max-w-7xl mx-auto px-6 py-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
//       {projects.map(p => (
//         <PortfolioCard key={p.id} {...p} />
//       ))}

//       {projects.length === 0 && (
//         <div className="col-span-full text-center py-20 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl">
//           <p className="text-gray-500 text-lg">No projects found in this category yet.</p>
//         </div>
//       )}
//     </section>
//   );
// }

import { portfolioItems } from "@/data/portfolio";
import PortfolioCard from "@/components/Portfolio/PortfolioCard";

interface Props {
  params: { categorySlug: string };
}

export default function CategoryPage({ params }: Props) {
  const projects = portfolioItems.filter(
    (p) => p.categorySlug === params.categorySlug
  );

  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <PortfolioCard key={p.id} {...p} />
      ))}

      {projects.length === 0 && (
        <div className="col-span-full text-center py-20 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl">
          <p className="text-gray-500 text-lg">
            No projects found in this category yet.
          </p>
        </div>
      )}
    </section>
  );
}

