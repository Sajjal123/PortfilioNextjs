// import Image from "next/image";
// import Link from "next/link";
// import type { PortfolioItem } from "@/data/portfolio";

// interface PortfolioCardProps extends PortfolioItem {}

// export default function PortfolioCard({
//   title,
//   image,
//   slug,
//   category,
//   categorySlug,
// }: PortfolioCardProps) {

//   return (
//     <article className="block group">
//       <Link href={`/categories/${categorySlug}/${slug}`}>
//         {image && (
//           <Image
//             src={image}
//             alt={title}
//             width={400}
//             height={300}
//             className="rounded-xl mb-4 object-cover w-full h-64 group-hover:opacity-90 transition-opacity"
//             loading="lazy"
//           />
//         )}
//         <h3 className="text-xl font-bold group-hover:text-[#2EAFE4] transition-colors">
//           {title}
//         </h3>
//         <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
//           {category}
//         </p>
//       </Link>
//     </article>
//   );
// }


// import Image from "next/image";
// import Link from "next/link";
// import { PortfolioItem } from "@/data/portfolio";

// export default function PortfolioCard({
//   title,
//   image,
//   slug,
//   category,
//   categorySlug,
// }: PortfolioItem) {
//   return (
//     <Link
//       href={`/categories/${categorySlug}/${slug}`}
//       className="group block"
//     >
//       <Image
//         src={image}
//         alt={title}
//         width={400}
//         height={300}
//         className="rounded-xl h-64 w-full object-cover group-hover:scale-105 transition"
//       />
//       <h3 className="mt-4 text-xl font-bold">{title}</h3>
//       <p className="text-sm text-gray-500">{category}</p>
//     </Link>
//   );
// }


import Image from "next/image";
import Link from "next/link";
import { PortfolioItem } from "@/data/portfolio";

export default function PortfolioCard({ title, image, slug, categorySlug }: PortfolioItem) {
  return (
    <Link href={`/categories/${categorySlug}/${slug}`} className="group block">
      {image && (
        <Image
          src={image}
          alt={title}
          width={400}
          height={300}
          className="rounded-xl h-64 w-full object-cover group-hover:scale-105 transition"
        />
      )}
      <h3 className="mt-4 text-xl font-bold">{title}</h3>
    </Link>
  );
}
