// import Link from "next/link";
// import React from "react";

// export default function CategoriesLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <nav className="bg-white dark:bg-gray-900 shadow-md">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//           <Link href="/" className="text-xl font-bold text-blue-600">MyPortfolio</Link>
//           <div className="space-x-4">
//             <Link href="/portfolio" className="hover:text-blue-500">Portfolio</Link>
//             <Link href="/about" className="hover:text-blue-500">About</Link>
//             <Link href="/contact" className="hover:text-blue-500">Contact</Link>
//           </div>
//         </div>
//       </nav>

//       <main className="flex-1">{children}</main>

//       <footer className="bg-gray-100 dark:bg-gray-900 py-8 mt-auto">
//         <div className="max-w-7xl mx-auto px-6 text-center text-gray-600 dark:text-gray-400">
//           &copy; {new Date().getFullYear()} MyPortfolio. All rights reserved.
//         </div>
//       </footer>
//     </div>
//   );
// }
import Link from "next/link";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-white dark:bg-gray-900 shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-blue-600">MyPortfolio</Link>
          <div className="space-x-4">
            <Link href="/portfolio" className="hover:text-blue-500">Portfolio</Link>
            <Link href="/about" className="hover:text-blue-500">About</Link>
            <Link href="/contact" className="hover:text-blue-500">Contact</Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">{children}</main>

      <footer className="bg-gray-100 dark:bg-gray-900 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-600 dark:text-gray-400">
          &copy; {new Date().getFullYear()} MyPortfolio. All rights reserved.
        </div>
      </footer>
    </div>
  );
}