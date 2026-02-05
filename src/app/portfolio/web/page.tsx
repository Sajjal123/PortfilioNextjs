import PortfolioCard from "@/components/Portfolio/PortfolioCard";
import { portfolioItems } from "@/data/portfolio";

export default function WebProjectsPage() {
  const webProjects = portfolioItems.filter(item => item.category === "Web");

  return (
    <section className="px-6 py-20 max-w-7xl mx-auto">
      <div className="mb-16">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Web Development</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl text-lg leading-relaxed">
          Modern, fast, and scalable web applications built with cutting-edge technologies. Each project is optimized for performance and user experience.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {webProjects.map(item => (
          <PortfolioCard key={item.id} {...item} />
        ))}
      </div>

      {webProjects.length === 0 && (
        <div className="py-20 text-center border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl">
          <p className="text-gray-500 text-lg">No web projects found yet.</p>
        </div>
      )}
    </section>
  );
}
