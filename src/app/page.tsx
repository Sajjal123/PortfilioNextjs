import HeroSection from "@/components/HeroSection";
import PortfolioCard from "@/components/Portfolio/PortfolioCard";
import { portfolioItems } from "@/data/portfolio";
import Link from "next/link";

export default function HomePage() {
  // Show only first 6 items on home page
  const featuredWork = portfolioItems.slice(0, 6);

  return (
    <main>
      <HeroSection />

      <section className="px-6 py-24 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Project Gallery</h2>
            <p className="text-gray-600 dark:text-gray-400">At FIDSOR, our Project Gallery is a reflection of the passion, creativity, and collaboration that drive our teams. We believe that great results come from empowered individuals, which is why our culture nurtures innovation, well-being, and growth. Each project you see here is not just a milestone—it’s a testament to our commitment to meaningful, impactful work</p>
          </div>
          {/* <Link
            href="/portfolio"
            className="hidden md:block text-blue-600 font-bold hover:translate-x-1 transition-transform"
          >
            View All Projects →
          </Link> */}
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featuredWork.map(item => (
            <PortfolioCard key={item.id} {...item} />
          ))}
          
        </div>
         <div className="flex justify-center items-end mt-5">
            <Link
            href="/portfolio"
            className="hidden md:block text-blue-600 font-bold hover:translate-x-1 transition-transform"
          >
            View All Projects →
          </Link>
           </div>

        <div className="mt-12 md:hidden text-center">
          <Link
            href="/portfolio"
            className="inline-block text-blue-600 font-bold"
          >
            View All Projects →
          </Link>
        </div>
      </section>

      {/* Services Section - Quick mockup for premium feel */}
      <section className="bg-gray-50 dark:bg-gray-950 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              We provide end-to-end digital solutions tailored to your specific needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Web Development", desc: "Modern, fast, and scalable web applications built with Next.js." },
              { title: "UI/UX Design", desc: "Beautiful and intuitive user interfaces that delight your users." },
              { title: "Branding", desc: "Creating memorable brand identities that resonate with your audience." }
            ].map((service, i) => (
              <div key={i} className="p-8 bg-white dark:bg-black rounded-3xl border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-2xl mb-6 flex items-center justify-center">
                  <span className="text-blue-600 text-xl font-bold">{i + 1}</span>
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
