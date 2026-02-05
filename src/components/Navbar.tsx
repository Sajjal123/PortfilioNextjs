import Link from "next/link";
import NavLink from "@/components/NavLink";
import MobileMenu from "@/components/MobileMenu";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 md:px-12 bg-white/80 dark:bg-black/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800">
      <Link href="/" className="font-extrabold text-2xl tracking-tighter">
        FID<span className="text-[#2EAFEA]">SOR</span>
      </Link>

      <div className="hidden md:flex items-center space-x-8">
        <NavLink href="/portfolio">Portfolio</NavLink>
        <NavLink href="/categories/web">Web</NavLink>
        <NavLink href="/categories/branding">Branding</NavLink>
        <NavLink href="/categories/ui-ux">UI/UX</NavLink>
        <NavLink href="/contact">Contact Us</NavLink>
      </div>

      <MobileMenu />
    </nav>
  );
}
