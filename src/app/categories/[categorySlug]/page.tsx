import PortfolioCard from "@/components/Portfolio/PortfolioCard";
import { portfolioItems } from "@/data/portfolio";

type Props = {
    params: Promise<{ categorySlug: string }>;
};

export default async function CategoryPage({ params }: Props) {
    const { categorySlug } = await params;

    // Filter items that match the categorySlug (case-insensitive)
    const filtered = portfolioItems.filter(
        (item) => item.categorySlug.toLowerCase() === categorySlug.toLowerCase()
    );

    return (
        <section className="px-6 py-20 max-w-7xl mx-auto">
            <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-bold capitalize mb-4">
                    {categorySlug.replace("-", " ")} Projects
                </h1>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl text-lg">
                    Explore our latest work in {categorySlug.replace("-", " ")}. Each project is crafted with precision and a focus on delivering exceptional value.
                </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((item) => (
                    <PortfolioCard key={item.id} {...item} />
                ))}
                {filtered.length === 0 && (
                    <div className="col-span-full py-20 text-center border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl">
                        <p className="text-gray-500 text-lg">No projects found in this category yet.</p>
                    </div>
                )}
            </div>
        </section>
    );
}
