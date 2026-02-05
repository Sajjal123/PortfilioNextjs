import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="font-extrabold text-2xl tracking-tighter mb-4 block">
            FID<span className="text-[#2EAFEA]">SOR</span>

          </Link>
          <p className="text-gray-600 dark:text-gray-400 max-w-sm">
            Fidsor is a design-led development studio focused on building exceptional digital products for forward-thinking brands.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="/portfolio" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">Our Portfolio</Link></li>
            <li><Link href="/contact" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">Contact Us</Link></li>
            <li><Link href="/categories/web" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">Web Development</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Social</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">Twitter</a></li>
            <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">LinkedIn</a></li>
            <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-600">Instagram</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-100 dark:border-gray-900 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Fidsor. All rights reserved. Made with love for design.
        </p>
      </div>
    </footer>
  );
}
