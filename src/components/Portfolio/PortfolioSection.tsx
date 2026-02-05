import { portfolioItems } from "@/data/portfolio";
import PortfolioCard from "./PortfolioCard";

export default function PortfolioSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold mb-12">Selected Works</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {portfolioItems.map(item => (
          <PortfolioCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
}
